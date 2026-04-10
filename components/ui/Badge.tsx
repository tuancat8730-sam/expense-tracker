import { Category } from '@/types/expense';
import { CATEGORY_BG, CATEGORY_ICONS } from '@/utils/categories';

interface BadgeProps {
  category: Category;
  showIcon?: boolean;
}

export function CategoryBadge({ category, showIcon = true }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${CATEGORY_BG[category]}`}
    >
      {showIcon && <span>{CATEGORY_ICONS[category]}</span>}
      {category}
    </span>
  );
}
