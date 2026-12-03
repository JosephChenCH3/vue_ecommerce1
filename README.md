# 頁面特點

- 電子商務網站實作專案
- 整體風格模仿成衣電商網站製作而成，貼近實務操作
- 不使用套件達成infinite scroll效果
- 中小分類於首次載入頁面時將後端取得之分類資料整理，後端分類更新或變動時不需再次維護前台頁面
- 完整購物結帳流程、庫存數量管控
- 自行參考 / 製作Banner


購物流程 
- 購物提示，點擊同項商品時警告防止誤觸重複購買結帳
- 購物車功能，商品選購後再統一結帳

結帳流程
- 訂單成立後，傳出訂購數量，計算庫存
- 結帳是模擬並無實際效果
- 結帳後隨機獲得7.9~9.9折優惠代碼供下次購物使用
- 結帳時使用優惠代碼獲得相對應折扣

庫存功能
- 後台建立商品資料時，可一併建立庫存數量傳入後端，也可於後台單獨修改
- 庫存小於特定數量時，該項商品顯示熱銷
- 無庫存時顯示售完並且無法將該品項加入購物車

搜尋功能 
- 一般搜尋：可使用商品片段名稱或大中小分類搜尋
- 訂單搜尋：選擇搜尋訂單並輸入訂單編號可搜尋

後台管理
- 商品管理：產品名稱、大中小分類、啟用狀態、庫存...等之新增、刪除、修改
- 訂單管理：付款狀態、付款方式修改，訂購人相關資訊查看
- 優惠卷管理：新增優惠券時隨機產生優惠代碼(也可自訂優惠代碼)，優惠代碼、類別、折扣...等之新增、刪除、修改


# 頁面展示

- [ecommerce1](https://josephchench3.github.io/vue_ecommerce1/#/)


# 頁面介紹

[前台](https://josephchench3.github.io/vue_ecommerce1/#/)
- 首頁形象頁面
- 商品總覽頁面
- 商品詳細頁面
- 購物車功能
- 訂單確認頁面
- 付款頁面
- 商品搜尋
- 訂單編號搜尋

[後台](https://josephchench3.github.io/vue_ecommerce1/#/login)
* 需管理員帳密驗證
* 商品管理頁面
* 訂單管理頁面
* 優惠卷管理頁面


# 技術

* vue cli-3
* vue-router(SPA)
* vue Component
* API (axios)
* Bootstrap 4
* jQuery


# 套件

* vue-axios
* VeeValidate3
* vue-loading-overlay
* Bootstrap 4
* Font Awesome


# 資料來源

- 圖片素材：
* [Google圖片](https://www.google.com/)
* [unsplash](https://unsplash.com/)
* [picjumbo](https://picjumbo.com/)
* [pixabay](https://pixabay.com/)


- 版型參考、商品圖片、商品資料來源：
* [Lativ](https://www.lativ.com.tw/)

- API來源
* [六角學院](https://github.com/hexschool/vue-course-api-wiki/wiki)

# Vue 3 重構（2026-12）

本專案已由 Vue 2 / Vue CLI 3 重構為 Vue 3 架構：

- Vue 3 + Vite 6，全部元件改用 Composition API（`<script setup>`）
- vue-router 4（hash 模式，路由守衛保留後台登入檢查）
- Pinia 狀態管理：`src/stores/cart.js`（localStorage 購物車，key 仍為 `Cart`）、`src/stores/message.js`（全域訊息推播）；原本的 event bus 已完全移除
- Bootstrap 5（移除 jQuery / popper.js）、vee-validate 4、axios 1.x（`src/api/http.js`）、sass（dart-sass）
- 環境變數改名為 Vite 格式：`VITE_APIPATH`、`VITE_CUSTOMPATH`（見 `.env*`）

開發與建置：

```bash
npm install   # 重新產生 package-lock.json
npm run dev
npm run build # 輸出到 dist/，base 為 /vue_ecommerce1/
```

部署：push 後由 GitHub Actions（`.github/workflows/deploy.yml`）自動 build 並部署到 GitHub Pages；需在 repo 的 Settings > Pages 將 Source 設為「GitHub Actions」。
