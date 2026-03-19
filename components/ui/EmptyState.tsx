import { cn } from '@/lib/utils'
import { Button } from './Button'

interface EmptyStateProps {
  icon: string
  title: string
  description: string
  action?: { label: string; onClick: () => void }
  className?: string
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center text-center p-10 gap-3', className)}>
      <span className="text-4xl">{icon}</span>
      <h3 className="text-h3 text-text">{title}</h3>
      <p className="text-small text-text-sub max-w-xs">{description}</p>
      {action && (
        <Button variant="primary" size="sm" className="mt-2" onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  )
}
