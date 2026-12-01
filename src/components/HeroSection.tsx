import { useState } from 'react';
import { ArrowDown, Check } from 'lucide-react';
import { DOG_DOLLS } from '../data/dogs';
import { DogPlushIllustration } from './DogPlushIllustration';

const FEATURED_PREVIEW_IDS = [1, 2, 6, 8];

interface HeroSectionProps {
  onExploreClick: () => void;
}

export function HeroSection({ onExploreClick }: HeroSectionProps) {
  const [previewId, setPreviewId] = useState<number>(1);
  const previewDoll = DOG_DOLLS.find((d) => d.id === previewId) || DOG_DOLLS[0];

  return (
    <section
      id="size-guide"
      className="border-b border-[#E7E2D8] bg-[#FAF9F6] py-12 lg:py-16"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="mb-4 text-xs font-medium tracking-wide text-[#7C5A3C]">
                24종 견종 라인업 · 15cm 핸드메이드 미니미
              </p>

              <h1
                className="font-brand max-w-2xl text-[clamp(2.15rem,4vw,3.35rem)] leading-[1.18] text-[#261F1B]"
                style={{ textWrap: 'balance' }}
              >
                외출할 때도 언제나 함께,
                <br />
                <span className="text-[#B45309]">우리 아이 닮은 15cm 인형</span>
              </h1>

              <p className="mt-5 max-w-[56ch] text-[15px] leading-[1.7] text-[#574D46] sm:text-base">
                가방에 쏙 들어가는 아담한 <strong className="font-semibold text-[#261F1B]">15cm 사이즈</strong>로
                산책 가방 키링부터 책상 위 오브제까지. 우리 강아지의 실제 모질과 표정을 살린 고밀도 극세사
                원단으로 하나하나 정성껏 제작합니다.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onExploreClick}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#261F1B] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#3F332C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B45309] whitespace-nowrap shrink-0"
                >
                  <span>24종 견종 둘러보기</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="text-xs text-[#6B6058]">
                  30,000원 이상 구매 시 무료배송 · 이름표 각인 무료
                </span>
              </div>
            </div>

            {/* Clean unboxed specs strip */}
            <dl className="mt-10 grid grid-cols-1 gap-4 border-t border-[#E7E2D8] pt-6 sm:grid-cols-3">
              <div>
                <dt className="text-xs text-[#6B6058]">표준 규격</dt>
                <dd className="tabular-nums mt-0.5 text-sm font-semibold text-[#261F1B]">
                  약 15cm (±1cm)
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#6B6058]">안전 인증</dt>
                <dd className="mt-0.5 flex items-center gap-1.5 text-sm font-semibold text-[#261F1B]">
                  <Check className="h-3.5 w-3.5 text-[#B45309]" aria-hidden="true" />
                  <span>KC 무독성 친환경 솜</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#6B6058]">맞춤 옵션</dt>
                <dd className="mt-0.5 text-sm font-semibold text-[#261F1B]">
                  인식표 각인 · 볼체인 기본 포함
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Real Size Comparison Module */}
          <div className="flex flex-col lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E7E2D8] bg-[#F4F1EA] p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#7C5A3C]">Real Size Guide</p>
                  <h2 className="font-brand mt-0.5 text-xl text-[#261F1B]">
                    한 손에 쏙, 15cm 크기 비교
                  </h2>
                </div>
                <span className="tabular-nums text-xs font-semibold text-[#6B6058]">
                  1:1 비례 가이드
                </span>
              </div>

              {/* Scale Diagram */}
              <div className="my-5 flex items-end justify-center gap-5 rounded-xl border border-[#E7E2D8] bg-white px-4 py-6 sm:gap-7">
                {/* Smartphone Reference */}
                <div className="flex flex-col items-center">
                  <div className="flex h-36 w-[74px] flex-col items-center justify-between rounded-2xl border-2 border-[#3A322D] bg-[#261F1B] p-2 text-center text-white shadow-sm">
                    <div className="h-1.5 w-7 rounded-full bg-[#4A3F39]" />
                    <div className="text-[11px] leading-tight text-[#E7E2D8]">
                      스마트폰
                      <span className="tabular-nums mt-0.5 block font-semibold text-white">
                        14.7cm
                      </span>
                    </div>
                    <div className="h-1 w-6 rounded-full bg-[#4A3F39]" />
                  </div>
                  <span className="mt-2.5 text-xs text-[#6B6058]">일반 스마트폰</span>
                </div>

                {/* Precision Scale Ruler */}
                <div
                  className="flex h-36 flex-col items-center justify-between py-0.5 text-[11px] font-semibold text-[#B45309] tabular-nums"
                  aria-hidden="true"
                >
                  <span>15cm —</span>
                  <div className="my-1 flex h-full flex-col justify-between border-l border-dashed border-[#D4A373] pl-1.5 text-[9px] font-normal text-[#8C7A6B]">
                    <span>12</span>
                    <span>9</span>
                    <span>6</span>
                    <span>3</span>
                  </div>
                  <span>0cm —</span>
                </div>

                {/* 15cm Doll Reference */}
                <div className="flex flex-col items-center">
                  <div className="flex h-[148px] w-[112px] items-center justify-center rounded-xl bg-[#FAF9F6] p-1">
                    <DogPlushIllustration
                      doll={previewDoll}
                      showKeychain={true}
                      className="h-36 w-28 transition-transform duration-200"
                    />
                  </div>
                  <span className="mt-2.5 text-xs font-semibold text-[#261F1B]">
                    {previewDoll.name.split(' ')[0]} · 15cm
                  </span>
                </div>
              </div>

              {/* Interactive Breed Preview Switcher */}
              <div>
                <div className="mb-2 flex items-center justify-between text-xs text-[#6B6058]">
                  <span>비교 견종 미리보기</span>
                  <span>상단 골드 볼체인 기본 장착</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5 rounded-xl bg-[#EAE5DC] p-1">
                  {FEATURED_PREVIEW_IDS.map((id) => {
                    const item = DOG_DOLLS.find((d) => d.id === id);
                    if (!item) return null;
                    const active = item.id === previewId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setPreviewId(item.id)}
                        className={`min-h-[36px] rounded-lg px-2 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap truncate ${
                          active
                            ? 'bg-white text-[#261F1B] shadow-xs'
                            : 'text-[#6B6058] hover:text-[#261F1B]'
                        }`}
                      >
                        {item.name.split(' ')[0]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
