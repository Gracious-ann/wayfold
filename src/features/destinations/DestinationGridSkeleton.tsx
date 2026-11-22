import { useTranslation } from 'react-i18next'
import DestinationCardSkeleton from './DestinationCardSkeleton'

// Сітка з 6 заготовок на час завантаження. Класи сітки ті самі, що в DestinationGroup,
// тож справжні картки після завантаження стануть рівно на місця заготовок.
export default function DestinationGridSkeleton() {
  const { t } = useTranslation()

  return (
    <>
      {/* Заготовки скрінрідер пропускає (aria-hidden), тож про завантаження кажемо йому окремо.
          role="status" — скрінрідер прочитає цей текст сам, щойно він з'явиться. */}
      <p role="status" className="sr-only">
        {t('surprise.loading')}
      </p>

      <ul aria-hidden="true" className="grid grid-cols-1 gap-3 pb-8 lg:grid-cols-3 lg:gap-5">
        {/* Масив з 6 елементів лише задає кількість — дані заготовкам не потрібні.
            Індекс як key тут нормальний: заготовки однакові й не змінюють порядок. */}
        {Array.from({ length: 6 }, (_, index) => (
          <DestinationCardSkeleton key={index} />
        ))}
      </ul>
    </>
  )
}
