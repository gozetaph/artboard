import { useCallback, useMemo, useState } from 'react';
import { IntroSealOverlay } from './components/IntroSealOverlay';
import { ProductStageBackdrop } from './components/ProductStageBackdrop';
import { CartDrawer, type CartItem } from './components/store/CartDrawer';
import {
  CollectionSection,
  type FilterState,
  type SortOption,
} from './components/store/CollectionSection';
import { FilterSortDrawer } from './components/store/FilterSortDrawer';
import { Footer } from './components/store/Footer';
import { HeroShowcase } from './components/store/HeroShowcase';
import { Navbar } from './components/store/Navbar';
import { NewAdditionsCarousel } from './components/store/NewAdditionsCarousel';
import { QuickViewModal } from './components/store/QuickViewModal';
import { SellingPoints } from './components/store/SellingPoints';
import { ShopByCategory } from './components/store/ShopByCategory';
import {
  type ProductCategoryId,
  type ProductVariant,
  STORE_CATEGORIES,
  STORE_PRODUCTS,
  type StoreProduct,
} from './data/catalog';

const INITIAL_FILTERS: FilterState = {
  categories: [],
  colors: [],
  minPrice: '',
  maxPrice: '',
  sortBy: 'featured',
};

export function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [view, setView] = useState<'home' | 'collection'>('home');
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<StoreProduct | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const newAdditions = useMemo(
    () => STORE_PRODUCTS.filter((p) => p.isNewAddition),
    [],
  );

  const availableColors = useMemo(() => {
    const set = new Set<string>();
    STORE_PRODUCTS.forEach((p) => p.variants.forEach((v) => set.add(v.colorName)));
    return Array.from(set);
  }, []);

  const filteredProducts = useMemo(() => {
    const minP = filters.minPrice ? Number(filters.minPrice) : 0;
    const maxP = filters.maxPrice ? Number(filters.maxPrice) : Infinity;

    const list = STORE_PRODUCTS.filter((product) => {
      if (
        filters.categories.length > 0 &&
        !filters.categories.includes(product.category)
      ) {
        return false;
      }
      if (filters.colors.length > 0) {
        const hasColor = product.variants.some((v) =>
          filters.colors.includes(v.colorName),
        );
        if (!hasColor) return false;
      }
      if (product.priceIqd < minP || product.priceIqd > maxP) {
        return false;
      }
      return true;
    });

    switch (filters.sortBy) {
      case 'newest':
        return [...list].sort(
          (a, b) => Number(b.isNewAddition) - Number(a.isNewAddition),
        );
      case 'price-asc':
        return [...list].sort((a, b) => a.priceIqd - b.priceIqd);
      case 'price-desc':
        return [...list].sort((a, b) => b.priceIqd - a.priceIqd);
      default:
        return list;
    }
  }, [filters]);

  const navigateHome = useCallback(() => {
    setView('home');
    setFilters(INITIAL_FILTERS);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateCollection = useCallback(
    (category: ProductCategoryId | 'all') => {
      setFilters({
        ...INITIAL_FILTERS,
        categories: category === 'all' ? [] : [category],
      });
      setView('collection');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [],
  );

  const handleToggleCategory = useCallback((category: ProductCategoryId) => {
    setFilters((prev) => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter((c) => c !== category)
        : [...prev.categories, category],
    }));
  }, []);

  const handleToggleColor = useCallback((color: string) => {
    setFilters((prev) => ({
      ...prev,
      colors: prev.colors.includes(color)
        ? prev.colors.filter((c) => c !== color)
        : [...prev.colors, color],
    }));
  }, []);

  const handleChangePrice = useCallback(
    (field: 'minPrice' | 'maxPrice', value: string) => {
      setFilters((prev) => ({ ...prev, [field]: value }));
    },
    [],
  );

  const handleChangeSort = useCallback((sortBy: SortOption) => {
    setFilters((prev) => ({ ...prev, sortBy }));
  }, []);

  const handleClearAll = useCallback(() => {
    setFilters(INITIAL_FILTERS);
  }, []);

  const handleAddToCart = useCallback(
    (product: StoreProduct, variant: ProductVariant, quantity: number) => {
      setCartItems((prev) => {
        const idx = prev.findIndex(
          (item) => item.product.id === product.id && item.variant.id === variant.id,
        );
        if (idx >= 0) {
          return prev.map((item, i) =>
            i === idx ? { ...item, quantity: item.quantity + quantity } : item,
          );
        }
        return [...prev, { product, variant, quantity }];
      });
      setQuickViewProduct(null);
      setCartOpen(true);
    },
    [],
  );

  const handleUpdateCartQty = useCallback(
    (productId: string, variantId: string, delta: number) => {
      setCartItems((prev) =>
        prev
          .map((item) =>
            item.product.id === productId && item.variant.id === variantId
              ? { ...item, quantity: item.quantity + delta }
              : item,
          )
          .filter((item) => item.quantity > 0),
      );
    },
    [],
  );

  const handleRemoveCartItem = useCallback(
    (productId: string, variantId: string) => {
      setCartItems((prev) =>
        prev.filter(
          (item) => !(item.product.id === productId && item.variant.id === variantId),
        ),
      );
    },
    [],
  );

  const cartUpsells = useMemo(() => {
    const inCartIds = new Set(cartItems.map((i) => i.product.id));
    return STORE_PRODUCTS.filter(
      (p) => p.category !== 'iems' && !inCartIds.has(p.id),
    ).slice(0, 3);
  }, [cartItems]);

  const handleAddUpsell = useCallback(
    (product: StoreProduct) => {
      const defaultVariant = product.variants[0];
      if (defaultVariant) {
        handleAddToCart(product, defaultVariant, 1);
      }
    },
    [handleAddToCart],
  );

  const activeCategory: ProductCategoryId | 'all' =
    filters.categories.length === 1 ? filters.categories[0] : 'all';
  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app-root">
      <ProductStageBackdrop />

      <IntroSealOverlay visible={showIntro} onFinish={() => setShowIntro(false)} />

      <div className="store-shell">
        <Navbar
          isCollectionView={view === 'collection'}
          activeCategory={activeCategory}
          cartCount={totalCartCount}
          onNavigateHome={navigateHome}
          onNavigateCollection={navigateCollection}
          onReplayIntro={() => setShowIntro(true)}
          onOpenCart={() => setCartOpen(true)}
        />

        <main>
          {view === 'home' ? (
            <>
              <HeroShowcase onShopCategory={navigateCollection} />

              <NewAdditionsCarousel
                products={newAdditions}
                onQuickView={setQuickViewProduct}
              />

              <ShopByCategory
                categories={STORE_CATEGORIES}
                onSelectCategory={(cat) => navigateCollection(cat)}
              />

              <SellingPoints />
            </>
          ) : (
            <>
              <CollectionSection
                allProducts={STORE_PRODUCTS}
                products={filteredProducts}
                filters={filters}
                onNavigateHome={navigateHome}
                onOpenFilters={() => setFilterDrawerOpen(true)}
                onToggleCategory={handleToggleCategory}
                onToggleColor={handleToggleColor}
                onClearPrice={() =>
                  setFilters((prev) => ({ ...prev, minPrice: '', maxPrice: '' }))
                }
                onClearAll={handleClearAll}
                onQuickView={setQuickViewProduct}
              />

              <SellingPoints />
            </>
          )}
        </main>

        <Footer
          onReplayIntro={() => setShowIntro(true)}
          onOpenIems={() => navigateCollection('iems')}
          onOpenEarPads={() => navigateCollection('ear-pads')}
          onOpenAll={() => navigateCollection('all')}
        />
      </div>

      <FilterSortDrawer
        open={filterDrawerOpen}
        filters={filters}
        availableColors={availableColors}
        resultCount={filteredProducts.length}
        onClose={() => setFilterDrawerOpen(false)}
        onToggleCategory={handleToggleCategory}
        onToggleColor={handleToggleColor}
        onChangePrice={handleChangePrice}
        onChangeSort={handleChangeSort}
        onClearAll={handleClearAll}
      />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        upsells={cartUpsells}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onAddUpsell={handleAddUpsell}
      />
    </div>
  );
}

export default App;
