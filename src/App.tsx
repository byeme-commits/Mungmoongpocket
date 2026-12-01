import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, ShoppingBag, X } from 'lucide-react';
import { DOG_DOLLS, type DogCategory, type DogDoll } from './data/dogs';
import { HeroSection } from './components/HeroSection';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';

type FilterCategory = 'all' | DogCategory;
type SortOption = 'popular' | 'priceLow' | 'priceHigh' | 'name';

const CATEGORY_TABS: { key: FilterCategory; label: string }[] = [
  { key: 'all', label: '전체 견종 (24)' },
  { key: 'small', label: '소형견' },
  { key: 'medium', label: '중형견' },
  { key: 'large', label: '대형견' },
  { key: 'korean', label: '토종견 에디션' },
];

const CART_STORAGE_KEY = 'pocketmungs_cart_v1';

export default function App() {
  const [showNotice, setShowNotice] = useState(true);
  const [category, setCategory] = useState<FilterCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [selectedDoll, setSelectedDoll] = useState<DogDoll | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const catalogRef = useRef<HTMLElement>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const filteredDolls = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = DOG_DOLLS.filter((doll) => {
      const matchesCat = category === 'all' || doll.category === category;
      const matchesQuery =
        !q ||
        doll.name.toLowerCase().includes(q) ||
        doll.eng.toLowerCase().includes(q) ||
        doll.desc.toLowerCase().includes(q) ||
        doll.tag.toLowerCase().includes(q) ||
        doll.fabric.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    const sorted = [...list];
    if (sortBy === 'popular') {
      sorted.sort((a, b) => b.popular - a.popular);
    } else if (sortBy === 'priceLow') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'priceHigh') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name') {
      sorted.sort((a, b) => a.name.localeCompare(b.name, 'ko'));
    }
    return sorted;
  }, [category, searchQuery, sortBy]);

  const totalCartItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  };

  const handleAddToCart = (doll: DogDoll, customTag = '', qty = 1) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.doll.id === doll.id && item.customTag === customTag
      );
      if (existingIdx > -1) {
        return prev.map((item, idx) =>
          idx === existingIdx ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { doll, customTag, qty }];
    });
    triggerToast(`'${doll.name}' 15cm 인형이 장바구니에 담겼습니다.`);
  };

  const handleUpdateQty = (index: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item, idx) =>
          idx === index ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleRemoveItem = (index: number) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleResetFilters = () => {
    setCategory('all');
    setSearchQuery('');
    setSortBy('popular');
  };

  const scrollToCatalog = (nextCategory?: FilterCategory) => {
    if (nextCategory) setCategory(nextCategory);
    catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#261F1B] antialiased">
      {/* Slim Dismissible Top Notice Strip (<= 36px) */}
      {showNotice && (
        <div className="relative flex h-9 items-center justify-center bg-[#261F1B] px-10 text-center text-xs font-medium text-[#FAF9F6]">
          <p className="truncate">
            반려인을 위한 15cm 미니미 강아지 인형 · 30,000원 이상 구매 시 무료배송 &amp; 이름표 각인 증정
          </p>
          <button
            type="button"
            onClick={() => setShowNotice(false)}
            aria-label="공지 닫기"
            className="absolute right-3 flex h-7 w-7 items-center justify-center rounded-md text-[#D8D0C5] transition-colors hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Sticky 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#E7E2D8] bg-[#FAF9F6]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleResetFilters();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-brand shrink-0 whitespace-nowrap text-2xl tracking-wide text-[#261F1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309]"
          >
            포켓멍즈
          </a>

          {/* Zone 2: Concise Navigation Links */}
          <nav
            aria-label="주요 메뉴"
            className="hidden items-center gap-7 text-sm font-medium text-[#574D46] md:flex"
          >
            <a
              href="#catalog"
              onClick={(e) => {
                e.preventDefault();
                scrollToCatalog('all');
              }}
              className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors hover:text-[#261F1B] hover:underline"
            >
              전체 견종
            </a>
            <a
              href="#size-guide"
              className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors hover:text-[#261F1B] hover:underline"
            >
              15cm 크기 비교
            </a>
            <a
              href="#catalog"
              onClick={(e) => {
                e.preventDefault();
                scrollToCatalog('korean');
              }}
              className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors hover:text-[#261F1B] hover:underline"
            >
              토종견 에디션
            </a>
            <a
              href="#craftsmanship"
              className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors hover:text-[#261F1B] hover:underline"
            >
              제작 및 선물 포장
            </a>
          </nav>

          {/* Zone 3: Single Primary Action (Cart) */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`장바구니 열기 (${totalCartItems}개 상품)`}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#261F1B] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#3F332C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309]"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>장바구니</span>
              <span className="tabular-nums rounded-md bg-[#B45309] px-1.5 py-0.5 text-[11px] font-bold text-white">
                {totalCartItems}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Section 1: Storefront Hero & 15cm Real Size Guide */}
        <HeroSection onExploreClick={() => scrollToCatalog()} />

        {/* Section 2: 24-Breed Catalog Grid */}
        <section
          id="catalog"
          ref={catalogRef}
          className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8 lg:py-14"
        >
          {/* Toolbar: Search, Category Filters & Sort */}
          <div className="flex flex-col gap-5 border-b border-[#E7E2D8] pb-6">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-medium text-[#7C5A3C]">PocketMungs Collection</p>
                <h2 className="font-brand mt-0.5 text-2xl text-[#261F1B] sm:text-3xl">
                  15cm 견종별 인형 컬렉션
                </h2>
              </div>

              {/* Search & Sort Controls */}
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <div className="relative w-full sm:w-72">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8C7A6B]"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="견종 검색 (예: 말티즈, 시바, 포메...)"
                    aria-label="강아지 견종 검색"
                    className="min-h-[42px] w-full rounded-xl border border-[#D8D0C5] bg-white pr-9 pl-10 text-sm text-[#261F1B] placeholder:text-[#9C9086] focus:border-[#B45309] focus:outline-none focus:ring-2 focus:ring-[#B45309]/20"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="검색어 지우기"
                      className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-[#8C7A6B] hover:text-[#261F1B]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <label htmlFor="sort-select" className="text-xs text-[#6B6058] whitespace-nowrap">
                    정렬
                  </label>
                  <select
                    id="sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="min-h-[42px] rounded-xl border border-[#D8D0C5] bg-white px-3 py-2 text-sm text-[#261F1B] focus:border-[#B45309] focus:outline-none"
                  >
                    <option value="popular">인기순</option>
                    <option value="priceLow">낮은 가격순</option>
                    <option value="priceHigh">높은 가격순</option>
                    <option value="name">가나다순</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Category Filter Tabs & Count */}
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div
                className="flex flex-wrap gap-1.5 rounded-xl bg-[#EAE5DC] p-1"
                role="tablist"
                aria-label="견종 분류 필터"
              >
                {CATEGORY_TABS.map((tab) => {
                  const isActive = category === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setCategory(tab.key)}
                      className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                        isActive
                          ? 'bg-white text-[#261F1B] shadow-2xs'
                          : 'text-[#574D46] hover:text-[#261F1B]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <p className="text-xs text-[#6B6058]">
                총{' '}
                <strong className="tabular-nums font-semibold text-[#B45309]">
                  {filteredDolls.length}
                </strong>
                종의 15cm 인형
              </p>
            </div>
          </div>

          {/* Product Grid or Empty State */}
          {filteredDolls.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filteredDolls.map((doll) => (
                <ProductCard
                  key={doll.id}
                  doll={doll}
                  onSelect={setSelectedDoll}
                  onQuickAdd={(d) => handleAddToCart(d, '', 1)}
                />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-[#E7E2D8] bg-white px-6 py-20 text-center">
              <h3 className="font-brand text-2xl text-[#261F1B]">
                찾으시는 견종이 보이지 않나요?
              </h3>
              <p className="mt-2 text-sm text-[#6B6058]">
                검색어를 다시 확인하거나 전체 24종 견종 목록을 살펴보세요.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-6 min-h-[42px] rounded-xl bg-[#261F1B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3F332C]"
              >
                전체 견종 보기
              </button>
            </div>
          )}
        </section>

        {/* Section 3: Craftsmanship & Gift Packaging */}
        <CraftsmanshipSection />
      </main>

      {/* Footer */}
      <footer className="bg-[#261F1B] py-10 text-xs text-[#D8D0C5]">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-6 px-4 sm:flex-row sm:items-end sm:px-6 lg:px-8">
          <div>
            <p className="font-brand text-xl text-white">포켓멍즈 (PocketMungs)</p>
            <p className="mt-2">
              반려인을 위한 15cm 프리미엄 강아지 인형 스토어 · 대표: 김멍멍 · 사업자등록번호:
              123-45-67890
            </p>
            <p className="mt-1 text-[#9C9086]">
              고객센터: 1588-0000 (평일 10:00 ~ 17:00) · 모든 제품은 KC 안전인증을 완료했습니다.
            </p>
          </div>
          <p className="text-[#9C9086]">© 2026 PocketMungs Corp. All rights reserved.</p>
        </div>
      </footer>

      {/* Product Detail Modal */}
      <ProductModal
        doll={selectedDoll}
        onClose={() => setSelectedDoll(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Slide-Over Shopping Cart & Checkout Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Live Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-xl bg-[#261F1B] px-5 py-3 text-sm font-medium text-white shadow-xl"
        >
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="text-xs font-semibold text-[#FDE68A] underline underline-offset-2"
          >
            보기
          </button>
        </div>
      )}
    </div>
  );
}
