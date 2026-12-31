# App 工程（最新版介面 · 脫敏示範資料 · 原圖已打包就位）

這個包就是完整工程，介面與最新版聊天空間一致，不用手動覆蓋任何圖片：
十人原圖頭像、全身圖、原作 SNS 頭像、壁紙已經放在根目錄的
avatars/、sns/、wallpapers/，同時也在 www/ 裡各一份——www/ 是
Tauri（Windows/macOS）和 Capacitor（Android/iOS）實際打包的資料夾，
所以四個平台裝出來的 App 直接就是原圖版。

## 四個平台
- Windows / macOS：Tauri 2（src-tauri/）
- Android / iOS：Capacitor 7（capacitor.config.json，webDir=www；
  android/、ios/ 原生工程由 `npx cap add android|ios` 生成，CI 會自動生成）
- 共用前端：根目錄 index.html + app.js/app.css（最新版介面）+
  offline-backend.js（本地資料層）+ avatars/sns/wallpapers，
  `npm run sync-web` 同步到 www/（改了圖或介面後跑一次即可）
- 資料：包裡只有虛構示範資料（小葵與十人的日常），沒有任何真實
  用戶資料、聊天紀錄或 API Key；使用者自己的資料只存在其裝置上。

## 本地構建
```bash
npm install
npm run dev            # web 預覽 http://localhost:1420
npm run build:desktop  # Windows .exe 或 macOS .dmg（在對應系統上跑）
npm run android        # 同步並用 Android Studio 打開（需 JDK 21 + Android SDK 35；Capacitor 7 用 Java 21，JDK 17 會失敗）
npm run build:android  # 命令行出可直接安裝的 APK
npm run ios            # 同步並用 Xcode 打開（必須 Mac + Xcode + CocoaPods）
```

## GitHub 自動構建
整包上傳到倉庫後，推標籤 `v2.0.0`（或在 Actions 頁手動 Run workflow）
就會跑 .github/workflows/build.yml：Windows、macOS、Android 三個安裝包
會自動附到該標籤的 GitHub Release（也可在該次 run 的 Artifacts 下載）；
iOS 跑無簽名編譯驗證，真機安裝要 Apple Developer 簽名 + TestFlight
（Mac 上 npm run ios 後 Archive）。macOS runner 排隊較久是 GitHub
容量問題，等它跑完即可，不要取消；Windows/Android 一般幾分鐘出包。

注意：原圖是官方角色素材，個人自用沒問題；把倉庫或 Release 公開
分發前請留意版權。API Key 不在包裡，App 裡在設定頁填自己的。
