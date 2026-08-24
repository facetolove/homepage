# 雲端電腦部署紀錄

## Face to Love 獨立正式網站

- 專案來源：`https://github.com/IGWT-MSOSOS/face-to-love-production-rebuild`。
- 部署目的：建立與舊 Manus 專案及其資料完全隔離的新正式網站，包含獨立資料庫、公開頁與管理後台。
- 預定服務位置：`/home/ubuntu/face-to-love-production`。
- 服務組成：Node.js 應用程式、MariaDB（僅綁定 `127.0.0.1`）、Nginx HTTPS 反向代理與 systemd 自動重啟。
- 資料庫：獨立資料庫 `face_to_love_new`，應用帳號 `face_to_love_app@localhost`；沒有匯入舊 Booking、提交、審核、session 或使用者資料。
- 應用服務：`face-to-love-production.service` 以使用者 `ubuntu` 執行，服務僅監聽 `127.0.0.1:3100` 並由 Nginx 反向代理。
- HTTPS：臨時正式網址為 `https://34.74.101.18.nip.io`，已設定 Let's Encrypt 憑證與自動續期；待使用者購買新網域後再更換為自有網域。
- 靜態素材：Nginx 將 `/manus-storage/` 對應至 `/srv/face-to-love-assets/manus-storage/`；已本地保存 28 個授權素材，避免依賴舊 Manus 網站的資產路徑。
- 管理登入：使用新網站獨立本地管理員 session，不使用舊 OAuth；初始密碼保存於 `/home/ubuntu/.face_to_love_initial_admin_password`（權限 600），交接後必須由管理員變更。
- 網路安全：資料庫不對外開放；僅開放 TCP 80／443。不得綁定或修改舊 `facetolove-cibzzzns.manus.space` 網域。
- 舊網站與其資料庫不得讀寫或作為此專案部署來源。

## 變更紀錄

- 2026-08-20：開始由獨立新版來源建立正式部署環境，使用者已授權建立新的資料庫與後台。
- 2026-08-20：完成獨立 MariaDB、Node 服務、Nginx、HTTPS 與本地管理員登入驗證；舊網站與舊資料未被讀寫。
- 2026-08-20：建立本地 `/manus-storage/` 資產服務並驗證 Logo、主視覺、團隊原圖、影音縮圖、故事新聞圖與 Cross Road 海報可由新 HTTPS 網址載入。
