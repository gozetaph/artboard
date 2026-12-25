import { formatIqd, type StoreProduct } from '../../data/catalog';

interface ProductCardProps {
  product: StoreProduct;
  onQuickView: (product: StoreProduct) => void;
}

/**
 * Dark-theme Norda `.o-productItem` card: translucent matte obsidian stage letting
 * the Instagram 3D parallax backdrop breathe, crisp alpha cutout primary image with
 * studio depth drop-shadow, hover swap to retail box / spec graphic, and clean 2-line meta.
 */
export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const isSpecGraphic =
    product.hoverImage.includes('_cutaway') ||
    product.hoverImage.includes('_detail.jpg');
  const isDarkPhotoHover = product.hoverImage.includes('am01-dac_detail');

  return (
    <article className="o-productItem">
      <button
        type="button"
        className="o-productItem__cardBtn"
        onClick={() => onQuickView(product)}
        aria-label={`Inspect ${product.name}`}
      >
        <div className="o-productItem__image">
          <img
            src={product.image}
            alt={product.name}
            loading="eager"
            className="o-productItem__img o-productItem__img--primary"
          />
          <img
            src={product.hoverImage}
            alt=""
            aria-hidden="true"
            loading="eager"
            className={`o-productItem__img o-productItem__img--hover ${
              isSpecGraphic && !isDarkPhotoHover ? 'o-productItem__img--specContain' : ''
            }`}
          />

          {product.badge && (
            <div className="o-productItem__aside">
              <span className="o-tag">{product.badge}</span>
            </div>
          )}
        </div>

        <div className="o-productItem__infos">
          <h3 className="o-productItem__title o-text--fixed-sm o-text--semibold">
            <span>
              {product.name}{' '}
              <span className="o-productItem__series o-text--regular">
                ▪ {product.series}
              </span>
            </span>
            <span className="o-productItem__colorway o-text--regular">
              {product.colorway}
            </span>
          </h3>
          <p className="o-productItem__price o-text--fixed-sm">{formatIqd(product.priceIqd)}</p>
        </div>
      </button>
    </article>
  );
}
