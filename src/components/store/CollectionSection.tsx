import { SlidersHorizontal, X } from 'lucide-react';
import {
  type ProductCategoryId,
  STORE_CATEGORIES,
  type StoreProduct,
} from '../../data/catalog';
import { ProductCard } from './ProductCard';

export type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc';

export interface FilterState {
  categories: ProductCategoryId[];
  colors: string[];
  minPrice: string;
  maxPrice: string;
  sortBy: SortOption;
}

interface CollectionSectionProps {
  allProducts: StoreProduct[];
  products: StoreProduct[];
  filters: FilterState;
  onNavigateHome: () => void;
  onOpenFilters: () => void;
  onToggleCategory: (category: ProductCategoryId) => void;
  onToggleColor: (color: string) => void;
  onClearPrice: () => void;
  onClearAll: () => void;
  onQuickView: (product: StoreProduct) => void;
}

const HEADER_COPY: Record<ProductCategoryId | 'all', { title: string; subtitle: string }> = {
  all: {
    title: 'All Products',
    subtitle:
      'Uniformly photographed in-ear monitors, cooling-gel earpads, and modular audio essentials stocked in sealed retail boxes.',
  },
  iems: {
    title: 'In-Ear Monitors',
    subtitle:
      'Balanced armature flagship monitors, beryllium hybrids, and die-cast dynamic IEMs with original retail packaging.',
  },
  'ear-pads': {
    title: 'Cooling-Gel Ear Pads',
    subtitle:
      'Ice-silk fabric and high-density cooling gel cushions molded for Sony Pulse 3D, Momentum 4, Astro A50, and Beyerdynamic DT headphones.',
  },
  'cables-gear': {
    title: 'Cables & Audio Gear',
    subtitle:
      '32-bit portable USB-C DACs and protective EVA storage cases.',
  },
};

/**
 * Exact replica of Norda's Collection page: top/bottom hairline breadcrumb, split 2-column
 * header, "OUR MODELS" quick-jump grid, sticky `Filters & Sort` bar, and 2-column grid.
 */
export function CollectionSection({
  allProducts,
  products,
  filters,
  onNavigateHome,
  onOpenFilters,
  onToggleCategory,
  onToggleColor,
  onClearPrice,
  onClearAll,
  onQuickView,
}: CollectionSectionProps) {
  const activeKey: ProductCategoryId | 'all' =
    filters.categories.length === 1 ? filters.categories[0] : 'all';
  const copy = HEADER_COPY[activeKey];

  const hasPriceFilter = Boolean(filters.minPrice || filters.maxPrice);
  const activeCount =
    filters.categories.length +
    filters.colors.length +
    (hasPriceFilter ? 1 : 0);

  const categoryTitle = (id: ProductCategoryId) =>
    STORE_CATEGORIES.find((c) => c.id === id)?.title ?? id;

  const modelHighlights = allProducts.slice(0, 8);

  return (
    <section id="collection" className="c-collection">
      <div className="c-collection__breadcrumbs">
        <button type="button" className="c-collection__crumb" onClick={onNavigateHome}>
          HOME
        </button>
        <span aria-hidden="true">/</span>
        <button type="button" className="c-collection__crumb" onClick={onClearAll}>
          ALL PRODUCTS
        </button>
        {activeKey !== 'all' && (
          <>
            <span aria-hidden="true">/</span>
            <span className="c-collection__crumb is-current">
              {copy.title.toUpperCase()}
            </span>
          </>
        )}
      </div>

      <header className="c-collection__header">
        <h1 className="o-title-l c-collection__title">{copy.title}</h1>
        <p className="o-text c-collection__desc">{copy.subtitle}</p>
      </header>

      <div className="c-shoesModels">
        <div className="c-shoesModels__head">
          <span className="o-caption">OUR MODELS</span>
        </div>
        <div className="c-shoesModels__list">
          {modelHighlights.map((item) => (
            <button
              key={item.id}
              type="button"
              className="c-shoesModels__card"
              onClick={() => onQuickView(item)}
            >
              <div className="c-shoesModels__thumbWrap">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="c-shoesModels__thumb"
                />
              </div>
              <div className="c-shoesModels__info">
                <span className="c-shoesModels__name">{item.name}</span>
                <span className="c-shoesModels__spec">{item.series}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="c-collectionToolbar">
        <div className="c-collectionToolbar__left">
          <button
            type="button"
            className="c-collectionToolbar__btn"
            onClick={onOpenFilters}
          >
            <SlidersHorizontal size={15} strokeWidth={1.8} />
            <span>
              Filters &amp; Sort{activeCount > 0 ? ` (${activeCount})` : ''}
            </span>
          </button>

          {activeCount > 0 && (
            <div className="c-collectionToolbar__chips">
              <button
                type="button"
                className="c-chip-clear"
                onClick={onClearAll}
              >
                Clear all
              </button>
              {filters.categories.map((catId) => (
                <button
                  key={catId}
                  type="button"
                  className="c-filterChip"
                  onClick={() => onToggleCategory(catId)}
                >
                  <span>{categoryTitle(catId)}</span>
                  <X size={13} />
                </button>
              ))}
              {filters.colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  className="c-filterChip"
                  onClick={() => onToggleColor(color)}
                >
                  <span>{color}</span>
                  <X size={13} />
                </button>
              ))}
              {hasPriceFilter && (
                <button
                  type="button"
                  className="c-filterChip"
                  onClick={onClearPrice}
                >
                  <span>
                    {filters.minPrice || '0'}–{filters.maxPrice || 'Max'} IQD
                  </span>
                  <X size={13} />
                </button>
              )}
            </div>
          )}
        </div>

        <span className="c-collectionToolbar__count o-label--small">
          {products.length} {products.length === 1 ? 'Product' : 'Products'}
        </span>
      </div>

      <div className="c-collection__gridWrap">
        {products.length === 0 ? (
          <div className="c-collection__empty">
            <p className="o-text">No products match the active filters.</p>
            <button type="button" className="o-button" onClick={onClearAll}>
              Clear filters
            </button>
          </div>
        ) : (
          <div className="c-collectionGrid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
