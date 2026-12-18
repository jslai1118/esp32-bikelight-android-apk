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
import android.media.AudioAttributes
import android.media.AudioManager
import android.media.MediaPlayer
import android.media.RingtoneManager
import android.media.ToneGenerator
import android.os.Build
import android.os.Handler
import android.os.IBinder
import android.os.Looper
import android.os.ParcelUuid
import android.os.SystemClock
import android.os.VibrationEffect
import android.os.Vibrator
import android.os.VibratorManager
import androidx.core.app.NotificationCompat
import androidx.core.content.ContextCompat

class BleBikeService : Service() {
    companion object {
        private const val CHANNEL_ID = "esp32_bike_ble_channel"
        private const val CHANNEL_THEFT_ALARM_ID = "esp32_bike_theft_alarm_v265"
        private const val NOTIF_ID = 2601
        private const val NOTIF_THEFT_ALARM_ID = 2605
        private const val CONNECTION_CHECK_INTERVAL_MS = 30_000L
    }

    private val handler = Handler(Looper.getMainLooper())
    private var bluetoothManager: BluetoothManager? = null
    private var bluetoothAdapter: BluetoothAdapter? = null
    private var gatt: BluetoothGatt? = null
    private var syncChar: BluetoothGattCharacteristic? = null
    private var cmdChar: BluetoothGattCharacteristic? = null

    private lateinit var gnssTracker: GnssFusionTracker
    private lateinit var sosCallManager: SosCallManager
    private lateinit var blackBoxRecorder: BlackBoxRecorder

    private var telemetry = BikeTelemetry()
    private var gnssSnapshot = GnssFusionSnapshot()
    private var isScanning = false
    private var pinVerified = false
    private var servicesDiscovered = false
    private var lastCmdWriteMs = 0L
    private var lastTelemetryRxMs = 0L
    private var lastConnCheckMs = 0L
    private var connHealth = "SCAN_RECONNECT"
    private var pendingSosAck = 0
    private var theftSirenActive = false
    private var theftAlarmTriggeredInEpisode = false
    private var alarmPlayer: MediaPlayer? = null
    private var fallbackToneGen: ToneGenerator? = null
    private var turnToneGen: ToneGenerator? = null
    private var turnBeepActive = false

    private val fallbackAlarmToneRunnable = object : Runnable {
        override fun run() {
            if (!theftSirenActive) return
            try {
                fallbackToneGen?.startTone(ToneGenerator.TONE_CDMA_EMERGENCY_RINGBACK, 450)
            } catch (_: RuntimeException) {
            }
            handler.postDelayed(this, 680L)
        }
    }

    private val turnBeepTicker = object : Runnable {
        override fun run() {
            val shouldBeep = telemetry.connected &&
                pinVerified &&
                (telemetry.turn == "L" || telemetry.turn == "R") &&
                ContactPrefs.load(this@BleBikeService).turnSignalSound &&
                !theftSirenActive &&
                !telemetry.crashSos
            if (!shouldBeep) {
                turnBeepActive = false
                return
            }
            try {
                if (turnToneGen == null) {
                    turnToneGen = ToneGenerator(AudioManager.STREAM_NOTIFICATION, 85)
                }
                turnToneGen?.startTone(ToneGenerator.TONE_PROP_BEEP, 55)
            } catch (_: RuntimeException) {
            }
            handler.postDelayed(this, 800L)
        }
    }

    private fun startTurnSignalBeepIfNeeded() {
        if (turnBeepActive) return
        if (!ContactPrefs.load(this).turnSignalSound || theftSirenActive || telemetry.crashSos) return
        turnBeepActive = true
        handler.removeCallbacks(turnBeepTicker)
        handler.post(turnBeepTicker)
    }

    private fun stopTurnSignalBeep() {
        turnBeepActive = false
        handler.removeCallbacks(turnBeepTicker)
        try {
            turnToneGen?.stopTone()
        } catch (_: RuntimeException) {
        }
    }

    private val commandReceiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            handleControlAction(intent?.action)
        }
    }

    private fun handleControlAction(action: String?) {
        when (action) {
            BikeBroadcast.ACTION_CANCEL_SOS -> {
                sosCallManager.cancel {
                    pendingSosAck = 1
                    if (pinVerified) writeCommand("CANCEL_SOS")
                    broadcastState()
                }
            }
            BikeBroadcast.ACTION_DISARM_THEFT -> {
                stopTheftPhoneAlarm(cancelNotification = true)
                theftAlarmTriggeredInEpisode = false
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
            BikeBroadcast.ACTION_SILENCE_THEFT_ALARM -> {
                stopTheftPhoneAlarm(cancelNotification = false)
                broadcastState()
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
            BikeBroadcast.ACTION_BB_TOGGLE_REC -> {
                val next = !blackBoxRecorder.isRecording()
                blackBoxRecorder.setRecording(next)
                broadcastState()
            }
            BikeBroadcast.ACTION_BB_MARK_LOCK -> {
                blackBoxRecorder.markManualLock(telemetry, gnssSnapshot)
                broadcastState()
            }
            BikeBroadcast.ACTION_BB_CLEAR_UNLOCKED -> {
                blackBoxRecorder.clearUnlocked()
                broadcastState()
            }
            BikeBroadcast.ACTION_CHECK_CONN -> {
                checkConnectionHealth(manual = true)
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

    private val connectionWatchdogRunnable = object : Runnable {
        override fun run() {
            checkConnectionHealth(manual = false)
            handler.postDelayed(this, CONNECTION_CHECK_INTERVAL_MS)
        }
    }

    @SuppressLint("MissingPermission")
    private fun checkConnectionHealth(manual: Boolean) {
        val nowElapsed = SystemClock.elapsedRealtime()
        lastConnCheckMs = System.currentTimeMillis()
        val activeGatt = gatt
        val deviceState = if (activeGatt != null && hasBleConnectPermission()) {
            try {
                bluetoothManager?.getConnectionState(activeGatt.device, BluetoothProfile.GATT)
                    ?: BluetoothProfile.STATE_DISCONNECTED
            } catch (_: Exception) {
                BluetoothProfile.STATE_DISCONNECTED
            }
        } else {
            BluetoothProfile.STATE_DISCONNECTED
        }

        if (!telemetry.connected || activeGatt == null || deviceState != BluetoothProfile.STATE_CONNECTED) {
            connHealth = "SCAN_RECONNECT"
            pinVerified = false
            servicesDiscovered = false
            telemetry = BikeTelemetry(connected = false, pinVerified = false)
            syncChar = null
            cmdChar = null
            try {
                activeGatt?.disconnect()
                activeGatt?.close()
            } catch (_: Exception) {
            }
            gatt = null
            stopBleScan()
            startBleScan()
            updateNotification(if (manual) "手動巡檢：重新搜尋 ESP32 車燈..." else "每 30 秒巡檢：未連線，自動重掃車燈...")
            broadcastState()
            return
        }

        val silentMs = if (lastTelemetryRxMs > 0L) nowElapsed - lastTelemetryRxMs else 0L
        if (pinVerified && lastTelemetryRxMs > 0L && silentMs >= CONNECTION_CHECK_INTERVAL_MS) {
            connHealth = "STALE_RECONNECT"
            pinVerified = false
            servicesDiscovered = false
            telemetry = BikeTelemetry(connected = false, pinVerified = false)
            syncChar = null
            cmdChar = null
            try {
                activeGatt.disconnect()
                activeGatt.close()
            } catch (_: Exception) {
            }
            gatt = null
            stopBleScan()
            updateNotification("每 30 秒巡檢：遙測逾時，自動重連車燈...")
            broadcastState()
            handler.postDelayed({ startBleScan() }, 600L)
            return
        }

        if (!pinVerified) {
            connHealth = "PIN_RETRY"
            sendPairingPin()
            updateNotification("每 30 秒巡檢：重送配對碼驗證...")
            broadcastState()
            return
        }

        connHealth = "OK"
        broadcastState()
    }

    override fun onCreate() {
        super.onCreate()
        sosCallManager = SosCallManager(this)
        blackBoxRecorder = BlackBoxRecorder(this)
        gnssTracker = GnssFusionTracker(this) { snap ->
            gnssSnapshot = snap
        }
        val btMgr = getSystemService(Context.BLUETOOTH_SERVICE) as BluetoothManager
        bluetoothManager = btMgr
        bluetoothAdapter = btMgr.adapter

        val filter = IntentFilter().apply {
            addAction(BikeBroadcast.ACTION_CANCEL_SOS)
            addAction(BikeBroadcast.ACTION_DISARM_THEFT)
            addAction(BikeBroadcast.ACTION_ARM_THEFT)
            addAction(BikeBroadcast.ACTION_SILENCE_THEFT_ALARM)
            addAction(BikeBroadcast.ACTION_RETRY_PIN)
            addAction(BikeBroadcast.ACTION_BB_TOGGLE_REC)
            addAction(BikeBroadcast.ACTION_BB_MARK_LOCK)
            addAction(BikeBroadcast.ACTION_BB_CLEAR_UNLOCKED)
            addAction(BikeBroadcast.ACTION_CHECK_CONN)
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
        handler.postDelayed(connectionWatchdogRunnable, CONNECTION_CHECK_INTERVAL_MS)
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        val action = intent?.action
        if (action == BikeBroadcast.ACTION_DISARM_THEFT || action == BikeBroadcast.ACTION_SILENCE_THEFT_ALARM) {
            handleControlAction(action)
            return START_STICKY
        }
        gnssTracker.start()
        if (!telemetry.connected && !isScanning) {
            startBleScan()
        }
        return START_STICKY
    }

    override fun onBind(intent: Intent?): IBinder? = null

    @SuppressLint("MissingPermission")
    override fun onDestroy() {
        stopTurnSignalBeep()
        try {
            turnToneGen?.release()
        } catch (_: RuntimeException) {
        }
        turnToneGen = null
        stopTheftPhoneAlarm(cancelNotification = true)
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
            .setContentTitle("ESP32 智慧車燈 v2.6.6")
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

    private fun startTheftPhoneAlarm() {
        if (theftSirenActive) return
        val cfg = ContactPrefs.load(this)
        if (!cfg.theftPhoneAlarm) return

        theftSirenActive = true
        postTheftAlarmNotification()

        // 1. Play custom bundled MP3 alarm (res/raw/theft_alarm_custom.mp3) on STREAM_ALARM, falling back to system alarm
        try {
            alarmPlayer?.release()
            val customResId = resources.getIdentifier("theft_alarm_custom", "raw", packageName)
            if (customResId != 0) {
                alarmPlayer = MediaPlayer().apply {
                    setAudioAttributes(
                        AudioAttributes.Builder()
                            .setUsage(AudioAttributes.USAGE_ALARM)
                            .setContentType(AudioAttributes.CONTENT_TYPE_MUSIC)
                            .build()
                    )
                    resources.openRawResourceFd(customResId).use { afd ->
                        setDataSource(afd.fileDescriptor, afd.startOffset, afd.length)
                    }
                    isLooping = true
                    prepare()
                    start()
                }
            } else {
                val alarmUri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_ALARM)
                    ?: RingtoneManager.getDefaultUri(RingtoneManager.TYPE_RINGTONE)
                if (alarmUri != null) {
                    alarmPlayer = MediaPlayer().apply {
                        setAudioAttributes(
                            AudioAttributes.Builder()
                                .setUsage(AudioAttributes.USAGE_ALARM)
                                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                                .build()
                        )
                        setDataSource(this@BleBikeService, alarmUri)
                        isLooping = true
                        prepare()
                        start()
                    }
                } else {
                    startFallbackAlarmTone()
                }
            }
        } catch (_: Exception) {
            startFallbackAlarmTone()
        }

        // 2. Strong repeating vibration alert
        try {
            val pattern = longArrayOf(0, 450, 220, 450, 220, 650)
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                val vm = getSystemService(VibratorManager::class.java)
                vm?.defaultVibrator?.vibrate(VibrationEffect.createWaveform(pattern, 0))
            } else {
                @Suppress("DEPRECATION")
                val vib = getSystemService(Context.VIBRATOR_SERVICE) as? Vibrator
                vib?.vibrate(VibrationEffect.createWaveform(pattern, 0))
            }
        } catch (_: Exception) {
        }
    }

    private fun startFallbackAlarmTone() {
        try {
            fallbackToneGen?.release()
            fallbackToneGen = ToneGenerator(AudioManager.STREAM_ALARM, 100)
            handler.removeCallbacks(fallbackAlarmToneRunnable)
            handler.post(fallbackAlarmToneRunnable)
        } catch (_: Exception) {
        }
    }

    private fun stopTheftPhoneAlarm(cancelNotification: Boolean) {
        theftSirenActive = false
        handler.removeCallbacks(fallbackAlarmToneRunnable)
        try {
            alarmPlayer?.stop()
            alarmPlayer?.release()
        } catch (_: Exception) {
        }
        alarmPlayer = null
        try {
            fallbackToneGen?.stopTone()
            fallbackToneGen?.release()
        } catch (_: Exception) {
        }
        fallbackToneGen = null
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                getSystemService(VibratorManager::class.java)?.defaultVibrator?.cancel()
            } else {
                @Suppress("DEPRECATION")
                (getSystemService(Context.VIBRATOR_SERVICE) as? Vibrator)?.cancel()
            }
        } catch (_: Exception) {
        }
        if (cancelNotification) {
            getSystemService(NotificationManager::class.java).cancel(NOTIF_THEFT_ALARM_ID)
        }
    }

    private fun postTheftAlarmNotification() {
        val manager = getSystemService(NotificationManager::class.java)
        val alarmChannel = NotificationChannel(
            CHANNEL_THEFT_ALARM_ID,
            "單車防盜緊急警報",
            NotificationManager.IMPORTANCE_HIGH
        ).apply {
            description = "偵測到單車被移動觸發防盜警報時立即推播通知並響起警報聲"
            enableVibration(true)
            vibrationPattern = longArrayOf(0, 400, 200, 400)
            setSound(null, null) // Siren sound is managed continuously by MediaPlayer on USAGE_ALARM
        }
        manager.createNotificationChannel(alarmChannel)

        val openIntent = PendingIntent.getActivity(
            this,
            2605,
            Intent(this, MainActivity::class.java).apply {
                addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP or Intent.FLAG_ACTIVITY_CLEAR_TOP)
            },
            PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
        )
        val disarmPending = PendingIntent.getService(
            this,
            2606,
            Intent(this, BleBikeService::class.java).setAction(BikeBroadcast.ACTION_DISARM_THEFT),
            PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
        )
        val silencePending = PendingIntent.getService(
            this,
            2607,
            Intent(this, BleBikeService::class.java).setAction(BikeBroadcast.ACTION_SILENCE_THEFT_ALARM),
            PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
        )

        val notif = NotificationCompat.Builder(this, CHANNEL_THEFT_ALARM_ID)
            .setContentTitle("🚨 單車防盜警報觸發！")
            .setContentText("偵測到車身被移動！車燈與手機警報聲響起中，點此開啟或直接解除防盜。")
            .setSmallIcon(android.R.drawable.ic_dialog_alert)
            .setPriority(NotificationCompat.PRIORITY_MAX)
            .setCategory(NotificationCompat.CATEGORY_ALARM)
            .setContentIntent(openIntent)
            .setOngoing(true)
            .addAction(android.R.drawable.ic_lock_idle_lock, "🔓 關閉防盜", disarmPending)
            .addAction(android.R.drawable.ic_lock_silent_mode, "🔇 靜音警報", silencePending)
            .build()
        manager.notify(NOTIF_THEFT_ALARM_ID, notif)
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
                lastTelemetryRxMs = SystemClock.elapsedRealtime()
                connHealth = "PIN_RETRY"
                telemetry = BikeTelemetry(connected = true, pinVerified = false)
                updateNotification("BLE 已連線 · 協商 MTU 並驗證配對碼...")
                // v2.6.4+: Request 128-byte ATT MTU so full telemetry (including ALM=ARMED) is never truncated at 20 bytes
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
                connHealth = "SCAN_RECONNECT"
                telemetry = BikeTelemetry(connected = false, pinVerified = false)
                syncChar = null
                cmdChar = null
                handler.post { stopTurnSignalBeep() }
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
        lastTelemetryRxMs = SystemClock.elapsedRealtime()
        connHealth = "OK"
        telemetry = parsed.copy(connected = true, pinVerified = true)
        if (!wasVerified) {
            updateNotification("BLE 已連線 · 配對碼已驗證 · 每 30 秒連線巡檢中")
        }

        if (parsed.alarmState == "ALARM") {
            if (!theftAlarmTriggeredInEpisode) {
                theftAlarmTriggeredInEpisode = true
                handler.post { startTheftPhoneAlarm() }
            }
        } else {
            theftAlarmTriggeredInEpisode = false
            if (parsed.alarmState == "OFF" && theftSirenActive) {
                handler.post { stopTheftPhoneAlarm(cancelNotification = true) }
            }
        }

        if ((parsed.turn == "L" || parsed.turn == "R") && parsed.alarmState == "OFF" && !parsed.crashSos) {
            handler.post { startTurnSignalBeepIfNeeded() }
        } else if (turnBeepActive) {
            handler.post { stopTurnSignalBeep() }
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
        blackBoxRecorder.recordSample(telemetry, gnssSnapshot)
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
            putExtra(BikeBroadcast.EXTRA_THEFT_SIREN_ACTIVE, theftSirenActive)
            putExtra(BikeBroadcast.EXTRA_GPS_SPEED, gnssSnapshot.speedKmh)
            putExtra(BikeBroadcast.EXTRA_GNSS_SATS, gnssSnapshot.satsUsed)
            putExtra(BikeBroadcast.EXTRA_GNSS_ACC, gnssSnapshot.accuracyM)
            putExtra(BikeBroadcast.EXTRA_GNSS_CONSTELLATIONS, gnssSnapshot.activeConstellations)
            putExtra(BikeBroadcast.EXTRA_SOS_REMAINING, sosCallManager.remainingSec)
            putExtra(BikeBroadcast.EXTRA_SOS_DISPATCHED, sosCallManager.isDispatched)
            putExtra(BikeBroadcast.EXTRA_LAT, gnssSnapshot.lat)
            putExtra(BikeBroadcast.EXTRA_LNG, gnssSnapshot.lng)
            putExtra(BikeBroadcast.EXTRA_BB_RECORDING, blackBoxRecorder.isRecording())
            putExtra(BikeBroadcast.EXTRA_CONN_HEALTH, connHealth)
            putExtra(BikeBroadcast.EXTRA_LAST_CONN_CHECK_MS, lastConnCheckMs)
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
