package com.smartbike.v26

import android.content.Context
import android.content.Intent
import android.os.Environment
import android.os.SystemClock
import java.io.File
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

data class BlackBoxEntry(
    val timestampMs: Long,
    val category: String,
    val locked: Boolean,
    val speedKmh: Float,
    val tiltDeg: Int,
    val turn: String,
    val brakeLevel: Int,
    val alarmState: String,
    val lat: Double,
    val lng: Double,
    val gnssSats: Int,
    val gnssAccM: Float,
    val summary: String
)

class BlackBoxRecorder(private val context: Context) {

    companion object {
        private const val PREF_NAME = "smartbike_blackbox_prefs"
        private const val KEY_RECORDING = "bb_recording"
        private const val LOG_FILE_NAME = "bike_blackbox_v265.csv"
        private const val CSV_HEADER =
            "timestamp_ms,time_str,category,locked,speed_kmh,tilt_deg,turn,brake,alarm,lat,lng,sats,acc_m,summary"
        private const val MAX_UNLOCKED = 600
        private const val MAX_LOCKED = 120
        private const val PERIODIC_MS = 5000L
    }

    private var prevTurn = "OFF"
    private var prevBrake = 0
    private var prevSos = false
    private var prevAlarm = "OFF"
    private var lastPeriodicMs = 0L

    private fun logFile(): File = File(context.filesDir, LOG_FILE_NAME)

    fun isRecording(): Boolean {
        return context.getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE)
            .getBoolean(KEY_RECORDING, true)
    }

    fun setRecording(enabled: Boolean) {
        context.getSharedPreferences(PREF_NAME, Context.MODE_PRIVATE)
            .edit()
            .putBoolean(KEY_RECORDING, enabled)
            .apply()
    }

    @Synchronized
    fun recordSample(telemetry: BikeTelemetry, gnss: GnssFusionSnapshot) {
        if (!isRecording() || !telemetry.connected || !telemetry.pinVerified) {
            prevTurn = telemetry.turn
            prevBrake = telemetry.brakeLevel
            prevSos = telemetry.crashSos
            prevAlarm = telemetry.alarmState
            return
        }

        val now = System.currentTimeMillis()
        val incoming = mutableListOf<BlackBoxEntry>()

        if (!prevSos && telemetry.crashSos) {
            incoming.add(
                buildEntry(
                    now,
                    "SOS",
                    true,
                    telemetry,
                    gnss,
                    "偵測摔車倒地（傾角 ${telemetry.tiltDeg}°）自動鎖檔"
                )
            )
        }
        if (prevAlarm != "ALARM" && telemetry.alarmState == "ALARM") {
            incoming.add(
                buildEntry(now, "THEFT", true, telemetry, gnss, "防盜警報觸發（車身異常移動）自動鎖檔")
            )
        } else if (prevAlarm != "ARMED" && telemetry.alarmState == "ARMED") {
            incoming.add(
                buildEntry(now, "THEFT", false, telemetry, gnss, "開啟防盜警戒（BLE 不斷線）")
            )
        }
        if (prevBrake != 2 && telemetry.brakeLevel == 2) {
            incoming.add(
                buildEntry(
                    now,
                    "ESS",
                    true,
                    telemetry,
                    gnss,
                    String.format(Locale.US, "ESS 緊急急煞爆閃（%.1f km/h）自動鎖檔", gnss.speedKmh)
                )
            )
        } else if (prevBrake == 0 && telemetry.brakeLevel == 1) {
            incoming.add(
                buildEntry(
                    now,
                    "BRAKE",
                    false,
                    telemetry,
                    gnss,
                    String.format(Locale.US, "煞車 100%% 爆亮（%.1f km/h）", gnss.speedKmh)
                )
            )
        }
        if (prevTurn != telemetry.turn && telemetry.turn != "OFF") {
            val label = when (telemetry.turn) {
                "L" -> "左方向燈"
                "R" -> "右方向燈"
                else -> "雙黃警示燈"
            }
            incoming.add(
                buildEntry(
                    now,
                    "TURN",
                    false,
                    telemetry,
                    gnss,
                    String.format(Locale.US, "開啟%s（%.1f km/h）", label, gnss.speedKmh)
                )
            )
        }

        val elapsed = SystemClock.elapsedRealtime()
        if (incoming.isEmpty() && elapsed - lastPeriodicMs >= PERIODIC_MS) {
            lastPeriodicMs = elapsed
            incoming.add(
                buildEntry(
                    now,
                    "RIDE",
                    false,
                    telemetry,
                    gnss,
                    String.format(
                        Locale.US,
                        "定時遙測（%.1f km/h · %d° · GNSS %d★）",
                        gnss.speedKmh,
                        telemetry.tiltDeg,
                        gnss.satsUsed
                    )
                )
            )
        }

        prevTurn = telemetry.turn
        prevBrake = telemetry.brakeLevel
        prevSos = telemetry.crashSos
        prevAlarm = telemetry.alarmState

        if (incoming.isNotEmpty()) {
            appendEntries(incoming)
        }
    }

    @Synchronized
    fun markManualLock(telemetry: BikeTelemetry, gnss: GnssFusionSnapshot) {
        val entry = buildEntry(
            System.currentTimeMillis(),
            "MANUAL",
            true,
            telemetry,
            gnss,
            String.format(
                Locale.US,
                "騎士手動鎖檔標記（%.1f km/h · 傾角 %d°）",
                gnss.speedKmh,
                telemetry.tiltDeg
            )
        )
        appendEntries(listOf(entry))
    }

    @Synchronized
    fun clearUnlocked() {
        val lockedOnly = loadAll().filter { it.locked }
        saveAll(lockedOnly)
    }

    @Synchronized
    fun getStatsSummary(): String {
        val all = loadAll()
        val locked = all.count { it.locked }
        val maxSpd = all.maxOfOrNull { it.speedKmh } ?: 0f
        val maxTilt = all.maxOfOrNull { it.tiltDeg } ?: 0
        val recLabel = if (isRecording()) "● REC 錄製中" else "⏸ 已暫停"
        return String.format(
            Locale.US,
            "%s · 共 %d 筆（🔒 鎖檔 %d）· 極速 %.1f km/h · 最大傾角 %d°",
            recLabel,
            all.size,
            locked,
            maxSpd,
            maxTilt
        )
    }

    @Synchronized
    fun getRecentFormatted(limit: Int = 24): String {
        val all = loadAll()
        if (all.isEmpty()) {
            return "尚無黑匣子紀錄。連上車燈騎乘或按「手動鎖檔標記」即開始記錄。"
        }
        val fmt = SimpleDateFormat("HH:mm:ss", Locale.US)
        return all.take(limit).joinToString("\n") { e ->
            val lockIcon = if (e.locked) "🔒" else "•"
            String.format(
                Locale.US,
                "%s [%s] %s | %.1fkm/h %d° | %s",
                lockIcon,
                fmt.format(Date(e.timestampMs)),
                e.category,
                e.speedKmh,
                e.tiltDeg,
                e.summary
            )
        }
    }

    @Synchronized
    fun exportAndShareCsv(activityContext: Context): String {
        val file = logFile()
        val csvContent = if (file.exists()) {
            file.readText(Charsets.UTF_8)
        } else {
            CSV_HEADER + "\n"
        }
        val stamp = SimpleDateFormat("yyyyMMdd_HHmmss", Locale.US).format(Date())
        val outDir = activityContext.getExternalFilesDir(Environment.DIRECTORY_DOCUMENTS)
        val exported = File(outDir ?: activityContext.filesDir, "BikeBlackBox_$stamp.csv")
        exported.writeText("\uFEFF" + csvContent, Charsets.UTF_8)

        val shareIntent = Intent(Intent.ACTION_SEND).apply {
            type = "text/plain"
            putExtra(Intent.EXTRA_SUBJECT, "ESP32 自行車黑匣子紀錄 ($stamp)")
            putExtra(Intent.EXTRA_TEXT, csvContent.take(12000))
        }
        activityContext.startActivity(Intent.createChooser(shareIntent, "分享自行車黑匣子 CSV 紀錄"))
        return exported.name
    }

    private fun buildEntry(
        timestampMs: Long,
        category: String,
        locked: Boolean,
        telemetry: BikeTelemetry,
        gnss: GnssFusionSnapshot,
        summary: String
    ): BlackBoxEntry {
        return BlackBoxEntry(
            timestampMs = timestampMs,
            category = category,
            locked = locked,
            speedKmh = gnss.speedKmh,
            tiltDeg = telemetry.tiltDeg,
            turn = telemetry.turn,
            brakeLevel = telemetry.brakeLevel,
            alarmState = telemetry.alarmState,
            lat = gnss.lat,
            lng = gnss.lng,
            gnssSats = gnss.satsUsed,
            gnssAccM = gnss.accuracyM,
            summary = summary.replace(",", "，").replace("\n", " ")
        )
    }

    private fun appendEntries(incoming: List<BlackBoxEntry>) {
        val merged = incoming + loadAll()
        val kept = mutableListOf<BlackBoxEntry>()
        var unlockedCount = 0
        var lockedCount = 0
        for (item in merged) {
            if (item.locked) {
                if (lockedCount < MAX_LOCKED) {
                    kept.add(item)
                    lockedCount++
                }
            } else if (unlockedCount < MAX_UNLOCKED) {
                kept.add(item)
                unlockedCount++
            }
        }
        saveAll(kept)
    }

    private fun loadAll(): List<BlackBoxEntry> {
        val file = logFile()
        if (!file.exists()) return emptyList()
        val lines = try {
            file.readLines(Charsets.UTF_8)
        } catch (_: Exception) {
            return emptyList()
        }
        val result = mutableListOf<BlackBoxEntry>()
        for (line in lines.drop(1)) {
            val cols = line.split(",")
            if (cols.size < 14) continue
            val ts = cols[0].toLongOrNull() ?: continue
            result.add(
                BlackBoxEntry(
                    timestampMs = ts,
                    category = cols[2],
                    locked = cols[3] == "LOCKED",
                    speedKmh = cols[4].toFloatOrNull() ?: 0f,
                    tiltDeg = cols[5].toIntOrNull() ?: 0,
                    turn = cols[6],
                    brakeLevel = cols[7].toIntOrNull() ?: 0,
                    alarmState = cols[8],
                    lat = cols[9].toDoubleOrNull() ?: 0.0,
                    lng = cols[10].toDoubleOrNull() ?: 0.0,
                    gnssSats = cols[11].toIntOrNull() ?: 0,
                    gnssAccM = cols[12].toFloatOrNull() ?: 99f,
                    summary = cols.drop(13).joinToString(",")
                )
            )
        }
        return result
    }

    private fun saveAll(entries: List<BlackBoxEntry>) {
        val fmt = SimpleDateFormat("yyyy-MM-dd HH:mm:ss", Locale.US)
        val sb = StringBuilder()
        sb.append(CSV_HEADER).append("\n")
        for (e in entries) {
            sb.append(
                String.format(
                    Locale.US,
                    "%d,%s,%s,%s,%.1f,%d,%s,%d,%s,%.5f,%.5f,%d,%.1f,%s\n",
                    e.timestampMs,
                    fmt.format(Date(e.timestampMs)),
                    e.category,
                    if (e.locked) "LOCKED" else "RING",
                    e.speedKmh,
                    e.tiltDeg,
                    e.turn,
                    e.brakeLevel,
                    e.alarmState,
                    e.lat,
                    e.lng,
                    e.gnssSats,
                    e.gnssAccM,
                    e.summary
                )
            )
        }
        try {
            logFile().writeText(sb.toString(), Charsets.UTF_8)
        } catch (_: Exception) {
        }
    }
}
