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
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.RadioButton
import android.widget.ScrollView
import android.widget.TextView
import android.widget.Toast
import androidx.activity.OnBackPressedCallback
import androidx.activity.result.contract.ActivityResultContracts
import androidx.appcompat.app.AlertDialog
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

class MainActivity : AppCompatActivity() {

    private lateinit var tvAppVersion: TextView
    private lateinit var tvPageTitle: TextView
    private lateinit var tvFooterVersion: TextView
    private lateinit var btnOpenDrawer: Button
    private lateinit var btnCloseDrawer: Button
    private lateinit var drawerScrim: View
    private lateinit var navDrawerPanel: LinearLayout
    private lateinit var tvDrawerBleStatus: TextView
    private lateinit var tvDrawerConnCheck: TextView
    private lateinit var btnDrawerCheckConn: Button
    private lateinit var navItemDashboard: Button
    private lateinit var navItemBlackBox: Button
    private lateinit var navItemSettings: Button
    private lateinit var btnDrawerLaunchMaps: Button
    private lateinit var panelDashboard: LinearLayout
    private lateinit var scrollBlackBox: ScrollView
    private lateinit var scrollSettings: ScrollView
    private lateinit var tvDashBlackBoxBadge: TextView

    // Black Box Views
    private lateinit var blackBoxRecorder: BlackBoxRecorder
    private lateinit var tvBlackBoxStats: TextView
    private lateinit var tvBlackBoxLog: TextView
    private lateinit var btnBlackBoxToggleRec: Button
    private lateinit var btnBlackBoxMarkLock: Button
    private lateinit var btnBlackBoxExport: Button
    private lateinit var btnBlackBoxClear: Button

    // Dashboard Views
    private lateinit var tvBleStatus: TextView
    private lateinit var layoutTheftAlertBanner: LinearLayout
    private lateinit var tvTheftAlertMsg: TextView
    private lateinit var btnSilenceTheftAlarm: Button
    private lateinit var tvDashLeft: TextView
    private lateinit var tvDashRight: TextView
    private lateinit var tvDashSpeed: TextView
    private lateinit var tvDashGnss: TextView
    private lateinit var tvDashBrake: TextView
    private lateinit var btnCancelSos: Button
    private lateinit var btnDisarmTheft: Button
    private lateinit var btnArmTheft: Button
    private lateinit var btnStartOverlayMaps: Button
    private lateinit var tvSettingsSummary: TextView
    private lateinit var btnQuickOpenSettings: Button

    // In-App Full-Screen SOS Overlay Views
    private lateinit var sosFullscreenOverlay: FrameLayout
    private lateinit var tvSosFullTitle: TextView
    private lateinit var tvSosFullCountdown: TextView
    private lateinit var tvSosFullDetail: TextView
    private lateinit var btnSosFullCancel: Button
    private var sosPopupDialog: AlertDialog? = null

    // Dedicated In-App Settings Views
    private lateinit var etPairingPin: EditText
    private lateinit var etName: EditText
    private lateinit var etPhone: EditText
    private lateinit var etCountdown: EditText
    private lateinit var cbSms: CheckBox
    private lateinit var cbTheftPhoneAlarm: CheckBox
    private lateinit var cbTurnSignalSound: CheckBox
    private lateinit var rbNavGoogle: RadioButton
    private lateinit var rbNavAmap: RadioButton
    private lateinit var rbSmsGoogle: RadioButton
    private lateinit var rbSmsAmap: RadioButton
    private lateinit var rbSosFullscreen: RadioButton
    private lateinit var rbSosPopup: RadioButton

    private val handler = Handler(Looper.getMainLooper())
    private var activeTab = "dashboard"
    private var drawerOpen = false
    private var blinkPhase = true
    private var lastConnected = false
    private var lastPinVerified = false
    private var lastTurn = "OFF"
    private var lastBrake = 0
    private var lastAlarmState = "OFF"
    private var lastTheftSirenActive = false
    private var lastSpeed = 0f
    private var lastGnssSats = 0
    private var lastGnssAcc = 99f
    private var lastConstellations = "SEARCHING"
    private var lastSosRemain = 0
    private var lastSosDispatched = false
    private var lastTiltDeg = 0
    private var lastConnHealth = "SCAN_RECONNECT"
    private var lastConnCheckMs = 0L
    private val checkTimeFmt = SimpleDateFormat("HH:mm:ss", Locale.getDefault())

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
            lastTheftSirenActive = intent.getBooleanExtra(BikeBroadcast.EXTRA_THEFT_SIREN_ACTIVE, false)
            lastSpeed = intent.getFloatExtra(BikeBroadcast.EXTRA_GPS_SPEED, 0f)
            lastGnssSats = intent.getIntExtra(BikeBroadcast.EXTRA_GNSS_SATS, 0)
            lastGnssAcc = intent.getFloatExtra(BikeBroadcast.EXTRA_GNSS_ACC, 99f)
            lastConstellations = intent.getStringExtra(BikeBroadcast.EXTRA_GNSS_CONSTELLATIONS) ?: "SEARCHING"
            lastSosRemain = intent.getIntExtra(BikeBroadcast.EXTRA_SOS_REMAINING, 0)
            lastSosDispatched = intent.getBooleanExtra(BikeBroadcast.EXTRA_SOS_DISPATCHED, false)
            lastTiltDeg = intent.getIntExtra(BikeBroadcast.EXTRA_TILT_DEG, 0)
            lastConnHealth = intent.getStringExtra(BikeBroadcast.EXTRA_CONN_HEALTH) ?: "SCAN_RECONNECT"
            lastConnCheckMs = intent.getLongExtra(BikeBroadcast.EXTRA_LAST_CONN_CHECK_MS, 0L)
            renderDashboard()
            if (activeTab == "blackbox") {
                renderBlackBoxTab()
            }
        }
    }

    private fun openDrawer() {
        if (drawerOpen) return
        drawerOpen = true
        val drawerWidth = if (navDrawerPanel.width > 0) navDrawerPanel.width.toFloat() else 268f * resources.displayMetrics.density
        drawerScrim.visibility = View.VISIBLE
        drawerScrim.alpha = 0f
        drawerScrim.animate().alpha(1f).setDuration(200L).start()
        navDrawerPanel.visibility = View.VISIBLE
        navDrawerPanel.translationX = -drawerWidth
        navDrawerPanel.animate().translationX(0f).setDuration(220L).start()
    }

    private fun closeDrawer() {
        if (!drawerOpen) return
        drawerOpen = false
        val drawerWidth = if (navDrawerPanel.width > 0) navDrawerPanel.width.toFloat() else 268f * resources.displayMetrics.density
        drawerScrim.animate().alpha(0f).setDuration(180L).withEndAction {
            drawerScrim.visibility = View.GONE
        }.start()
        navDrawerPanel.animate().translationX(-drawerWidth).setDuration(200L).withEndAction {
            navDrawerPanel.visibility = View.GONE
        }.start()
    }

    private fun switchTab(tab: String) {
        activeTab = tab
        val isDash = tab == "dashboard"
        val isBlackBox = tab == "blackbox"
        val isSettings = tab == "settings"
        panelDashboard.visibility = if (isDash) View.VISIBLE else View.GONE
        scrollBlackBox.visibility = if (isBlackBox) View.VISIBLE else View.GONE
        scrollSettings.visibility = if (isSettings) View.VISIBLE else View.GONE
        tvPageTitle.text = when (tab) {
            "blackbox" -> "📼 自行車黑匣子"
            "settings" -> "⚙️ 應用設定"
            else -> "🚲 單車儀表"
        }
        navItemDashboard.backgroundTintList = android.content.res.ColorStateList.valueOf(
            Color.parseColor(if (isDash) "#2563EB" else "#1E293B")
        )
        navItemBlackBox.backgroundTintList = android.content.res.ColorStateList.valueOf(
            Color.parseColor(if (isBlackBox) "#2563EB" else "#1E293B")
        )
        navItemSettings.backgroundTintList = android.content.res.ColorStateList.valueOf(
            Color.parseColor(if (isSettings) "#2563EB" else "#1E293B")
        )
        if (isBlackBox) {
            renderBlackBoxTab()
        }
        closeDrawer()
    }

    private fun renderBlackBoxTab() {
        val rec = blackBoxRecorder.isRecording()
        tvBlackBoxStats.text = blackBoxRecorder.getStatsSummary()
        tvBlackBoxLog.text = blackBoxRecorder.getRecentFormatted(30)
        btnBlackBoxToggleRec.text = if (rec) "⏸ 暫停黑匣子錄製" else "● 開始黑匣子錄製"
        btnBlackBoxToggleRec.backgroundTintList = android.content.res.ColorStateList.valueOf(
            Color.parseColor(if (rec) "#334155" else "#E11D48")
        )
    }

    private fun renderDashboard() {
        val verified = lastConnected && lastPinVerified

        val bleLabel = when {
            !lastConnected -> "○ 等待 ESP32_BikeLight_v26 連線"
            !lastPinVerified -> "◐ BLE 已連線（配對碼不符）"
            lastAlarmState != "OFF" -> "● BLE 已連線 · 防盜警戒模式"
            else -> "● BLE 已連線 · 每 30 秒自動巡檢"
        }
        tvBleStatus.text = bleLabel
        tvDrawerBleStatus.text = bleLabel
        val healthLabel = when (lastConnHealth) {
            "OK" -> "連線正常"
            "PIN_RETRY" -> "重送配對碼"
            "STALE_RECONNECT" -> "逾時自動重連"
            else -> "重新掃描車燈"
        }
        val checkStamp = if (lastConnCheckMs > 0L) checkTimeFmt.format(Date(lastConnCheckMs)) else "待命中"
        tvDrawerConnCheck.text = "每 30 秒巡檢：$healthLabel ($checkStamp)"
        tvDashBlackBoxBadge.text = if (blackBoxRecorder.isRecording()) "● REC 黑匣子" else "○ REC 暫停"
        tvBleStatus.setTextColor(
            when {
                !lastConnected -> Color.parseColor("#94A3B8")
                !lastPinVerified -> Color.parseColor("#FBBF24")
                lastAlarmState == "ALARM" || lastAlarmState == "GRACE" -> Color.parseColor("#FB7185")
                else -> Color.parseColor("#34D399")
            }
        )

        if (verified && (lastAlarmState == "ALARM" || lastTheftSirenActive)) {
            layoutTheftAlertBanner.visibility = View.VISIBLE
            tvTheftAlertMsg.text = if (lastTheftSirenActive) {
                "🚨 防盜警報觸發！手機通知與警報聲響起中"
            } else {
                "🚨 車身防盜警報鳴叫中（手機警報已靜音）"
            }
            btnSilenceTheftAlarm.visibility = if (lastTheftSirenActive) View.VISIBLE else View.GONE
        } else {
            layoutTheftAlertBanner.visibility = View.GONE
        }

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
            lastAlarmState == "ALARM" -> "🚨 防盜警報鳴叫中（手機通知＋警報聲已啟動）"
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

        renderSosPresentation()
    }

    private fun renderSosPresentation() {
        val sosActive = lastSosRemain > 0 || lastSosDispatched
        if (!sosActive) {
            btnCancelSos.visibility = View.GONE
            sosFullscreenOverlay.visibility = View.GONE
            sosPopupDialog?.dismiss()
            sosPopupDialog = null
            return
        }

        val cfg = ContactPrefs.load(this)
        btnCancelSos.visibility = View.VISIBLE
        btnCancelSos.text = if (lastSosDispatched) {
            "已撥號緊急聯絡人（點此遠端解除車燈 SOS）"
        } else {
            "偵測摔車！${lastSosRemain} 秒後自動撥號 — 點此取消"
        }

        val smsMapLabel = if (cfg.smsMapApp == "amap") "高德地圖" else "Google Maps"
        val detailMsg = String.format(
            Locale.US,
            "聯絡人：%s (%s)\n傾角 %d° · 時速 %.1f km/h · 定位簡訊：%s",
            cfg.name,
            cfg.phone,
            lastTiltDeg,
            lastSpeed,
            smsMapLabel
        )

        if (cfg.sosDisplayMode == "popup") {
            sosFullscreenOverlay.visibility = View.GONE
            val popupBody = if (lastSosDispatched) {
                "已自動撥號並發送定位簡訊！\n\n$detailMsg"
            } else {
                "偵測到單車摔車倒地，將於 ${lastSosRemain} 秒後自動求救！\n\n$detailMsg"
            }
            val dlg = sosPopupDialog
            if (dlg == null || !dlg.isShowing) {
                sosPopupDialog = AlertDialog.Builder(this)
                    .setTitle("🆘 摔車 SOS 緊急求救")
                    .setMessage(popupBody)
                    .setCancelable(false)
                    .setPositiveButton("我沒事，取消 SOS") { _, _ ->
                        sendBroadcast(Intent(BikeBroadcast.ACTION_CANCEL_SOS).setPackage(packageName))
                    }
                    .show()
            } else {
                dlg.setMessage(popupBody)
            }
        } else {
            // Default v2.6.5 in-app mode: Full-Screen SOS Takeover
            sosPopupDialog?.dismiss()
            sosPopupDialog = null
            sosFullscreenOverlay.visibility = View.VISIBLE
            tvSosFullTitle.text = if (lastSosDispatched) {
                "已自動撥打緊急聯絡人並送出定位簡訊"
            } else {
                "偵測到摔車倒地！即將自動求救"
            }
            tvSosFullCountdown.text = if (lastSosDispatched) "已通報" else "${lastSosRemain}s"
            tvSosFullDetail.text = detailMsg
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        tvAppVersion = findViewById(R.id.tvAppVersion)
        tvPageTitle = findViewById(R.id.tvPageTitle)
        tvFooterVersion = findViewById(R.id.tvFooterVersion)
        btnOpenDrawer = findViewById(R.id.btnOpenDrawer)
        btnCloseDrawer = findViewById(R.id.btnCloseDrawer)
        drawerScrim = findViewById(R.id.drawerScrim)
        navDrawerPanel = findViewById(R.id.navDrawerPanel)
        tvDrawerBleStatus = findViewById(R.id.tvDrawerBleStatus)
        tvDrawerConnCheck = findViewById(R.id.tvDrawerConnCheck)
        btnDrawerCheckConn = findViewById(R.id.btnDrawerCheckConn)
        navItemDashboard = findViewById(R.id.navItemDashboard)
        navItemBlackBox = findViewById(R.id.navItemBlackBox)
        navItemSettings = findViewById(R.id.navItemSettings)
        btnDrawerLaunchMaps = findViewById(R.id.btnDrawerLaunchMaps)
        panelDashboard = findViewById(R.id.panelDashboard)
        scrollBlackBox = findViewById(R.id.scrollBlackBox)
        scrollSettings = findViewById(R.id.scrollSettings)
        tvDashBlackBoxBadge = findViewById(R.id.tvDashBlackBoxBadge)

        blackBoxRecorder = BlackBoxRecorder(this)
        tvBlackBoxStats = findViewById(R.id.tvBlackBoxStats)
        tvBlackBoxLog = findViewById(R.id.tvBlackBoxLog)
        btnBlackBoxToggleRec = findViewById(R.id.btnBlackBoxToggleRec)
        btnBlackBoxMarkLock = findViewById(R.id.btnBlackBoxMarkLock)
        btnBlackBoxExport = findViewById(R.id.btnBlackBoxExport)
        btnBlackBoxClear = findViewById(R.id.btnBlackBoxClear)

        tvBleStatus = findViewById(R.id.tvBleStatus)
        layoutTheftAlertBanner = findViewById(R.id.layoutTheftAlertBanner)
        tvTheftAlertMsg = findViewById(R.id.tvTheftAlertMsg)
        btnSilenceTheftAlarm = findViewById(R.id.btnSilenceTheftAlarm)
        tvDashLeft = findViewById(R.id.tvDashLeft)
        tvDashRight = findViewById(R.id.tvDashRight)
        tvDashSpeed = findViewById(R.id.tvDashSpeed)
        tvDashGnss = findViewById(R.id.tvDashGnss)
        tvDashBrake = findViewById(R.id.tvDashBrake)
        btnCancelSos = findViewById(R.id.btnCancelSos)
        btnDisarmTheft = findViewById(R.id.btnDisarmTheft)
        btnArmTheft = findViewById(R.id.btnArmTheft)
        btnStartOverlayMaps = findViewById(R.id.btnStartOverlayMaps)
        tvSettingsSummary = findViewById(R.id.tvSettingsSummary)
        btnQuickOpenSettings = findViewById(R.id.btnQuickOpenSettings)

        sosFullscreenOverlay = findViewById(R.id.sosFullscreenOverlay)
        tvSosFullTitle = findViewById(R.id.tvSosFullTitle)
        tvSosFullCountdown = findViewById(R.id.tvSosFullCountdown)
        tvSosFullDetail = findViewById(R.id.tvSosFullDetail)
        btnSosFullCancel = findViewById(R.id.btnSosFullCancel)

        val pkgInfo = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            packageManager.getPackageInfo(packageName, android.content.pm.PackageManager.PackageInfoFlags.of(0))
        } else {
            @Suppress("DEPRECATION")
            packageManager.getPackageInfo(packageName, 0)
        }
        val vName = pkgInfo.versionName ?: "2.6.6"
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
        cbTheftPhoneAlarm = findViewById(R.id.cbTheftPhoneAlarm)
        cbTurnSignalSound = findViewById(R.id.cbTurnSignalSound)
        rbNavGoogle = findViewById(R.id.rbNavGoogle)
        rbNavAmap = findViewById(R.id.rbNavAmap)
        rbSmsGoogle = findViewById(R.id.rbSmsGoogle)
        rbSmsAmap = findViewById(R.id.rbSmsAmap)
        rbSosFullscreen = findViewById(R.id.rbSosFullscreen)
        rbSosPopup = findViewById(R.id.rbSosPopup)

        loadSettingsIntoForm()
        switchTab("dashboard")

        btnOpenDrawer.setOnClickListener { openDrawer() }
        btnCloseDrawer.setOnClickListener { closeDrawer() }
        drawerScrim.setOnClickListener { closeDrawer() }
        navItemDashboard.setOnClickListener { switchTab("dashboard") }
        navItemBlackBox.setOnClickListener { switchTab("blackbox") }
        navItemSettings.setOnClickListener { switchTab("settings") }
        tvDashBlackBoxBadge.setOnClickListener { switchTab("blackbox") }
        btnQuickOpenSettings.setOnClickListener { switchTab("settings") }
        btnDrawerLaunchMaps.setOnClickListener {
            closeDrawer()
            btnStartOverlayMaps.performClick()
        }
        btnDrawerCheckConn.setOnClickListener {
            sendBroadcast(Intent(BikeBroadcast.ACTION_CHECK_CONN).setPackage(packageName))
            Toast.makeText(this, "已立即執行 BLE 連線巡檢", Toast.LENGTH_SHORT).show()
        }
        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                if (drawerOpen) {
                    closeDrawer()
                } else {
                    isEnabled = false
                    onBackPressedDispatcher.onBackPressed()
                }
            }
        })

        btnBlackBoxToggleRec.setOnClickListener {
            sendBroadcast(Intent(BikeBroadcast.ACTION_BB_TOGGLE_REC).setPackage(packageName))
            val next = !blackBoxRecorder.isRecording()
            blackBoxRecorder.setRecording(next)
            renderBlackBoxTab()
            Toast.makeText(this, if (next) "黑匣子已開始錄製" else "黑匣子已暫停", Toast.LENGTH_SHORT).show()
        }
        btnBlackBoxMarkLock.setOnClickListener {
            sendBroadcast(Intent(BikeBroadcast.ACTION_BB_MARK_LOCK).setPackage(packageName))
            handler.postDelayed({ renderBlackBoxTab() }, 150L)
            Toast.makeText(this, "已手動鎖檔目前行車數據", Toast.LENGTH_SHORT).show()
        }
        btnBlackBoxExport.setOnClickListener {
            val fileName = blackBoxRecorder.exportAndShareCsv(this)
            Toast.makeText(this, "已匯出黑匣子報表：$fileName", Toast.LENGTH_LONG).show()
        }
        btnBlackBoxClear.setOnClickListener {
            sendBroadcast(Intent(BikeBroadcast.ACTION_BB_CLEAR_UNLOCKED).setPackage(packageName))
            blackBoxRecorder.clearUnlocked()
            renderBlackBoxTab()
            Toast.makeText(this, "已清除未鎖定紀錄（事故鎖檔已保留）", Toast.LENGTH_SHORT).show()
        }

        rbNavGoogle.setOnClickListener { updateLaunchButtonLabel() }
        rbNavAmap.setOnClickListener { updateLaunchButtonLabel() }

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
                    navMapApp = if (rbNavAmap.isChecked) "amap" else "google",
                    smsMapApp = if (rbSmsAmap.isChecked) "amap" else "google",
                    sosDisplayMode = if (rbSosPopup.isChecked) "popup" else "fullscreen",
                    theftPhoneAlarm = cbTheftPhoneAlarm.isChecked,
                    turnSignalSound = cbTurnSignalSound.isChecked,
                    pairingPin = cleanPin
                )
            )
            updateLaunchButtonLabel()
            updateSettingsSummary()
            sendBroadcast(Intent(BikeBroadcast.ACTION_RETRY_PIN).setPackage(packageName))
            Toast.makeText(this, "已儲存應用設定（配對碼 $cleanPin）", Toast.LENGTH_SHORT).show()
            switchTab("dashboard")
        }

        btnSilenceTheftAlarm.setOnClickListener {
            sendBroadcast(Intent(BikeBroadcast.ACTION_SILENCE_THEFT_ALARM).setPackage(packageName))
            Toast.makeText(this, "已靜音手機警報聲", Toast.LENGTH_SHORT).show()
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
            val savedCfg = ContactPrefs.load(this)
            val useAmap = savedCfg.navMapApp == "amap"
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
        btnSosFullCancel.setOnClickListener {
            sendBroadcast(Intent(BikeBroadcast.ACTION_CANCEL_SOS).setPackage(packageName))
        }

        requestRuntimePermissions()
    }

    private fun loadSettingsIntoForm() {
        val saved = ContactPrefs.load(this)
        etPairingPin.setText(saved.pairingPin)
        etName.setText(saved.name)
        etPhone.setText(saved.phone)
        etCountdown.setText(saved.countdownSec.toString())
        cbSms.isChecked = saved.autoSendSms
        cbTheftPhoneAlarm.isChecked = saved.theftPhoneAlarm
        cbTurnSignalSound.isChecked = saved.turnSignalSound
        if (saved.navMapApp == "amap") rbNavAmap.isChecked = true else rbNavGoogle.isChecked = true
        if (saved.smsMapApp == "amap") rbSmsAmap.isChecked = true else rbSmsGoogle.isChecked = true
        if (saved.sosDisplayMode == "popup") rbSosPopup.isChecked = true else rbSosFullscreen.isChecked = true
        updateLaunchButtonLabel()
        updateSettingsSummary()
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
        sosPopupDialog?.dismiss()
        sosPopupDialog = null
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
        btnStartOverlayMaps.text = if (rbNavAmap.isChecked) {
            "啟動懸浮＋高德地圖"
        } else {
            "啟動懸浮＋Google Maps"
        }
    }

    private fun updateSettingsSummary() {
        val cfg = ContactPrefs.load(this)
        val navLabel = if (cfg.navMapApp == "amap") "高德地圖" else "Google Maps"
        val smsLabel = if (cfg.smsMapApp == "amap") "高德連結" else "Google 連結"
        val sosLabel = if (cfg.sosDisplayMode == "popup") "彈窗" else "全螢幕"
        val alarmLabel = if (cfg.theftPhoneAlarm) "開" else "關"
        val turnSoundLabel = if (cfg.turnSignalSound) "開" else "關"
        tvSettingsSummary.text = "導航：$navLabel · 簡訊：$smsLabel · SOS：$sosLabel · 警報：$alarmLabel · 轉向音：$turnSoundLabel"
    }

    private fun startBleService() {
        ContextCompat.startForegroundService(this, Intent(this, BleBikeService::class.java))
    }
}
