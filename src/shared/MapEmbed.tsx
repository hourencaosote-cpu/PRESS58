/**
 * Google マップ埋め込み（住所クエリ式・sakurai-shokai より流用）。
 * 正式運用時は「地図を埋め込む」で取得した embed URL に差し替えること。
 */
export default function MapEmbed({
  query,
  title,
  className = '',
}: {
  query: string
  title: string
  className?: string
}) {
  return (
    <iframe
      title={title}
      src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed&hl=ja`}
      className={`w-full border-0 grayscale-[35%] contrast-[1.05] ${className}`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
  )
}
