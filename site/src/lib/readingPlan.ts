interface ReadingItem { slug: string; lang: string }
interface ResumePoint extends ReadingItem { courseKey?: string; heading?: string }

/** A visit is not completion: resume the same note and offer its successor separately. */
export function courseReadingPlan(items: ReadingItem[], courseKey: string, last?: ResumePoint, seen = new Set<string>()) {
  const lastIndex = last?.courseKey === courseKey
    ? items.findIndex(item => item.slug === last.slug && item.lang === last.lang) : -1;
  const firstUnread = items.findIndex(item => !seen.has(item.slug));
  const index = lastIndex >= 0 ? lastIndex : firstUnread >= 0 ? firstUnread : items.length ? 0 : -1;
  return { index, resume: lastIndex >= 0, nextIndex: index >= 0 && index + 1 < items.length ? index + 1 : -1 };
}
