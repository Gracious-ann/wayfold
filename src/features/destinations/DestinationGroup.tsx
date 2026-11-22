import { useTranslation } from 'react-i18next'
import Button from '../../components/ui/Button'
import type { Tables } from '../../lib/database.types'
import DestinationCard from './DestinationCard'
import { useState } from 'react'

type DestinationGroupProps = {
  title: string
  cards: Tables<'destinations'>[]
  pageSize?: number
  pickedId?: string | null
  runningCardId?: string | null
}

export default function DestinationGroup({
  title,
  cards,
  pageSize,
  pickedId,
  runningCardId,
}: DestinationGroupProps) {
  // PageSize задається лише для offSeasonDestinations, щоб показати лише 3 напрямки, а решта — за кнопкою «Показати ще». нульовий стан cardsToShow — 0, бо якщо pageSize не задано (для inSeasonDestinations), то показуємо усі напрямки.
  const [cardsToShow, setCardsToShow] = useState(pageSize ?? 0)
  const { t } = useTranslation()

  if (cards.length === 0) {
    return null
  }

  const cardSortedPrice = [...cards].sort((a, b) => a.price_from - b.price_from)
  // Якщо pageSize не задано, показуємо усі напрямки (cardSortedPrice), інакше — лише перші cardsToShow напрямків.
  const cardPaginated =
    pageSize === undefined ? cardSortedPrice : cardSortedPrice.slice(0, cardsToShow)

  return (
    <>
      <h2 className="mb-3 flex items-center gap-3.5 text-sm font-extrabold tracking-[0.5px] text-fg-muted uppercase after:h-px after:flex-1 after:bg-border-soft lg:mb-5">
        {title}
      </h2>
      <ul className="grid grid-cols-1 gap-3 pb-8 lg:grid-cols-3 lg:gap-5">
        {/* Група порівнює id кожної картки з pickedId і передає картці готову відповідь:
            true — «тебе вибрали», false — ні. Для несезонної групи pickedId не передано (undefined),
            тож порівняння завжди false. Картці не треба знати, як влаштований вибір. */}
        {cardPaginated.map((card) => (
          <DestinationCard
            key={card.id}
            card={card}
            isPicked={card.id === pickedId}
            isrunningCard={card.id === runningCardId}
          />
        ))}
      </ul>
      {/* якщо cardsToShow показано менше — кнопка є */}
      {pageSize !== undefined && cardsToShow < cards.length && (
        <div className="-mt-2 flex justify-center pb-12 lg:pb-[72px]">
          <Button
            className="w-full lg:w-auto lg:px-6"
            variant="outline"
            onClick={() => setCardsToShow((prev) => Math.min(prev + 3, cards.length))}
          >
            {t('surprise.showMore', { count: cards.length - cardsToShow })}
          </Button>
        </div>
      )}
    </>
  )
}
