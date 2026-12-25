import { ArtboardEmblem } from '../ArtboardEmblem';
import { type ProductCategoryId } from '../../data/catalog';

interface NavbarProps {
  isCollectionView: boolean;
  activeCategory: ProductCategoryId | 'all';
  cartCount: number;
  onNavigateHome: () => void;
  onNavigateCollection: (category: ProductCategoryId | 'all') => void;
  onReplayIntro: () => void;
  onOpenCart: () => void;
}

/**
 * 3-column Norda-matched header adapted for dark obsidian theme: transparent overlay
 * over Homepage Hero, frosted dark obsidian bar on Collection views.
 */
export function Navbar({
  isCollectionView,
  activeCategory,
  cartCount,
  onNavigateHome,
  onNavigateCollection,
  onReplayIntro,
  onOpenCart,
}: NavbarProps) {
  return (
    <header className={`c-header ${isCollectionView ? 'c-header--darkSolid' : 'c-header--inverted'}`}>
      <div className="c-header__left">
        <button
          type="button"
          className="c-header__logo"
          onClick={onNavigateHome}
          aria-label="Artboard Store home"
        >
          <ArtboardEmblem variant="compact" className="c-header__emblem" />
          <span className="c-header__wordmark">artboard®</span>
        </button>
      </div>

      <nav className="c-header__nav" aria-label="Primary Navigation">
        <button
          type="button"
          className={`c-header__nav-link ${isCollectionView && activeCategory === 'iems' ? 'is-active' : ''}`}
          onClick={() => onNavigateCollection('iems')}
        >
          IEMs
        </button>
        <button
          type="button"
          className={`c-header__nav-link ${isCollectionView && activeCategory === 'ear-pads' ? 'is-active' : ''}`}
          onClick={() => onNavigateCollection('ear-pads')}
        >
          Ear Pads
        </button>
        <button
          type="button"
          className={`c-header__nav-link ${isCollectionView && activeCategory === 'all' ? 'is-active' : ''}`}
          onClick={() => onNavigateCollection('all')}
        >
          All Gear
        </button>
      </nav>

      <div className="c-header__extras">
        <button
          type="button"
          className="c-header__utility"
          onClick={onReplayIntro}
          title="Replay Classic Seal Splash Animation"
        >
          SPLASH
        </button>

        <button
          type="button"
          className="c-header__cartBtn"
          onClick={onOpenCart}
          aria-label={`Open cart with ${cartCount} items`}
        >
          <span>Cart</span>
          <span className="c-header__cartBtn-count">{cartCount}</span>
        </button>
      </div>
    </header>
  );
}
