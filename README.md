# Blogr 形象頁

## Demo

https://tc-wei.github.io/blogr-landing-page/

## 這是什麼

Frontend Mentor 的切版挑戰，依設計稿還原成響應式頁面。

## 實作內容

- 導覽列下拉選單（桌機 hover／手機點擊）
- 手機版漢堡選單
- RWD：768px 以下切換成單欄、圖片、字級縮放、導覽列換漢堡選單

## 技術

HTML5、CSS3、原生 JavaScript

## 卡住的地方

- order 換順序不用改 HTML:flex 容器裡，子元素預設 order: 0，數字小的排前面。設 -1 就跑到所有 0 的前面

## 本次改善

- 斷點從 390 改成 768、加字級縮放

## 已知限制

- 1900px（大桌機）有一個 (img) 溢出 63px
