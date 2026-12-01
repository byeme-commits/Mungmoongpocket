import { Plus } from 'lucide-react';
import { CATEGORY_LABELS, formatKRW, type DogDoll } from '../data/dogs';
import { DogPlushIllustration } from './DogPlushIllustration';

interface ProductCardProps {
  doll: DogDoll;
  onSelect: (doll: DogDoll) => void;
  onQuickAdd: (doll: DogDoll) => void;
}

export function ProductCard({ doll, onSelect, onQuickAdd }: ProductCardProps) {
  return (
    <article
      onClick={() => onSelect(doll)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(doll);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`${doll.name} 상세 보기`}
      className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-[#E7E2D8] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309]"
    >
      <div>
        {/* Studio Image Frame (65%+ visual proportion) */}
        <div className="relative flex h-56 items-center justify-center bg-[#F4F1EA] px-4 pt-6 pb-4">
          <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between text-[11px] font-medium">
            <span className="text-[#92400E]">{doll.tag}</span>
            <span className="tabular-nums text-[#6B6058]">15cm</span>
          </div>

          <DogPlushIllustration
            doll={doll}
            showKeychain={true}
            className="h-40 w-40 transition-transform duration-200 ease-out group-hover:scale-105"
          />
        </div>

        {/* Clean Unboxed Metadata & Description */}
        <div className="px-4 pt-4 pb-3">
          <p className="text-xs text-[#6B6058]">
            <span>{CATEGORY_LABELS[doll.category]}</span>
            <span aria-hidden="true" className="mx-1.5">
              ·
            </span>
            <span className="truncate">{doll.fabric}</span>
          </p>
          <h3 className="mt-1 truncate text-base font-semibold text-[#261F1B] transition-colors group-hover:text-[#B45309]">
            {doll.name}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#574D46]">
            {doll.desc}
          </p>
        </div>
      </div>

      {/* Aligned Price & Action Baseline */}
      <div className="flex items-center justify-between border-t border-[#F4F1EA] px-4 py-3">
        <span className="tabular-nums text-base font-bold text-[#261F1B]">
          {formatKRW(doll.price)}
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onQuickAdd(doll);
          }}
          aria-label={`${doll.name} 장바구니에 담기`}
          className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-[#F4F1EA] px-3 py-1.5 text-xs font-semibold text-[#261F1B] transition-colors duration-150 hover:bg-[#B45309] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] whitespace-nowrap shrink-0"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>담기</span>
        </button>
      </div>
    </article>
  );
}
