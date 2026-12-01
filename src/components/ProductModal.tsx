import { useEffect, useState } from 'react';
import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { CATEGORY_LABELS, formatKRW, type DogDoll } from '../data/dogs';
import { DogPlushIllustration } from './DogPlushIllustration';

interface ProductModalProps {
  doll: DogDoll | null;
  onClose: () => void;
  onAddToCart: (doll: DogDoll, customTag: string, qty: number) => void;
}

export function ProductModal({ doll, onClose, onAddToCart }: ProductModalProps) {
  const [customTag, setCustomTag] = useState('');
  const [qty, setQty] = useState(1);
  const [showKeychain, setShowKeychain] = useState(true);

  useEffect(() => {
    if (doll) {
      setCustomTag('');
      setQty(1);
      setShowKeychain(true);
    }
  }, [doll]);

  useEffect(() => {
    if (!doll) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [doll, onClose]);

  if (!doll) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddToCart(doll, customTag.trim(), qty);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#261F1B]/55 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
    >
      <div
        className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-2xl border border-[#E7E2D8] bg-white shadow-2xl md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="상세 창 닫기"
          className="absolute top-3.5 right-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#261F1B] shadow-xs transition-colors hover:bg-[#F4F1EA] focus-visible:outline-2 focus-visible:outline-[#B45309]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Studio Preview */}
        <div className="flex flex-col items-center justify-between bg-[#F4F1EA] p-6 md:col-span-5">
          <div className="flex w-full items-center justify-between text-xs text-[#6B6058]">
            <span className="font-semibold text-[#92400E]">{doll.tag}</span>
            <span className="tabular-nums">15cm (±1cm)</span>
          </div>

          <div className="my-4 flex items-center justify-center">
            <DogPlushIllustration
              doll={doll}
              showKeychain={showKeychain}
              customTag={customTag.trim() || undefined}
              className="h-52 w-52"
            />
          </div>

          <div className="flex w-full items-center justify-between gap-2 border-t border-[#E7E2D8] pt-3 text-xs">
            <span className="text-[#6B6058]">골드 볼체인 스트랩</span>
            <button
              type="button"
              onClick={() => setShowKeychain((prev) => !prev)}
              className="rounded-md bg-white px-2.5 py-1 font-medium text-[#261F1B] shadow-2xs transition-colors hover:bg-[#EAE5DC]"
            >
              {showKeychain ? '장착 미리보기' : '단독 인형 보기'}
            </button>
          </div>
        </div>

        {/* Right Contiguous Purchase Module */}
        <form onSubmit={handleSubmit} className="flex flex-col justify-between p-6 md:col-span-7">
          <div>
            <p className="text-xs text-[#6B6058]">
              {CATEGORY_LABELS[doll.category]} · {doll.eng}
            </p>
            <div className="mt-1 flex items-baseline justify-between gap-4">
              <h2 id="pdp-modal-title" className="font-brand text-2xl text-[#261F1B]">
                {doll.name}
              </h2>
              <div className="text-right shrink-0">
                <span className="tabular-nums text-xl font-bold text-[#B45309]">
                  {formatKRW(doll.price)}
                </span>
              </div>
            </div>

            <p className="mt-4 rounded-xl bg-[#FAF9F6] p-3.5 text-sm leading-relaxed text-[#574D46]">
              {doll.desc}
            </p>

            <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-lg border border-[#E7E2D8] px-3 py-2.5">
                <dt className="text-[#6B6058]">규격 (높이 기준)</dt>
                <dd className="tabular-nums mt-0.5 font-semibold text-[#261F1B]">
                  약 15cm (±1cm)
                </dd>
              </div>
              <div className="rounded-lg border border-[#E7E2D8] px-3 py-2.5">
                <dt className="text-[#6B6058]">원단 / 구성</dt>
                <dd className="mt-0.5 truncate font-semibold text-[#261F1B]">
                  {doll.fabric}
                </dd>
              </div>
            </dl>

            {/* Custom Name Tag Engraving */}
            <div className="mt-4">
              <label
                htmlFor="custom-name-tag"
                className="mb-1.5 flex items-center justify-between text-xs font-semibold text-[#261F1B]"
              >
                <span>무료 이름표 각인 서비스 (선택)</span>
                <span className="font-normal text-[#6B6058]">최대 10자 · 실시간 미리보기</span>
              </label>
              <input
                id="custom-name-tag"
                type="text"
                maxLength={10}
                value={customTag}
                onChange={(e) => setCustomTag(e.target.value)}
                placeholder="예: 초코, 두부, 보리 (미입력 시 기본 펜던트)"
                className="w-full rounded-xl border border-[#D8D0C5] bg-white px-3.5 py-2.5 text-sm text-[#261F1B] placeholder:text-[#9C9086] focus:border-[#B45309] focus:outline-none focus:ring-2 focus:ring-[#B45309]/20"
              />
            </div>
          </div>

          {/* Quantity & Primary Add-to-Cart */}
          <div className="mt-6 flex items-center gap-3 border-t border-[#F4F1EA] pt-4">
            <div className="flex items-center rounded-xl border border-[#D8D0C5] bg-white">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="수량 감소"
                className="flex h-11 w-10 items-center justify-center text-[#574D46] hover:text-[#261F1B]"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="tabular-nums w-8 text-center text-sm font-semibold text-[#261F1B]">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="수량 증가"
                className="flex h-11 w-10 items-center justify-center text-[#574D46] hover:text-[#261F1B]"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="submit"
              className="flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#B45309] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#92400E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#261F1B]"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">
                장바구니 담기 · {formatKRW(doll.price * qty)}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
