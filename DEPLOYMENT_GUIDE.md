
# SmartFinance AI 佈署指南

本指南將協助您將此財務管理系統佈署至 GitHub Pages，並配置 Firebase 與 Gemini AI。

## 步驟一：準備開發環境

1. **GitHub 儲存庫**：在 GitHub 上建立一個新的私有或公開儲存庫。
2. **Firebase 設定**：
   - 前往 [Firebase Console](https://console.firebase.google.com/) 建立新專案。
   - 在專案中啟用 **Authentication** (電子郵件/密碼) 與 **Firestore Database**。
   - 在專案設定中新增「網頁應用程式」，並複製 `firebaseConfig` 物件。
3. **Google AI Studio**：
   - 前往 [Google AI Studio](https://aistudio.google.com/) 取得您的 **API KEY**。

## 步驟二：設定 GitHub Secrets

在您的 GitHub 儲存庫頁面中，點擊 `Settings` -> `Secrets and variables` -> `Actions` -> `New repository secret`，新增以下兩個機密：

1. `API_KEY`: 您的 Gemini API 金鑰。
2. `FIREBASE_CONFIG`: 將您的 Firebase Config 物件轉為字串貼上，例如：
   ```json
   {"apiKey": "...", "authDomain": "...", "projectId": "...", "storageBucket": "...", "messagingSenderId": "...", "appId": "..."}
   ```

## 步驟三：建立佈署 Workflow

在儲存庫中建立 `.github/workflows/deploy.yml` 檔案（內容見下方），這將在您每次推送代碼時自動執行：
- **Build**: 安裝依賴並建置生產環境檔案。
- **Deploy**: 將 `dist` 資料夾發布至 `gh-pages` 分支。

## 步驟四：GitHub Pages 設定

待 Actions 第一次執行成功後：
1. 前往 `Settings` -> `Pages`。
2. `Build and deployment` -> `Source` 選擇 `Deploy from a branch`。
3. `Branch` 選擇 `gh-pages` 且路徑為 `/ (root)`。

## 注意事項
- **白色畫面處理**：本專案已在 `vite.config.ts` 設定 `base: './'` 並在 `index.tsx` 使用 `HashRouter`，可有效避免 GitHub Pages 常見的路由導致白畫面問題。
- **環境變數安全性**：機密資訊僅存於 GitHub Actions 運行環境中，不會直接暴露在源代碼裡。

---

## 佈署專用的 deploy.yml 內容 (請自行複製)

```yaml
name: Build and Deploy

on:
  push:
    branches:
      - main

permissions:
  contents: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Set up Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'

      - name: Install dependencies
        run: npm install

      - name: Build
        env:
          API_KEY: ${{ secrets.API_KEY }}
          FIREBASE_CONFIG: ${{ secrets.FIREBASE_CONFIG }}
        run: npm run build

      - name: Upload Build Artifact
        uses: actions/upload-artifact@v4
        with:
          name: dist
          path: dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Download Build Artifact
        uses: actions/download-artifact@v4
        with:
          name: dist
          path: dist

      - name: Deploy to GitHub Pages
        uses: JamesIves/github-pages-deploy-action@v4
        with:
          folder: dist
          branch: gh-pages
```
