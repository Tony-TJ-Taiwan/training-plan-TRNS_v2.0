"use client";

import { useMemo, useState } from "react";
import { PageHeader, Section, StatusBadge } from "../components/AppShell";

const promptPlaceholder = `你是跑步課表 JSON 解析器與運動營養師。

請依 schema_version 1.3 輸出純 JSON，不要 Markdown。
請同時輸出 days[].workout_options 與 days[].nutrition。
不得輸出 meal_times。
不得包含任何 Intervals API key、last4、event id 或同步錯誤明細。

Sprint 1 目前只顯示提示詞輸出區；正式模板會在 Sprint 2 完成。`;

function parseJson(value: string) {
  try {
    JSON.parse(value);
    return { ok: true, message: "JSON 格式有效。schema 驗證將於 Sprint 2 完成。" };
  } catch (error) {
    return {
      ok: false,
      message:
        error instanceof Error
          ? `JSON 格式錯誤：${error.message}`
          : "JSON 格式錯誤。",
    };
  }
}

export default function PromptPage() {
  const [scheduleSource, setScheduleSource] = useState("");
  const [jsonInput, setJsonInput] = useState("");
  const [validation, setValidation] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);
  const [previewRequested, setPreviewRequested] = useState(false);
  const [publishRequested, setPublishRequested] = useState(false);

  const promptOutput = useMemo(() => {
    if (!scheduleSource.trim()) return promptPlaceholder;

    return `${promptPlaceholder}

以下是教練課表原文：
${scheduleSource}`;
  }, [scheduleSource]);

  function handleValidate() {
    setPreviewRequested(false);
    setPublishRequested(false);
    setValidation(parseJson(jsonInput));
  }

  function handlePreview() {
    const result = parseJson(jsonInput);
    setValidation(result);
    setPreviewRequested(result.ok);
    setPublishRequested(false);
  }

  function handlePublish() {
    const result = parseJson(jsonInput);
    setValidation(result);
    setPreviewRequested(false);
    setPublishRequested(result.ok);
  }

  function handleClear() {
    setScheduleSource("");
    setJsonInput("");
    setValidation(null);
    setPreviewRequested(false);
    setPublishRequested(false);
  }

  return (
    <>
      <PageHeader
        eyebrow="FR-04"
        title="匯入課表 / 貼回 JSON"
        description="從週視圖進入此流程，先貼上教練課表原文，再複製提示詞到外部 AI，最後把外部 AI 產出的 JSON 貼回網站。Sprint 1 只做基本 JSON.parse 格式檢查。"
      />

      <Section title="1. 課表原文輸入區">
        <div className="rounded-lg border border-zinc-200 bg-white p-5">
          <label htmlFor="schedule_source" className="block">
            <span className="text-sm font-medium text-zinc-700">
              教練自然語言課表
            </span>
            <textarea
              id="schedule_source"
              name="schedule_source"
              rows={8}
              value={scheduleSource}
              onChange={(event) => setScheduleSource(event.target.value)}
              placeholder="貼上教練提供的一週課表原文。"
              className="mt-2 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </label>
        </div>
      </Section>

      <Section
        title="2. 提示詞輸出區"
        action={<StatusBadge tone="warning">正式模板 Sprint 2</StatusBadge>}
      >
        <div className="rounded-lg border border-zinc-200 bg-white p-5">
          <label htmlFor="prompt_output" className="block">
            <span className="text-sm font-medium text-zinc-700">
              複製到外部 AI 的提示詞
            </span>
            <textarea
              id="prompt_output"
              name="prompt_output"
              rows={10}
              readOnly
              value={promptOutput}
              className="mt-2 w-full rounded-md border border-zinc-300 bg-zinc-50 px-3 py-2 text-sm outline-none"
            />
          </label>
          <p className="mt-3 text-sm leading-6 text-zinc-600">
            目前只提供流程位置與安全邊界提醒；完整 schema 1.3 模板與自動帶入選手資料會在 Sprint 2 完成。
          </p>
        </div>
      </Section>

      <Section
        title="3. 貼回外部 AI 產出的 JSON"
        action={<StatusBadge tone="info">基本格式檢查</StatusBadge>}
      >
        <div className="rounded-lg border border-zinc-200 bg-white p-5">
          <label htmlFor="external_ai_json" className="block">
            <span className="text-sm font-medium text-zinc-700">
              JSON 回貼區
            </span>
            <textarea
              id="external_ai_json"
              name="external_ai_json"
              rows={14}
              value={jsonInput}
              onChange={(event) => setJsonInput(event.target.value)}
              placeholder='貼上外部 AI 產出的 JSON，例如 {"schema_version":"1.3","days":[]}'
              className="mt-2 w-full rounded-md border border-zinc-300 px-3 py-2 font-mono text-sm outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </label>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleValidate}
              className="rounded-md bg-emerald-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              驗證 JSON
            </button>
            <button
              type="button"
              onClick={handlePreview}
              className="rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-800 transition hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              預覽
            </button>
            <button
              type="button"
              onClick={handlePublish}
              className="rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-800 transition hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              發布
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="rounded-md border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-800 transition hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              清空
            </button>
          </div>

          {validation ? (
            <div
              role="status"
              className={`mt-4 rounded-md border p-4 text-sm ${
                validation.ok
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                  : "border-red-200 bg-red-50 text-red-800"
              }`}
            >
              {validation.message}
            </div>
          ) : null}

          {previewRequested ? (
            <div className="mt-4 rounded-md border border-sky-200 bg-sky-50 p-4 text-sm text-sky-800">
              JSON 格式有效，可進入預覽。完整欄位檢查與預覽頁會在 Sprint 2 完成。
            </div>
          ) : null}

          {publishRequested ? (
            <div className="mt-4 rounded-md border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              JSON 格式有效，但發布流程仍是 UI 骨架；schema 驗證、預覽與正式發布會在 Sprint 2 完成。
            </div>
          ) : null}
        </div>
      </Section>
    </>
  );
}
