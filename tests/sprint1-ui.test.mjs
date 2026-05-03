import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  applyExclusiveOptionCompletion,
  getDayCompletionStatus,
  sampleWeekDays,
} from "../app/lib/sprint1Schedule.js";

const root = process.cwd();
const read = (path) => readFileSync(resolve(root, path), "utf8");

const homePage = read("app/page.tsx");
const weekView = read("app/calendar/week/WeekView.tsx");
const monthPage = read("app/calendar/month/page.tsx");
const dayPage = read("app/day/[date]/page.tsx");
const promptPage = read("app/prompt/page.tsx");
const appShell = read("app/components/AppShell.tsx");

assert.match(homePage, /WeekView/, "/ should render the week view");
assert.doesNotMatch(homePage, /訓練課表工作台|主要流程/, "/ should not render the old dashboard");
assert.doesNotMatch(appShell, /label: "首頁"/, "navigation should not expose a separate home page");

const day9 = sampleWeekDays.find((day) => day.dayNumber === "DAY9");
assert.ok(day9, "DAY9 sample day should exist");
assert.equal(day9.workout_options.length, 2, "DAY9 should include A/B options");
assert.match(weekView, /day\.workout_options\.map/, "week view should render options inside each day card");
assert.doesNotMatch(weekView, /A\/B 選項位置/, "week view should not include a separate bottom A/B block");

const completedOptions = applyExclusiveOptionCompletion(day9.workout_options, "day9-a");
assert.equal(
  completedOptions.find((option) => option.id === "day9-a")?.status,
  "completed",
  "completed A option should become completed",
);
assert.equal(
  completedOptions.find((option) => option.id === "day9-b")?.status,
  "not_executed",
  "non-selected B option should become not_executed",
);
assert.equal(
  getDayCompletionStatus(completedOptions),
  "completed",
  "day should count as completed when one A/B option is completed",
);

const scheduleUi = `${weekView}\n${monthPage}\n${dayPage}`;
assert.doesNotMatch(
  scheduleUi,
  /同步狀|同步狀況|同步狀態|sync status|synced|failed|同步異常/i,
  "week/month/day schedule UI should not display sync status wording",
);

assert.match(promptPage, /id="external_ai_json"/, "import page should include a JSON textarea");
for (const label of ["驗證 JSON", "預覽", "發布", "清空"]) {
  assert.match(promptPage, new RegExp(label), `import page should include ${label}`);
}
assert.match(promptPage, /JSON\.parse/, "import page should perform basic JSON.parse validation");
assert.match(
  promptPage,
  /schema 驗證將於 Sprint 2 完成/,
  "import page should clearly mark schema validation as Sprint 2 work",
);

console.log("Sprint 1 UI regression checks passed.");
