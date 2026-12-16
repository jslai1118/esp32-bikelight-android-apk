# 📦 APK 取得與安裝快速指南（v2.6.5）

完整功能介紹與使用方式請參考同目錄的 [`README.md`](./README.md) 👋

## 方法一：透過 GitHub Actions 雲端自動打包（推薦，免裝開發工具）

1. 將本專案檔案上傳或推送到你的 GitHub 倉庫。
2. 切換到倉庫上方的 **Actions** 分頁，點選 **Build ESP32 BikeLight Android APK**，等待約 2 分鐘出現綠色勾勾。
3. 捲動到頁面下方的 **Artifacts**，下載 **`ESP32-BikeLight-v2.6.5-APK`** 解壓縮，就能取得 `app-debug.apk`。
4. 傳送到 Android 手機點擊安裝即可（首次安裝請允許安裝未知來源應用程式）。

## 方法二：使用本機 Android Studio 編譯

1. 使用 **Android Studio**（建議 JDK 17 以上）開啟本專案資料夾。
2. 等待專案同步完成後，點選 **Build → Build Bundle(s) / APK(s) → Build APK(s)**。
3. 完成後即可在 `app/build/outputs/apk/debug/app-debug.apk` 找到安裝檔。

## 小提醒

- **初次開啟設定**：安裝後請到 App 內的「⚙️ 應用設定」分頁設定你的藍牙配對碼、緊急聯絡人、SOS 顯示方式與導航／簡訊地圖。
- **覆蓋更新免卸載**：從 v2.6.4 起已支援直接覆蓋更新（若手機原本是 v2.6.3 或更舊版本，僅需這一次先手動卸載再安裝）。
