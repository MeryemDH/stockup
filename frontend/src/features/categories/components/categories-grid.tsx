/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { CategoryNode } from '../types';
import { CategoryCard } from './categories-cards';

/* -------------------------------------------------------------------------- */
/*                                  Types                                     */
/* -------------------------------------------------------------------------- */

type CategoryCardGridProps = {
  onEdit: (category: CategoryNode) => void;
  onDelete: (category: CategoryNode) => void;
  categories: CategoryNode[];
};

/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

export function CategoryCardGrid({
  categories,
  onEdit,
  onDelete
}: CategoryCardGridProps) {
  /******************************** RENDERING ******************************* */
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {categories.map((cat) => (
        <CategoryCard
          key={cat.id}
          category={cat}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
