# 畢業感謝電子卡片

給老師的互動式電子賀卡：拆信封動畫 → 拍立得照片 → 感謝文字。純 HTML / CSS / JavaScript，不需要安裝任何套件或建置。

## 檔案說明

| 檔案 | 用途 |
| --- | --- |
| `index.html` | 頁面內容（老師稱呼、感謝文字、署名、日期都在這裡） |
| `style.css` | 配色與動畫 |
| `script.js` | 拆信封的流程控制 |
| `images/photo.jpg` | 卡片裡的照片 |

## 部署到 GitHub Pages

1. 登入 GitHub，點右上角 **+** → **New repository**，取個名字（例如 `thank-you-card`），選 **Public**，建立。
2. 在新倉庫頁面點 **uploading an existing file**，把資料夾**裡面**的所有檔案與 `images` 資料夾一起拖進去（`index.html` 必須在倉庫最外層），按 **Commit changes**。
3. 進入 **Settings → Pages**，在 **Build and deployment** 的 **Branch** 選 `main`、資料夾選 `/ (root)`，按 **Save**。
4. 等待約 1～2 分鐘，頁面上方會出現網址：`https://你的帳號.github.io/倉庫名稱/`，把這個連結傳給老師即可。

### 使用 Git 指令的方式

```bash
cd graduation-card-site
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/你的帳號/倉庫名稱.git
git push -u origin main
```

之後到 **Settings → Pages** 照上面第 3 步設定即可。

## 修改內容

- **文字**：打開 `index.html`，搜尋「親愛的洪老師」，直接改文字。
- **照片**：用新照片取代 `images/photo.jpg`（檔名保持一樣），建議寬度 900 px 左右、檔案小於 500 KB，載入會比較快。
- **顏色**：`style.css` 最前面 `:root` 裡的 `--bg`、`--accent`、`--cover` 等變數。
- 修改後重新上傳或 `git push`，約一分鐘後網頁就會更新（若沒變化，請強制重新整理）。

## 隱私提醒

免費的 GitHub Pages 需要公開倉庫，知道網址的人都能看到頁面與照片，倉庫裡的原始檔也是公開的。若不想公開孩子的照片，可考慮在確認老師收到後，把倉庫改為 Private 或刪除。
