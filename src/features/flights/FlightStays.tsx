import { useLocation } from 'react-router-dom'
import TripSearch from '../search/TripSearch'

export default function FlightStays() {
  const { search } = useLocation()
  return (
    <div>
      <TripSearch key={search} />
    </div>
  )
}
