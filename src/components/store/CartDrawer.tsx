import { useState } from 'react';
import { Check, Copy, ExternalLink, Minus, Plus, X } from 'lucide-react';
import {
  formatIqd,
  type ProductVariant,
  type StoreProduct,
} from '../../data/catalog';

export interface CartItem {
  product: StoreProduct;
  variant: ProductVariant;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  upsells: StoreProduct[];
  onClose: () => void;
  onUpdateQty: (productId: string, variantId: string, delta: number) => void;
  onRemoveItem: (productId: string, variantId: string) => void;
  onAddUpsell: (product: StoreProduct) => void;
}

/**
 * Norda-matched right-side Cart Drawer with line-item steppers,
 * "You might also like" horizontal cards, and Artboard Store DM order export.
 */
export function CartDrawer({
  open,
  items,
  upsells,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onAddUpsell,
}: CartDrawerProps) {
  const [copiedOrder, setCopiedOrder] = useState(false);

  if (!open) return null;

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.variant.priceIqd * item.quantity,
    0,
  );

  const handleCopyOrder = async () => {
    const lines = [
      'ARTBOARD STORE — Order Request',
      ...items.map(
        (item) =>
          `• ${item.product.name} (${item.variant.label}) × ${item.quantity} — ${formatIqd(
            item.variant.priceIqd * item.quantity,
          )}`,
      ),
      `Subtotal: ${formatIqd(subtotal)}`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedOrder(true);
      window.setTimeout(() => setCopiedOrder(false), 2400);
    } catch {
      setCopiedOrder(false);
    }
  };

  return (
    <div className="c-drawerBackdrop" role="presentation" onClick={onClose}>
      <aside
        className="c-slideDrawer"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="c-slideDrawer__header">
          <h2 className="c-slideDrawer__title">CART ({totalCount})</h2>
          <button
            type="button"
            className="c-slideDrawer__close"
            onClick={onClose}
            aria-label="Close cart"
          >
            <X size={18} />
          </button>
        </div>

        <div className="c-slideDrawer__body">
          {items.length === 0 ? (
            <div className="c-cartEmpty">
              <p className="o-text">Your Artboard Store bag is empty.</p>
              <button type="button" className="o-button o-button--inverted" onClick={onClose}>
                Continue shopping
              </button>
            </div>
          ) : (
            <div className="c-cartList">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.variant.id}`}
                  className="c-cartRow"
                >
                  <div className="c-cartRow__thumbWrap">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="c-cartRow__thumb"
                    />
                  </div>
                  <div className="c-cartRow__info">
                    <div className="c-cartRow__top">
                      <span className="c-cartRow__name">{item.product.name}</span>
                      <span className="c-cartRow__price">
                        {formatIqd(item.variant.priceIqd * item.quantity)}
                      </span>
                    </div>
                    <span className="c-cartRow__variant">{item.variant.label}</span>
                    <div className="c-cartRow__controls">
                      <div className="c-qtyStepper c-qtyStepper--sm">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQty(item.product.id, item.variant.id, -1)
                          }
                          aria-label={`Decrease ${item.product.name} quantity`}
                        >
                          <Minus size={12} />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQty(item.product.id, item.variant.id, 1)
                          }
                          aria-label={`Increase ${item.product.name} quantity`}
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <button
                        type="button"
                        className="c-cartRemove"
                        onClick={() =>
                          onRemoveItem(item.product.id, item.variant.id)
                        }
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {upsells.length > 0 && (
            <div className="c-upsellBlock">
              <span className="o-caption">YOU MIGHT ALSO LIKE</span>
              <div className="c-upsellList">
                {upsells.map((item) => (
                  <div key={item.id} className="c-upsellCard">
                    <div className="c-upsellCard__imgWrap">
                      <img src={item.image} alt={item.name} />
                    </div>
                    <div className="c-upsellCard__body">
                      <strong>{item.name}</strong>
                      <span>{formatIqd(item.priceIqd)}</span>
                    </div>
                    <button
                      type="button"
                      className="c-upsellCard__add"
                      onClick={() => onAddUpsell(item)}
                      aria-label={`Add ${item.name} to cart`}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="c-slideDrawer__footer c-cartFooter">
            <div className="c-cartSubtotal">
              <span>Subtotal</span>
              <strong>{formatIqd(subtotal)}</strong>
            </div>
            <div className="c-cartActions">
              <button
                type="button"
                className="o-button o-button--inverted c-cartActionBtn"
                onClick={() => void handleCopyOrder()}
              >
                {copiedOrder ? <Check size={15} /> : <Copy size={15} />}
                <span>{copiedOrder ? 'Order Copied' : 'Copy Order'}</span>
              </button>
              <a
                className="o-button c-cartActionBtn c-cartActionBtn--darkOutline"
                href="https://www.instagram.com/artboard_store/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Order DM</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
