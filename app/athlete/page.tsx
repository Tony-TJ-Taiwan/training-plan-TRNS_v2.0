import { PageHeader, Section, StatusBadge } from "../components/AppShell";

const profileFields = [
  { id: "height", label: "身高", value: "170", suffix: "cm" },
  { id: "weight", label: "體重", value: "68", suffix: "kg" },
  { id: "age", label: "年齡", value: "35", suffix: "years" },
  { id: "resting_hr", label: "靜止心率", value: "52", suffix: "bpm" },
  { id: "max_hr", label: "最大心率", value: "180", suffix: "bpm" },
  { id: "threshold_pace", label: "閾值配速", value: "04:25", suffix: "mm:ss/km" },
];

export default function AthletePage() {
  return (
    <>
      <PageHeader
        eyebrow="FR-01"
        title="選手資料"
        description="Sprint 1 先建立資料欄位與版面。欄位不會保存，也不會被帶入提示詞或任何外部服務。"
      />

      <Section
        title="個人基本資料"
        action={<StatusBadge tone="warning">尚未接資料庫</StatusBadge>}
      >
        <form className="grid gap-4 rounded-lg border border-zinc-200 bg-white p-5 md:grid-cols-2">
          {profileFields.map((field) => (
            <label key={field.id} htmlFor={field.id} className="block">
              <span className="text-sm font-medium text-zinc-700">
                {field.label}
              </span>
              <div className="mt-2 flex overflow-hidden rounded-md border border-zinc-300 bg-white focus-within:ring-2 focus-within:ring-emerald-600">
                <input
                  id={field.id}
                  name={field.id}
                  defaultValue={field.value}
                  className="min-w-0 flex-1 px-3 py-2 text-sm outline-none"
                  aria-describedby={`${field.id}-unit`}
                />
                <span
                  id={`${field.id}-unit`}
                  className="border-l border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-500"
                >
                  {field.suffix}
                </span>
              </div>
            </label>
          ))}

          <label htmlFor="sex" className="block">
            <span className="text-sm font-medium text-zinc-700">性別</span>
            <select
              id="sex"
              name="sex"
              defaultValue="prefer_not_to_say"
              className="mt-2 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-600"
            >
              <option value="male">男性</option>
              <option value="female">女性</option>
              <option value="other">其他</option>
              <option value="prefer_not_to_say">不透露</option>
            </select>
          </label>

          <div className="flex items-end">
            <button
              type="button"
              disabled
              className="w-full rounded-md bg-zinc-200 px-4 py-2 text-sm font-medium text-zinc-500"
            >
              儲存尚未啟用
            </button>
          </div>
        </form>
      </Section>

      <Section title="目標賽事">
        <div className="grid gap-4 rounded-lg border border-zinc-200 bg-white p-5 md:grid-cols-4">
          <label htmlFor="race_name" className="block md:col-span-2">
            <span className="text-sm font-medium text-zinc-700">賽事名稱</span>
            <input
              id="race_name"
              name="race_name"
              defaultValue="台北馬拉松"
              className="mt-2 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </label>
          <label htmlFor="race_date" className="block">
            <span className="text-sm font-medium text-zinc-700">賽事日期</span>
            <input
              id="race_date"
              name="race_date"
              type="date"
              defaultValue="2026-12-20"
              className="mt-2 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </label>
          <label htmlFor="race_distance" className="block">
            <span className="text-sm font-medium text-zinc-700">距離</span>
            <input
              id="race_distance"
              name="race_distance"
              defaultValue="42.195 km"
              className="mt-2 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </label>
        </div>
      </Section>

      <Section title="Sprint 1 邊界">
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
          Intervals API key 設定、加密保存、連線測試與提示詞帶入都不在本次範圍。
          本頁只建立欄位骨架，避免任何敏感資料進入前端流程。
        </div>
      </Section>
    </>
  );
}
