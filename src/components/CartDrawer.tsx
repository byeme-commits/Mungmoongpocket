import { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatKRW, type DogDoll } from '../data/dogs';
import { DogPlushIllustration } from './DogPlushIllustration';

export interface CartItem {
  doll: DogDoll;
  customTag: string;
  qty: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
}

type DrawerStep = 'cart' | 'checkout' | 'confirmed';

interface OrderReceipt {
  orderNumber: string;
  recipientName: string;
  phone: string;
  address: string;
  totalAmount: number;
  items: CartItem[];
}

const FREE_SHIPPING_THRESHOLD = 30000;
const SHIPPING_FEE = 3000;

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [recipientName, setRecipientName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [formError, setFormError] = useState('');
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    if (!isOpen) {
      if (step === 'confirmed') {
        setStep('cart');
        setReceipt(null);
      } else if (step === 'checkout') {
        setStep('cart');
      }
      setFormError('');
    }
  }, [isOpen, step]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.doll.price * item.qty, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipientName.trim() || !phone.trim() || !address.trim()) {
      setFormError('수령인 성함, 연락처, 배송지 주소를 모두 입력해주세요.');
      return;
    }

    const randomOrderNum = `PM-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;

    setReceipt({
      orderNumber: randomOrderNum,
      recipientName: recipientName.trim(),
      phone: phone.trim(),
      address: `${postalCode.trim() ? `[${postalCode.trim()}] ` : ''}${address.trim()}`,
      totalAmount: total,
      items: [...items],
    });

    onClearCart();
    setRecipientName('');
    setPhone('');
    setAddress('');
    setPostalCode('');
    setFormError('');
    setStep('confirmed');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="장바구니">
      <div
        className="absolute inset-0 bg-[#261F1B]/45 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#E7E2D8] bg-[#FAF9F6] px-5 py-4">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' ? (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="장바구니로 돌아가기"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#574D46] hover:bg-[#EAE5DC]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            ) : (
              <ShoppingBag className="h-5 w-5 text-[#B45309]" aria-hidden="true" />
            )}
            <h2 className="font-brand text-xl text-[#261F1B]">
              {step === 'cart' && '장바구니'}
              {step === 'checkout' && '배송 정보 입력'}
              {step === 'confirmed' && '주문 접수 완료'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="장바구니 닫기"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#574D46] hover:bg-[#EAE5DC]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* STEP 1: CART ITEMS */}
        {step === 'cart' && (
          <>
            {items.length > 0 && (
              <div className="border-b border-[#F4F1EA] bg-[#FAF9F6] px-5 py-3 text-xs">
                {remainingForFreeShipping > 0 ? (
                  <p className="text-[#574D46]">
                    <span className="tabular-nums font-semibold text-[#B45309]">
                      {formatKRW(remainingForFreeShipping)}
                    </span>
                    만 더 담으면 무료배송!
                  </p>
                ) : (
                  <p className="font-medium text-[#15803D]">
                    30,000원 이상 무료배송 혜택이 적용되었습니다.
                  </p>
                )}
              </div>
            )}

            <div className="flex-1 space-y-3 overflow-y-auto p-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                  <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F4F1EA] text-[#8C7A6B]">
                    <ShoppingBag className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-medium text-[#261F1B]">장바구니가 비어있습니다.</p>
                  <p className="mt-1 text-xs text-[#6B6058]">
                    우리 강아지를 닮은 15cm 친구를 담아보세요.
                  </p>
                </div>
              ) : (
                items.map((item, idx) => (
                  <div
                    key={`${item.doll.id}-${item.customTag}`}
                    className="flex items-center gap-3.5 rounded-xl border border-[#E7E2D8] bg-[#FAF9F6] p-3"
                  >
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-[#F4F1EA]">
                      <DogPlushIllustration
                        doll={item.doll}
                        showKeychain={false}
                        customTag={item.customTag || undefined}
                        className="h-14 w-14"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="truncate text-sm font-semibold text-[#261F1B]">
                          {item.doll.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(idx)}
                          aria-label={`${item.doll.name} 삭제`}
                          className="text-[#8C7A6B] transition-colors hover:text-[#B91C1C]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p className="mt-0.5 truncate text-xs text-[#6B6058]">
                        15cm · {item.customTag ? `각인: "${item.customTag}"` : '기본 하트 펜던트'}
                      </p>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="tabular-nums text-sm font-bold text-[#B45309]">
                          {formatKRW(item.doll.price * item.qty)}
                        </span>
                        <div className="flex items-center rounded-lg border border-[#E7E2D8] bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(idx, -1)}
                            aria-label="수량 줄이기"
                            className="flex h-7 w-7 items-center justify-center text-[#574D46] hover:text-[#261F1B]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="tabular-nums w-6 text-center text-xs font-semibold text-[#261F1B]">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(idx, 1)}
                            aria-label="수량 늘리기"
                            className="flex h-7 w-7 items-center justify-center text-[#574D46] hover:text-[#261F1B]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Summary Footer */}
            <div className="border-t border-[#E7E2D8] bg-[#FAF9F6] p-5">
              <dl className="mb-4 space-y-1.5 text-sm">
                <div className="flex justify-between text-[#574D46]">
                  <dt>상품 금액</dt>
                  <dd className="tabular-nums">{formatKRW(subtotal)}</dd>
                </div>
                <div className="flex justify-between text-[#574D46]">
                  <dt>배송비 (3만원 이상 무료)</dt>
                  <dd className="tabular-nums">
                    {items.length === 0 ? '0원' : shipping === 0 ? '무료배송' : formatKRW(shipping)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-[#E7E2D8] pt-2.5 text-base font-bold text-[#261F1B]">
                  <dt>총 결제 예정 금액</dt>
                  <dd className="tabular-nums text-[#B45309]">{formatKRW(total)}</dd>
                </div>
              </dl>

              <button
                type="button"
                disabled={items.length === 0}
                onClick={() => setStep('checkout')}
                className="min-h-[46px] w-full rounded-xl bg-[#261F1B] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#3F332C] disabled:cursor-not-allowed disabled:bg-[#D8D0C5]"
              >
                주문하기
              </button>
            </div>
          </>
        )}

        {/* STEP 2: CHECKOUT FORM */}
        {step === 'checkout' && (
          <form onSubmit={handleCheckoutSubmit} className="flex flex-1 flex-col justify-between overflow-y-auto p-5">
            <div className="space-y-4">
              <div className="rounded-xl border border-[#E7E2D8] bg-[#FAF9F6] p-3.5 text-xs text-[#574D46]">
                <div className="flex justify-between font-semibold text-[#261F1B]">
                  <span>주문 상품 {items.reduce((s, i) => s + i.qty, 0)}개</span>
                  <span className="tabular-nums text-[#B45309]">{formatKRW(total)}</span>
                </div>
                <p className="mt-1">더스트백 및 15cm 전용 투명 선물 박스에 포장 출고됩니다.</p>
              </div>

              {formError && (
                <p className="rounded-lg bg-[#FEF2F2] px-3 py-2 text-xs font-medium text-[#B91C1C]">
                  {formError}
                </p>
              )}

              <div>
                <label htmlFor="checkout-name" className="mb-1 block text-xs font-semibold text-[#261F1B]">
                  수령인 성함 *
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="홍길동"
                  className="w-full rounded-xl border border-[#D8D0C5] px-3.5 py-2.5 text-sm focus:border-[#B45309] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="checkout-phone" className="mb-1 block text-xs font-semibold text-[#261F1B]">
                  연락처 *
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="010-1234-5678"
                  className="w-full rounded-xl border border-[#D8D0C5] px-3.5 py-2.5 text-sm focus:border-[#B45309] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-1">
                  <label htmlFor="checkout-postal" className="mb-1 block text-xs font-semibold text-[#261F1B]">
                    우편번호
                  </label>
                  <input
                    id="checkout-postal"
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="06234"
                    className="tabular-nums w-full rounded-xl border border-[#D8D0C5] px-3 py-2.5 text-sm focus:border-[#B45309] focus:outline-none"
                  />
                </div>
                <div className="col-span-2">
                  <label htmlFor="checkout-address" className="mb-1 block text-xs font-semibold text-[#261F1B]">
                    배송지 주소 *
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="서울시 강남구 테헤란로 123"
                    className="w-full rounded-xl border border-[#D8D0C5] px-3.5 py-2.5 text-sm focus:border-[#B45309] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-[#E7E2D8] pt-4">
              <button
                type="submit"
                className="min-h-[46px] w-full rounded-xl bg-[#B45309] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#92400E]"
              >
                <span className="tabular-nums">{formatKRW(total)} 주문 완료하기</span>
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: ORDER CONFIRMATION RECEIPT */}
        {step === 'confirmed' && receipt && (
          <div className="flex flex-1 flex-col justify-between overflow-y-auto p-6">
            <div>
              <div className="flex items-center gap-2.5 text-[#15803D]">
                <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                <div>
                  <p className="tabular-nums text-xs font-semibold">
                    주문번호 {receipt.orderNumber}
                  </p>
                  <h3 className="font-brand text-xl text-[#261F1B]">
                    주문이 정상 접수되었습니다
                  </h3>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#574D46]">
                우리 강아지 닮은 15cm 인형을 정성껏 검수하고 이름표 각인 후 안전하게 보내드릴게요.
              </p>

              <div className="mt-5 space-y-2 rounded-xl border border-[#E7E2D8] bg-[#FAF9F6] p-4 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#6B6058]">수령인</span>
                  <span className="font-semibold text-[#261F1B]">{receipt.recipientName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B6058]">연락처</span>
                  <span className="tabular-nums text-[#261F1B]">{receipt.phone}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="shrink-0 text-[#6B6058]">배송지</span>
                  <span className="text-right text-[#261F1B]">{receipt.address}</span>
                </div>
              </div>

              <div className="mt-4 border-t border-[#E7E2D8] pt-4">
                <p className="mb-2.5 text-xs font-semibold text-[#261F1B]">주문 상품 내역</p>
                <ul className="space-y-2 text-xs">
                  {receipt.items.map((item) => (
                    <li
                      key={`${item.doll.id}-${item.customTag}`}
                      className="flex items-center justify-between text-[#574D46]"
                    >
                      <span className="truncate pr-3">
                        {item.doll.name} × {item.qty}
                        {item.customTag ? ` (${item.customTag})` : ''}
                      </span>
                      <span className="tabular-nums shrink-0 font-semibold text-[#261F1B]">
                        {formatKRW(item.doll.price * item.qty)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex justify-between border-t border-[#F4F1EA] pt-3 text-sm font-bold text-[#261F1B]">
                  <span>총 결제 금액</span>
                  <span className="tabular-nums text-[#B45309]">
                    {formatKRW(receipt.totalAmount)}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 min-h-[44px] w-full rounded-xl bg-[#261F1B] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#3F332C]"
            >
              쇼핑 계속하기
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
