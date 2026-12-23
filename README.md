# 自然光攝影棚預約系統（前端）

攝影棚租借的預約網站：訪客瀏覽場地、會員預約時段、管理員審核與看營運數據。
後端在另一個 repo `booking_project_backend`，整體架構、資料一致性的做法與 API 說明見該 repo 的 README。

## 解決什麼問題

| 使用者遇到的問題 | 畫面上的做法 |
|---|---|
| 不知道哪個時段還能訂 | 預約頁顯示各時段狀態，並用 SSE 接收別人造成的時段變動 |
| 不知道該選哪間棚 | 依關鍵字與人數篩選、收藏、評價，或描述需求讓 AI 推薦 |
| 預約後不知道審核結果 | 個人預約紀錄、站內通知、行事曆 `.ics` 下載 |
| 管理員要處理場地與預約 | 後台管理場地、審核預約、月曆總覽、營運統計 |

| 身分 | 頁面 |
|---|---|
| 訪客 | `/`、`/roomInfo`、`/roomReserve`、`/login`、`/register` |
| 會員 | `/myBookings`、`/favorites`、`/aiRecommend` |
| 管理員 | `/admin`、`/adminDashboard`、`/adminCalendar` |

優惠碼功能目前暫時隱藏，開關在 `src/config/features.ts`。

## 架構

```mermaid
flowchart TD
    R["routes.js<br/>RequireLogin / RequireAdmin"] --> P["pages/<br/>頁面元件與專屬 hooks"]
    P --> C["components/、hooks/、utils/<br/>跨頁共用"]
    P --> Q["services/<br/>RTK Query hooks 與快取 tag"]
    P --> A["features/auth/<br/>token 與角色（Redux slice）"]
    Q --> B["baseQueryWithAuth<br/>帶 JWT、401 時登出並導回登入頁"]
    B -- "REST / JSON" --> BE["後端 :8088"]
    BE -- "SSE 時段變動" --> S["useSlotStream<br/>（預約頁）"]
    S --> P
```

```
src/
├── pages/        # 路由頁面；只在單頁用的子元件放各自的 components/
├── components/   # 跨頁面共用元件
├── features/     # 純前端狀態（auth）
├── services/     # API 層；bookingApi.generated.ts 由 codegen 產生，不手改
├── hooks/  utils/  types/  config/
├── styles/       # 全域樣式與 design tokens（tokens.css）
└── tests/        # 測試，資料夾結構對應被測檔案
```

## 怎麼跑

需要 Node.js（CI 使用 20）與 npm。資料相關功能需要後端在 `http://localhost:8088`，啟動方式見後端 README。

```bash
npm install
npm start          # http://localhost:3000
```

| 指令 | 用途 |
|---|---|
| `npm test -- --watchAll=false` | 跑一次單元測試（不需要後端） |
| `npx tsc --noEmit` | 型別檢查 |
| `npm run build` | 正式版打包 |
| `npm run generate-api` | 從後端 OpenAPI 文件重新產生 API hooks（後端要在跑） |

| 環境變數 | 用途 |
|---|---|
| `REACT_APP_API_URL` | 後端網址，未設定時為 `http://localhost:8088`。本機可寫在 `.env.local` |

GitHub Actions 在 push 到 `main`、`stage/**` 與對 `main` 開 PR 時，執行型別檢查、測試與打包。

## 部署

部署於 Vercel，推送到 `main` 會自動重新部署。
在 Vercel 的 Environment Variables 設定 `REACT_APP_API_URL`（打包時寫入，改了要重新部署）；`vercel.json` 讓前端路由重新整理時不會 404。

## 技術選擇理由

| 選擇 | 理由與取捨 |
|---|---|
| React 18 + Create React App | 沿用既有專案，用 `react-app-rewired` 加 `@` 路徑別名而不 eject。代價是 CRA 已停止維護 |
| RTK Query + OpenAPI codegen | hooks 與型別由後端文件產生，欄位對不上在型別檢查就會發現；快取用 tag 失效 |
| Redux Toolkit 只放登入狀態 | 伺服器資料交給 RTK Query，不重複存一份 |
| JWT 存 `localStorage` | 重新整理後仍保持登入；代價是 XSS 時 token 可被讀取 |
| SSE（`EventSource`） | 只需要伺服器單向通知，內建自動重連 |
| MUI + Ant Design | MUI 為主，部分元件用 antd。代價是兩套樣式系統、打包較大 |
| JavaScript 與 TypeScript 並存 | 漸進導入：新檔案用 TS，既有頁面不強制轉換 |
