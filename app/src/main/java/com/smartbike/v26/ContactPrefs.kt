package com.smartbike.v26

import android.content.Context

data class EmergencyContactConfig(
    val name: String,
    val phone: String,
    val countdownSec: Int,
    val autoSendSms: Boolean,
    val preferredMapApp: String, // "google" or "amap"
    val pairingPin: String       // 4-8 alphanumeric BLE pairing PIN
)

object ContactPrefs {
    private const val PREFS_NAME = "smart_bike_sos_prefs"
    private const val KEY_NAME = "name"
    private const val KEY_PHONE = "phone"
    private const val KEY_COUNTDOWN = "countdown"
    private const val KEY_SMS = "auto_sms"
    private const val KEY_MAP_APP = "map_app"
    private const val KEY_PAIRING_PIN = "pairing_pin"

    fun sanitizePin(raw: String?): String {
        val cleaned = (raw ?: "").uppercase().replace(Regex("[^A-Z0-9]"), "").take(8)
        return if (cleaned.length >= 4) cleaned else "123456"
    }

    fun load(context: Context): EmergencyContactConfig {
        val prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        return EmergencyContactConfig(
            name = prefs.getString(KEY_NAME, "緊急聯絡人（家人）") ?: "緊急聯絡人（家人）",
            phone = prefs.getString(KEY_PHONE, "0920046104") ?: "0920046104",
            countdownSec = prefs.getInt(KEY_COUNTDOWN, 10),
            autoSendSms = prefs.getBoolean(KEY_SMS, true),
            preferredMapApp = prefs.getString(KEY_MAP_APP, "google") ?: "google",
            pairingPin = sanitizePin(prefs.getString(KEY_PAIRING_PIN, "123456"))
        )
    }

    fun save(context: Context, config: EmergencyContactConfig) {
        context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
            .edit()
            .putString(KEY_NAME, config.name.ifBlank { "緊急聯絡人（家人）" })
            .putString(KEY_PHONE, config.phone.replace(Regex("[^\\d+]"), "").ifBlank { "0920046104" })
            .putInt(KEY_COUNTDOWN, config.countdownSec.coerceIn(5, 30))
            .putBoolean(KEY_SMS, config.autoSendSms)
            .putString(KEY_MAP_APP, if (config.preferredMapApp == "amap") "amap" else "google")
            .putString(KEY_PAIRING_PIN, sanitizePin(config.pairingPin))
            .apply()
    }
}
