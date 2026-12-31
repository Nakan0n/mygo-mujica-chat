# MyGO × Ave Mujica 聊天空间

MyGO!!!!! 与 Ave Mujica 十位成员的同人聊天 App：十人私聊加大群，支援离线使用与桌面自动更新。

> 非官方同人作品，与 Bushiroad 及 BanG Dream! 企划无关。截图与示范资料均为虚构。

## 功能

- **十人私聊＋大群**：高松灯、千早爱音、要乐奈、长崎爽世、椎名立希、三角初华、若叶睦、八幡海铃、祐天寺若麦、丰川祥子
- **自建群聊**：自由组合任意成员
- **动态**：成员会发动态，你也可以发
- **记忆互通**：私信内容只给本人记，群聊里的见闻大家都记得
- **主动发消息**：成员会不定时主动找你聊天（四档频率可调）
- **聊天细节**：@、引用、拍一拍、Tapback、正在输入、微信式时间分隔、置顶与左滑操作
- **成员主页**：SNS 式个人页、锁屏壁纸、群聊专属色
- **多引擎 BYOK**：可填自己的 API Key（DeepSeek 等），Key 只存在你的装置上
- **Fish 语音**：填自己的 Fish Audio API Key 后，成员回复可以出声
- **液态玻璃底栏**：拖动透镜跟手移动
- **离线使用**：资料存在本机，不用注册帐号

## 截图

| 聊天列表 | 私聊 | 群聊 |
|---|---|---|
| ![聊天列表](docs/screenshots/01-chat-list.jpg) | ![私聊](docs/screenshots/02-private-chat.jpg) | ![群聊](docs/screenshots/03-group-chat.jpg) |

| 动态 | 成员主页 | 我的／设定 |
|---|---|---|
| ![动态](docs/screenshots/04-moments.jpg) | ![成员主页](docs/screenshots/05-member-profile.jpg) | ![我的／设定](docs/screenshots/06-my-settings.jpg) |

## 下载

到 [Releases](https://github.com/Nakan0n/mygo-mujica-chat/releases) 下载最新版：

- **Windows**：`MyGO.Mujica.Chat_x64-setup.exe`
- **macOS**：`MyGO.Mujica.Chat_universal.dmg`（Intel／Apple Silicon 通用；未经 Apple 公证，首次打开请右键 → 打开）
- **Android**：`app-debug.apk`
- **iOS**：用 AltStore 安装，见下面教程
- **免安装**：下载源码 zip，解压后双击 `index.html` 即可在浏览器使用

桌面版（Windows／macOS）支援自动更新：有新版时启动会静默下载安装并重启，资料与设定不会被覆盖。

**iOS 安装教程（AltStore）**

iOS 不允许直接安装 App Store 以外的 App，所以要用免费工具 AltStore 装一次，之后更新都在手机上完成。AltStore 不能在 iPhone 上直接下载，是电脑通过数据线装进手机的。

准备：一台电脑（Windows 或 Mac）、iPhone、数据线、你的 Apple ID。

1. 电脑打开 altstore.io，下载 AltServer 并安装。Windows 还要从苹果官网装 iTunes 和 iCloud
2. 数据线连接 iPhone，解锁并点「信任这台电脑」
3. 开 Wi-Fi 同步：Mac 在访达里选 iPhone，勾「在 Wi-Fi 上显示此 iPhone」；Windows 在 iTunes 里勾「通过 Wi-Fi 与此 iPhone 同步」
4. 点电脑上的 AltServer 图标 → Install AltStore → 选你的 iPhone，输入 Apple ID。AltStore 会通过数据线装到手机上
5. iPhone 桌面会出现 AltStore 图标。先去设置 → 通用 → VPN 与设备管理，点你的 Apple ID → 信任；iOS 16 以上如果提示，再去设置 → 隐私与安全性打开开发者模式
6. 打开 AltStore，登录同一个 Apple ID
7. 在 Sources 页点 +，贴上我们的源地址：https://raw.githubusercontent.com/Nakan0n/mygo-mujica-chat/main/altstore-source.json
8. 找到 MyGO × Ave Mujica，点 Free 安装

之后：新版会出现在 AltStore 的更新列表，点一下就更新。免费签名 7 天过期，电脑开着 AltServer、同一 Wi-Fi 会自动续签；过期打不开时打开 AltStore 点 Refresh 就好。

## 使用说明

1. 首次打开会引导你填昵称、选头像
2. 想接真模型：在设定「聊天引擎」填自己的 API Key；不填也能用内建回复
3. 想听语音：在设定填 Fish Audio API Key 并打开语音开关

所有聊天资料只存在你的装置本机，不会上传。

## 开发

前端为原生 HTML/CSS/JS（`index.html`、`app.js`、`app.css`、`offline-backend.js`），桌面版用 Tauri，行动版用 Capacitor。GitHub Actions（`.github/workflows/build.yml`）自动构建四平台并发布到 Releases，桌面版更新包带签名校验（`latest.json`）。

发新版时记得同步升 `src-tauri/tauri.conf.json`、`src-tauri/Cargo.toml`、`package.json` 的版本号。
