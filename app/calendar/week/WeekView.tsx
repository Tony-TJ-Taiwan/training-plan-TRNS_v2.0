import Link from "next/link";
import {
  Metric,
  PageHeader,
  Section,
  StatusBadge,
} from "../../components/AppShell";
import { sampleWeekDays } from "../../lib/sprint1Schedule";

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

export function WeekView() {
  return (
    <>
      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <PageHeader
          eyebrow="FR-08"
          title="週視圖"
          description="根路由直接顯示本週七天課表。A/B 選項內嵌在對應日期卡片中，課表主要 UI 聚焦訓練內容與完成狀態。"
        />
        <Link
          href="/prompt"
          className="inline-flex w-full items-center justify-center rounded-md bg-emerald-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-600 lg:w-auto"
        >
          匯入課表 / 貼回 JSON
        </Link>
      </div>

      <dl className="mb-8 grid gap-4 md:grid-cols-4">
        <Metric label="週期" value="4/27 - 5/3" hint="Asia/Taipei" />
        <Metric label="完成數" value="2 / 7" hint="A/B 未執行不扣分" />
        <Metric label="週跑量" value="49.6 km" hint="靜態 UI 示意" />
        <Metric label="未知距離" value="1 天" hint="待後續估算規則" />
      </dl>

      <Section title="本週課表">
        <div className="grid gap-4">
          {sampleWeekDays.map((day) => (
            <article
              key={day.date}
              className="rounded-lg border border-zinc-200 bg-white p-4"
            >
              <div className="grid gap-4 md:grid-cols-[120px_1fr_120px_120px_120px]">
                <div>
                  <p className="text-sm font-semibold text-zinc-950">
                    {day.date}
                  </p>
                  <p className="mt-1 text-sm text-zinc-500">
                    星期{day.weekday} · {day.dayNumber}
                  </p>
                </div>
                <div>
                  <Link
                    href={`/day/${day.date}`}
                    className="font-semibold text-zinc-950 hover:text-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    {day.title}
                  </Link>
                  <p className="mt-1 text-sm text-zinc-500">
                    小菜雞訓練靜態課表
                  </p>
                </div>
                <div className="text-sm">
                  <p className="text-zinc-500">預計距離</p>
                  <p className="mt-1 font-medium text-zinc-950">
                    {day.distance}
                  </p>
                </div>
                <div className="text-sm">
                  <p className="text-zinc-500">預計時間</p>
                  <p className="mt-1 font-medium text-zinc-950">
                    {day.duration}
                  </p>
                </div>
                <div className="flex items-start md:justify-end">
                  <StatusBadge tone={completionTone(day.completionStatus)}>
                    {completionLabel(day.completionStatus)}
                  </StatusBadge>
                </div>
              </div>

              <div className="mt-4 grid gap-3 border-t border-zinc-100 pt-4">
                {day.workout_options.map((option) => (
                  <div
                    key={option.id}
                    className="grid gap-3 rounded-md border border-zinc-200 bg-zinc-50 p-3 md:grid-cols-[72px_1fr_130px]"
                  >
                    <div className="text-sm font-semibold text-zinc-700">
                      選項 {option.label}
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-zinc-950">
                        {option.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-zinc-600">
                        {option.summary}
                      </p>
                    </div>
                    <div className="flex md:justify-end">
                      <StatusBadge tone={completionTone(option.status)}>
                        {completionLabel(option.status)}
                      </StatusBadge>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
