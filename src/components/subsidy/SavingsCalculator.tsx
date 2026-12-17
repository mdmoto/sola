import { useMemo, useState } from "react";
import { SUBSIDY_CONFIG } from "@/config/subsidyConfig";
import { calculateElectricitySavings } from "@/lib/savingsCalculator";
import { CampaignCopy } from "@/locales/subsidyCampaign";

interface SavingsCalculatorProps {
  copy: CampaignCopy["calculator"];
  onJumpToPrecheck: () => void;
}

export default function SavingsCalculator({
  copy,
  onJumpToPrecheck,
}: SavingsCalculatorProps) {
  const [monthlyBill, setMonthlyBill] = useState<number>(
    SUBSIDY_CONFIG.CALC_BILL_DEFAULT_THB
  );

  const estimate = useMemo(
    () => calculateElectricitySavings(monthlyBill),
    [monthlyBill]
  );

  const min = SUBSIDY_CONFIG.CALC_BILL_MIN_THB;
  const max = SUBSIDY_CONFIG.CALC_BILL_MAX_THB;
  const step = SUBSIDY_CONFIG.CALC_BILL_STEP_THB;
  const fillPct = ((monthlyBill - min) / (max - min)) * 100;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
      {/* Left: Bill Slider & CTA */}
      <div className="lg:col-span-6 space-y-6 min-w-0">
        <h2 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight leading-[1.3]">
          {copy.title}
        </h2>

        <div className="space-y-3 pt-1">
          <div className="flex items-baseline justify-between gap-4">
            <label
              htmlFor="monthly-bill-slider"
              className="text-sm sm:text-base font-semibold text-slate-700"
            >
              {copy.billLabel}
            </label>
            <output
              htmlFor="monthly-bill-slider"
              className="font-display text-2xl sm:text-3xl font-bold text-cola-blue-deep tabular-nums"
            >
              {monthlyBill.toLocaleString("en-US")} {copy.unitThb}
            </output>
          </div>

          <div className="py-2">
            <input
              id="monthly-bill-slider"
              type="range"
              min={min}
              max={max}
              step={step}
              value={monthlyBill}
              onChange={(e) => setMonthlyBill(Number(e.target.value))}
              style={{
                background: `linear-gradient(to right, #00243F 0%, #00243F ${fillPct}%, #CBD5E1 ${fillPct}%, #CBD5E1 100%)`,
              }}
              className="bill-range w-full"
            />
            <div className="flex items-center justify-between text-xs font-mono text-slate-500 mt-2 tabular-nums">
              <span>
                {min.toLocaleString("en-US")} {copy.unitThb}
              </span>
              <span>
                {max.toLocaleString("en-US")} {copy.unitThb}
              </span>
            </div>
          </div>
        </div>

        <div className="pt-1">
          <button
            type="button"
            onClick={onJumpToPrecheck}
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg bg-cola-yellow hover:bg-cola-yellow-light text-cola-blue-deep text-base font-display font-bold"
          >
            {copy.ctaBtn}
          </button>
        </div>
      </div>

      {/* Right: Real-Time Monthly & Annual Estimate + Mandatory Disclaimer */}
      <div className="lg:col-span-6 min-w-0 lg:pt-2">
        <dl className="border-t-2 border-cola-blue-deep divide-y divide-slate-200 border-b border-slate-200">
          <div className="py-5 flex items-baseline justify-between gap-4">
            <dt className="text-base sm:text-lg font-semibold text-ink">
              {copy.monthlyResultLabel}
            </dt>
            <dd className="font-display text-3xl sm:text-4xl font-extrabold text-cola-blue-deep tabular-nums whitespace-nowrap">
              {estimate.monthlySavingsThb.toLocaleString("en-US")} {copy.unitThb}
            </dd>
          </div>

          <div className="py-5 flex items-baseline justify-between gap-4">
            <dt className="text-base sm:text-lg font-semibold text-slate-700">
              {copy.yearlyResultLabel}
            </dt>
            <dd className="font-display text-2xl sm:text-3xl font-bold text-ink tabular-nums whitespace-nowrap">
              {estimate.yearlySavingsThb.toLocaleString("en-US")} {copy.unitThb}
            </dd>
          </div>
        </dl>

        <p className="text-xs sm:text-sm text-slate-500 mt-3 leading-[1.65]">
          {copy.disclaimer}
        </p>
      </div>
    </div>
  );
}
