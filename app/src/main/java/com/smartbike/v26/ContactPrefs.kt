package com.smartbike.v26

import android.content.Context

data class EmergencyContactConfig(
    val name: String,
    val phone: String,
    val countdownSec: Int,
    val autoSendSms: Boolean
)

object ContactPrefs {
    private const val PREFS_NAME = "smart_bike_sos_prefs"
    private const val KEY_NAME = "name"
    private const val KEY_PHONE = "phone"
    private const val KEY_COUNTDOWN = "countdown"
    private const val KEY_SMS = "auto_sms"

    fun load(context: Context): EmergencyContactConfig {
        val prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        return EmergencyContactConfig(
            name = prefs.getString(KEY_NAME, "緊急聯絡人（家人）") ?: "緊急聯絡人（家人）",
            phone = prefs.getString(KEY_PHONE, "0920046104") ?: "0920046104",
            countdownSec = prefs.getInt(KEY_COUNTDOWN, 10),
            autoSendSms = prefs.getBoolean(KEY_SMS, true)
        )
    }

    fun save(context: Context, config: EmergencyContactConfig) {
        context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
            .edit()
            .putString(KEY_NAME, config.name.ifBlank { "緊急聯絡人（家人）" })
            .putString(KEY_PHONE, config.phone.replace(Regex("[^\\d+]"), "").ifBlank { "0920046104" })
            .putInt(KEY_COUNTDOWN, config.countdownSec.coerceIn(5, 30))
            .putBoolean(KEY_SMS, config.autoSendSms)
            .apply()
    }
}
