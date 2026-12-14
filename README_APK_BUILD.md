# ESP32 智慧腳踏車燈組 v2.6.2-BLE — Android 伴侶 App 專案（多星系 GNSS 融合版）

此專案已預先整合你設定的緊急聯絡人（緊急聯絡人（家人） / 0920-046-104）、ESP32 BLE GATT 協定、Google Maps／高德地圖上層懸浮方向燈儀表、**多星系 GNSS 融合定位（GPS + GLONASS + Galileo + BeiDou + QZSS）**、即時時速／手機時間同步與摔車自動撥號。

## 方法 A：免安裝任何軟體，用 GitHub 雲端 2 分鐘自動產生 APK（最推薦）

1. 登入免費的 [GitHub](https://github.com)，點右上角 **+** → **New repository**（例如命名 `esp32-bikelight-apk`，可設 Private 私人倉庫）。
2. 將解壓縮後的所有檔案（包含隱藏資料夾 `.github/workflows/build-apk.yml`）上傳或 `git push` 到該倉庫。
3. 切到倉庫上方的 **Actions** 分頁，點選 **Build ESP32 BikeLight Android APK** → **Run workflow**（或 push 後自動開始）。
4. 等待約 2 分鐘出現綠勾後，點進該次執行紀錄，在最下方 **Artifacts** 點擊 **`ESP32-BikeLight-v2.6.2-APK`** 下載即可取得 `app-debug.apk`！
5. 將 `app-debug.apk` 傳到 Android 手機點擊安裝（允許「安裝未知來源應用程式」）。

## 方法 B：使用本機 Android Studio 產生 APK

1. 開啟 **Android Studio**（Ladybug / Koala 以上），點選 **Open** 並選擇此專案資料夾。
2. 等待右下角 Gradle Sync 自動下載相依套件完成。
3. 點選上方選單 **Build → Build Bundle(s) / APK(s) → Build APK(s)**。
4. 編譯完成後點擊右下角通知 **locate**，即可在 `app/build/outputs/apk/debug/app-debug.apk` 找到安裝檔。

## 首次在手機上開啟的權限檢查

- **藍牙掃描與連線**：連接 `ESP32_BikeLight_v26`。
- **精準定位（多星系 GNSS 融合）**：同時監聽 Android 原生 `GnssStatus`（GPS／GLONASS／Galileo／BeiDou／QZSS 五星系衛星顆數與定位精度）並與 Google FusedLocation 加權融合，計算抗高樓飄移之騎乘時速每秒同步回 ESP32，並在摔車簡訊附帶高精度定位連結。
- **顯示在其他應用程式上層**：讓方向燈、時速與衛星精度懸浮條常駐在 Google Maps／高德地圖導航畫面上方。
- **撥打電話與發送簡訊**：摔車倒數結束未取消時自動直撥緊急聯絡人並傳送定位。
