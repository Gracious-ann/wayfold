import useLanguage from '../../hooks/useLanguage'
import { getPhotoUrl } from '../../lib/api'
import type { Tables } from '../../lib/database.types'
import { getTone, toneBg } from './tones'

export default function SurpriseDrum({ destination }: { destination: Tables<'destinations'> }) {
  const { language } = useLanguage()
  const city = language === 'uk' ? (destination.city_uk ?? destination.city) : destination.city
  const country =
    language === 'uk' ? (destination.country_uk ?? destination.country) : destination.country
  return (
    <div
      aria-hidden="true"
      className="absolute top-full right-0 left-0 z-20 mt-2 flex items-center gap-3 rounded-2xl border border-border bg-surface p-2 shadow-pop lg:left-auto lg:w-80"
    >
      <div
        className={`relative size-14 shrink-0 overflow-hidden rounded-xl ${toneBg[getTone(destination.tone)]}`}
      >
        <img
          src={getPhotoUrl(destination.image_path)}
          alt=""
          className="absolute inset-0 size-full object-cover"
        />
      </div>
      <p className="min-w-0 truncate text-lg font-extrabold">
        {city}
        {country && `, ${country}`}
      </p>
    </div>
  )
}
