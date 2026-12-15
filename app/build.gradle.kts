plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

android {
    namespace = "com.smartbike.v26"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.smartbike.v26"
        minSdk = 26
        targetSdk = 34
        versionCode = 263
        versionName = "2.6.3"
    }

    signingConfigs {
        getByName("debug") {
            val persistentKs = file("smartbike-debug.jks")
            if (persistentKs.exists()) {
                storeFile = persistentKs
                storePassword = "smartbike263"
                keyAlias = "smartbike"
                keyPassword = "smartbike263"
            }
        }
    }

    buildTypes {
        debug {
            signingConfig = signingConfigs.getByName("debug")
        }
        release {
            isMinifyEnabled = false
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
