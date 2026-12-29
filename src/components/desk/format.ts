/** "2026-07-16" → "Jul 16, 2026", the same in every time zone. */
export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

/** Some posts have Chinese text; tell browsers and screen readers. */
export const langOf = (text: string) => (/[\u4e00-\u9fff]/.test(text) ? "zh-Hans" : undefined);
