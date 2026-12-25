import { ArrowRight } from 'lucide-react';
import { type ProductCategoryId, type StoreCategoryCard } from '../../data/catalog';

interface ShopByCategoryProps {
  categories: StoreCategoryCard[];
  onSelectCategory: (category: ProductCategoryId) => void;
}

/**
 * Norda 3-column "Shop by category" adapted to dark obsidian surfaces and 100% real photos.
 */
export function ShopByCategory({ categories, onSelectCategory }: ShopByCategoryProps) {
  return (
    <section id="shop-by-category" className="c-uiFeaturedCategories">
      <div className="c-uiFeaturedCategories__header">
        <h2 className="o-title-l">Shop by category</h2>
      </div>

      <div className="c-uiFeaturedCategories__grid">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`o-collectionCard ${cat.isCutout ? 'o-collectionCard--cutout' : ''}`}
            onClick={() => onSelectCategory(cat.id)}
          >
            <img
              src={cat.image}
              alt={cat.title}
              loading="lazy"
              className={`o-collectionCard__img ${
                cat.isCutout ? 'o-collectionCard__img--cutout' : ''
              }`}
            />
            <div className="o-collectionCard__scrim" aria-hidden="true" />
            <div className="o-collectionCard__inner">
              <span className="o-label o-label--bold">{cat.title}</span>
              <span className="o-collectionCard__btn" aria-hidden="true">
                <ArrowRight size={16} strokeWidth={2} />
              </span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
