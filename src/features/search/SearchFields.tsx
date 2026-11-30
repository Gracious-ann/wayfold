import { LuArrowRight, LuMinus, LuPlus } from 'react-icons/lu'
import Button from '../../components/ui/Button'
import { useTranslation } from 'react-i18next'
import useLanguage from '../../hooks/useLanguage'
import { useEffect, useRef, useState } from 'react'

const fieldBox =
  'flex flex-col gap-1 bg-bg rounded-[14px] py-3 px-3.5 lg:py-3.5 lg:px-[18px] text-left focus-within:ring-2 focus-within:ring-primary focus-visible:ring-2 focus-visible:ring-primary outline-none'
const fieldLabel = 'text-xs font-bold tracking-[1px] text-fg-subtle uppercase'
const fieldValue = 'lg:text-lg text-[17px] font-bold'
const fieldInput = 'w-full min-w-0 bg-transparent text-[17px] lg:text-lg font-bold outline-none'
const counterButton =
  'flex size-11 items-center justify-center rounded-full border-[1.5px] border-border outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-40'
const counterValue = 'w-8 text-center text-[17px] font-bold tabular-nums'

export default function SearchFields({
  from,
  setFrom,
  to,
  setTo,
  rooms,
  adults,
  departDate,
  returnDate,
  setAdults,
  setRooms,
}: {
  from: string
  setFrom: (value: string) => void
  to: string
  setTo: (value: string) => void
  rooms: number
  adults: number
  departDate: string
  returnDate: string
  setAdults: (value: number) => void
  setRooms: (value: number) => void
}) {
  const { t } = useTranslation()
  const { language } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const travelersRef = useRef<HTMLDivElement>(null)

  const dateFormatter = new Intl.DateTimeFormat(language, { month: 'short', day: 'numeric' })
  const depart = new Date(departDate + 'T00:00')
  const back = new Date(returnDate + 'T00:00')
  const nights = Math.round((back.getTime() - depart.getTime()) / (1000 * 60 * 60 * 24))

  function decreaseAdults() {
    const newAdults = adults - 1
    setAdults(newAdults)
    if (rooms > newAdults) setRooms(newAdults)
  }

  useEffect(() => {
    if (!isOpen) return

    function handleMouseDown(event: MouseEvent) {
      if (travelersRef.current && !travelersRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsOpen(false)
    }

    document.addEventListener('mousedown', handleMouseDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousedown', handleMouseDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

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

      <div ref={travelersRef} className="relative">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className={`${fieldBox} size-full`}
          aria-expanded={isOpen}
        >
          <span className={fieldLabel}>{t('search.travelers')}</span>
          <span className={fieldValue}>
            {t('common.adults', { count: adults })} · {t('common.rooms', { count: rooms })}
          </span>
        </button>

        {isOpen && (
          <div className="absolute top-full right-0 z-20 mt-2 flex w-72 flex-col gap-4 rounded-2xl border border-border bg-surface p-4 shadow-pop">
            <div className="flex items-center justify-between gap-4">
              <span className="text-base font-bold">{t('search.adults')}</span>
              <div className="flex items-center gap-2">
                <button
                  disabled={adults === 1}
                  type="button"
                  className={counterButton}
                  aria-label={t('search.adultsLess')}
                  onClick={decreaseAdults}
                >
                  <LuMinus size={18} aria-hidden="true" />
                </button>
                <span className={counterValue}>{adults}</span>
                <button
                  disabled={adults >= 9}
                  type="button"
                  className={counterButton}
                  aria-label={t('search.adultsMore')}
                  onClick={() => setAdults(adults + 1)}
                >
                  <LuPlus size={18} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4">
              <span className="text-base font-bold">{t('search.rooms')}</span>
              <div className="flex items-center gap-2">
                <button
                  disabled={rooms === 1}
                  type="button"
                  className={counterButton}
                  aria-label={t('search.roomsLess')}
                  onClick={() => setRooms(rooms - 1)}
                >
                  <LuMinus size={18} aria-hidden="true" />
                </button>
                <span className={counterValue}>{rooms}</span>
                <button
                  type="button"
                  disabled={rooms >= adults}
                  className={counterButton}
                  aria-label={t('search.roomsMore')}
                  onClick={() => setRooms(rooms + 1)}
                >
                  <LuPlus size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <Button className="col-span-2 h-13 lg:col-span-1 lg:h-auto!" type="submit" variant="primary">
        {t('search.submit')}
        <LuArrowRight size={20} />
      </Button>
    </div>
  )
}
