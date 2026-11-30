import { useState } from 'react'
import SearchFields from './SearchFields'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'

const flexDays = 3

export default function TripSearch() {
  const { t } = useTranslation()
  const [active, setActive] = useState('flightStay')
  const [from, setFrom] = useState('SFO')
  const [to, setTo] = useState('NRT')
  const [isFlexible, setIsFlexible] = useState(true)
  const [adults] = useState(2)
  const [rooms] = useState(1)
  const [departDate] = useState('2027-02-25')
  const [returnDate] = useState('2027-03-03')
  const navigate = useNavigate()

  const typeTrip = [
    { id: 'flightStay', label: t('search.modeFlightStay'), path: '/flight-stay' },
    { id: 'flightOnly', label: t('search.modeFlightsOnly'), path: '/flights' },
    { id: 'stayOnly', label: t('search.modeStaysOnly'), path: '/stays' },
  ]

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
      />
    </form>
  )
}
