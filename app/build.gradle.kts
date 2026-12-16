import java.util.Base64

plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

val embeddedKeystoreB64 = file("smartbike-debug.p12.b64")
val fixedKeystoreFile = layout.buildDirectory.file("signing/smartbike-debug.p12").get().asFile
if (embeddedKeystoreB64.exists()) {
    fixedKeystoreFile.parentFile.mkdirs()
    val cleanBase64 = embeddedKeystoreB64.readText().replace(Regex("\\s+"), "")
    fixedKeystoreFile.writeBytes(Base64.getDecoder().decode(cleanBase64))
}

android {
    namespace = "com.smartbike.v26"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.smartbike.v26"
        minSdk = 26
        targetSdk = 34
        versionCode = 265
        versionName = "2.6.5"
    }

    signingConfigs {
        getByName("debug") {
            if (fixedKeystoreFile.exists()) {
                storeFile = fixedKeystoreFile
                storeType = "PKCS12"
                storePassword = "smartbike264"
                keyAlias = "smartbike"
                keyPassword = "smartbike264"
            }
        }
    }

    buildTypes {
        debug {
            signingConfig = signingConfigs.getByName("debug")
        }
        release {
            isMinifyEnabled = false
            signingConfig = signingConfigs.getByName("debug")
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("com.google.android.material:material:1.12.0")
    implementation("com.google.android.gms:play-services-location:21.3.0")
}
