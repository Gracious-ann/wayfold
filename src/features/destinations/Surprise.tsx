import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router-dom'
import Budget from './Budget'
import { budgets } from './destinations.data'
import Button from '../../components/ui/Button'
import { LuGlobe } from 'react-icons/lu'
import useDestinations from '../../hooks/useDestinations'
import CardsSurpriseMe from './CardsSurpriseMe'
import { useState } from 'react'

const currentMonth = new Date().getMonth() + 1

export default function Surprise() {
  const { t } = useTranslation()
  const [searchParams, setSearchParams] = useSearchParams()
  // pickedId — id картки, яку вибрала кнопка «Здивуй мене» (null — ще нічого не вибрано).
  // Стан живе тут, бо Surprise — найближчий спільний предок кнопки (вона записує pickedId)
  // і карток (вони за ним підсвічуються). Далі pickedId іде вниз пропсами:
  // Surprise → CardsSurpriseMe → DestinationGroup → DestinationCard (там він уже isPicked).
  // <string | null> — явний тип: з одного лише null TypeScript вивів би тип null,
  // і записати туди 'tokyo' було б неможливо.
  const [pickedId, setPickedId] = useState<string | null>(null)
  const { data: destinations } = useDestinations()

  const budgetParam = searchParams.get('budget')

  const budgetNumber = Number(budgetParam)
  const budget = budgets.find((b) => b === budgetNumber) ?? null

  const filteredDestinations = (destinations ?? []).filter(
    (d) => budget === null || d.price_from <= budget,
  )
  const numberOfTrips = filteredDestinations.length

  const bestMonthDestinations = filteredDestinations.filter((d) =>
    d.best_months.includes(currentMonth),
  )

  // Викликається ТІЛЬКИ при кліку по кнопці (а не на кожному рендері, як код у тілі компонента).
  // 1. candidates — з кого вибираємо. Якщо сезонних більше однієї, прибираємо вже вибрану,
  //    щоб кожен клік давав нову картку. Якщо сезонна одна — беремо її, інакше масив був би порожній.
  // 2. Math.random() дає дріб від 0 до 1, * length розтягує до довжини масиву,
  //    Math.floor обрізає до цілого індексу: для 5 карток — 0, 1, 2, 3 або 4.
  // 3. setPickedId записує id у стан → React перерендерює Surprise з новим pickedId,
  //    і нове значення по ланцюжку пропсів доходить до карток.
  function getRandomDestination() {
    const candidates =
      bestMonthDestinations.length > 1
        ? bestMonthDestinations.filter((d) => d.id !== pickedId)
        : bestMonthDestinations

    const randomIndex = Math.floor(Math.random() * candidates.length)
    setPickedId(candidates[randomIndex].id)
  }

  const offSeasonDestinations = filteredDestinations.filter(
    (d) => !d.best_months.includes(currentMonth),
  )

  function changeBudget(newBudget: number | null) {
    setSearchParams((params) => {
      if (newBudget === null) {
        params.delete('budget')
      } else {
        params.set('budget', String(newBudget))
      }
      return params
    })
    // Новий бюджет — новий список карток, тож старий вибір «Здивуй мене» вже не актуальний.
    // Скидаємо його тут, у тому самому кліку, а не в useEffect: так картка, що знову з'являється
    // в списку (наприклад, Токіо після $800 → $1,500), не отримає isPicked і не прокрутить сторінку.
    setPickedId(null)
  }

  return (
    <>
      <section className="mt-4 flex flex-col gap-5 border-t border-border-soft pt-6 pb-5 lg:mt-0 lg:flex-row lg:items-end lg:gap-10 lg:pt-16 lg:pb-8">
        <div className="flex flex-1 flex-col gap-3">
          <h1 className="font-display text-[34px] font-medium tracking-[-0.8px] lg:text-[56px] lg:leading-[1.05] lg:tracking-[-1.5px]">
            {budget === null ? (
              t('surprise.titleAny')
            ) : (
              <>
                {t('surprise.titleBefore')}{' '}
                <em className="font-display font-medium text-primary-strong italic">
                  ${budget.toLocaleString('en-US')}
                </em>
              </>
            )}
          </h1>
          <p className="text-[15px] text-fg-muted lg:text-[17px]">
            {t('surprise.description', { count: numberOfTrips })}
          </p>
        </div>

        <div className="flex flex-col gap-3.5 lg:items-end">
          <Budget value={budget} onChange={changeBudget} />
          <Button
            variant="dark"
            onClick={() => getRandomDestination()}
            // Немає сезонних — вибирати нема з чого, тому кнопка неактивна.
            disabled={bestMonthDestinations.length === 0}
          >
            <LuGlobe size={18} />
            {t('destinations.surpriseMe')}
          </Button>
        </div>
      </section>

      <CardsSurpriseMe
        budget={budget}
        offSeasonDestinations={offSeasonDestinations}
        bestMonthDestinations={bestMonthDestinations}
        pickedId={pickedId}
      />
    </>
  )
}
