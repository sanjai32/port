export default function BulletList({ items, className = '' }) {
  return (
    <ul className={`list-disc space-y-2 pl-5 text-[15px] leading-6 marker:text-slate-400 ${className}`}>
      {items.map((item) => (
        <li key={item} className="pl-1">
          {item}
        </li>
      ))}
    </ul>
  )
}
