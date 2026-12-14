package com.smartbike.v26

import android.Manifest
import android.annotation.SuppressLint
import android.content.Context
import android.content.pm.PackageManager
import android.location.GnssStatus
import android.location.Location
import android.location.LocationListener
import android.location.LocationManager
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import androidx.core.content.ContextCompat
import com.google.android.gms.location.FusedLocationProviderClient
import com.google.android.gms.location.LocationCallback
import com.google.android.gms.location.LocationRequest
import com.google.android.gms.location.LocationResult
import com.google.android.gms.location.LocationServices
import com.google.android.gms.location.Priority

data class GnssFusionSnapshot(
    val lat: Double = 25.03396,
    val lng: Double = 121.56447,
    val speedKmh: Float = 0f,
    val accuracyM: Float = 99f,
    val satsUsed: Int = 0,
    val activeConstellations: String = "SEARCHING"
)

/**
 * Multi-Constellation GNSS Fusion Tracker:
 * 1. Subscribes to Android native GnssStatus.Callback to track live satellites used in fix
 *    across GPS, GLONASS, Galileo, BeiDou, and QZSS.
 * 2. Fuses native LocationManager.GPS_PROVIDER with Google FusedLocationProviderClient using
 *    inverse-variance (1 / accuracy^2) weighting + EMA velocity filter + <1.2 km/h drift clamp.
 * 3. Automatically degrades to pure native multi-constellation GNSS on devices without GMS.
 */
class GnssFusionTracker(
    private val context: Context,
    private val onSnapshot: (GnssFusionSnapshot) -> Unit
) {
    private val handler = Handler(Looper.getMainLooper())
    private val locationManager = context.getSystemService(Context.LOCATION_SERVICE) as LocationManager
    private val fusedClient: FusedLocationProviderClient =
        LocationServices.getFusedLocationProviderClient(context)

    private var started = false
    private var lastFusedLoc: Location? = null
    private var lastFusedAtMs: Long = 0L
    private var lastNativeLoc: Location? = null
    private var lastNativeAtMs: Long = 0L

    private var filteredSpeedKmh: Float = 0f
    private var satsUsed: Int = 0
    private var activeConstellations: String = "SEARCHING"
    private var snapshot = GnssFusionSnapshot()

    private val gnssStatusCallback = object : GnssStatus.Callback() {
        override fun onSatelliteStatusChanged(status: GnssStatus) {
            var gps = 0
            var glo = 0
            var gal = 0
            var bds = 0
            var qzss = 0
            var totalUsed = 0

            for (i in 0 until status.satelliteCount) {
                if (!status.usedInFix(i)) continue
                totalUsed++
                when (status.getConstellationType(i)) {
                    GnssStatus.CONSTELLATION_GPS -> gps++
                    GnssStatus.CONSTELLATION_GLONASS -> glo++
                    GnssStatus.CONSTELLATION_GALILEO -> gal++
                    GnssStatus.CONSTELLATION_BEIDOU -> bds++
                    GnssStatus.CONSTELLATION_QZSS -> qzss++
                }
            }

            val parts = mutableListOf<String>()
            if (gps > 0) parts.add("GPS")
            if (glo > 0) parts.add("GLO")
            if (gal > 0) parts.add("GAL")
            if (bds > 0) parts.add("BDS")
            if (qzss > 0) parts.add("QZSS")

            satsUsed = totalUsed
            activeConstellations = if (parts.isNotEmpty()) parts.joinToString("+") else "SEARCHING"
            recomputeAndEmit()
        }
    }

    private val fusedCallback = object : LocationCallback() {
        override fun onLocationResult(result: LocationResult) {
            val loc = result.lastLocation ?: return
            lastFusedLoc = loc
            lastFusedAtMs = System.currentTimeMillis()
            recomputeAndEmit()
        }
    }

    private val nativeListener = object : LocationListener {
        override fun onLocationChanged(location: Location) {
            lastNativeLoc = location
            lastNativeAtMs = System.currentTimeMillis()
            recomputeAndEmit()
        }

        @Deprecated("Deprecated in API 29")
        override fun onStatusChanged(provider: String?, status: Int, extras: Bundle?) {}
        override fun onProviderEnabled(provider: String) {}
        override fun onProviderDisabled(provider: String) {}
    }

    @SuppressLint("MissingPermission")
    fun start() {
        if (started) return
        val fine = ContextCompat.checkSelfPermission(context, Manifest.permission.ACCESS_FINE_LOCATION)
        if (fine != PackageManager.PERMISSION_GRANTED) return
        started = true

        // 1. Register multi-constellation GNSS satellite status listener
        try {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
                locationManager.registerGnssStatusCallback(
                    ContextCompat.getMainExecutor(context),
                    gnssStatusCallback
                )
            } else {
                @Suppress("DEPRECATION")
                locationManager.registerGnssStatusCallback(gnssStatusCallback, handler)
            }
        } catch (_: SecurityException) {
        }

        // 2. Native multi-constellation hardware GNSS receiver (GPS/GLONASS/Galileo/BeiDou/QZSS)
        try {
            if (locationManager.isProviderEnabled(LocationManager.GPS_PROVIDER)) {
                locationManager.requestLocationUpdates(
                    LocationManager.GPS_PROVIDER,
                    1000L,
                    0f,
                    nativeListener,
                    Looper.getMainLooper()
                )
            }
        } catch (_: Exception) {
        }

        // 3. Google FusedLocationProviderClient (IMU + Wi-Fi + Cell + GNSS fusion; optional fallback)
        try {
            val req = LocationRequest.Builder(Priority.PRIORITY_HIGH_ACCURACY, 1000L)
                .setMinUpdateIntervalMillis(500L)
                .build()
            fusedClient.requestLocationUpdates(req, fusedCallback, Looper.getMainLooper())
        } catch (_: Exception) {
        }
    }

    @SuppressLint("MissingPermission")
    fun stop() {
        if (!started) return
        started = false
        try {
            locationManager.unregisterGnssStatusCallback(gnssStatusCallback)
        } catch (_: Exception) {
        }
        try {
            locationManager.removeUpdates(nativeListener)
        } catch (_: Exception) {
        }
        try {
            fusedClient.removeLocationUpdates(fusedCallback)
        } catch (_: Exception) {
        }
    }

    private fun recomputeAndEmit() {
        val now = System.currentTimeMillis()
        val fLoc = lastFusedLoc?.takeIf { now - lastFusedAtMs <= 5000L }
        val nLoc = lastNativeLoc?.takeIf { now - lastNativeAtMs <= 5000L }

        if (fLoc == null && nLoc == null) {
            snapshot = snapshot.copy(
                satsUsed = satsUsed,
                activeConstellations = activeConstellations
            )
            onSnapshot(snapshot)
            return
        }

        val fusedLat: Double
        val fusedLng: Double
        val fusedAcc: Float
        val rawSpeedKmh: Float

        if (fLoc != null && nLoc != null) {
            val fAcc = fLoc.accuracy.coerceAtLeast(1f)
            val nAcc = nLoc.accuracy.coerceAtLeast(1f)
            val wF = 1f / (fAcc * fAcc)
            val wN = 1f / (nAcc * nAcc)
            val wSum = wF + wN

            fusedLat = (fLoc.latitude * wF + nLoc.latitude * wN) / wSum
            fusedLng = (fLoc.longitude * wF + nLoc.longitude * wN) / wSum
            fusedAcc = kotlin.math.min(fAcc, nAcc)

            val fSpd = if (fLoc.hasSpeed()) (fLoc.speed * 3.6f).coerceAtLeast(0f) else null
            val nSpd = if (nLoc.hasSpeed()) (nLoc.speed * 3.6f).coerceAtLeast(0f) else null
            rawSpeedKmh = when {
                fSpd != null && nSpd != null -> (fSpd * wF + nSpd * wN) / wSum
                fSpd != null -> fSpd
                nSpd != null -> nSpd
                else -> 0f
            }
        } else {
            val single = fLoc ?: nLoc!!
            fusedLat = single.latitude
            fusedLng = single.longitude
            fusedAcc = single.accuracy.coerceAtLeast(1f)
            rawSpeedKmh = if (single.hasSpeed()) (single.speed * 3.6f).coerceAtLeast(0f) else 0f
        }

        // EMA velocity smoothing + stationary GNSS drift clamp (< 1.2 km/h -> 0.0 km/h)
        val alpha = 0.65f
        val smoothed = if (filteredSpeedKmh > 0f) {
            filteredSpeedKmh * (1f - alpha) + rawSpeedKmh * alpha
        } else {
            rawSpeedKmh
        }
        filteredSpeedKmh = if (smoothed < 1.2f) 0f else smoothed

        snapshot = GnssFusionSnapshot(
            lat = fusedLat,
            lng = fusedLng,
            speedKmh = filteredSpeedKmh,
            accuracyM = fusedAcc,
            satsUsed = satsUsed,
            activeConstellations = activeConstellations
        )
        onSnapshot(snapshot)
    }
}
