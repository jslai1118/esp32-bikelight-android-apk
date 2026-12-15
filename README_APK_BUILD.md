# ESP32 智慧腳踏車燈組 v2.6.3-BLE — Android 伴侶 App 專案

此專案已預先整合你設定的緊急聯絡人（緊急聯絡人（家人） / 0920-046-104）、**BLE 配對碼驗證（預設 `123456`，碼不符僅連線不傳資料）**、**防盜不斷線與手機一鍵解除防盜**、**手機儀表＋懸浮窗雙閃同步閃爍**、**多星系 GNSS 融合定位（GPS + GLONASS + Galileo + BeiDou + QZSS）**，以及**固定簽章金鑰（未來新版本可直接覆蓋更新 APK，免卸載重裝）**。

## 方法 A：免安裝任何軟體，用 GitHub 雲端 2 分鐘自動產生 APK（最推薦）

1. 登入免費的 [GitHub](https://github.com)，點右上角 **+** → **New repository**（或使用原本倉庫）。
2. 將解壓縮後的所有檔案（包含隱藏資料夾 `.github/workflows/build-apk.yml`）上傳或推送到該倉庫。
3. 切到倉庫上方的 **Actions** 分頁，點選 **Build ESP32 BikeLight Android APK** → 等待約 2 分鐘出現綠勾。
4. 在最下方 **Artifacts** 點擊 **`ESP32-BikeLight-v2.6.3-APK`** 下載即可取得 `app-debug.apk`！
5. 首次建置時，Actions 會自動在你的倉庫建立並永久保存 `app/smartbike-debug.jks` 固定簽章檔；**從 v2.6.3 起的所有後續版本皆使用同一把金鑰簽署，下載新 APK 後直接點擊覆蓋更新即可，無須先卸載舊版**（若手機上裝的是 v2.6.2 隨機簽章舊版，僅這一次升級到 v2.6.3 需要先卸載一次）。

## 方法 B：使用本機 Android Studio 產生 APK

1. 開啟 **Android Studio**（Ladybug / Koala 以上），點選 **Open** 並選擇此專案資料夾。
2. 等待右下角 Gradle Sync 自動下載相依套件完成。
3. 點選上方選單 **Build → Build Bundle(s) / APK(s) → Build APK(s)**。
4. 編譯完成後點擊右下角通知 **locate**，即可在 `app/build/outputs/apk/debug/app-debug.apk` 找到安裝檔。

## v2.6.3 新功能與權限檢查

- **BLE 配對碼安全閘道**：連線後手機會自動送出 `PIN=` 指令；若配對碼與 ESP32 韌體內的 `BLE_PAIRING_PIN` 不符，僅維持連線，雙向完全不傳輸任何車燈／GNSS 資料。
- **防盜不斷線＋手機遠端解除**：車燈長按左鍵 2 秒或在手機按「啟動防盜」後，BLE 持續連線不中斷，移動觸發警報時可直接從手機主畫面或懸浮窗一鍵「解除防盜」。
- **雙閃與方向燈同步閃爍**：主畫面儀表與地圖懸浮窗皆以 400ms 週期閃爍左／右／雙黃燈（`HAZ`）。
- **精準定位（多星系 GNSS 融合）**：同時監聽 Android 原生 `GnssStatus`（GPS／GLONASS／Galileo／BeiDou／QZSS）並與 Google FusedLocation 加權融合。
