/**
 * Row of buttons for filtering projects by category.
 *
 * @module features/projects/CategoryFilter
 */
import { classNames } from '@/lib/classNames';
import type { CategoryFilterValue } from '@/lib/projects';

/**
 * Props for {@link CategoryFilter}.
 *
 * @category Projects
 */
export interface CategoryFilterProps {
  /** Available filters, including "All". */
  options: CategoryFilterValue[];
  /** The filter currently applied. */
  selected: CategoryFilterValue;
  /** Called with the new filter when a button is pressed. */
  onChange: (value: CategoryFilterValue) => void;
}

/**
 * Toggle buttons (one per category). The selected one is filled blue and
 * marked `aria-pressed` for screen readers.
 *
 * @category Projects
 */
export function CategoryFilter({ options, selected, onChange }: CategoryFilterProps) {
  return (
    <div role="group" aria-label="Filter projects by type" className="mb-7 flex flex-wrap gap-2">
      {options.map((option) => {
        const isSelected = option === selected;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onChange(option)}
            className={classNames(
              'min-h-11 cursor-pointer rounded-full border px-4 font-medium transition-colors',
              isSelected
                ? 'border-brand bg-brand text-on-brand'
                : 'border-line bg-bg text-ink hover:bg-surface',
            )}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
