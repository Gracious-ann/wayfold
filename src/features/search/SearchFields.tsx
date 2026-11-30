import { LuArrowRight } from 'react-icons/lu'
import Button from '../../components/ui/Button'
import { useTranslation } from 'react-i18next'
import useLanguage from '../../hooks/useLanguage'

const fieldBox =
  'flex flex-col gap-1 bg-bg rounded-[14px] py-3 px-3.5 lg:py-3.5 lg:px-[18px] text-left focus-within:ring-2 focus-within:ring-primary focus-visible:ring-2 focus-visible:ring-primary outline-none'
const fieldLabel = 'text-xs font-bold tracking-[1px] text-fg-subtle uppercase'
const fieldValue = 'lg:text-lg text-[17px] font-bold'
const fieldInput = 'w-full min-w-0 bg-transparent text-[17px] lg:text-lg font-bold outline-none'

export default function SearchFields({
  from,
  setFrom,
  to,
  setTo,
  rooms,
  adults,
  departDate,
  returnDate,
}: {
  from: string
  setFrom: (value: string) => void
  to: string
  setTo: (value: string) => void
  rooms: number
  adults: number
  departDate: string
  returnDate: string
}) {
  const { t } = useTranslation()
  const { language } = useLanguage()

  const dateFormatter = new Intl.DateTimeFormat(language, { month: 'short', day: 'numeric' })
  const depart = new Date(departDate + 'T00:00')
  const back = new Date(returnDate + 'T00:00')
  const nights = Math.round((back.getTime() - depart.getTime()) / (1000 * 60 * 60 * 24))

  return (
    <div className="grid grid-cols-2 gap-1.5 lg:grid-cols-[1.1fr_1.1fr_1.3fr_1fr_auto] lg:gap-2">
      <label className={fieldBox}>
        <span className={fieldLabel}>{t('search.from')}</span>
        <input
          className={fieldInput}
          type="text"
          value={from}
          onChange={(event) => setFrom(event.target.value)}
        />
      </label>
      <label className={fieldBox}>
        <span className={fieldLabel}>{t('search.to')}</span>
        <input
          className={fieldInput}
          type="text"
          value={to}
          onChange={(event) => setTo(event.target.value)}
        />
      </label>

      <button type="button" className={fieldBox}>
        <span className={fieldLabel}>{t('search.dates')}</span>
        <span className={fieldValue}>
          {dateFormatter.format(depart)} – {dateFormatter.format(back)}{' '}
          <span className="font-semibold text-fg-subtle">
            · {t('common.nights', { count: nights })}
          </span>
        </span>
      </button>

      <button type="button" className={fieldBox}>
        <span className={fieldLabel}>{t('search.travelers')}</span>
        <span className={fieldValue}>
          {t('common.adults', { count: adults })} · {t('common.rooms', { count: rooms })}
        </span>
      </button>

      <Button className="col-span-2 h-13 lg:col-span-1 lg:h-auto!" type="submit" variant="primary">
        {t('search.submit')}
        <LuArrowRight size={20} />
      </Button>
    </div>
  )
}
