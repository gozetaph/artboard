import { useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { type StoreProduct } from '../../data/catalog';
import { ProductCard } from './ProductCard';

interface NewAdditionsCarouselProps {
  products: StoreProduct[];
  onQuickView: (product: StoreProduct) => void;
}

/**
 * Exact replica of Norda's `.c-uiFeatured` horizontal product carousel, adapted
 * for Artboard Store's "New additions" with circle scroll controls.
 */
export function NewAdditionsCarousel({
  products,
  onQuickView,
}: NewAdditionsCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(360, el.clientWidth * 0.72);
    el.scrollBy({ left: direction * distance, behavior: 'smooth' });
  };

  return (
    <section id="new-additions" className="c-uiFeatured">
      <div className="c-uiFeatured__infos">
        <h2 className="o-title-l">New additions</h2>
      </div>

      <div className="c-uiFeatured__swiper">
        <button
          type="button"
          className="c-uiFeatured__btn c-uiFeatured__btn--prev"
          onClick={() => scrollTrack(-1)}
          aria-label="Scroll New additions left"
        >
          <ArrowLeft size={16} strokeWidth={2} />
        </button>

        <div ref={trackRef} className="c-uiFeatured__track">
          {products.map((product) => (
            <div key={product.id} className="c-uiFeatured__slide">
              <ProductCard product={product} onQuickView={onQuickView} />
            </div>
          ))}
        </div>

        <button
          type="button"
          className="c-uiFeatured__btn c-uiFeatured__btn--next"
          onClick={() => scrollTrack(1)}
          aria-label="Scroll New additions right"
        >
          <ArrowRight size={16} strokeWidth={2} />
        </button>
      </div>
    </section>
  );
}
