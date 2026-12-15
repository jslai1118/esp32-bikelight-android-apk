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
import android.os.SystemClock
import androidx.core.app.NotificationCompat
import androidx.core.content.ContextCompat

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

    private lateinit var gnssTracker: GnssFusionTracker
    private lateinit var sosCallManager: SosCallManager

    private var telemetry = BikeTelemetry()
    private var gnssSnapshot = GnssFusionSnapshot()
    private var isScanning = false
    private var pinVerified = false
    private var servicesDiscovered = false
    private var lastCmdWriteMs = 0L
    private var pendingSosAck = 0

    private val commandReceiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            when (intent?.action) {
                BikeBroadcast.ACTION_CANCEL_SOS -> {
                    sosCallManager.cancel {
                        pendingSosAck = 1
                        if (pinVerified) writeCommand("CANCEL_SOS")
                        broadcastState()
                    }
                }
                BikeBroadcast.ACTION_DISARM_THEFT -> {
                    if (pinVerified) {
                        writeCommand("DISARM_THEFT")
                        telemetry = telemetry.copy(alarmState = "OFF")
                        broadcastState()
                        // Safety retry in case a previous GATT write was still in flight
                        handler.postDelayed({
                            if (telemetry.connected && pinVerified) {
                                writeCommand("DISARM_THEFT")
                            }
                        }, 320L)
                    }
                }
                BikeBroadcast.ACTION_ARM_THEFT -> {
                    if (pinVerified) {
                        writeCommand("ARM_THEFT")
                        telemetry = telemetry.copy(alarmState = "ARMED")
                        broadcastState()
                    }
                }
                BikeBroadcast.ACTION_RETRY_PIN -> {
                    if (telemetry.connected) {
                        pinVerified = false
                        telemetry = telemetry.copy(pinVerified = false, turn = "OFF", brakeLevel = 0, alarmState = "OFF")
                        updateNotification("BLE 已連線 · 重新驗證配對碼中...")
                        sendPairingPin()
                        broadcastState()
                    }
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

    override fun onCreate() {
        super.onCreate()
        sosCallManager = SosCallManager(this)
        gnssTracker = GnssFusionTracker(this) { snap ->
            gnssSnapshot = snap
        }
        val btMgr = getSystemService(Context.BLUETOOTH_SERVICE) as BluetoothManager
        bluetoothAdapter = btMgr.adapter

        val filter = IntentFilter().apply {
            addAction(BikeBroadcast.ACTION_CANCEL_SOS)
            addAction(BikeBroadcast.ACTION_DISARM_THEFT)
            addAction(BikeBroadcast.ACTION_ARM_THEFT)
            addAction(BikeBroadcast.ACTION_RETRY_PIN)
        }
        ContextCompat.registerReceiver(
            this,
            commandReceiver,
            filter,
            ContextCompat.RECEIVER_NOT_EXPORTED
        )

        startForeground(NOTIF_ID, buildNotification("正在搜尋 ESP32_BikeLight_v26..."))
        gnssTracker.start()
        startBleScan()
        handler.post(syncTicker)
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        gnssTracker.start()
        if (!telemetry.connected && !isScanning) {
            startBleScan()
        }
        return START_STICKY
    }

    override fun onBind(intent: Intent?): IBinder? = null

    @SuppressLint("MissingPermission")
    override fun onDestroy() {
        handler.removeCallbacksAndMessages(null)
        unregisterReceiver(commandReceiver)
        gnssTracker.stop()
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
            .setContentTitle("ESP32 智慧車燈 v2.6.4")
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
                pinVerified = false
                servicesDiscovered = false
                telemetry = BikeTelemetry(connected = true, pinVerified = false)
                updateNotification("BLE 已連線 · 協商 MTU 並驗證配對碼...")
                // v2.6.4: Request 128-byte ATT MTU so full telemetry (including ALM=ARMED) is never truncated at 20 bytes
                val requested = g.requestMtu(128)
                if (!requested) {
                    servicesDiscovered = true
                    g.discoverServices()
                } else {
                    handler.postDelayed({
                        if (!servicesDiscovered && telemetry.connected) {
                            servicesDiscovered = true
                            g.discoverServices()
                        }
                    }, 700L)
                }
                broadcastState()
            } else if (newState == BluetoothProfile.STATE_DISCONNECTED) {
                pinVerified = false
                servicesDiscovered = false
                telemetry = BikeTelemetry(connected = false, pinVerified = false)
                syncChar = null
                cmdChar = null
                updateNotification("BLE 已斷線，等待車燈重連...")
                broadcastState()
                handler.postDelayed({ startBleScan() }, 2500L)
            }
        }

        @SuppressLint("MissingPermission")
        override fun onMtuChanged(g: BluetoothGatt, mtu: Int, status: Int) {
            if (!servicesDiscovered) {
                servicesDiscovered = true
                g.discoverServices()
            }
        }

        @SuppressLint("MissingPermission")
        override fun onServicesDiscovered(g: BluetoothGatt, status: Int) {
            val service = g.getService(BikeBleUuids.SERVICE_UUID) ?: return
            val notifyChar = service.getCharacteristic(BikeBleUuids.CHAR_TELEMETRY)
            syncChar = service.getCharacteristic(BikeBleUuids.CHAR_PHONE_SYNC)
            cmdChar = service.getCharacteristic(BikeBleUuids.CHAR_COMMAND)

            var wroteDescriptor = false
            if (notifyChar != null) {
                g.setCharacteristicNotification(notifyChar, true)
                val desc = notifyChar.getDescriptor(BikeBleUuids.CCCD_UUID)
                if (desc != null) {
                    wroteDescriptor = true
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
            if (!wroteDescriptor) {
                handler.postDelayed({ sendPairingPin() }, 300L)
            }
        }

        override fun onDescriptorWrite(
            g: BluetoothGatt,
            descriptor: BluetoothGattDescriptor,
            status: Int
        ) {
            if (descriptor.uuid == BikeBleUuids.CCCD_UUID) {
                handler.postDelayed({ sendPairingPin() }, 120L)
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

    private fun sendPairingPin() {
        val pin = ContactPrefs.load(this).pairingPin
        writeCommand("PIN=$pin")
    }

    private fun handleTelemetryBytes(bytes: ByteArray) {
        val parsed = BlePacketCodec.parseTelemetry(bytes.decodeToString())
        val wasVerified = pinVerified
        pinVerified = true
        telemetry = parsed.copy(connected = true, pinVerified = true)
        if (!wasVerified) {
            updateNotification("BLE 已連線 · 配對碼已驗證 · 多星系 GNSS 同步中")
        }

        if (parsed.crashSos) {
            handler.post {
                sosCallManager.startIfIdle(
                    lat = gnssSnapshot.lat,
                    lng = gnssSnapshot.lng,
                    speedKmh = gnssSnapshot.speedKmh,
                    tiltDeg = parsed.tiltDeg,
                    satsUsed = gnssSnapshot.satsUsed,
                    accuracyM = gnssSnapshot.accuracyM,
                    constellations = gnssSnapshot.activeConstellations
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
        // Security gate: if BLE pairing PIN is not verified, stay connected only and send zero data
        if (!telemetry.connected || !pinVerified || !hasBleConnectPermission()) return
        // Avoid GATT write collision right after ARM_THEFT / DISARM_THEFT / PIN commands
        if (SystemClock.elapsedRealtime() - lastCmdWriteMs < 800L) return

        val epochSec = System.currentTimeMillis() / 1000L
        val payload = BlePacketCodec.encodePhoneSync(
            epochSec = epochSec,
            speedKmh = gnssSnapshot.speedKmh,
            satCount = gnssSnapshot.satsUsed,
            accuracyM = gnssSnapshot.accuracyM,
            sosAck = pendingSosAck
        )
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
        lastCmdWriteMs = SystemClock.elapsedRealtime()
        val data = cmd.toByteArray(Charsets.UTF_8)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            g.writeCharacteristic(ch, data, BluetoothGattCharacteristic.WRITE_TYPE_DEFAULT)
        } else {
            @Suppress("DEPRECATION")
            ch.writeType = BluetoothGattCharacteristic.WRITE_TYPE_DEFAULT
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
            putExtra(BikeBroadcast.EXTRA_PIN_VERIFIED, pinVerified)
            putExtra(BikeBroadcast.EXTRA_TURN, if (pinVerified) telemetry.turn else "OFF")
            putExtra(BikeBroadcast.EXTRA_BRAKE, if (pinVerified) telemetry.brakeLevel else 0)
            putExtra(BikeBroadcast.EXTRA_TAIL_MODE, telemetry.tailMode)
            putExtra(BikeBroadcast.EXTRA_CRASH_SOS, pinVerified && telemetry.crashSos)
            putExtra(BikeBroadcast.EXTRA_TILT_DEG, telemetry.tiltDeg)
            putExtra(BikeBroadcast.EXTRA_ALARM_STATE, if (pinVerified) telemetry.alarmState else "OFF")
            putExtra(BikeBroadcast.EXTRA_GPS_SPEED, gnssSnapshot.speedKmh)
            putExtra(BikeBroadcast.EXTRA_GNSS_SATS, gnssSnapshot.satsUsed)
            putExtra(BikeBroadcast.EXTRA_GNSS_ACC, gnssSnapshot.accuracyM)
            putExtra(BikeBroadcast.EXTRA_GNSS_CONSTELLATIONS, gnssSnapshot.activeConstellations)
            putExtra(BikeBroadcast.EXTRA_SOS_REMAINING, sosCallManager.remainingSec)
            putExtra(BikeBroadcast.EXTRA_SOS_DISPATCHED, sosCallManager.isDispatched)
            putExtra(BikeBroadcast.EXTRA_LAT, gnssSnapshot.lat)
            putExtra(BikeBroadcast.EXTRA_LNG, gnssSnapshot.lng)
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
