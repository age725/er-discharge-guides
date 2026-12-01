# 急診個人化衛教與出院指導（免 API・純前端 GitHub Pages 版）

專為急診臨床醫師設計的出院衛教與檢查報告個人化輔助網頁。採用 **純靜態前端（HTML / CSS / JS）**，完全不需要任何 API Key 或後端伺服器，也不儲存任何病人病歷，部署於 GitHub Pages 後即可在醫院診間電腦、值班室或手機隨開即用。

## 核心特色

### 1. ✨ 客製化個人衛教（貼上檢查報告・免 API 三步驟）
1. **零伺服器存檔・離開即清空**：所有檢查報告與客製化衛教文字僅暫存在瀏覽器當下分頁的記憶體中，關閉分頁或點擊頂部「🗑️ 清除病人資料」即徹底歸零（僅保留您設定的院所諮詢電話與護眼模式）。
2. **台灣檢查報告自動去識別化（PHI Redaction）**：於本機瀏覽器自動偵測並遮罩身分證字號、病歷號（Chart No.）、病人姓名、手機、市話、Email 與地址，同時**刻意保留病人年齡與性別**（出生年月日自動換算為「約 X 歲」後遮罩精確生日），兼顧個資保護與個人化衛教精準度。
3. **個人化衛教專家 Prompt 打包**：
   - 可選擇衛教對象（一般成人、長輩／照顧者極度白話、兒科家長、進階詳細版）與篇幅（完整 A4 衛教單／精簡 LINE 或 HIS 版）。
   - 嚴格指令要求 AI **忠於檢查報告實際數值與臨床摘要，絕不捏造未出現的數據或藥名**，將抽血（Lab）、尿液（UA）、心電圖（EKG）、X 光與 CT 報告翻譯為溫暖白話的居家照護、立即返診警訊（Red Flags）與門診追蹤建議。
4. **一鍵清理 Markdown 並複製 / A4 個人化衛教單列印**：
   - 貼回 AI 產出的個人衛教單後，可微調字句、一鍵清除 `**`、`###` 等 Markdown 符號並複製純文字（貼入 HIS 或 LINE）。
   - 內建 `@media print` 專用 A4 排版，列印時自動隱藏操作介面與原始檢查報告，只印出乾淨正式的《急診個人化出院衛教單》（含列印時間、院所諮詢電話、本次就醫主題與個別出院醫囑）。

### 2. 📚 標準常見衛教單（10 項快速查閱／列印）
- 內建 10 項急診常見出院衛教（發燒／上呼吸道感染、急性腸胃炎、輕微頭部外傷觀察、傷口縫合／撕裂傷照護、扭傷／拉傷與石膏／副木照護、泌尿道感染、急性眩暈／頭暈、急性過敏反應／蕁麻疹、泌尿道結石／腎絞痛、急性氣喘／支氣管痙攣緩解後），支援即時搜尋、分類篩選、一鍵複製與單張／多張 A4 列印。
- 後續若需增修標準衛教項目，只需直接編輯 `app.js` 的 `DISCHARGE_GUIDES` 陣列即可。

---

## 本機快速預覽（macOS / Windows）

此工具為純靜態網頁，直接用瀏覽器雙擊開啟 `index.html` 即可使用；或使用本機伺服器啟動（預設 `http://localhost:8081`）：

- **macOS**：執行 `./start_mac.sh`（首次使用前若無執行權限，請先執行 `chmod +x start_mac.sh`）
- **Windows**：雙擊執行 `start_win.bat`

---

## 如何部署到 GitHub Pages（免費、3 分鐘完成）

1. 登入您的 [GitHub](https://github.com/)，點擊右上角 `+` → **New repository**。
2. Repository name 可取名為例如 `er-discharge-guides`（Public 公開即可；本專案不含任何 API Key 或病人個資），點擊 **Create repository**。
3. 將本資料夾推送到該 Repository 的 `main` 分支：
   ```bash
   git remote add origin https://github.com/<您的帳號>/er-discharge-guides.git
   git push -u origin main
   ```
4. 進入該 Repository 的 **Settings** → 左側選單點選 **Pages**。
5. 在 **Build and deployment** → **Source** 選擇 **Deploy from a branch**，Branch 選擇 `main`、資料夾選擇 `/ (root)`，點擊 **Save**。
6. 等待約 1 分鐘重新整理頁面，上方即會出現您的專屬網址（例如 `https://<您的帳號>.github.io/er-discharge-guides/`），在醫院電腦打開網址並加入書籤即可永久免費使用！

---

## 檔案結構

- `index.html`：雙分頁主頁面結構（客製化個人衛教 3 步驟工作區＋標準衛教快查）與 A4 專屬列印容器
- `styles.css`：低眩光醫療風樣式表、夜間護眼模式、雙欄工作區與 `@media print` A4 列印規則
- `app.js`：本機個資去識別化引擎、個人化衛教 Prompt 打包器、Markdown 清理、`DISCHARGE_GUIDES` 標準衛教庫與列印控制
- `start_mac.sh` / `start_win.bat`：雙平台本機預覽啟動腳本
- `.gitignore`：資安與環境忽略清單（排除 `.env`、金鑰憑證與系統暫存檔）

---

## 關鍵字與標籤

#急診醫學 #出院衛教 #個人化衛教 #檢查報告翻譯 #去識別化 #GitHubPages #Prompt工程 #臨床工具 #A4列印 [[臨床衛教單]] [[急診個人化衛教與出院指導]] [[臨床醫學]]
