package com.smartbike.v26

import android.content.Context

data class EmergencyContactConfig(
    val name: String,
    val phone: String,
    val countdownSec: Int,
    val autoSendSms: Boolean,
    val navMapApp: String,        // "google" or "amap" (Navigation jump app)
    val smsMapApp: String,        // "google" or "amap" (SOS SMS map link)
    val sosDisplayMode: String,   // "fullscreen" or "popup"
    val theftPhoneAlarm: Boolean, // Phone notification + loud alarm siren on theft ALARM
    val turnSignalSound: Boolean, // Rhythmic crisp tick sound on left/right turn signal
    val pairingPin: String        // 4-8 alphanumeric BLE pairing PIN
)

object ContactPrefs {
    private const val PREFS_NAME = "smart_bike_sos_prefs"
    private const val KEY_NAME = "name"
    private const val KEY_PHONE = "phone"
    private const val KEY_COUNTDOWN = "countdown"
    private const val KEY_SMS = "auto_sms"
    private const val KEY_LEGACY_MAP_APP = "map_app"
    private const val KEY_NAV_MAP_APP = "nav_map_app"
    private const val KEY_SMS_MAP_APP = "sms_map_app"
    private const val KEY_SOS_DISPLAY_MODE = "sos_display_mode"
    private const val KEY_THEFT_PHONE_ALARM = "theft_phone_alarm"
    private const val KEY_TURN_SIGNAL_SOUND = "turn_signal_sound"
    private const val KEY_PAIRING_PIN = "pairing_pin"

    fun sanitizePin(raw: String?): String {
        val cleaned = (raw ?: "").uppercase().replace(Regex("[^A-Z0-9]"), "").take(8)
        return if (cleaned.length >= 4) cleaned else "1145"
    }

    fun load(context: Context): EmergencyContactConfig {
        val prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val legacyMap = prefs.getString(KEY_LEGACY_MAP_APP, null)
        val navMap = prefs.getString(KEY_NAV_MAP_APP, legacyMap ?: "amap") ?: "amap"
        val smsMap = prefs.getString(KEY_SMS_MAP_APP, legacyMap ?: "google") ?: "google"
        val sosMode = prefs.getString(KEY_SOS_DISPLAY_MODE, "fullscreen") ?: "fullscreen"
        return EmergencyContactConfig(
            name = prefs.getString(KEY_NAME, "緊急聯絡人（家人）") ?: "緊急聯絡人（家人）",
            phone = prefs.getString(KEY_PHONE, "0920114514") ?: "0920114514",
            countdownSec = prefs.getInt(KEY_COUNTDOWN, 10),
            autoSendSms = prefs.getBoolean(KEY_SMS, true),
            navMapApp = if (navMap == "amap") "amap" else "google",
            smsMapApp = if (smsMap == "amap") "amap" else "google",
            sosDisplayMode = if (sosMode == "popup") "popup" else "fullscreen",
            theftPhoneAlarm = prefs.getBoolean(KEY_THEFT_PHONE_ALARM, true),
            turnSignalSound = prefs.getBoolean(KEY_TURN_SIGNAL_SOUND, false),
            pairingPin = sanitizePin(prefs.getString(KEY_PAIRING_PIN, "1145"))
        )
    }

    fun save(context: Context, config: EmergencyContactConfig) {
        val cleanNav = if (config.navMapApp == "amap") "amap" else "google"
        val cleanSms = if (config.smsMapApp == "amap") "amap" else "google"
        val cleanSosMode = if (config.sosDisplayMode == "popup") "popup" else "fullscreen"
        context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
            .edit()
            .putString(KEY_NAME, config.name.ifBlank { "緊急聯絡人（家人）" })
            .putString(KEY_PHONE, config.phone.replace(Regex("[^\\d+]"), "").ifBlank { "0920114514" })
            .putInt(KEY_COUNTDOWN, config.countdownSec.coerceIn(5, 30))
            .putBoolean(KEY_SMS, config.autoSendSms)
            .putString(KEY_LEGACY_MAP_APP, cleanNav)
            .putString(KEY_NAV_MAP_APP, cleanNav)
            .putString(KEY_SMS_MAP_APP, cleanSms)
            .putString(KEY_SOS_DISPLAY_MODE, cleanSosMode)
            .putBoolean(KEY_THEFT_PHONE_ALARM, config.theftPhoneAlarm)
            .putBoolean(KEY_TURN_SIGNAL_SOUND, config.turnSignalSound)
            .putString(KEY_PAIRING_PIN, sanitizePin(config.pairingPin))
            .apply()
    }
}
