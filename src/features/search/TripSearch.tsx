import { useState } from 'react'
import SearchFields from './SearchFields'
import { useTranslation } from 'react-i18next'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'

const flexDays = 3

export default function TripSearch() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  // Вкладка записана не в параметрах, а в самому шляху. '/flights'
  const { pathname } = useLocation()
  const { t } = useTranslation()
  const typeTrip = [
    { id: 'flightStay', label: t('search.modeFlightStay'), path: '/flight-stay' },
    { id: 'flightOnly', label: t('search.modeFlightsOnly'), path: '/flights' },
    { id: 'stayOnly', label: t('search.modeStaysOnly'), path: '/stays' },
  ]

  const currentTrip = typeTrip.find((type) => type.path === pathname)
  const [active, setActive] = useState(currentTrip?.id ?? 'flightStay')
  const [from, setFrom] = useState(searchParams.get('from') ?? 'SFO')
  const [to, setTo] = useState(searchParams.get('to') ?? 'NRT')
  // «був пошук? Тоді дивимося, чи є flex. Не було? Чекбокс увімкнений»
  const [isFlexible, setIsFlexible] = useState(
    searchParams.has('from') ? searchParams.has('flex') : true,
  )
  const [adults, setAdults] = useState(Number(searchParams.get('adults') ?? 2))
  const [rooms, setRooms] = useState(Number(searchParams.get('rooms') ?? 1))
  const [departDate] = useState(searchParams.get('depart') ?? '2027-02-25')
  const [returnDate] = useState(searchParams.get('return') ?? '2027-03-03')

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    const typePath = typeTrip.find((type) => type.id === active)
    const params = new URLSearchParams({
      from,
      to,
      adults: String(adults),
      rooms: String(rooms),
      depart: departDate,
      return: returnDate,
    })
    if (isFlexible) {
      params.set('flex', String(flexDays))
    }

    if (typePath) {
      navigate(`${typePath.path}?${params}`)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-5 flex flex-col gap-1.5 rounded-[20px] bg-surface p-2 shadow-card lg:mt-10 lg:gap-3 lg:p-3"
    >
      <div className="hidden lg:flex">
        <div className="flex grow gap-1 p-1">
          {typeTrip.map((type) => (
            <button
              key={type.id}
              className="flex h-10 items-center gap-1 rounded-[10px] px-[18px] text-[15px] font-semibold text-fg-muted aria-pressed:bg-primary-soft aria-pressed:font-bold aria-pressed:text-primary-strong"
              type="button"
              aria-pressed={active === type.id}
              onClick={() => setActive(type.id)}
            >
              {type.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <label className="flex items-center gap-2.5 pr-2">
            <input
              checked={isFlexible}
              onChange={(event) => setIsFlexible(event.target.checked)}
              className="size-[18px] accent-primary"
              type="checkbox"
            />
            <span className="text-sm font-semibold text-fg-muted">
              {t('search.flexibleDates', { count: flexDays })}
            </span>
          </label>
        </div>
      </div>

      <SearchFields
        from={from}
        setFrom={setFrom}
        to={to}
        setTo={setTo}
        rooms={rooms}
        adults={adults}
        departDate={departDate}
        returnDate={returnDate}
        setAdults={setAdults}
        setRooms={setRooms}
      />
    </form>
  )
}
