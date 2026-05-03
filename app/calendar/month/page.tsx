import Link from "next/link";
import {
  Metric,
  PageHeader,
  Section,
  StatusBadge,
} from "../../components/AppShell";

const monthCells = [
  { date: "2026-04-01", label: "1", muted: true },
  { date: "2026-04-02", label: "2", muted: true },
  { date: "2026-04-03", label: "3", muted: true },
  { date: "2026-04-04", label: "4", muted: true },
  { date: "2026-04-05", label: "5", muted: true },
  { date: "2026-04-06", label: "6", muted: true },
  { date: "2026-04-07", label: "7", muted: true },
  { date: "2026-04-08", label: "8", muted: true },
  { date: "2026-04-09", label: "9", muted: true },
  { date: "2026-04-10", label: "10", muted: true },
  { date: "2026-04-11", label: "11", muted: true },
  { date: "2026-04-12", label: "12", muted: true },
  { date: "2026-04-13", label: "13", muted: true },
  { date: "2026-04-14", label: "14", muted: true },
  { date: "2026-04-15", label: "15", muted: true },
  { date: "2026-04-16", label: "16", muted: true },
  { date: "2026-04-17", label: "17", muted: true },
  { date: "2026-04-18", label: "18", muted: true },
  { date: "2026-04-19", label: "19", muted: true },
  { date: "2026-04-20", label: "20", title: "DAY1", status: "完成" },
  { date: "2026-04-21", label: "21", title: "DAY2", status: "待完成" },
  { date: "2026-04-22", label: "22", title: "DAY3", status: "肌力" },
  { date: "2026-04-23", label: "23", title: "DAY4", status: "待完成" },
  { date: "2026-04-24", label: "24", title: "DAY5", status: "完成" },
  { date: "2026-04-25", label: "25", title: "DAY6", status: "長跑" },
  { date: "2026-04-26", label: "26", title: "DAY7", status: "休息" },
  { date: "2026-04-27", label: "27", title: "DAY8", status: "肌力" },
  { date: "2026-04-28", label: "28", title: "DAY9", status: "A/B" },
  { date: "2026-04-29", label: "29", title: "DAY10", status: "待完成" },
  { date: "2026-04-30", label: "30", title: "DAY11", status: "待完成" },
];

export default function MonthPage() {
  return (
    <>
      <PageHeader
        eyebrow="FR-09"
        title="月視圖"
        description="以月曆格呈現每日完成狀態、月跑量、完成率與未知距離的 UI 位置。"
      />

      <dl className="mb-8 grid gap-4 md:grid-cols-4">
        <Metric label="月份" value="2026 / 04" hint="DAY1 從 4/20 開始" />
        <Metric label="月完成率" value="33%" hint="靜態示意" />
        <Metric label="月跑量" value="86.4 km" hint="尚未計算" />
        <Metric label="未知距離" value="1 天" hint="待後續估算規則" />
      </dl>

      <Section title="月曆">
        <div className="grid grid-cols-7 overflow-hidden rounded-lg border border-zinc-200 bg-white">
          {["一", "二", "三", "四", "五", "六", "日"].map((weekday) => (
            <div
              key={weekday}
              className="border-b border-zinc-200 bg-zinc-50 px-3 py-2 text-center text-sm font-medium text-zinc-600"
            >
              {weekday}
            </div>
          ))}
          {monthCells.map((cell) => (
            <Link
              key={cell.date}
              href={`/day/${cell.date}`}
              className={`min-h-28 border-b border-r border-zinc-200 p-3 text-sm transition hover:bg-emerald-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-emerald-600 ${
                cell.muted ? "bg-zinc-50 text-zinc-400" : "bg-white"
              }`}
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="font-semibold">{cell.label}</span>
                {cell.title ? (
                  <span className="text-xs text-zinc-500">{cell.title}</span>
                ) : null}
              </div>
              {cell.status ? (
                <StatusBadge
                  tone={cell.status === "完成" ? "success" : "neutral"}
                >
                  {cell.status}
                </StatusBadge>
              ) : null}
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
