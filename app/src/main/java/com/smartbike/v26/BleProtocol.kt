package com.smartbike.v26

import java.util.Locale
import java.util.UUID

object BikeBleUuids {
    const val DEVICE_NAME = "ESP32_BikeLight_v26"
    val SERVICE_UUID: UUID = UUID.fromString("4fafc201-1fb5-459e-8fcc-c5c9c331914b")
    val CHAR_TELEMETRY: UUID = UUID.fromString("beb5483e-36e1-4688-b7f5-ea07361b26a8")
    val CHAR_PHONE_SYNC: UUID = UUID.fromString("cba1d466-344c-4be3-ab3f-189f80dd7518")
    val CHAR_COMMAND: UUID = UUID.fromString("d3e60001-36e1-4688-b7f5-ea07361b26a8")
    val CCCD_UUID: UUID = UUID.fromString("00002902-0000-1000-8000-00805f9b34fb")
}

object BikeBroadcast {
    const val ACTION_TELEMETRY = "com.smartbike.v26.ACTION_TELEMETRY"
    const val ACTION_CANCEL_SOS = "com.smartbike.v26.ACTION_CANCEL_SOS"
    const val ACTION_DISARM_THEFT = "com.smartbike.v26.ACTION_DISARM_THEFT"
    const val ACTION_ARM_THEFT = "com.smartbike.v26.ACTION_ARM_THEFT"
    const val ACTION_SILENCE_THEFT_ALARM = "com.smartbike.v26.ACTION_SILENCE_THEFT_ALARM"
    const val ACTION_RETRY_PIN = "com.smartbike.v26.ACTION_RETRY_PIN"
    const val ACTION_BB_TOGGLE_REC = "com.smartbike.v26.ACTION_BB_TOGGLE_REC"
    const val ACTION_BB_MARK_LOCK = "com.smartbike.v26.ACTION_BB_MARK_LOCK"
    const val ACTION_BB_CLEAR_UNLOCKED = "com.smartbike.v26.ACTION_BB_CLEAR_UNLOCKED"
    const val ACTION_CHECK_CONN = "com.smartbike.v26.ACTION_CHECK_CONN"
    const val EXTRA_CONNECTED = "connected"
    const val EXTRA_PIN_VERIFIED = "pinVerified"
    const val EXTRA_TURN = "turn"
    const val EXTRA_BRAKE = "brake"
    const val EXTRA_TAIL_MODE = "tailMode"
    const val EXTRA_CRASH_SOS = "crashSos"
    const val EXTRA_TILT_DEG = "tiltDeg"
    const val EXTRA_ALARM_STATE = "alarmState"
    const val EXTRA_THEFT_SIREN_ACTIVE = "theftSirenActive"
    const val EXTRA_GPS_SPEED = "gpsSpeed"
    const val EXTRA_GNSS_SATS = "gnssSats"
    const val EXTRA_GNSS_ACC = "gnssAcc"
    const val EXTRA_GNSS_CONSTELLATIONS = "gnssConstellations"
    const val EXTRA_SOS_REMAINING = "sosRemaining"
    const val EXTRA_SOS_DISPATCHED = "sosDispatched"
    const val EXTRA_LAT = "lat"
    const val EXTRA_LNG = "lng"
    const val EXTRA_BB_RECORDING = "bbRecording"
    const val EXTRA_CONN_HEALTH = "connHealth"
    const val EXTRA_LAST_CONN_CHECK_MS = "lastConnCheckMs"
}

data class BikeTelemetry(
    val connected: Boolean = false,
    val pinVerified: Boolean = false,
    val turn: String = "OFF",       // OFF | L | R | HAZ
    val brakeLevel: Int = 0,        // 0=OFF, 1=BRAKE_100, 2=ESS_STROBE
    val tailMode: String = "AUTO",  // AUTO | ON | OFF
    val crashSos: Boolean = false,
    val tiltDeg: Int = 0,
    val ldrValue: Int = 0,
    val batteryPct: Int = 100,
    val alarmState: String = "OFF"  // OFF | ARMED | GRACE | ALARM
)

object BlePacketCodec {
    fun parseTelemetry(raw: String): BikeTelemetry {
        val map = mutableMapOf<String, String>()
        raw.trim().split(";").forEach { part ->
            val idx = part.indexOf('=')
            if (idx > 0) {
                map[part.substring(0, idx)] = part.substring(idx + 1)
            }
        }
        return BikeTelemetry(
            connected = true,
            pinVerified = map["AUTH"] != "0",
            turn = map["T"] ?: "OFF",
            brakeLevel = map["B"]?.toIntOrNull() ?: 0,
            tailMode = map["M"] ?: "AUTO",
            crashSos = map["S"] == "1",
            tiltDeg = map["A"]?.toIntOrNull() ?: 0,
            ldrValue = map["L"]?.toIntOrNull() ?: 0,
            batteryPct = map["P"]?.toIntOrNull() ?: 100,
            alarmState = map["ALM"] ?: "OFF"
        )
    }

    fun encodePhoneSync(
        epochSec: Long,
        speedKmh: Float,
        satCount: Int,
        accuracyM: Float,
        sosAck: Int
    ): String {
        val clampedSpd = if (speedKmh.isFinite() && speedKmh > 0f) speedKmh else 0f
        val clampedSats = satCount.coerceAtLeast(0)
        val clampedAcc = if (accuracyM.isFinite() && accuracyM >= 0f) accuracyM else 99f
        return String.format(
            Locale.US,
            "EPOCH=%d;SPD=%.1f;SAT=%d;ACC=%.1f;ACK=%d",
            epochSec,
            clampedSpd,
            clampedSats,
            clampedAcc,
            sosAck
        )
    }
}
