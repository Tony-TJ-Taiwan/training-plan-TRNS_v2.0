export const sampleWeekDays = [
  {
    date: "2026-04-27",
    weekday: "一",
    dayNumber: "DAY8",
    title: "休息（肌力訓練）",
    distance: "0 km",
    duration: "40 分",
    completionStatus: "planned",
    workout_options: [
      {
        id: "day8-strength",
        label: "肌力",
        title: "休息（肌力訓練）",
        summary: "保留肌力訓練與活動度練習位置。",
        status: "planned",
      },
    ],
  },
  {
    date: "2026-04-28",
    weekday: "二",
    dayNumber: "DAY9",
    title: "亞索 800m x10 / 輕鬆跑替代",
    distance: "12 km",
    duration: "75 分",
    completionStatus: "completed",
    completedOptionId: "day9-a",
    workout_options: [
      {
        id: "day9-a",
        label: "A",
        title: "小菜雞訓練-DAY9-A 亞索 800m x10",
        summary: "800m x10，組間恢復慢跑，配速備註僅供網站顯示。",
        status: "completed",
      },
      {
        id: "day9-b",
        label: "B",
        title: "小菜雞訓練-DAY9-B 輕鬆跑替代",
        summary: "狀態依 A/B 互斥規則自動標示，不拉低完成率。",
        status: "not_executed",
      },
    ],
  },
  {
    date: "2026-04-29",
    weekday: "三",
    dayNumber: "DAY10",
    title: "暖身 + 輕鬆跑 60m + 緩和",
    distance: "10.9 km",
    duration: "60 分",
    completionStatus: "planned",
    workout_options: [
      {
        id: "day10-run",
        label: "Run",
        title: "暖身 + 輕鬆跑 60m + 緩和",
        summary: "輕鬆跑搭配暖身與緩和。",
        status: "planned",
      },
    ],
  },
  {
    date: "2026-04-30",
    weekday: "四",
    dayNumber: "DAY11",
    title: "14km 漸速跑",
    distance: "14 km",
    duration: "80 分",
    completionStatus: "planned",
    workout_options: [
      {
        id: "day11-run",
        label: "Run",
        title: "14km 漸速跑",
        summary: "依分段配速逐步加快。",
        status: "planned",
      },
    ],
  },
  {
    date: "2026-05-01",
    weekday: "五",
    dayNumber: "DAY12",
    title: "暖身 + 輕鬆跑 70m + 緩和",
    distance: "12.7 km",
    duration: "70 分",
    completionStatus: "completed",
    workout_options: [
      {
        id: "day12-run",
        label: "Run",
        title: "暖身 + 輕鬆跑 70m + 緩和",
        summary: "已完成的單選項課表示意。",
        status: "completed",
      },
    ],
  },
  {
    date: "2026-05-02",
    weekday: "六",
    dayNumber: "DAY13",
    title: "休息",
    distance: "0 km",
    duration: "-",
    completionStatus: "rest",
    workout_options: [
      {
        id: "day13-rest",
        label: "Rest",
        title: "休息",
        summary: "純休息日仍保留日視圖與營養位置。",
        status: "rest",
      },
    ],
  },
  {
    date: "2026-05-03",
    weekday: "日",
    dayNumber: "DAY14",
    title: "聖母山莊",
    distance: "未知",
    duration: "活動",
    completionStatus: "planned",
    workout_options: [
      {
        id: "day14-trail",
        label: "Trail",
        title: "聖母山莊",
        summary: "距離或時間缺漏時先以活動卡顯示。",
        status: "planned",
      },
    ],
  },
];

export function applyExclusiveOptionCompletion(options, completedOptionId) {
  return options.map((option) => {
    if (option.id === completedOptionId) {
      return { ...option, status: "completed" };
    }

    return { ...option, status: "not_executed" };
  });
}

export function getDayCompletionStatus(options) {
  return options.some((option) => option.status === "completed")
    ? "completed"
    : "planned";
}

export function getDayByDate(date) {
  return sampleWeekDays.find((day) => day.date === date) ?? sampleWeekDays[1];
}
