import { PageHeader, Section, StatusBadge } from "../../components/AppShell";
import { getDayByDate } from "../../lib/sprint1Schedule";

function completionTone(status: string) {
  if (status === "completed") return "success";
  if (status === "not_executed") return "neutral";
  if (status === "rest") return "info";
  return "warning";
}

function completionLabel(status: string) {
  const labels: Record<string, string> = {
    completed: "已完成",
    not_executed: "not_executed",
    planned: "待完成",
    rest: "休息",
  };

  return labels[status] ?? status;
}

export default async function DayPage({
  params,
}: {
  params: Promise<{ date: string }>;
}) {
  const { date } = await params;
  const day = getDayByDate(date);

  return (
    <>
      <PageHeader
        eyebrow="FR-10"
        title={`日視圖 ${date}`}
        description="單日課表、該日 A/B 選項、步驟 checklist、完成紀錄與備註欄位的 UI 骨架。所有勾選與輸入目前都不會保存。"
      />

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div>
          <Section
            title="今日課表"
            action={
              <StatusBadge tone={completionTone(day.completionStatus)}>
                {completionLabel(day.completionStatus)}
              </StatusBadge>
            }
          >
            <div className="rounded-lg border border-zinc-200 bg-white p-5">
              <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-zinc-950">
                    {day.dayNumber} · {day.title}
                  </h2>
                  <p className="mt-2 text-sm text-zinc-500">
                    預計距離 {day.distance}，預計時間 {day.duration}。
                  </p>
                </div>
              </div>

              <div className="grid gap-3">
                {day.workout_options.map((option) => (
                  <div
                    key={option.id}
                    className="rounded-md border border-zinc-200 bg-zinc-50 p-4"
                  >
                    <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="text-sm font-semibold text-zinc-700">
                          選項 {option.label}
                        </p>
                        <h3 className="mt-1 font-semibold text-zinc-950">
                          {option.title}
                        </h3>
                      </div>
                      <StatusBadge tone={completionTone(option.status)}>
                        {completionLabel(option.status)}
                      </StatusBadge>
                    </div>
                    <p className="text-sm leading-6 text-zinc-600">
                      {option.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Section>

          <Section title="Checklist">
            <div className="grid gap-3 rounded-lg border border-zinc-200 bg-white p-5">
              {["暖身", "主課表", "緩和", "補充訓練備註"].map((step, index) => (
                <label
                  key={step}
                  className="flex items-start gap-3 rounded-md border border-zinc-200 p-3"
                >
                  <input
                    type="checkbox"
                    className="mt-1 h-4 w-4 rounded border-zinc-300 text-emerald-700 focus:ring-emerald-600"
                  />
                  <span>
                    <span className="block text-sm font-medium text-zinc-950">
                      步驟 {index + 1}
                    </span>
                    <span className="mt-1 block text-sm text-zinc-600">
                      {step}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </Section>

          <Section title="完成紀錄">
            <div className="grid gap-4 rounded-lg border border-zinc-200 bg-white p-5 md:grid-cols-2">
              <label htmlFor="rpe" className="block">
                <span className="text-sm font-medium text-zinc-700">RPE</span>
                <input
                  id="rpe"
                  name="rpe"
                  placeholder="1-10"
                  className="mt-2 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </label>
              <label htmlFor="fatigue" className="block">
                <span className="text-sm font-medium text-zinc-700">
                  疲勞程度
                </span>
                <select
                  id="fatigue"
                  name="fatigue"
                  defaultValue=""
                  className="mt-2 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-600"
                >
                  <option value="" disabled>
                    尚未選擇
                  </option>
                  <option value="low">低</option>
                  <option value="medium">中</option>
                  <option value="high">高</option>
                </select>
              </label>
              <label htmlFor="note" className="block md:col-span-2">
                <span className="text-sm font-medium text-zinc-700">備註</span>
                <textarea
                  id="note"
                  name="note"
                  rows={4}
                  placeholder="輸入訓練感受，Sprint 1 不會保存。"
                  className="mt-2 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </label>
              <button
                type="button"
                disabled
                className="rounded-md bg-zinc-200 px-4 py-2 text-sm font-medium text-zinc-500 md:col-span-2"
              >
                更新完成狀態尚未啟用
              </button>
            </div>
          </Section>
        </div>

        <aside>
          <Section title="日摘要">
            <div className="space-y-3 rounded-lg border border-zinc-200 bg-white p-5 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">課表日期</span>
                <span className="font-medium">{day.date}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">計畫日</span>
                <span className="font-medium">{day.dayNumber}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">選項數</span>
                <span className="font-medium">
                  {day.workout_options.length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-zinc-500">營養</span>
                <StatusBadge tone="warning">Sprint 4</StatusBadge>
              </div>
            </div>
          </Section>
        </aside>
      </div>
    </>
  );
}
