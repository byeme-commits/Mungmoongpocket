export function CraftsmanshipSection() {
  return (
    <section
      id="craftsmanship"
      className="border-t border-[#E7E2D8] bg-[#F4F1EA] py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#7C5A3C]">포켓멍즈 제작 기준 · 선물 포장</p>
          <h2 className="font-brand mt-1 text-2xl text-[#261F1B] sm:text-3xl">
            반려견 친구 선물로도 딱 좋아요
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#574D46] sm:text-base">
            모든 인형은 개별 더스트백과 15cm 전용 투명 선물 박스에 안전하게 포장되어 출고됩니다.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#E2DDD2] pt-8 md:grid-cols-3">
          <div>
            <p className="tabular-nums text-xs font-semibold text-[#B45309]">01</p>
            <h3 className="mt-1.5 text-base font-bold text-[#261F1B]">견종별 디테일 원단</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#574D46]">
              푸들의 뽀글거리는 컬, 말티즈의 부드러운 직모, 웰시코기의 이중모 질감을 각기 다른
              전용 원단으로 재현했습니다.
            </p>
          </div>

          <div>
            <p className="tabular-nums text-xs font-semibold text-[#B45309]">02</p>
            <h3 className="mt-1.5 text-base font-bold text-[#261F1B]">산책 가방 & 차키 키링</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#574D46]">
              15cm 크기로 에코백, 강아지 산책 가방, 차량 백미러에 걸어두면 언제든 우리 아이가 곁에
              있는 기분을 느낄 수 있어요.
            </p>
          </div>

          <div>
            <p className="tabular-nums text-xs font-semibold text-[#B45309]">03</p>
            <h3 className="mt-1.5 text-base font-bold text-[#261F1B]">무지개다리 펫로스 케어</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#574D46]">
              소중한 아이를 그리워하는 보호자분들을 위해 아담한 품에 쏙 안기는 무게감과 포근한
              촉감으로 제작합니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
