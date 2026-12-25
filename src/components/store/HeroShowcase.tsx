import { type ProductCategoryId } from '../../data/catalog';

interface HeroShowcaseProps {
  onShopCategory: (category: ProductCategoryId | 'all') => void;
}

/**
 * Exact replica of Norda's `.c-uiIntro` hero section: full-bleed dark editorial imagery,
 * bottom-left uppercase display headline, and bottom-right subtitle + twin white CTA buttons.
 */
export function HeroShowcase({ onShopCategory }: HeroShowcaseProps) {
  return (
    <section id="top" className="c-uiIntro">
      <div className="c-uiIntro__media" aria-hidden="true">
        <img
          src="/products/iems/kinera-idun-golden-2_studio.jpg"
          alt=""
          className="c-uiIntro__img"
        />
        <div className="c-uiIntro__scrim" />
      </div>

      <div className="c-uiIntro__content">
        <h1 className="o-title-xl c-uiIntro__title">
          SOUND
          <br />
          TOOLKIT
        </h1>

        <div className="c-uiIntro__textWrap">
          <p className="o-text c-uiIntro__subtitle">
            Precision in-ear monitors and cooling-gel cushions crafted for detail.
          </p>

          <div className="c-uiIntro__ctas">
            <button
              type="button"
              className="o-button o-button--inverted"
              onClick={() => onShopCategory('iems')}
            >
              SHOP IEMS
            </button>
            <button
              type="button"
              className="o-button o-button--inverted"
              onClick={() => onShopCategory('ear-pads')}
            >
              SHOP EAR PADS
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
