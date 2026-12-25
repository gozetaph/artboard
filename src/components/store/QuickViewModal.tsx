import { useEffect, useMemo, useState } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import {
  formatIqd,
  type ProductVariant,
  type StoreProduct,
} from '../../data/catalog';

interface QuickViewModalProps {
  product: StoreProduct | null;
  onClose: () => void;
  onAddToCart: (
    product: StoreProduct,
    variant: ProductVariant,
    quantity: number,
  ) => void;
}

/**
 * Dark-theme Quick View modal switching cleanly between transparent studio cutout,
 * retail box / cutaway detail, and cabled alternate photography.
 */
export function QuickViewModal({
  product,
  onClose,
  onAddToCart,
}: QuickViewModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const gallery = useMemo(() => {
    if (!product) return [];
    const hoverIsCutaway =
      product.hoverImage.includes('_cutaway') ||
      product.hoverImage.includes('/iems_cabled_alt/') ||
      product.hoverImage.includes('_closeup.jpg') ||
      (product.hoverImage.includes('_detail.jpg') && !product.hoverImage.includes('am01-dac_detail'));
    const items = [
      { label: 'Product', src: product.image, mode: 'cutout' as const },
      {
        label: product.hoverImage.includes('/iems_cabled_alt/')
          ? 'Cabled View'
          : product.hoverImage.includes('_closeup.jpg')
            ? 'Close-up'
            : 'Detail / Specs',
        src: product.hoverImage,
        mode: (hoverIsCutaway ? 'specWhite' : 'full') as 'specWhite' | 'full',
      },
    ];
    if (product.cabledImage) {
      items.push({
        label: 'Cabled',
        src: product.cabledImage,
        mode: 'specWhite' as const,
      });
    }
    return items;
  }, [product]);

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0]?.id ?? '');
      setActiveIndex(0);
      setQuantity(1);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeVariant =
    product.variants.find((v) => v.id === selectedVariantId) ??
    product.variants[0];
  const displayPrice = activeVariant?.priceIqd ?? product.priceIqd;
  const activeShot = gallery[activeIndex] ?? gallery[0];

  return (
    <div className="c-modalBackdrop" role="presentation" onClick={onClose}>
      <div
        className="c-quickView"
        role="dialog"
        aria-modal="true"
        aria-label={`${product.name} quick view`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="c-modalClose"
          onClick={onClose}
          aria-label="Close quick view"
        >
          <X size={18} />
        </button>

        <div className="c-quickView__media">
          <div
            className={`c-quickView__stage ${
              activeShot.mode === 'specWhite' ? 'c-quickView__stage--white' : ''
            }`}
          >
            <img
              src={activeShot.src}
              alt={`${product.name} — ${activeShot.label}`}
              className={`c-quickView__img ${
                activeShot.mode === 'cutout'
                  ? 'c-quickView__img--cutout'
                  : activeShot.mode === 'specWhite'
                    ? 'c-quickView__img--contain'
                    : 'c-quickView__img--full'
              }`}
            />
          </div>

          <div className="c-quickView__thumbs">
            {gallery.map((shot, idx) => (
              <button
                key={shot.label}
                type="button"
                className={`c-quickView__thumb ${idx === activeIndex ? 'is-active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              >
                <img src={shot.src} alt={`${product.name} ${shot.label}`} />
                <span>{shot.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="c-quickView__details">
          <div className="c-quickView__eyebrow o-caption">
            <span>{product.categoryLabel}</span>
            <span>{formatIqd(displayPrice)}</span>
          </div>

          <h2 className="c-quickView__title">{product.name}</h2>
          <p className="c-quickView__sub o-text--fixed-sm">{product.series} ▪ {product.colorway}</p>
          <p className="c-quickView__desc">{product.description}</p>

          <div className="c-quickView__specs">
            {product.specs.map((spec) => (
              <div key={spec.label} className="c-specCell">
                <span className="c-specCell__label">{spec.label}</span>
                <span className="c-specCell__val">{spec.value}</span>
              </div>
            ))}
          </div>

          <div className="c-quickView__variants">
            <span className="c-variantLabel">
              Option: <strong>{activeVariant?.label}</strong>
            </span>
            <div className="c-variantGrid">
              {product.variants.map((variant) => {
                const selected = variant.id === activeVariant?.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    disabled={!variant.inStock}
                    className={`c-variantBtn ${selected ? 'is-active' : ''}`}
                    onClick={() => setSelectedVariantId(variant.id)}
                  >
                    <span
                      className="c-variantSwatch"
                      style={{ backgroundColor: variant.colorHex }}
                      aria-hidden="true"
                    />
                    <span>{variant.label}</span>
                    {selected && <Check size={14} />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="c-quickView__actions">
            <div className="c-qtyStepper" aria-label="Quantity">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <Minus size={14} />
              </button>
              <span>{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
              >
                <Plus size={14} />
              </button>
            </div>

            <button
              type="button"
              className="o-button o-button--inverted c-quickView__addBtn"
              onClick={() => {
                if (activeVariant) {
                  onAddToCart(product, activeVariant, quantity);
                }
              }}
            >
              <span>Add to cart</span>
              <span>·</span>
              <span>{formatIqd(displayPrice * quantity)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
