import { cn } from '@/lib/utils'
import type { Category } from '@/types'

interface CategoryChipProps {
  category: Pick<Category, 'name' | 'color' | 'light_color' | 'icon'>
  className?: string
  size?: 'sm' | 'md'
}

export function CategoryChip({ category, className, size = 'sm' }: CategoryChipProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full font-semibold whitespace-nowrap',
        size === 'sm' ? 'px-2 h-[22px] text-caption' : 'px-3 h-7 text-small-strong',
        className
      )}
      style={{ backgroundColor: category.light_color, color: category.color }}
      aria-label={`${category.name} 카테고리`}
    >
      <span className="w-1.5 h-1.5 rounded-full shrink-0"
        style={{ backgroundColor: category.color }} />
      {category.name}
    </span>
  )
}
