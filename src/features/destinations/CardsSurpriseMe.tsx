import { useTranslation } from 'react-i18next'

import DestinationGroup from './DestinationGroup'
import type { Tables } from '../../lib/database.types'
import DestinationGridSkeleton from './DestinationGridSkeleton'
import SurpriseState from './SurpriseState'
import { LuMap, LuTriangleAlert } from 'react-icons/lu'

export default function CardsSurpriseMe({
  budget,
  bestMonthDestinations,
  offSeasonDestinations,
  pickedId,
  runningCardId,
  isPending,
  error,
  refetch,
  onResetBudget,
}: {
  budget: number | null
  bestMonthDestinations: Tables<'destinations'>[]
  offSeasonDestinations: Tables<'destinations'>[]
  pickedId: string | null
  runningCardId: string | null
  isPending: boolean
  error: Error | null
  refetch: () => void
  onResetBudget: () => void
}) {
  const { t } = useTranslation()

  // Чотири стани по черзі, ранніми виходами. Порядок важливий: поки йде повторна спроба,
  // isPending ще true — тож спершу скелетони, і лише потім, коли useQuery здався, помилка.
  // Помилка стоїть перед порожнім станом: при помилці даних немає, списки теж порожні,
  // і без цього порядку користувач побачив би «напрямків немає» замість «щось пішло не так».
  if (isPending) {
    return <DestinationGridSkeleton />
  }

  if (error) {
    return (
      <SurpriseState
        icon={LuTriangleAlert}
        title={t('surprise.errorTitle')}
        text={t('surprise.errorText')}
        actionText={t('surprise.errorAction')}
        // Через стрілку, щоб подія кліку не потрапила в refetch як його налаштування.
        onButtonClick={() => refetch()}
        isAlert
      />
    )
  }

  if (bestMonthDestinations.length === 0 && offSeasonDestinations.length === 0) {
    return (
      <SurpriseState
        icon={LuMap}
        title={t('surprise.emptyTitle')}
        text={t('surprise.emptyText')}
        actionText={t('surprise.emptyAction')}
        onButtonClick={onResetBudget}
      />
    )
  }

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
