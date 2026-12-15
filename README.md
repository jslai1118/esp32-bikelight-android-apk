# ESP32 智慧腳踏車燈組 v2.6.4-BLE — Android 伴侶 App

[![Build Android APK](https://img.shields.io/badge/Android-APK%20v2.6.4-2563EB?logo=android)](.github/workflows/build-apk.yml)
[![ESP32 BLE](https://img.shields.io/badge/ESP32-BLE%20MTU%20128%20%2B%20PIN%20Auth-0F172A?logo=espressif)](#ble-通訊協定與配對碼驗證)
[![Multi-GNSS](https://img.shields.io/badge/GNSS-GPS%20%2B%20GLO%20%2B%20GAL%20%2B%20BDS%20%2B%20QZSS-059669)](#核心功能)

專為 **ESP32-WROOM-32 智慧車燈系統（v2.6.4-BLE）** 打造的原生 Kotlin Android 伴侶應用程式，提供地圖導航懸浮儀表、全螢幕單車儀表、多星系 GNSS 融合時速同步、BLE 配對碼安全閘道、防盜不斷線手機隨時開啟／關閉，以及摔車自動撥號與定位簡訊通報。

> 此專案已預先寫入你的個人化設定：
> - **App 版本號**：`v2.6.4 (Build 264)`（顯示於 App 主畫面標題列與底部）
> - **固定簽章憑證 SHA-256**：`48:B9:68:A6:4E:E2:40:71:45:50:65:7E:B1:5D:F2:04:B9:85:C8:6F:24:79:94:FB:27:F4:95:0F:55:B2:F6:E0`
> - **緊急聯絡人**：緊急聯絡人（家人）（`0920-046-104`）
> - **預設 BLE 配對碼**：`1118`（可於 App 內隨時修改）
> - **SOS 倒數秒數**：10 秒（自動傳送定位簡訊：開啟）
> - **預設導航／簡訊地圖**：Google Maps

---

## 核心功能

### 1. 內建固定 PKCS#12 簽章憑證，100% 支援直接覆蓋更新 APK（免卸載）
- 專案直接內嵌固定的簽章憑證檔 `app/smartbike-debug.p12.b64`，Gradle 編譯時會自動解碼並強制以該固定憑證簽署 `app-debug.apk`，不再依賴快取或隨機 debug 金鑰。
- 不論透過 **GitHub Actions 雲端編譯**、建立新倉庫，或使用 **本機 Android Studio** 編譯，簽章指紋完全相同，**從 v2.6.4 起所有後續更新下載後直接點擊覆蓋安裝即可，免卸載、完整保留設定**。
- *注意：若手機目前安裝的是 v2.6.3（含以前）隨機簽章舊版，請僅這一次先手動卸載舊版再安裝 v2.6.4；安裝 v2.6.4 後以後永遠免卸載直接覆蓋更新。*

### 2. BLE MTU 128 ＋ 防盜不斷線，手機永遠可一鍵開啟／關閉防盜
- **v2.6.4 修正核心**：ESP32 與 Android 連線時自動協商 **BLE ATT MTU = 128 bytes**，且遙測封包將 `ALM=` 欄位提前至前 20 bytes 內，徹底解決舊版預設 20-byte MTU 截斷防盜狀態的問題。
- **雙鍵常駐控制**：App 主畫面在驗證通過後同時顯示 **「🔒 開啟防盜」** 與 **「🔓 關閉防盜」** 雙按鈕，且發送防盜指令時自動暫停 1Hz GNSS 寫入避免 GATT 寫入碰撞，不論在警戒、3 秒倒數、緩衝或 15 秒警報中都能即時從手機關閉防盜。
- **防盜警戒行為**：進入防盜後 **BLE 保持連線不斷開**，車尾紅燈（MOS #3）**每 5 秒以 10% 亮度（PWM 26）閃一下（200ms）**；動車觸發警報時，全車燈號（100%）與蜂鳴器（MOS #4）以 **120ms 週期同步爆閃鳴叫 15 秒**。

### 3. BLE 配對碼雙端安全閘道（對不上只連線、不傳任何資料）
- 手機連線至 `ESP32_BikeLight_v26` 後，自動送出 `PIN=<配對碼>` 進行驗證。
- 若 App 配對碼與 ESP32 韌體中的 `BLE_PAIRING_PIN` 不符，雙方僅維持 BLE 連線，**完全不傳輸車燈遙測、GNSS 時速或任何控制指令（0 B/s）**。

### 4. 靜止滿 5 分鐘自動省電深睡（關 BLE ＋ 關尾燈）
- 非防盜狀態下靜止滿 5 分鐘，ESP32 會自動**關閉 BLE 射頻並關閉尾燈**進入深度休眠；下次牽車晃動即秒醒並自動恢復 BLE 廣播重連。

### 5. App 內建版本顯示 ＋ 雙閃與方向燈同步閃爍
- App 主畫面標題列與頁尾直接顯示當前版本（`v2.6.4 (Build 264)`），方便核對安裝是否已覆蓋升級成功。
- 主儀表（`MainActivity`）與系統懸浮視窗（`FloatingHudService`）皆以 **400ms 週期** 同步閃爍左轉、右轉與雙黃警示燈（`T=HAZ`）。

### 6. 多星系 GNSS 融合定位與摔車 SOS 通報
- `GnssFusionTracker` 同時結合 Google FusedLocation 與 Android 原生 `GnssStatus`（**GPS / GLONASS / Galileo / BeiDou / QZSS**），每秒將融合時速、衛星數與水平精度寫入 ESP32 並校對 RTC 時間。
- 收到 ESP32 摔車傾角 >65° 持續 5 秒之 `S=1` 訊號時，立即彈出倒數視窗；倒數歸零自動撥打緊急聯絡人並寄出含座標與地圖連結的求救簡訊。

---

## 取得安裝檔（APK）

### 方法 A：GitHub Actions 雲端自動編譯（最推薦，免裝任何軟體）

1. 開啟本倉庫上方的 **Actions** 分頁。
2. 點選最新一次 **Build ESP32 BikeLight Android APK** 建置任務（約需 2 分鐘）。
3. 出現綠勾後捲至頁面下方 **Artifacts**，下載 **`ESP32-BikeLight-v2.6.4-APK`** 解壓縮即可獲得 `app-debug.apk`。
4. 傳至 Android 手機點擊安裝（若為首次安裝，允許「安裝未知應用程式」）。

### 方法 B：使用本機 Android Studio 編譯

1. 以 **Android Studio**（Koala / Ladybug 以上，JDK 17）開啟此專案資料夾。
2. 等待 Gradle Sync 完成（Gradle 會自動解碼 `app/smartbike-debug.p12.b64` 固定簽章）。
3. 點選 **Build → Build Bundle(s) / APK(s) → Build APK(s)**。
4. 編譯輸出路徑：`app/build/outputs/apk/debug/app-debug.apk`。

---

## BLE 通訊協定與配對碼驗證

| 項目 | 值 / 格式 |
| --- | --- |
| BLE 裝置名稱 | `ESP32_BikeLight_v26` |
| BLE ATT MTU | `128 bytes`（連線後自動協商） |
| Service UUID | `4fafc201-1fb5-459e-8fcc-c5c9c331914b` |
| Telemetry Notify (ESP32 → App) | `beb5483e-36e1-4688-b7f5-ea07361b26a8` |
| Phone Sync Write (App → ESP32) | `cba1d466-344c-4be3-ab3f-189f80dd7518` |
| Command Write (App → ESP32) | `d3e60001-36e1-4688-b7f5-ea07361b26a8` |

- **ESP32 → 手機遙測（10Hz，需 `AUTH=1`，`ALM` 置前避免截斷）**：
  `T=HAZ;ALM=OFF;B=0;S=0;M=AUTO;A=0;L=2650;P=86;AUTH=1`
- **手機 → ESP32 同步（1Hz，需已驗證配對碼）**：
  `EPOCH=1765712800;SPD=24.6;SAT=26;ACC=1.8;ACK=0`
- **手機 → ESP32 控制指令**：
  - `PIN=1118`：驗證配對碼
  - `ARM_THEFT`：遠端開啟 BLE 防盜警戒
  - `DISARM_THEFT`：遠端關閉防盜警戒／警報
  - `CANCEL_SOS`：遠端取消車燈摩斯 SOS

---

## 首次使用權限檢查清單

安裝完成後首次開啟 App，請依提示授予以下權限以確保所有功能正常運作：

- **藍牙（附近裝置 / BLUETOOTH_SCAN & BLUETOOTH_CONNECT）**：自動搜尋並背景連線 `ESP32_BikeLight_v26`。
- **精準定位（ACCESS_FINE_LOCATION）**：啟用多星系 GNSS 融合時速計算與摔車定位座標。
- **顯示在其他應用程式上層（SYSTEM_ALERT_WINDOW）**：在 Google Maps 或高德地圖導航上方顯示可拖曳的懸浮方向燈與時速儀表。
- **撥打電話與傳送簡訊（CALL_PHONE / SEND_SMS）**：僅於偵測摔車且倒數未取消時自動聯繫緊急聯絡人。
- **電池最佳化設為「不受限制」**：避免背景騎乘或防盜監控期間系統休眠中斷 BLE 服務。

---

## 專案目錄結構

```text
.
├── .github/workflows/build-apk.yml          # GitHub Actions 雲端自動編譯與固定簽章驗證腳本
├── app/
│   ├── smartbike-debug.p12.b64              # 內建固定 PKCS#12 簽章憑證（確保未來永久直接覆蓋更新）
│   ├── build.gradle.kts                     # Android 模組設定（SDK 26–34、v2.6.4、固定簽章自動解碼）
│   └── src/main/
│       ├── AndroidManifest.xml              # 權限與前景服務宣告
│       ├── java/com/smartbike/v26/
│       │   ├── MainActivity.kt              # 主儀表（版本顯示、400ms 雙閃閃爍、防盜開啟／關閉雙鍵）
│       │   ├── BleBikeService.kt            # BLE MTU 128、PIN 驗證閘道、防碰撞指令寫入、1Hz GNSS 同步
│       │   ├── FloatingHudService.kt        # 地圖懸浮儀表（同步閃爍、防盜一鍵關閉）
│       │   ├── GnssFusionTracker.kt         # 多星系 GNSS + FusedLocation 融合定位引擎
│       │   ├── SosCallManager.kt            # 摔車倒數自動撥號與定位簡訊發送
│       │   ├── BleProtocol.kt               # BLE UUID 與遙測封包編解碼器
│       │   └── ContactPrefs.kt              # 本機偏好設定儲存（配對碼、聯絡人、地圖）
│       └── res/layout/                      # 主畫面與懸浮窗 XML 版面
├── README.md                                # 完整說明文件
└── README_APK_BUILD.md                      # 快速編譯與故障排除指南
```

---

## 常見問題排除

- **覆蓋安裝 APK 時出現「套件與現有套件衝突」？**
  若手機目前裝的是 v2.6.3（含以前）隨機簽章舊版，請**僅這一次**手動卸載舊版，再安裝 v2.6.4；從 v2.6.4 起所有後續版本皆內建同一把固定 PKCS#12 簽章憑證，往後都能直接覆蓋更新。
- **手機按關閉防盜沒反應？**
  請確認 ESP32 車燈端也已燒錄 **v2.6.4-BLE** 韌體（支援 BLE MTU 128 與 `ALM=` 置前遙測），並確認 App 標題列顯示 `v2.6.4` 且配對碼已驗證通過。
- **連上藍牙卻沒有顯示方向燈或時速？**
  請確認 App 主畫面輸入的 **BLE 配對碼** 與燒錄到 ESP32 韌體中的 `BLE_PAIRING_PIN` 完全相同（預設 `1118`）。配對碼不符時會刻意保持連線但停止所有資料傳輸。
- **停車 5 分鐘後 BLE 斷線了？**
  此為省電深睡機制（非防盜狀態靜止超過 5 分鐘會自動關閉 BLE 與尾燈）；只要輕晃或牽動車身即可自動喚醒並重新連線。
