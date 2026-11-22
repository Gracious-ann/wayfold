import { useTranslation } from 'react-i18next'

import DestinationGroup from './DestinationGroup'
import type { Tables } from '../../lib/database.types'

export default function CardsSurpriseMe({
  budget,
  bestMonthDestinations,
  offSeasonDestinations,
  pickedId,
  runningCardId,
}: {
  budget: number | null
  bestMonthDestinations: Tables<'destinations'>[]
  offSeasonDestinations: Tables<'destinations'>[]
  pickedId: string | null
  runningCardId: string | null
}) {
  const { t } = useTranslation()

  return (
    <>
      <DestinationGroup
        title={t('surprise.inSeason')}
        cards={bestMonthDestinations ?? []}
        // pickedId передаємо лише сезонній групі: «Здивуй мене» вибирає тільки з сезонних.
        // Сам CardsSurpriseMe нічого з ним не робить — лише передає далі вниз.
        pickedId={pickedId}
        runningCardId={runningCardId}
      />
      <DestinationGroup
        title={t('surprise.otherMonths')}
        cards={offSeasonDestinations ?? []}
        pageSize={3}
        // Перерендер відбувся б і без key: пропси змінились, тож React однаково оновив би компонент, просто зі старим станом. key робить інше: React знищує старий компонент і створює новий, тому useState знову починає з початкового значення.
        key={budget ?? 'any'}
      />
    </>
  )
}
