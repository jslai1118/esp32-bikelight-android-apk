package com.smartbike.v26

import android.Manifest
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.graphics.Color
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.provider.Settings
import android.view.View
import android.widget.Button
import android.widget.CheckBox
import android.widget.EditText
import android.widget.RadioButton
import android.widget.TextView
import android.widget.Toast
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import java.util.Locale

class MainActivity : AppCompatActivity() {

    private lateinit var tvAppVersion: TextView
    private lateinit var tvFooterVersion: TextView
    private lateinit var tvBleStatus: TextView
    private lateinit var tvDashLeft: TextView
    private lateinit var tvDashRight: TextView
    private lateinit var tvDashSpeed: TextView
    private lateinit var tvDashGnss: TextView
    private lateinit var tvDashBrake: TextView
    private lateinit var btnCancelSos: Button
    private lateinit var btnDisarmTheft: Button
    private lateinit var btnArmTheft: Button
    private lateinit var btnStartOverlayMaps: Button

    private lateinit var etPairingPin: EditText
    private lateinit var etName: EditText
    private lateinit var etPhone: EditText
    private lateinit var etCountdown: EditText
    private lateinit var cbSms: CheckBox
    private lateinit var rbMapGoogle: RadioButton
    private lateinit var rbMapAmap: RadioButton

    private val handler = Handler(Looper.getMainLooper())
    private var blinkPhase = true
    private var lastConnected = false
    private var lastPinVerified = false
    private var lastTurn = "OFF"
    private var lastBrake = 0
    private var lastAlarmState = "OFF"
    private var lastSpeed = 0f
    private var lastGnssSats = 0
    private var lastGnssAcc = 99f
    private var lastConstellations = "SEARCHING"
    private var lastSosRemain = 0
    private var lastSosDispatched = false

    private val blinkRunnable = object : Runnable {
        override fun run() {
            blinkPhase = !blinkPhase
            renderDashboard()
            handler.postDelayed(this, 400L)
        }
    }

    private val permissionLauncher = registerForActivityResult(
        ActivityResultContracts.RequestMultiplePermissions()
    ) {
        startBleService()
    }

    private val telemetryReceiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            if (intent?.action != BikeBroadcast.ACTION_TELEMETRY) return
            val nextTurn = intent.getStringExtra(BikeBroadcast.EXTRA_TURN) ?: "OFF"
            if (nextTurn != "OFF" && lastTurn == "OFF") {
                blinkPhase = true
            }
            lastConnected = intent.getBooleanExtra(BikeBroadcast.EXTRA_CONNECTED, false)
            lastPinVerified = intent.getBooleanExtra(BikeBroadcast.EXTRA_PIN_VERIFIED, false)
            lastTurn = nextTurn
            lastBrake = intent.getIntExtra(BikeBroadcast.EXTRA_BRAKE, 0)
            lastAlarmState = intent.getStringExtra(BikeBroadcast.EXTRA_ALARM_STATE) ?: "OFF"
            lastSpeed = intent.getFloatExtra(BikeBroadcast.EXTRA_GPS_SPEED, 0f)
            lastGnssSats = intent.getIntExtra(BikeBroadcast.EXTRA_GNSS_SATS, 0)
            lastGnssAcc = intent.getFloatExtra(BikeBroadcast.EXTRA_GNSS_ACC, 99f)
            lastConstellations = intent.getStringExtra(BikeBroadcast.EXTRA_GNSS_CONSTELLATIONS) ?: "SEARCHING"
            lastSosRemain = intent.getIntExtra(BikeBroadcast.EXTRA_SOS_REMAINING, 0)
            lastSosDispatched = intent.getBooleanExtra(BikeBroadcast.EXTRA_SOS_DISPATCHED, false)
            renderDashboard()
        }
    }

    private fun renderDashboard() {
        val verified = lastConnected && lastPinVerified

        tvBleStatus.text = when {
            !lastConnected -> "○ 等待 ESP32_BikeLight_v26 連線"
            !lastPinVerified -> "◐ BLE 已連線（配對碼不符，不傳資料）"
            lastAlarmState != "OFF" -> "● BLE 已連線 · 防盜警戒模式（不斷線）"
            else -> "● BLE 已連線 · 配對碼已驗證"
        }
        tvBleStatus.setTextColor(
            when {
                !lastConnected -> Color.parseColor("#94A3B8")
                !lastPinVerified -> Color.parseColor("#FBBF24")
                lastAlarmState == "ALARM" || lastAlarmState == "GRACE" -> Color.parseColor("#FB7185")
                else -> Color.parseColor("#34D399")
            }
        )

        val leftOn = verified && (lastTurn == "L" || lastTurn == "HAZ") && blinkPhase
        val rightOn = verified && (lastTurn == "R" || lastTurn == "HAZ") && blinkPhase
        tvDashLeft.setBackgroundColor(if (leftOn) Color.parseColor("#F59E0B") else Color.parseColor("#1E293B"))
        tvDashLeft.setTextColor(if (leftOn) Color.parseColor("#0F172A") else Color.parseColor("#64748B"))
        tvDashRight.setBackgroundColor(if (rightOn) Color.parseColor("#F59E0B") else Color.parseColor("#1E293B"))
        tvDashRight.setTextColor(if (rightOn) Color.parseColor("#0F172A") else Color.parseColor("#64748B"))

        tvDashSpeed.text = String.format(Locale.US, "%.1f", lastSpeed)
        tvDashGnss.text = if (lastGnssSats > 0) {
            String.format(
                Locale.US,
                "GNSS 融合 · %d 顆衛星 (±%.1fm) · %s",
                lastGnssSats,
                lastGnssAcc,
                lastConstellations
            )
        } else {
            "多星系 GNSS 搜尋中（GPS/GLO/GAL/BDS/QZSS）"
        }

        tvDashBrake.text = when {
            lastConnected && !lastPinVerified -> "配對碼未通過：僅保持連線，未接收／傳送任何資料"
            lastAlarmState == "ALARM" -> "🚨 防盜警報鳴叫中（BLE 保持連線，可一鍵解除）"
            lastAlarmState == "GRACE" -> "⚠ 偵測車身移動！3 秒緩衝中（可從手機解除）"
            lastAlarmState == "ARMED" -> "🔒 防盜警戒中（BLE 不中斷，隨時可手機解除）"
            lastBrake == 2 -> "ESS 急減速爆閃中！"
            lastBrake == 1 -> "煞車 100% 爆亮中"
            lastTurn == "HAZ" -> "⚠ 雙黃警示燈閃爍中"
            else -> "正常騎乘 · 多星系 GNSS 與時間同步中"
        }
        tvDashBrake.setTextColor(
            when {
                lastConnected && !lastPinVerified -> Color.parseColor("#FBBF24")
                lastAlarmState == "ALARM" || lastAlarmState == "GRACE" || lastBrake > 0 -> Color.parseColor("#FB7185")
                lastAlarmState == "ARMED" || lastTurn == "HAZ" -> Color.parseColor("#FBBF24")
                else -> Color.parseColor("#94A3B8")
            }
        )

        // v2.6.4: Always show BOTH 開啟防盜 and 關閉防盜 controls when verified so disarm is never hidden
        btnArmTheft.isEnabled = verified
        btnDisarmTheft.isEnabled = verified
        if (verified && lastAlarmState != "OFF") {
            btnDisarmTheft.backgroundTintList = android.content.res.ColorStateList.valueOf(
                if (lastAlarmState == "ALARM" || lastAlarmState == "GRACE") {
                    Color.parseColor("#E11D48")
                } else {
                    Color.parseColor("#D97706")
                }
            )
            btnDisarmTheft.text = when (lastAlarmState) {
                "ALARM" -> "🚨 關閉防盜警報"
                "GRACE" -> "⚠ 關閉防盜（動車）"
                else -> "🔓 關閉防盜（警戒中）"
            }
            btnArmTheft.text = "🔒 防盜警戒中"
            btnArmTheft.alpha = 0.65f
            btnDisarmTheft.alpha = 1.0f
        } else {
            btnDisarmTheft.backgroundTintList = android.content.res.ColorStateList.valueOf(
                Color.parseColor("#0F766E")
            )
            btnDisarmTheft.text = "🔓 關閉防盜"
            btnArmTheft.text = "🔒 開啟防盜"
            btnArmTheft.alpha = if (verified) 1.0f else 0.45f
            btnDisarmTheft.alpha = if (verified) 1.0f else 0.45f
        }

        if (lastSosRemain > 0 || lastSosDispatched) {
            btnCancelSos.visibility = View.VISIBLE
            btnCancelSos.text = if (lastSosDispatched) {
                "已撥號緊急聯絡人（點此遠端解除車燈 SOS）"
            } else {
                "偵測摔車！${lastSosRemain} 秒後自動撥號 — 點此取消"
            }
        } else {
            btnCancelSos.visibility = View.GONE
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        tvAppVersion = findViewById(R.id.tvAppVersion)
        tvFooterVersion = findViewById(R.id.tvFooterVersion)
        tvBleStatus = findViewById(R.id.tvBleStatus)
        tvDashLeft = findViewById(R.id.tvDashLeft)
        tvDashRight = findViewById(R.id.tvDashRight)
        tvDashSpeed = findViewById(R.id.tvDashSpeed)
        tvDashGnss = findViewById(R.id.tvDashGnss)
        tvDashBrake = findViewById(R.id.tvDashBrake)
        btnCancelSos = findViewById(R.id.btnCancelSos)
        btnDisarmTheft = findViewById(R.id.btnDisarmTheft)
        btnArmTheft = findViewById(R.id.btnArmTheft)
        btnStartOverlayMaps = findViewById(R.id.btnStartOverlayMaps)

        val pkgInfo = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            packageManager.getPackageInfo(packageName, android.content.pm.PackageManager.PackageInfoFlags.of(0))
        } else {
            @Suppress("DEPRECATION")
            packageManager.getPackageInfo(packageName, 0)
        }
        val vName = pkgInfo.versionName ?: "2.6.4"
        val vCode = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            pkgInfo.longVersionCode
        } else {
            @Suppress("DEPRECATION")
            pkgInfo.versionCode.toLong()
        }
        tvAppVersion.text = "v$vName"
        tvFooterVersion.text = "ESP32 智慧車燈 App v$vName (Build $vCode) · 固定簽章直接覆蓋更新"

        etPairingPin = findViewById(R.id.etPairingPin)
        etName = findViewById(R.id.etContactName)
        etPhone = findViewById(R.id.etContactPhone)
        etCountdown = findViewById(R.id.etCountdownSec)
        cbSms = findViewById(R.id.cbAutoSms)
        rbMapGoogle = findViewById(R.id.rbMapGoogle)
        rbMapAmap = findViewById(R.id.rbMapAmap)

        val saved = ContactPrefs.load(this)
        etPairingPin.setText(saved.pairingPin)
        etName.setText(saved.name)
        etPhone.setText(saved.phone)
        etCountdown.setText(saved.countdownSec.toString())
        cbSms.isChecked = saved.autoSendSms
        if (saved.preferredMapApp == "amap") {
            rbMapAmap.isChecked = true
        } else {
            rbMapGoogle.isChecked = true
        }
        updateLaunchButtonLabel()

        rbMapGoogle.setOnClickListener { updateLaunchButtonLabel() }
        rbMapAmap.setOnClickListener { updateLaunchButtonLabel() }

        findViewById<Button>(R.id.btnSaveContact).setOnClickListener {
            val sec = etCountdown.text.toString().toIntOrNull() ?: 15
            val cleanPin = ContactPrefs.sanitizePin(etPairingPin.text.toString())
            etPairingPin.setText(cleanPin)
            ContactPrefs.save(
                this,
                EmergencyContactConfig(
                    name = etName.text.toString().trim(),
                    phone = etPhone.text.toString().trim(),
                    countdownSec = sec,
                    autoSendSms = cbSms.isChecked,
                    preferredMapApp = if (rbMapAmap.isChecked) "amap" else "google",
                    pairingPin = cleanPin
                )
            )
            updateLaunchButtonLabel()
            sendBroadcast(Intent(BikeBroadcast.ACTION_RETRY_PIN).setPackage(packageName))
            Toast.makeText(this, "已儲存配對碼（$cleanPin）與聯絡人設定", Toast.LENGTH_SHORT).show()
        }

        btnDisarmTheft.setOnClickListener {
            sendBroadcast(Intent(BikeBroadcast.ACTION_DISARM_THEFT).setPackage(packageName))
            Toast.makeText(this, "已傳送 BLE 關閉防盜指令", Toast.LENGTH_SHORT).show()
        }

        btnArmTheft.setOnClickListener {
            sendBroadcast(Intent(BikeBroadcast.ACTION_ARM_THEFT).setPackage(packageName))
            Toast.makeText(this, "已傳送 BLE 開啟防盜指令（BLE 保持連線）", Toast.LENGTH_SHORT).show()
        }

        btnStartOverlayMaps.setOnClickListener {
            if (!Settings.canDrawOverlays(this)) {
                Toast.makeText(this, "請先允許「顯示在其他應用程式上層」權限", Toast.LENGTH_LONG).show()
                startActivity(
                    Intent(
                        Settings.ACTION_MANAGE_OVERLAY_PERMISSION,
                        Uri.parse("package:$packageName")
                    )
                )
                return@setOnClickListener
            }
            startBleService()
            startService(Intent(this, FloatingHudService::class.java))
            val useAmap = rbMapAmap.isChecked
            val targetPkg = if (useAmap) "com.autonavi.minimap" else "com.google.android.apps.maps"
            val mapsIntent = packageManager.getLaunchIntentForPackage(targetPkg)
            if (mapsIntent != null) {
                startActivity(mapsIntent)
            } else {
                val appLabel = if (useAmap) "高德地圖" else "Google Maps"
                Toast.makeText(this, "懸浮儀表已啟動（未偵測到 $appLabel，可手動切換地圖 App）", Toast.LENGTH_LONG).show()
            }
        }

        findViewById<Button>(R.id.btnStopOverlay).setOnClickListener {
            stopService(Intent(this, FloatingHudService::class.java))
            Toast.makeText(this, "已關閉懸浮儀表", Toast.LENGTH_SHORT).show()
        }

        btnCancelSos.setOnClickListener {
            sendBroadcast(Intent(BikeBroadcast.ACTION_CANCEL_SOS).setPackage(packageName))
        }

        requestRuntimePermissions()
    }

    override fun onStart() {
        super.onStart()
        ContextCompat.registerReceiver(
            this,
            telemetryReceiver,
            IntentFilter(BikeBroadcast.ACTION_TELEMETRY),
            ContextCompat.RECEIVER_NOT_EXPORTED
        )
        handler.post(blinkRunnable)
    }

    override fun onStop() {
        super.onStop()
        handler.removeCallbacks(blinkRunnable)
        unregisterReceiver(telemetryReceiver)
    }

    private fun requestRuntimePermissions() {
        val perms = mutableListOf(
            Manifest.permission.ACCESS_FINE_LOCATION,
            Manifest.permission.CALL_PHONE,
            Manifest.permission.SEND_SMS
        )
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            perms.add(Manifest.permission.BLUETOOTH_SCAN)
            perms.add(Manifest.permission.BLUETOOTH_CONNECT)
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            perms.add(Manifest.permission.POST_NOTIFICATIONS)
        }
        permissionLauncher.launch(perms.toTypedArray())
    }

    private fun updateLaunchButtonLabel() {
        btnStartOverlayMaps.text = if (rbMapAmap.isChecked) {
            "啟動懸浮方向燈並開啟高德地圖"
        } else {
            "啟動懸浮方向燈並開啟 Google Maps"
        }
    }

    private fun startBleService() {
        ContextCompat.startForegroundService(this, Intent(this, BleBikeService::class.java))
    }
}
