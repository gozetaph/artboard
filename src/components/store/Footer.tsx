import { useState, type FormEvent } from 'react';
import { Globe, MessageCircle, Play } from 'lucide-react';

interface FooterProps {
  onReplayIntro: () => void;
  onOpenIems: () => void;
  onOpenEarPads: () => void;
  onOpenAll: () => void;
}

/**
 * Exact replica of Norda's `.c-footer` black architectural footer with giant `.o-title-xl`
 * display headline, dual stacked top-right imagery, hairline dividers, newsletter, and links.
 */
export function Footer({
  onReplayIntro,
  onOpenIems,
  onOpenEarPads,
  onOpenAll,
}: FooterProps) {
  const [email, setEmail] = useState('');
  const [agreed, setAgreed] = useState(true);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !agreed) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="c-footer">
      <div className="c-footer__inner">
        <div className="c-footer__top">
          <p className="c-footer__tagline o-caption">JOIN OUR COMMUNITY</p>
          <h2 className="c-footer__title o-title-xl">
            WHERE QUALITY MEETS DETAIL™
          </h2>

          <div className="c-footer__images" aria-hidden="true">
            <img
              src="/products/boxes/kz-edx-pro_box.jpg"
              alt=""
              loading="lazy"
              className="c-footer__img"
            />
            <img
              src="/products/boxes/kz-as16-pro_box.jpg"
              alt=""
              loading="lazy"
              className="c-footer__img"
            />
          </div>
        </div>

        <div className="c-footer__wrapper">
          <div className="c-footer__block c-footer__newsletter">
            <div className="c-footer__newsLeft">
              <p className="o-text--fixed-sm c-footer__newsCopy">
                Sign up for first access to restocks and new audio drops.
              </p>
              <div className="c-footer__socials">
                <a
                  href="https://www.instagram.com/artboard_store/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Artboard Store on Instagram"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/artboard_store/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Direct Message Artboard Store"
                >
                  <MessageCircle size={18} strokeWidth={1.6} />
                </a>
                <a
                  href="https://www.instagram.com/artboard_store/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Artboard Store Showcase"
                >
                  <Play size={17} strokeWidth={1.6} />
                </a>
                <a
                  href="https://www.instagram.com/artboard_store/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Artboard Store Online"
                >
                  <Globe size={17} strokeWidth={1.6} />
                </a>
              </div>
            </div>

            <form className="c-footer__newsForm" onSubmit={handleSubmit}>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSubscribed(false);
                }}
                placeholder="Your email"
                aria-label="Your email"
                className="c-footer__input"
              />

              <label className="c-footer__agree">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                />
                <span>I agree to receive restock updates and accept privacy terms</span>
              </label>

              <button type="submit" className="o-button o-button--inverted c-footer__subBtn">
                {subscribed ? 'Subscribed' : 'Subscribe'}
              </button>
            </form>
          </div>

          <div className="c-footer__block c-footer__links">
            <button type="button" onClick={onOpenIems}>
              KZ &amp; Hi-Fi IEMs
            </button>
            <button type="button" onClick={onOpenEarPads}>
              Cooling-Gel Ear Pads
            </button>
            <button type="button" onClick={onOpenAll}>
              Full Collection
            </button>
            <a
              href="https://www.instagram.com/artboard_store/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Order via Instagram
            </a>
            <button type="button" onClick={onReplayIntro}>
              Replay Splash Intro
            </button>
          </div>
        </div>

        <div className="c-footer__bottom">
          <div className="c-footer__region">Iraq | IQD</div>

          <div className="c-footer__legal">
            <span>Warranty</span>
            <span>Return Policy</span>
            <span>Shipping Policy</span>
            <span>Terms of Service</span>
            <span>Privacy Policy</span>
          </div>

          <div className="c-footer__copy">© Artboard Store 2026</div>
        </div>
      </div>
    </footer>
  );
}
