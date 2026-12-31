MyGO!!!!! × Ave Mujica 聊天空間 — App 工程包（最新版介面 · 脫敏示範資料）
打包時間：2026-12-30T19:07:39.823Z

這包同時是離線版和四平台 App 工程，介面與最新版聊天空間一致：
液態玻璃分頁、十人私聊、十人大群、自建群、動態、成員主頁、我的頁、
拍一拍、傳送特效、Tapback、@提及、斜線指令、AI 語音都在。
十人原圖頭像、全身圖、原作 SNS 頭像、鎖屏壁紙已經直接放在
avatars/、sns/、wallpapers/，www/ 裡也有同一份（App 實際打包的那份）。
App 構建方法（Windows/macOS/Android/iOS）見 APP.md。

關於資料（重要）
包裡只有虛構示範資料：一位叫「小葵」的示範用戶和十位成員的日常聊天、
動態和個人頁，方便打開就看到真實使用感、也方便截圖。示範資料不是
任何真實用戶的資料，包裡沒有任何人的聊天紀錄，也沒有 API Key。
示範內容都可以在 App 裡改掉或刪掉：在「我的」改成你自己的資料，
聊天可以逐個清空，動態可以長按刪除，自建群可以解散。

直接用
1. 解壓這個 zip，整個資料夾放在一起（不要只把 index.html 單獨拿出來，
   介面檔案和頭像壁紙在旁邊，要一起放）。
2. 雙擊 index.html 用瀏覽器打開，或照 APP.md 構建成 App。
3. 要她們回覆，去主頁設定「聊天引擎」填你自己的 API Key（DeepSeek、
   OpenAI、Claude、通義千問、Kimi、智譜、Gemini、矽基流動、OpenRouter
   或自訂 OpenAI 相容端點都可以）。Key 只存在這台裝置的瀏覽器/App 裡，
   只會直接傳給你選的那家 API，不會寫進這個包、也不會上傳到別處。
   注意：空間的內建引擎是空間專屬的，離線版沒有，一定要用自己的 Key。
   如果某家 API 不允許瀏覽器直接呼叫（CORS），換一家或用自訂端點。
4. AI 語音同理：在主頁設定「AI 語音接入」填自己的 Fish Audio Key
   （或自訂 TTS 端點），再到私聊設定開啟。

資料夾裡有什麼
- index.html          入口，雙擊打開
- app.js / app.css    最新版空間介面本體
- offline-backend.js  本地資料層（示範資料、聊天邏輯、引擎呼叫都在這）
- avatars/            十人原圖頭像（<id>.webp）和全身圖（<id>-full.webp）
- sns/                原作 SNS 頭像（流星、睡蓮、熊貓、黃瓜花……）
- wallpapers/         十人私聊鎖屏壁紙（<id>.webp）
- data.json           虛構示範資料（小葵與十人的日常）+ 人設
- www/                App 實際打包的前端（與根目錄同一份）
- package.json / capacitor.config.json / src-tauri/ / .github/workflows/
                      App 工程設定：Tauri 桌面 + Capacitor 移動 + GitHub 自動構建
- APP.md              四個平台怎麼構建、怎麼發版

想換圖：把新圖改成同名檔案覆蓋過去就行，例：睦的頭像是 avatars/mutsumi.webp，
壁紙是 wallpapers/mutsumi.webp（root 和 www/ 兩份都要換，或改完跑 npm run sync-web）。
成員 id：tomori 燈、anon 愛音、rana 樂奈、soyo 爽世、taki 立希、
sakiko 祥子、mutsumi 睦、umiri 海鈴、nyamu 若麥、uika 初華。

你在這裡聊的新訊息、動態和個人資料存在這台裝置的 localStorage 裡
（同一個瀏覽器/App、同一個檔案位置）。換裝置不會自動同步。
主動訊息在 App 開著的時候會按設定頻率檢查（需要先填 API Key）；
群聊壁紙的「根據成員生成」在離線版用不了，可以從相冊選或用成員意象壁紙。

指令：/全員 /繼續 /點名 名字 /話題 … /場景 … /安慰 /吐槽 /問答 /演出 /特效 /記憶 …
