# 小菜雞訓練網站 - Codex 開發規則

請參考 docs/跑步課表網站_需求文件_v1.4_Sprint1_UI修正版.md 作為產品需求來源。

## 專案核心限制

1. MVP 不串接 OpenAI / ChatGPT / 任何 LLM API。
2. 網站只產生提示詞，使用者自行貼到外部 LLM。
3. 外部 LLM 回傳 JSON 後，網站只做 schema 驗證、預覽與發布。
4. Intervals.icu API key 不得進入 prompt、log、前端或外部 LLM。
5. MVP 採單一帳號，不做教練/選手權限分離。
6. meal_times 不得出現在外部 LLM JSON。
7. 營養只處理碳水與蛋白質。
8. 每一天都必須有 nutrition，休息日也必須有。
9. A/B 選項只能完成一個，另一個為 not_executed。
10. 每次任務請先列出預計修改的檔案，不要一次修改過大範圍。

## 技術建議

- Next.js App Router
- TypeScript
- Tailwind CSS
- Zod
- Prisma + SQLite for MVP