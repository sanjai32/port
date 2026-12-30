/**
 * Experience, worked out from the joining date each time the page loads.
 * Change JOINED if it is ever wrong; nothing else needs editing.
 */
const JOINED = { year: 2025, month: 11, day: 3 } // 3 November 2025

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`

export function getTenure(now = new Date()) {
  let months = (now.getFullYear() - JOINED.year) * 12 + (now.getMonth() + 1 - JOINED.month)
  if (now.getDate() < JOINED.day) months -= 1 // current month not completed yet
  months = Math.max(0, months)

  const years = Math.floor(months / 12)
  const rest = months % 12
  return [years && plural(years, 'year'), rest && plural(rest, 'month')].filter(Boolean).join(' ') || 'Less than a month'
}

export const tenure = getTenure()

export const joinedLabel = new Date(JOINED.year, JOINED.month - 1, JOINED.day).toLocaleDateString('en-GB', {
  month: 'short',
  year: 'numeric',
})
