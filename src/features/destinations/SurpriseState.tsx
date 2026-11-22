import type { IconType } from 'react-icons'
import Button from '../../components/ui/Button'

interface SurpriseStateProps {
  icon: IconType
  title: string
  text: string
  actionText: string
  onButtonClick: () => void
  isAlert?: boolean
}

export default function SurpriseState({
  icon: Icon,
  title,
  text,
  actionText,
  onButtonClick,
  isAlert,
}: SurpriseStateProps) {
  return (
    <div className="pt-8 pb-12 lg:pb-[72px]">
      <div
        role={isAlert ? 'alert' : undefined}
        className="mx-auto flex max-w-xl flex-col items-center gap-3.5 rounded-[28px] bg-surface px-6 py-12 text-center shadow-card lg:px-10 lg:py-14"
      >
        <div className="flex size-16 items-center justify-center rounded-[18px] bg-primary-soft text-primary-strong">
          <Icon size={30} aria-hidden="true" />
        </div>
        <h2 className="mt-1.5 text-[22px] leading-tight font-extrabold lg:text-[26px]">{title}</h2>
        <p className="mb-2 text-base text-fg-muted">{text}</p>
        <Button variant="dark" onClick={onButtonClick}>
          {actionText}
        </Button>
      </div>
    </div>
  )
}
