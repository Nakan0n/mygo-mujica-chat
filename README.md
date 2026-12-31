# MyGO × Ave Mujica 聊天空間

MyGO!!!!! 與 Ave Mujica 十位成員的同人聊天 App：十人私聊加大群，支援離線使用與桌面自動更新。

> 非官方同人作品，與 Bushiroad 及 BanG Dream! 企劃無關。截圖與示範資料均為虛構。

## 功能

- **十人私聊＋大群**：高松燈、千早愛音、要樂奈、長崎爽世、椎名立希、三角初華、若葉睦、八幡海鈴、祐天寺若麥、豐川祥子
- **自建群聊**：自由組合任意成員
- **動態**：成員會發動態，你也可以發
- **記憶互通**：私信內容只給本人記，群聊裡的見聞大家都記得
- **主動發消息**：成員會不定時主動找你聊天（四檔頻率可調）
- **聊天細節**：@、引用、拍一拍、Tapback、正在輸入、微信式時間分隔、置頂與左滑操作
- **成員主頁**：SNS 式個人頁、鎖屏壁紙、群聊專屬色
- **多引擎 BYOK**：可填自己的 API Key（DeepSeek 等），Key 只存在你的裝置上
- **Fish 語音**：填自己的 Fish Audio API Key 後，成員回覆可以出聲
- **液態玻璃底欄**：拖動透鏡跟手移動
- **離線使用**：資料存在本機，不用註冊帳號

## 截圖

| 聊天列表 | 私聊 | 群聊 |
|---|---|---|
| ![聊天列表](docs/screenshots/01-chat-list.jpg) | ![私聊](docs/screenshots/02-private-chat.jpg) | ![群聊](docs/screenshots/03-group-chat.jpg) |

| 動態 | 成員主頁 | 我的／設定 |
|---|---|---|
| ![動態](docs/screenshots/04-moments.jpg) | ![成員主頁](docs/screenshots/05-member-profile.jpg) | ![我的／設定](docs/screenshots/06-my-settings.jpg) |

## 下載

到 [Releases](https://github.com/Nakan0n/mygo-mujica-chat/releases) 下載最新版：

- **Windows**：`MyGO.Mujica.Chat_x64-setup.exe`
- **macOS**：`MyGO.Mujica.Chat_universal.dmg`（Intel／Apple Silicon 通用；未經 Apple 公證，首次打開請右鍵 → 打開）
- **Android**：`app-debug.apk`
- **iOS**：需 Apple 簽名／TestFlight，暫無直接安裝包
- **免安裝**：下載源碼 zip，解壓後雙擊 `index.html` 即可在瀏覽器使用

桌面版（Windows／macOS）支援自動更新：有新版時啟動會靜默下載安裝並重啟，資料與設定不會被覆蓋。

## 使用說明

1. 打開 App，先在「我的」改成你的名字和頭像
2. 想接真模型：在設定「聊天引擎」填自己的 API Key；不填也能用內建回覆
3. 想聽語音：在設定填 Fish Audio API Key 並打開語音開關

所有聊天資料只存在你的裝置本機，不會上傳。

## 開發

前端為原生 HTML/CSS/JS（`index.html`、`app.js`、`app.css`、`offline-backend.js`），桌面版用 Tauri，行動版用 Capacitor。GitHub Actions（`.github/workflows/build.yml`）自動構建四平台並發布到 Releases，桌面版更新包帶簽名校驗（`latest.json`）。

發新版時記得同步升 `src-tauri/tauri.conf.json`、`src-tauri/Cargo.toml`、`package.json` 的版本號。
