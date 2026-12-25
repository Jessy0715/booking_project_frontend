# 自然光攝影棚預約系統（前端）

攝影棚租借的預約網站：訪客瀏覽場地、會員預約時段、管理員審核與看營運數據。

## 怎麼跑

需要 Node.js（CI 使用 20）與 npm。資料相關功能需要後端在 `http://localhost:8088`。

```bash
npm install
npm start          # http://localhost:3000
```

後端網址可用環境變數 `REACT_APP_API_URL` 覆蓋。架構、指令與部署等細節見 [docs/project-overview.md](docs/project-overview.md)。
