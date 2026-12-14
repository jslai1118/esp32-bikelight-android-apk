package com.smartbike.v26

import android.Manifest
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.os.CountDownTimer
import android.telephony.SmsManager
import androidx.core.content.ContextCompat
import java.util.Locale

class SosCallManager(private val context: Context) {
    private var timer: CountDownTimer? = null
    var isCountingDown: Boolean = false
        private set
    var remainingSec: Int = 0
        private set
    var isDispatched: Boolean = false
        private set

    fun startIfIdle(
        lat: Double,
        lng: Double,
        speedKmh: Float,
        tiltDeg: Int,
        onTickUpdate: (remaining: Int, dispatched: Boolean) -> Unit
    ) {
        if (isCountingDown || isDispatched) return
        val cfg = ContactPrefs.load(context)
        isCountingDown = true
        remainingSec = cfg.countdownSec
        onTickUpdate(remainingSec, false)

        timer = object : CountDownTimer(cfg.countdownSec * 1000L, 1000L) {
            override fun onTick(millisUntilFinished: Long) {
                remainingSec = ((millisUntilFinished + 999L) / 1000L).toInt().coerceAtLeast(1)
                onTickUpdate(remainingSec, false)
            }

            override fun onFinish() {
                isCountingDown = false
                remainingSec = 0
                isDispatched = true
                dispatchCallAndSms(cfg, lat, lng, speedKmh, tiltDeg)
                onTickUpdate(0, true)
            }
        }.start()
    }

    fun cancel(onCanceled: () -> Unit) {
        timer?.cancel()
        timer = null
        isCountingDown = false
        remainingSec = 0
        isDispatched = false
        onCanceled()
    }

    private fun dispatchCallAndSms(
        cfg: EmergencyContactConfig,
        lat: Double,
        lng: Double,
        speedKmh: Float,
        tiltDeg: Int
    ) {
        val phone = cfg.phone.replace(Regex("[^\\d+]"), "")
        if (phone.isBlank()) return

        // 1. Send Google Maps GPS SMS if enabled & permitted
        if (cfg.autoSendSms && hasPermission(Manifest.permission.SEND_SMS)) {
            val mapUrl = String.format(Locale.US, "https://maps.google.com/?q=%.5f,%.5f", lat, lng)
            val msg = String.format(
                Locale.US,
                "【ESP32 智慧車燈 SOS】%s 您好，偵測單車摔車(傾角 %d°、時速 %.1f km/h)且騎士未取消警報，請立即確認安全！定位：%s",
                cfg.name,
                tiltDeg,
                speedKmh,
                mapUrl
            )
            try {
                val smsManager = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                    context.getSystemService(SmsManager::class.java)
                } else {
                    @Suppress("DEPRECATION")
                    SmsManager.getDefault()
                }
                val parts = smsManager.divideMessage(msg)
                smsManager.sendMultipartTextMessage(phone, null, parts, null, null)
            } catch (_: SecurityException) {
            }
        }

        // 2. Direct Emergency Phone Call (ACTION_CALL)
        if (hasPermission(Manifest.permission.CALL_PHONE)) {
            try {
                val intent = Intent(Intent.ACTION_CALL).apply {
                    data = Uri.parse("tel:$phone")
                    addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                }
                context.startActivity(intent)
            } catch (_: SecurityException) {
            }
        }
    }

    private fun hasPermission(permission: String): Boolean {
        return ContextCompat.checkSelfPermission(context, permission) == PackageManager.PERMISSION_GRANTED
    }
}
