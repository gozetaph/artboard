import { useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { type ProductCategoryId, STORE_CATEGORIES } from '../../data/catalog';
import { type FilterState, type SortOption } from './CollectionSection';

interface FilterSortDrawerProps {
  open: boolean;
  filters: FilterState;
  availableColors: string[];
  resultCount: number;
  onClose: () => void;
  onToggleCategory: (category: ProductCategoryId) => void;
  onToggleColor: (color: string) => void;
  onChangePrice: (field: 'minPrice' | 'maxPrice', value: string) => void;
  onChangeSort: (sort: SortOption) => void;
  onClearAll: () => void;
}

const SORT_OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'New Additions' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

export function FilterSortDrawer({
  open,
  filters,
  availableColors,
  resultCount,
  onClose,
  onToggleCategory,
  onToggleColor,
  onChangePrice,
  onChangeSort,
  onClearAll,
}: FilterSortDrawerProps) {
  const [openGroups, setOpenGroups] = useState({
    category: true,
    color: true,
    price: true,
    sort: true,
  });

  if (!open) return null;

  const toggleGroup = (key: keyof typeof openGroups) =>
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="c-drawerBackdrop" role="presentation" onClick={onClose}>
      <aside
        className="c-slideDrawer"
        role="dialog"
        aria-modal="true"
        aria-label="Filter and sort products"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="c-slideDrawer__header">
          <h2 className="c-slideDrawer__title">Filters &amp; Sort</h2>
          <button
            type="button"
            className="c-slideDrawer__close"
            onClick={onClose}
            aria-label="Close filter drawer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="c-slideDrawer__body">
          <div className="c-filterGroup">
            <button
              type="button"
              className="c-filterGroup__head"
              onClick={() => toggleGroup('category')}
            >
              <span>Category</span>
              <ChevronDown
                size={16}
                className={openGroups.category ? 'is-rotated' : ''}
              />
            </button>
            {openGroups.category && (
              <div className="c-filterPillGrid">
                {STORE_CATEGORIES.map((cat) => {
                  const active = filters.categories.includes(cat.id);
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      className={`c-filterPill ${active ? 'is-active' : ''}`}
                      onClick={() => onToggleCategory(cat.id)}
                    >
                      {cat.title}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="c-filterGroup">
            <button
              type="button"
              className="c-filterGroup__head"
              onClick={() => toggleGroup('color')}
            >
              <span>Finish &amp; Color</span>
              <ChevronDown
                size={16}
                className={openGroups.color ? 'is-rotated' : ''}
              />
            </button>
            {openGroups.color && (
              <div className="c-filterPillGrid">
                {availableColors.map((color) => {
                  const active = filters.colors.includes(color);
                  return (
                    <button
                      key={color}
                      type="button"
                      className={`c-filterPill ${active ? 'is-active' : ''}`}
                      onClick={() => onToggleColor(color)}
                    >
                      {color}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="c-filterGroup">
            <button
              type="button"
              className="c-filterGroup__head"
              onClick={() => toggleGroup('price')}
            >
              <span>Price (IQD)</span>
              <ChevronDown
                size={16}
                className={openGroups.price ? 'is-rotated' : ''}
              />
            </button>
            {openGroups.price && (
              <div className="c-priceInputs">
                <label className="c-priceField">
                  <span>Min</span>
                  <input
                    type="number"
                    min={0}
                    step={5000}
                    placeholder="15000"
                    value={filters.minPrice}
                    onChange={(e) => onChangePrice('minPrice', e.target.value)}
                  />
                </label>
                <label className="c-priceField">
                  <span>Max</span>
                  <input
                    type="number"
                    min={0}
                    step={5000}
                    placeholder="225000"
                    value={filters.maxPrice}
                    onChange={(e) => onChangePrice('maxPrice', e.target.value)}
                  />
                </label>
              </div>
            )}
          </div>

          <div className="c-filterGroup">
            <button
              type="button"
              className="c-filterGroup__head"
              onClick={() => toggleGroup('sort')}
            >
              <span>Sort by</span>
              <ChevronDown
                size={16}
                className={openGroups.sort ? 'is-rotated' : ''}
              />
            </button>
            {openGroups.sort && (
              <div className="c-sortList">
                {SORT_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    className={`c-sortOption ${filters.sortBy === option.value ? 'is-active' : ''}`}
                    onClick={() => onChangeSort(option.value)}
                  >
                    <span>{option.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="c-slideDrawer__footer">
          <button type="button" className="c-ghostBtn" onClick={onClearAll}>
            Clear all
          </button>
          <button
            type="button"
            className="o-button o-button--inverted c-slideDrawer__apply"
            onClick={onClose}
          >
            View {resultCount} {resultCount === 1 ? 'result' : 'results'}
          </button>
        </div>
      </aside>
    </div>
  );
}
