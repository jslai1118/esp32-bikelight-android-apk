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

    private lateinit var tvBleStatus: TextView
    private lateinit var tvDashLeft: TextView
    private lateinit var tvDashRight: TextView
    private lateinit var tvDashSpeed: TextView
    private lateinit var tvDashGnss: TextView
    private lateinit var tvDashBrake: TextView
    private lateinit var btnCancelSos: Button
    private lateinit var btnStartOverlayMaps: Button

    private lateinit var etName: EditText
    private lateinit var etPhone: EditText
    private lateinit var etCountdown: EditText
    private lateinit var cbSms: CheckBox
    private lateinit var rbMapGoogle: RadioButton
    private lateinit var rbMapAmap: RadioButton

    private val permissionLauncher = registerForActivityResult(
        ActivityResultContracts.RequestMultiplePermissions()
    ) {
        startBleService()
    }

    private val telemetryReceiver = object : BroadcastReceiver() {
        override fun onReceive(context: Context?, intent: Intent?) {
            if (intent?.action != BikeBroadcast.ACTION_TELEMETRY) return
            val connected = intent.getBooleanExtra(BikeBroadcast.EXTRA_CONNECTED, false)
            val turn = intent.getStringExtra(BikeBroadcast.EXTRA_TURN) ?: "OFF"
            val brake = intent.getIntExtra(BikeBroadcast.EXTRA_BRAKE, 0)
            val speed = intent.getFloatExtra(BikeBroadcast.EXTRA_GPS_SPEED, 0f)
            val gnssSats = intent.getIntExtra(BikeBroadcast.EXTRA_GNSS_SATS, 0)
            val gnssAcc = intent.getFloatExtra(BikeBroadcast.EXTRA_GNSS_ACC, 99f)
            val constellations = intent.getStringExtra(BikeBroadcast.EXTRA_GNSS_CONSTELLATIONS) ?: "SEARCHING"
            val sosRemain = intent.getIntExtra(BikeBroadcast.EXTRA_SOS_REMAINING, 0)
            val sosDispatched = intent.getBooleanExtra(BikeBroadcast.EXTRA_SOS_DISPATCHED, false)

            tvBleStatus.text = if (connected) "● BLE 已連線至 ESP32" else "○ 等待 ESP32_BikeLight_v26 連線"
            tvBleStatus.setTextColor(
                if (connected) Color.parseColor("#34D399") else Color.parseColor("#94A3B8")
            )

            val leftOn = turn == "L" || turn == "HAZ"
            val rightOn = turn == "R" || turn == "HAZ"
            tvDashLeft.setBackgroundColor(if (leftOn) Color.parseColor("#F59E0B") else Color.parseColor("#1E293B"))
            tvDashLeft.setTextColor(if (leftOn) Color.parseColor("#0F172A") else Color.parseColor("#64748B"))
            tvDashRight.setBackgroundColor(if (rightOn) Color.parseColor("#F59E0B") else Color.parseColor("#1E293B"))
            tvDashRight.setTextColor(if (rightOn) Color.parseColor("#0F172A") else Color.parseColor("#64748B"))

            tvDashSpeed.text = String.format(Locale.US, "%.1f", speed)
            tvDashGnss.text = if (gnssSats > 0) {
                String.format(
                    Locale.US,
                    "GNSS 融合 · %d 顆衛星 (±%.1fm) · %s",
                    gnssSats,
                    gnssAcc,
                    constellations
                )
            } else {
                "多星系 GNSS 搜尋中（GPS/GLO/GAL/BDS/QZSS）"
            }
            tvDashBrake.text = when (brake) {
                2 -> "ESS 急減速爆閃中！"
                1 -> "煞車 100% 爆亮中"
                else -> "正常騎乘 · 多星系 GNSS 與時間同步中"
            }
            tvDashBrake.setTextColor(
                if (brake > 0) Color.parseColor("#FB7185") else Color.parseColor("#94A3B8")
            )

            if (sosRemain > 0 || sosDispatched) {
                btnCancelSos.visibility = View.VISIBLE
                btnCancelSos.text = if (sosDispatched) {
                    "已撥號緊急聯絡人（點此遠端解除車燈 SOS）"
                } else {
                    "偵測摔車！${sosRemain} 秒後自動撥號 — 點此取消"
                }
            } else {
                btnCancelSos.visibility = View.GONE
            }
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        tvBleStatus = findViewById(R.id.tvBleStatus)
        tvDashLeft = findViewById(R.id.tvDashLeft)
        tvDashRight = findViewById(R.id.tvDashRight)
        tvDashSpeed = findViewById(R.id.tvDashSpeed)
        tvDashGnss = findViewById(R.id.tvDashGnss)
        tvDashBrake = findViewById(R.id.tvDashBrake)
        btnCancelSos = findViewById(R.id.btnCancelSos)
        btnStartOverlayMaps = findViewById(R.id.btnStartOverlayMaps)

        etName = findViewById(R.id.etContactName)
        etPhone = findViewById(R.id.etContactPhone)
        etCountdown = findViewById(R.id.etCountdownSec)
        cbSms = findViewById(R.id.cbAutoSms)
        rbMapGoogle = findViewById(R.id.rbMapGoogle)
        rbMapAmap = findViewById(R.id.rbMapAmap)

        val saved = ContactPrefs.load(this)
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
            ContactPrefs.save(
                this,
                EmergencyContactConfig(
                    name = etName.text.toString().trim(),
                    phone = etPhone.text.toString().trim(),
                    countdownSec = sec,
                    autoSendSms = cbSms.isChecked,
                    preferredMapApp = if (rbMapAmap.isChecked) "amap" else "google"
                )
            )
            updateLaunchButtonLabel()
            Toast.makeText(this, "已儲存導航與摔車通報設定", Toast.LENGTH_SHORT).show()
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
    }

    override fun onStop() {
        super.onStop()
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
