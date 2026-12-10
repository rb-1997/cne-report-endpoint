# CNE留言板舉報接收端

部署到 Vercel（riverbearai2 帳戶）後，舉報表格 POST 去 `/api/report`，
經 Gmail SMTP 寄去站長信箱，地址唔會出現喺公開頁面。

## 需要設定嘅環境變數（Vercel 後台）
- `SMTP_USER`：寄信 Gmail 地址
- `SMTP_PASS`：Gmail 應用程式密碼（16 位，唔係登入密碼）
- `REPORT_TO`：收舉報地址

## 新留言通知（Waline，rb-1997 Vercel 項目 waline-rb-1997）
喺該項目加環境變數後重新部署：
- `AUTHOR_EMAIL`：收通知地址
- `SMTP_HOST`：smtp.gmail.com
- `SMTP_PORT`：465
- `SMTP_USER`：寄信 Gmail 地址
- `SMTP_PASS`：Gmail 應用程式密碼
- `SMTP_SECURE`：true
