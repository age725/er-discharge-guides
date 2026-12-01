# 急診出院衛教重點（免 API・純前端 GitHub Pages 版）

專為急診臨床照護與病人離院指導設計的靜態衛教網頁工具。採用 **純靜態前端（HTML / CSS / JS）**，完全不需要任何 API Key 或後端伺服器，也不會上傳任何病人資料，部署於 GitHub Pages 後即可在診間電腦、值班室或手機隨開即用。

## 核心特色

1. **零 API Key・零後端・無隱私外洩風險**：所有內容皆為本機靜態前端程式；使用者輸入的「院所名稱／急診諮詢電話」與「夜間護眼模式」僅儲存在當下瀏覽器的 `localStorage`，不會傳送至任何外部伺服器。
2. **即時關鍵字搜尋與分類篩選**：內建 10 項急診常見出院衛教（發燒／上呼吸道感染、急性腸胃炎、輕微頭部外傷觀察、傷口縫合／撕裂傷照護、扭傷／拉傷與石膏／副木照護、泌尿道感染、急性眩暈／頭暈、急性過敏反應／蕁麻疹、泌尿道結石／腎絞痛、急性氣喘／支氣管痙攣緩解後），支援中英文與口語關鍵字搜尋。
3. **一鍵複製衛教文字**：每張衛教卡片皆可一鍵複製純文字格式，直接貼入醫院 HIS 病歷系統或 LINE 傳送給病人與家屬。
4. **A4 正式列印排版**：內建 `@media print` 省墨黑白／彩色友善排版，支援「單張衛教單列印」與「全部／篩選結果列印」，並自動帶入列印時間、院所諮詢電話與本次個別出院醫囑。
5. **低眩光護眼與夜間模式**：暖調醫療風配色，支援日間／夜間模式一鍵切換。

---

## 後續如何新增或修改衛教內容

所有衛教項目皆集中管理在 `app.js` 的 `DISCHARGE_GUIDES` 陣列中。日後需要新增疾病、調整衛教文字或紅旗警訊（Red Flags）時，只需直接編輯 `app.js` 即可，分類與搜尋功能會自動同步更新。

---

## 本機快速預覽（macOS / Windows）

此工具為純靜態網頁，直接用瀏覽器雙擊開啟 `index.html` 即可使用；或使用本機伺服器啟動：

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

- `index.html`：主頁面結構與列印標頭／個別醫囑容器
- `styles.css`：低眩光醫療風樣式表、夜間模式與 `@media print` A4 列印規則
- `app.js`：`DISCHARGE_GUIDES` 衛教資料庫、搜尋篩選、一鍵複製與列印控制邏輯
- `start_mac.sh` / `start_win.bat`：雙平台本機預覽啟動腳本
- `.gitignore`：資安與環境忽略清單（排除 `.env`、金鑰憑證與系統暫存檔）

---

## 關鍵字與標籤

#急診醫學 #出院衛教 #臨床工具 #GitHubPages #純靜態網頁 #紅旗警訊 #A4列印 [[臨床衛教單]] [[急診出院衛教重點]] [[臨床醫學]]
