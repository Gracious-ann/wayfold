export default function DestinationCardSkeleton() {
  return (
    <li
      aria-hidden="true"
      className="flex flex-col overflow-hidden rounded-[20px] bg-surface motion-safe:animate-pulse"
    >
      {/* місце фото */}
      <div className="aspect-16/10 bg-muted" />

      <div className="flex flex-col gap-2.5 px-[18px] pt-4 pb-[18px] lg:px-[22px] lg:pt-5 lg:pb-[22px]">
        {/* назва + ціна */}
        <div className="flex justify-between gap-3">
          <div className="h-6 w-3/5 rounded-md bg-muted" />
          <div className="h-6 w-1/5 rounded-md bg-muted" />
        </div>

        {/* факти */}
        <div className="h-3 w-4/5 rounded-md bg-muted" />

        {/* опис, два рядки */}
        <div className="h-3.5 w-full rounded-md bg-muted" />
        <div className="h-3.5 w-5/6 rounded-md bg-muted" />

        {/* «Коли їхати» і смужка місяців */}
        <div className="mt-1 h-2.5 w-1/4 rounded-md bg-muted" />
        <div className="h-[34px] w-full rounded-lg bg-muted" />
      </div>
    </li>
  )
}
