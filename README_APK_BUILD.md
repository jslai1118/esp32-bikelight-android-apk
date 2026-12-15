# ESP32 智慧腳踏車燈組 v2.6.4-BLE — APK 編譯與部署指南

詳細架構、BLE 協定與權限說明請同步參考同目錄的 [`README.md`](./README.md)。

此專案已預先整合你的緊急聯絡人（緊急聯絡人（家人） / 0920-046-104）、**App 內建版本顯示（v2.6.4）**、**內建固定 PKCS#12 簽章憑證（`app/smartbike-debug.p12.b64`，v2.6.4 起所有新版本可直接覆蓋更新 APK，免卸載重裝）**、**BLE MTU 128 與手機常駐「開啟防盜／關閉防盜」雙鍵**、**BLE 配對碼驗證（預設 `1118`，碼不符僅連線不傳資料）**、**防盜不斷線（尾燈每 5 秒 10% 閃一下、警報 120ms 同步爆閃）**、**靜止 5 分鐘關 BLE 關尾燈**、**手機儀表＋懸浮窗雙閃同步閃爍**與**多星系 GNSS 融合定位**。

## 方法 A：免安裝任何軟體，用 GitHub 雲端 2 分鐘自動產生 APK（最推薦）

1. 登入免費的 [GitHub](https://github.com)，點右上角 **+** → **New repository**（或使用原本倉庫）。
2. 將解壓縮後的所有檔案（包含 `.github/workflows/build-apk.yml` 與 `app/smartbike-debug.p12.b64`）上傳或推送到該倉庫。
3. 切到倉庫上方的 **Actions** 分頁，點選 **Build ESP32 BikeLight Android APK** → 等待約 2 分鐘出現綠勾。
4. 在最下方 **Artifacts** 點擊 **`ESP32-BikeLight-v2.6.4-APK`** 下載即可取得 `app-debug.apk`！
5. **直接覆蓋更新說明**：專案已直接內嵌固定簽章憑證（SHA-256：`48:B9:68:A6:4E:E2:40:71:45:50:65:7E:B1:5D:F2:04:B9:85:C8:6F:24:79:94:FB:27:F4:95:0F:55:B2:F6:E0`）。若手機目前裝的是 v2.6.3 以前的舊版，請先手動卸載一次再安裝 v2.6.4；**之後升級 v2.6.5、v2.7.0… 皆可直接點擊覆蓋更新，無須卸載**。

## 方法 B：使用本機 Android Studio 產生 APK

1. 開啟 **Android Studio**（Ladybug / Koala 以上，JDK 17），點選 **Open** 並選擇此專案資料夾。
2. 等待右下角 Gradle Sync 完成（會自動解碼 `app/smartbike-debug.p12.b64` 並套用固定簽章）。
3. 點選上方選單 **Build → Build Bundle(s) / APK(s) → Build APK(s)**。
4. 編譯完成後即可在 `app/build/outputs/apk/debug/app-debug.apk` 找到安裝檔。

## v2.6.4 更新重點

- **真正固定簽章直接覆蓋更新**：移除不穩定的 CI 隨機金鑰產生，改將固定 PKCS#12 憑證內建於專案原始碼（`app/smartbike-debug.p12.b64`），任何環境編譯的簽章 100% 相同。
- **修復手機無法關閉防盜**：ESP32 與 Android 同步協商 **BLE MTU = 128** 且遙測封包將 `ALM=` 置於前 20 bytes 內避免截斷；App 主畫面常駐顯示 **「🔒 開啟防盜」** 與 **「🔓 關閉防盜」** 雙按鈕，且發送指令時自動避讓 1Hz GNSS 寫入防止 GATT 碰撞。
- **App 內顯示版本號**：主畫面頂部與底部皆顯示 `v2.6.4 (Build 264)`，升級一目了然。
