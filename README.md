# Cube Helper PWA（iPhone / iPad 主畫面版）

是 PWA：加入主畫面後全螢幕開啟、離線可用（service worker 快取公式表＋119 張 case 圖）。

## 功能
- 3×3 CFOP 119 條 + 2×2 Ortega 13 條，左上角下拉切換
- 進度條/進度圈、分類篩選、全部/還沒背/已背好、搜尋
- 勾選、已儲存、待背（3×3/2×2 分開）、改公式、備註，存 iOS 本機
- 影片分析分頁保留（Gemini 金鑰存本機瀏覽器儲存，不同歩）
- iPad 響應式：≥768px 加寬版面，≥900px 公式兩欄，≥1280px 三欄

## 部署（需要一個 HTTPS 網址，PWA 才能裝）
Muse space 是單頁 artifact，不保證能放 manifest.json / sw.js 這種多檔案，
所以 PWA 用下面任一免費靜態託管（擇一）：

### A. Netlify Drop（最快，免帳號試用）
1. 電腦開 https://app.netlify.com/drop
2. 把 `cube-helper-pwa.zip` 解壓後的資料夾拖進去
3. 拿到 `https://xxxx.netlify.app` 網址

### B. GitHub Pages（長期固定網址）
1. GitHub 建公開 repo（例 `cube-helper`）
2. 上傳本資料夾全部檔案（index.html、manifest.json、sw.js、cases/、icons/、cases-manifest.json）
3. Settings → Pages → Branch 選 main → 存檔
4. 網址 `https://<帳號>.github.io/cube-helper/`

## iPhone / iPad 加入主畫面
1. 用 **Safari** 開部署好的網址（Chrome 不行）
2. 點「分享」→「加入主畫面」→「新增」
3. 之後從主畫面圖示開啟，全螢幕、離線可用
（頁面下方也有加入主畫面提示，裝好後不再顯示）

## 與 Android 版同步
格式與 Android 的 `cube-helper-sync.json` 完全相同，但 iOS 無法自動同步，
手動匯入/匯出（三條線選單在公式區 3×3/2×2 下拉左邊 →「同步（匯入/匯出）」）：
- 拿最新：匯入同步檔 → 從 Google Drive 選 cube-helper-sync.json，逐項以較新紀錄合併
- 送回去：匯出同步檔 → 分享存到 Google Drive 蓋掉舊檔，Android 開 App 自動拉下來
- Gemini 金鑰不同步

## 更新
Android 版出新版後跑 `python3 build_pwa.py` 重新產生 index.html＋cases，
把 sw.js 的 CACHE 版本 +1，重新部署即可。

## 限制
- 必須 HTTPS 部署後才能加入主畫面/離線；直接開檔案不行
- iOS 本機儲存若長期不用可能被系統清掉，重要紀錄靠同步檔匯出備份
- 未在真實 iPhone/iPad 驗證
