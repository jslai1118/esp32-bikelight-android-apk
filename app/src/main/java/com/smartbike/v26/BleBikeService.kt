package com.smartbike.v26

import android.Manifest
import android.annotation.SuppressLint
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.bluetooth.BluetoothAdapter
import android.bluetooth.BluetoothGatt
import android.bluetooth.BluetoothGattCallback
import android.bluetooth.BluetoothGattCharacteristic
import android.bluetooth.BluetoothGattDescriptor
import android.bluetooth.BluetoothManager
import android.bluetooth.BluetoothProfile
import android.bluetooth.le.ScanCallback
import android.bluetooth.le.ScanFilter
import android.bluetooth.le.ScanResult
import android.bluetooth.le.ScanSettings
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.content.pm.PackageManager
import android.os.Build
import android.os.Handler
import android.os.IBinder
import android.os.Looper
import android.os.ParcelUuid
import androidx.core.app.NotificationCompat
import androidx.core.content.ContextCompat
import com.google.android.gms.location.FusedLocationProviderClient
import com.google.android.gms.location.LocationCallback
import com.google.android.gms.location.LocationRequest
import com.google.android.gms.location.LocationResult
import com.google.android.gms.location.LocationServices
import com.google.android.gms.location.Priority

class BleBikeService : Service() {
    companion object {
        private const val CHANNEL_ID = "esp32_bike_ble_channel"
        private const val NOTIF_ID = 2601
    }

    private val handler = Handler(Looper.getMainLooper())
    private var bluetoothAdapter: BluetoothAdapter? = null
    private var gatt: BluetoothGatt? = null
    private var syncChar: BluetoothGattCharacteristic? = null
    private var cmdChar: BluetoothGattCharacteristic? = null

    private lateinit var fusedLocationClient: FusedLocationProviderClient
    private lateinit var sosCallManager: SosCallManager

    private var telemetry = BikeTelemetry()
    private var currentSpeedKmh = 0f
    private var lastLat = 25.03396
    private var lastLng = 121.56447
    private var isScanning = false
    private var pendingSosAck = 0

    private val cancelSosReceiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            if (intent?.action == BikeBroadcast.ACTION_CANCEL_SOS) {
                sosCallManager.cancel {
                    pendingSosAck = 1
                    writeCommand("CANCEL_SOS")
                    broadcastState()
                }
            }
        }
    }

    private val syncTicker = object : Runnable {
        override fun run() {
            pushPhoneSync()
            broadcastState()
            handler.postDelayed(this, 1000L)
        }
    }

    private val locationCallback = object : LocationCallback() {
        override fun onLocationResult(result: LocationResult) {
            val loc = result.lastLocation ?: return
            lastLat = loc.latitude
            lastLng = loc.longitude
            currentSpeedKmh = if (loc.hasSpeed()) (loc.speed * 3.6f).coerceAtLeast(0f) else 0f
        }
    }

    override fun onCreate() {
        super.onCreate()
        sosCallManager = SosCallManager(this)
        fusedLocationClient = LocationServices.getFusedLocationProviderClient(this)
        val btMgr = getSystemService(Context.BLUETOOTH_SERVICE) as BluetoothManager
        bluetoothAdapter = btMgr.adapter

        ContextCompat.registerReceiver(
            this,
            cancelSosReceiver,
            IntentFilter(BikeBroadcast.ACTION_CANCEL_SOS),
            ContextCompat.RECEIVER_NOT_EXPORTED
        )

        startForeground(NOTIF_ID, buildNotification("正在搜尋 ESP32_BikeLight_v26..."))
        startGpsUpdates()
        startBleScan()
        handler.post(syncTicker)
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        if (!telemetry.connected && !isScanning) {
            startBleScan()
        }
        return START_STICKY
    }

    override fun onBind(intent: Intent?): IBinder? = null

    @SuppressLint("MissingPermission")
    override fun onDestroy() {
        handler.removeCallbacksAndMessages(null)
        unregisterReceiver(cancelSosReceiver)
        fusedLocationClient.removeLocationUpdates(locationCallback)
        stopBleScan()
        gatt?.close()
        gatt = null
        super.onDestroy()
    }

    private fun buildNotification(statusText: String): Notification {
        val manager = getSystemService(NotificationManager::class.java)
        val channel = NotificationChannel(
            CHANNEL_ID,
            "ESP32 智慧車燈 BLE 服務",
            NotificationManager.IMPORTANCE_LOW
        )
        manager.createNotificationChannel(channel)

        val openIntent = PendingIntent.getActivity(
            this,
            0,
            Intent(this, MainActivity::class.java),
            PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
        )
        return NotificationCompat.Builder(this, CHANNEL_ID)
            .setContentTitle("ESP32 智慧車燈 v2.6.0-BLE")
            .setContentText(statusText)
            .setSmallIcon(android.R.drawable.stat_sys_data_bluetooth)
            .setContentIntent(openIntent)
            .setOngoing(true)
            .build()
    }

    private fun updateNotification(text: String) {
        val manager = getSystemService(NotificationManager::class.java)
        manager.notify(NOTIF_ID, buildNotification(text))
    }

    @SuppressLint("MissingPermission")
    private fun startGpsUpdates() {
        val fine = ContextCompat.checkSelfPermission(this, Manifest.permission.ACCESS_FINE_LOCATION)
        if (fine != PackageManager.PERMISSION_GRANTED) return
        val req = LocationRequest.Builder(Priority.PRIORITY_HIGH_ACCURACY, 1000L)
            .setMinUpdateIntervalMillis(500L)
            .build()
        fusedLocationClient.requestLocationUpdates(req, locationCallback, Looper.getMainLooper())
    }

    @SuppressLint("MissingPermission")
    private fun startBleScan() {
        val scanner = bluetoothAdapter?.bluetoothLeScanner ?: return
        if (!hasBleScanPermission()) return
        if (isScanning) return
        isScanning = true
        val filter = ScanFilter.Builder()
            .setServiceUuid(ParcelUuid(BikeBleUuids.SERVICE_UUID))
            .build()
        val settings = ScanSettings.Builder()
            .setScanMode(ScanSettings.SCAN_MODE_LOW_LATENCY)
            .build()
        scanner.startScan(listOf(filter), settings, scanCallback)
    }

    @SuppressLint("MissingPermission")
    private fun stopBleScan() {
        if (!isScanning) return
        isScanning = false
        if (hasBleScanPermission()) {
            bluetoothAdapter?.bluetoothLeScanner?.stopScan(scanCallback)
        }
    }

    private val scanCallback = object : ScanCallback() {
        @SuppressLint("MissingPermission")
        override fun onScanResult(callbackType: Int, result: ScanResult) {
            stopBleScan()
            if (!hasBleConnectPermission()) return
            updateNotification("已找到車燈，連線中...")
            gatt = result.device.connectGatt(this@BleBikeService, true, gattCallback)
        }
    }

    private val gattCallback = object : BluetoothGattCallback() {
        @SuppressLint("MissingPermission")
        override fun onConnectionStateChange(g: BluetoothGatt, status: Int, newState: Int) {
            if (newState == BluetoothProfile.STATE_CONNECTED) {
                telemetry = telemetry.copy(connected = true)
                updateNotification("BLE 已連線 · GPS 時速同步中")
                g.discoverServices()
                broadcastState()
            } else if (newState == BluetoothProfile.STATE_DISCONNECTED) {
                telemetry = telemetry.copy(connected = false, turn = "OFF", brakeLevel = 0)
                syncChar = null
                cmdChar = null
                updateNotification("BLE 已斷線，等待車燈喚醒重連...")
                broadcastState()
                handler.postDelayed({ startBleScan() }, 2500L)
            }
        }

        @SuppressLint("MissingPermission")
        override fun onServicesDiscovered(g: BluetoothGatt, status: Int) {
            val service = g.getService(BikeBleUuids.SERVICE_UUID) ?: return
            val notifyChar = service.getCharacteristic(BikeBleUuids.CHAR_TELEMETRY)
            syncChar = service.getCharacteristic(BikeBleUuids.CHAR_PHONE_SYNC)
            cmdChar = service.getCharacteristic(BikeBleUuids.CHAR_COMMAND)

            if (notifyChar != null) {
                g.setCharacteristicNotification(notifyChar, true)
                val desc = notifyChar.getDescriptor(BikeBleUuids.CCCD_UUID)
                if (desc != null) {
                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                        g.writeDescriptor(desc, BluetoothGattDescriptor.ENABLE_NOTIFICATION_VALUE)
                    } else {
                        @Suppress("DEPRECATION")
                        desc.value = BluetoothGattDescriptor.ENABLE_NOTIFICATION_VALUE
                        @Suppress("DEPRECATION")
                        g.writeDescriptor(desc)
                    }
                }
            }
        }

        override fun onCharacteristicChanged(
            g: BluetoothGatt,
            characteristic: BluetoothGattCharacteristic,
            value: ByteArray
        ) {
            handleTelemetryBytes(value)
        }

        @Deprecated("Deprecated in API 33")
        override fun onCharacteristicChanged(
            g: BluetoothGatt,
            characteristic: BluetoothGattCharacteristic
        ) {
            @Suppress("DEPRECATION")
            val bytes = characteristic.value ?: return
            handleTelemetryBytes(bytes)
        }
    }

    private fun handleTelemetryBytes(bytes: ByteArray) {
        val parsed = BlePacketCodec.parseTelemetry(bytes.decodeToString())
        telemetry = parsed

        if (parsed.crashSos) {
            handler.post {
                sosCallManager.startIfIdle(
                    lat = lastLat,
                    lng = lastLng,
                    speedKmh = currentSpeedKmh,
                    tiltDeg = parsed.tiltDeg
                ) { _, _ ->
                    broadcastState()
                }
            }
        }
        broadcastState()
    }

    @SuppressLint("MissingPermission")
    private fun pushPhoneSync() {
        val g = gatt ?: return
        val ch = syncChar ?: return
        if (!telemetry.connected || !hasBleConnectPermission()) return

        val epochSec = System.currentTimeMillis() / 1000L
        val payload = BlePacketCodec.encodePhoneSync(epochSec, currentSpeedKmh, pendingSosAck)
        pendingSosAck = 0
        val data = payload.toByteArray(Charsets.UTF_8)

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            g.writeCharacteristic(ch, data, BluetoothGattCharacteristic.WRITE_TYPE_NO_RESPONSE)
        } else {
            @Suppress("DEPRECATION")
            ch.value = data
            @Suppress("DEPRECATION")
            g.writeCharacteristic(ch)
        }
    }

    @SuppressLint("MissingPermission")
    private fun writeCommand(cmd: String) {
        val g = gatt ?: return
        val ch = cmdChar ?: return
        if (!hasBleConnectPermission()) return
        val data = cmd.toByteArray(Charsets.UTF_8)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            g.writeCharacteristic(ch, data, BluetoothGattCharacteristic.WRITE_TYPE_DEFAULT)
        } else {
            @Suppress("DEPRECATION")
            ch.value = data
            @Suppress("DEPRECATION")
            g.writeCharacteristic(ch)
        }
    }

    private fun broadcastState() {
        val intent = Intent(BikeBroadcast.ACTION_TELEMETRY).apply {
            setPackage(packageName)
            putExtra(BikeBroadcast.EXTRA_CONNECTED, telemetry.connected)
            putExtra(BikeBroadcast.EXTRA_TURN, telemetry.turn)
            putExtra(BikeBroadcast.EXTRA_BRAKE, telemetry.brakeLevel)
            putExtra(BikeBroadcast.EXTRA_TAIL_MODE, telemetry.tailMode)
            putExtra(BikeBroadcast.EXTRA_CRASH_SOS, telemetry.crashSos)
            putExtra(BikeBroadcast.EXTRA_TILT_DEG, telemetry.tiltDeg)
            putExtra(BikeBroadcast.EXTRA_GPS_SPEED, currentSpeedKmh)
            putExtra(BikeBroadcast.EXTRA_SOS_REMAINING, sosCallManager.remainingSec)
            putExtra(BikeBroadcast.EXTRA_SOS_DISPATCHED, sosCallManager.isDispatched)
            putExtra(BikeBroadcast.EXTRA_LAT, lastLat)
            putExtra(BikeBroadcast.EXTRA_LNG, lastLng)
        }
        sendBroadcast(intent)
    }

    private fun hasBleScanPermission(): Boolean {
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            ContextCompat.checkSelfPermission(this, Manifest.permission.BLUETOOTH_SCAN) ==
                PackageManager.PERMISSION_GRANTED
        } else {
            true
        }
    }

    private fun hasBleConnectPermission(): Boolean {
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            ContextCompat.checkSelfPermission(this, Manifest.permission.BLUETOOTH_CONNECT) ==
                PackageManager.PERMISSION_GRANTED
        } else {
            true
        }
    }
}
