import { AudioWaveform, ShieldCheck, Truck } from 'lucide-react';

/**
 * Exact replica of Norda's 3-column `.c-selling-points` band on clean white ground.
 */
export function SellingPoints() {
  return (
    <section className="c-selling-points" aria-label="Store assurances">
      <div className="c-selling-points__inner">
        <div className="c-selling-points__item">
          <div className="c-selling-points__icon" aria-hidden="true">
            <Truck size={52} strokeWidth={1.15} />
          </div>
          <h3 className="c-selling-points__title">Express Delivery</h3>
          <p className="c-selling-points__copy">
            Fast courier dispatch across Baghdad and all Iraqi governorates
          </p>
        </div>

        <div className="c-selling-points__item">
          <div className="c-selling-points__icon" aria-hidden="true">
            <ShieldCheck size={52} strokeWidth={1.15} />
          </div>
          <h3 className="c-selling-points__title">Sealed Retail Boxes</h3>
          <p className="c-selling-points__copy">
            Authentic factory-sealed IEM monitors, accessories, and warranty coverage
          </p>
        </div>

        <div className="c-selling-points__item">
          <div className="c-selling-points__icon" aria-hidden="true">
            <AudioWaveform size={52} strokeWidth={1.15} />
          </div>
          <h3 className="c-selling-points__title">Curated Craftsmanship</h3>
          <p className="c-selling-points__copy">
            Tuned multi-driver hardware and cooling-gel cushions selected for detail
          </p>
        </div>
      </div>
    </section>
  );
}
