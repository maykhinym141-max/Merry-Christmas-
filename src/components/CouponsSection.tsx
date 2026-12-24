import { Check, Film, Heart, UtensilsCrossed } from 'lucide-react';
import type { GiftCoupon } from '../types/gift';

interface CouponsSectionProps {
  coupons: GiftCoupon[];
  onToggleCoupon: (id: string) => void;
}

function CouponIcon({ kind }: { kind: GiftCoupon['icon'] }) {
  if (kind === 'movie') return <Film className="h-7 w-7" />;
  if (kind === 'dinner') return <UtensilsCrossed className="h-7 w-7" />;
  return <Heart className="h-7 w-7" />;
}

export function CouponsSection({ coupons, onToggleCoupon }: CouponsSectionProps) {
  return (
    <section
      id="coupons"
      className="relative z-[2] mx-auto max-w-[1000px] px-5 py-20 sm:py-24 text-center scroll-mt-16"
    >
      <h2 className="font-display text-[2rem] sm:text-[2.4rem] font-semibold text-[#e6c173] mb-2">
        Christmas Gift Coupons
      </h2>
      <p className="text-[0.96rem] text-[#d8ccb8] mb-10">
        Select a coupon to redeem it anytime you want
      </p>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {coupons.map((coupon) => {
          const isRedeemed = coupon.redeemed;
          return (
            <button
              key={coupon.id}
              type="button"
              onClick={() => onToggleCoupon(coupon.id)}
              aria-pressed={isRedeemed}
              className={`group flex h-full flex-col items-center justify-between rounded-[18px] border-2 px-6 py-8 text-center transition-all duration-200 cursor-pointer hover:-translate-y-1 ${
                isRedeemed
                  ? 'border-solid border-[#e6c173] bg-gradient-to-br from-[#1e4635] to-[#122c21] shadow-[0_12px_28px_rgba(0,0,0,0.34)]'
                  : 'border-dashed border-[#e6c173] bg-gradient-to-br from-[#7a1c28]/92 to-[#4e111a]/95 hover:shadow-[0_12px_28px_rgba(230,193,115,0.22)]'
              }`}
            >
              <div className="flex flex-col items-center">
                <div
                  className={`mb-4 flex h-14 w-14 items-center justify-center rounded-full border transition-colors ${
                    isRedeemed
                      ? 'border-[#e6c173] bg-[#e6c173]/18 text-[#e6c173]'
                      : 'border-[#e6c173]/45 bg-[#091711]/25 text-[#f0d79c]'
                  }`}
                >
                  <CouponIcon kind={coupon.icon} />
                </div>

                <h3 className="font-display text-[1.28rem] font-semibold text-[#e6c173] mb-2">
                  {coupon.title}
                </h3>
                <p className="text-[0.88rem] leading-relaxed text-[#fdf6e9]/90">
                  {coupon.description}
                </p>
              </div>

              <div className="mt-5 pt-3 w-full border-t border-[#e6c173]/20 text-xs font-medium flex items-center justify-center gap-1.5">
                {isRedeemed ? (
                  <span className="inline-flex items-center gap-1.5 text-[#f0d79c]">
                    <Check className="h-3.5 w-3.5" />
                    <span>
                      Redeemed{coupon.redeemedAt ? ` · ${coupon.redeemedAt}` : ''}
                    </span>
                  </span>
                ) : (
                  <span className="text-[#fdf6e9]/75 group-hover:text-[#e6c173] transition-colors">
                    Tap to redeem
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
