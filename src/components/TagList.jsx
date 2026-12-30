/** Technology names as small text labels. */
export default function TagList({ items, label }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded border border-line bg-white px-2.5 py-1 text-[13px] leading-5">
          {item}
        </li>
      ))}
    </ul>
  )
}
