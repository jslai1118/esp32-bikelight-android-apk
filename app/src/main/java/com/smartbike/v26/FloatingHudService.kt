package com.smartbike.v26

import android.annotation.SuppressLint
import android.app.Service
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.IntentFilter
import android.graphics.Color
import android.graphics.PixelFormat
import android.os.Handler
import android.os.IBinder
import android.os.Looper
import android.provider.Settings
import android.view.Gravity
import android.view.LayoutInflater
import android.view.MotionEvent
import android.view.View
import android.view.WindowManager
import android.widget.Button
import android.widget.TextView
import androidx.core.content.ContextCompat
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

class FloatingHudService : Service() {
    private lateinit var windowManager: WindowManager
    private var hudView: View? = null
    private lateinit var params: WindowManager.LayoutParams

    private val handler = Handler(Looper.getMainLooper())
    private val clockFmt = SimpleDateFormat("HH:mm:ss", Locale.getDefault())

    private var blinkPhase = true
    private var lastTurn = "OFF"
    private var lastBrake = 0
    private var lastSpeed = 0f
    private var lastGnssSats = 0
    private var lastGnssAcc = 99f
    private var lastConnected = false
    private var lastPinVerified = false
    private var lastAlarmState = "OFF"
    private var sosRemaining = 0
    private var sosDispatched = false
    private var isTranslucent = false

    private val blinkRunnable = object : Runnable {
        override fun run() {
            blinkPhase = !blinkPhase
            renderHud()
            handler.postDelayed(this, 400L)
        }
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
            sosRemaining = intent.getIntExtra(BikeBroadcast.EXTRA_SOS_REMAINING, 0)
            sosDispatched = intent.getBooleanExtra(BikeBroadcast.EXTRA_SOS_DISPATCHED, false)
            renderHud()
        }
    }

    @SuppressLint("ClickableViewAccessibility")
    override fun onCreate() {
        super.onCreate()
        if (!Settings.canDrawOverlays(this)) {
            stopSelf()
            return
        }

        windowManager = getSystemService(Context.WINDOW_SERVICE) as WindowManager
        hudView = LayoutInflater.from(this).inflate(R.layout.overlay_hud, null)

        params = WindowManager.LayoutParams(
            WindowManager.LayoutParams.WRAP_CONTENT,
            WindowManager.LayoutParams.WRAP_CONTENT,
            WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
            WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE or
                WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN or
                WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON,
            PixelFormat.TRANSLUCENT
        ).apply {
            gravity = Gravity.TOP or Gravity.CENTER_HORIZONTAL
            x = 0
            y = 180
        }

        val root = hudView!!
        var startX = 0
        var startY = 0
        var downX = 0f
        var downY = 0f
        var dragged = false

        root.setOnTouchListener { _, event ->
            when (event.action) {
                MotionEvent.ACTION_DOWN -> {
                    startX = params.x
                    startY = params.y
                    downX = event.rawX
                    downY = event.rawY
                    dragged = false
                    true
                }
                MotionEvent.ACTION_MOVE -> {
                    val dx = (event.rawX - downX).toInt()
                    val dy = (event.rawY - downY).toInt()
                    if (kotlin.math.abs(dx) > 10 || kotlin.math.abs(dy) > 10) dragged = true
                    params.x = startX + dx
                    params.y = startY + dy
                    windowManager.updateViewLayout(root, params)
                    true
                }
                MotionEvent.ACTION_UP -> {
                    if (!dragged) {
                        isTranslucent = !isTranslucent
                        root.alpha = if (isTranslucent) 0.78f else 0.96f
                    }
                    true
                }
                else -> false
            }
        }

        root.findViewById<Button>(R.id.btnOverlayCancelSos).setOnClickListener {
            sendBroadcast(Intent(BikeBroadcast.ACTION_CANCEL_SOS).setPackage(packageName))
        }

        root.findViewById<Button>(R.id.btnOverlayDisarmTheft).setOnClickListener {
            sendBroadcast(Intent(BikeBroadcast.ACTION_DISARM_THEFT).setPackage(packageName))
        }

        windowManager.addView(root, params)

        ContextCompat.registerReceiver(
            this,
            telemetryReceiver,
            IntentFilter(BikeBroadcast.ACTION_TELEMETRY),
            ContextCompat.RECEIVER_NOT_EXPORTED
        )
        handler.post(blinkRunnable)
    }

    private fun renderHud() {
        val root = hudView ?: return
        val tvLeft = root.findViewById<TextView>(R.id.tvHudLeft)
        val tvRight = root.findViewById<TextView>(R.id.tvHudRight)
        val tvSpeed = root.findViewById<TextView>(R.id.tvHudSpeed)
        val tvMeta = root.findViewById<TextView>(R.id.tvHudMeta)
        val btnSosCancel = root.findViewById<Button>(R.id.btnOverlayCancelSos)
        val btnDisarmTheft = root.findViewById<Button>(R.id.btnOverlayDisarmTheft)

        val verified = lastConnected && lastPinVerified
        val leftOn = verified && (lastTurn == "L" || lastTurn == "HAZ") && blinkPhase
        val rightOn = verified && (lastTurn == "R" || lastTurn == "HAZ") && blinkPhase

        tvLeft.setBackgroundColor(if (leftOn) Color.parseColor("#F59E0B") else Color.parseColor("#1E293B"))
        tvLeft.setTextColor(if (leftOn) Color.parseColor("#0F172A") else Color.parseColor("#64748B"))

        tvRight.setBackgroundColor(if (rightOn) Color.parseColor("#F59E0B") else Color.parseColor("#1E293B"))
        tvRight.setTextColor(if (rightOn) Color.parseColor("#0F172A") else Color.parseColor("#64748B"))

        tvSpeed.text = String.format(Locale.US, "%.1f km/h", lastSpeed)

        val statusSuffix = when {
            !lastConnected -> "等待 BLE"
            !lastPinVerified -> "配對碼未通過"
            lastAlarmState == "ALARM" -> "防盜警報!"
            lastAlarmState == "GRACE" -> "防盜移動!"
            lastAlarmState == "ARMED" -> "防盜警戒中"
            lastTurn == "HAZ" -> "雙黃燈閃爍"
            lastBrake == 2 -> "ESS 急煞!"
            lastBrake == 1 -> "煞車 100%"
            lastGnssSats > 0 -> String.format(Locale.US, "%d★ ±%.1fm", lastGnssSats, lastGnssAcc)
            else -> "GNSS 搜尋中"
        }
        tvMeta.text = "${clockFmt.format(Date())} · $statusSuffix"
        tvMeta.setTextColor(
            when {
                lastConnected && !lastPinVerified -> Color.parseColor("#FBBF24")
                lastAlarmState == "ALARM" || lastAlarmState == "GRACE" -> Color.parseColor("#FB7185")
                lastAlarmState == "ARMED" || lastTurn == "HAZ" -> Color.parseColor("#FBBF24")
                lastBrake > 0 -> Color.parseColor("#FB7185")
                else -> Color.parseColor("#94A3B8")
            }
        )

        if (verified && lastAlarmState != "OFF") {
            btnDisarmTheft.visibility = View.VISIBLE
            btnDisarmTheft.text = when (lastAlarmState) {
                "ALARM" -> "🚨 防盜警報鳴叫中 — 點此遠端解除"
                "GRACE" -> "⚠ 偵測動車！點此立即解除防盜"
                else -> "🔒 防盜警戒中（BLE 不斷線）— 點此解除"
            }
        } else {
            btnDisarmTheft.visibility = View.GONE
        }

        if (sosRemaining > 0 || sosDispatched) {
            btnSosCancel.visibility = View.VISIBLE
            btnSosCancel.text = if (sosDispatched) {
                "SOS 已自動撥號（點此解除車燈）"
            } else {
                "摔車警報！${sosRemaining} 秒後撥號（點此取消）"
            }
        } else {
            btnSosCancel.visibility = View.GONE
        }
    }

    override fun onDestroy() {
        handler.removeCallbacksAndMessages(null)
        try {
            unregisterReceiver(telemetryReceiver)
        } catch (_: IllegalArgumentException) {
        }
        hudView?.let { windowManager.removeView(it) }
        hudView = null
        super.onDestroy()
    }

    override fun onBind(intent: Intent?): IBinder? = null
}
