import { SUBSIDY_CONFIG } from "../config/subsidyConfig.ts";

export interface SavingsCalcParams {
  monthlyGenKwh: number;
  fitBuybackRateThb: number;
  daytimeSelfUseRatio: number;
  residentialTariffThb: number;
}

export interface SavingsEstimate {
  monthlyBillThb: number;
  monthlySavingsThb: number;
  yearlySavingsThb: number;
  selfUsedKwh: number;
  exportedKwh: number;
  cappedByBill: boolean;
}

export const DEFAULT_SAVINGS_PARAMS: SavingsCalcParams = {
  monthlyGenKwh: SUBSIDY_CONFIG.SYSTEM_3KW_MONTHLY_GEN_KWH,
  fitBuybackRateThb: SUBSIDY_CONFIG.FIT_BUYBACK_RATE_THB,
  daytimeSelfUseRatio: SUBSIDY_CONFIG.DAYTIME_SELF_USE_RATIO,
  residentialTariffThb: SUBSIDY_CONFIG.RESIDENTIAL_TARIFF_THB,
};

/**
 * Pure function estimating monthly and annual electricity savings for a 3kW grid-tied system.
 *
 * Model:
 * 1. Estimate total monthly household electricity consumption: `bill / residentialTariffThb`.
 * 2. Estimate daytime load coinciding with solar hours: `totalUsage * daytimeSelfUseRatio`.
 * 3. Direct self-consumed solar (`selfUsedKwh`) offsets retail electricity at `residentialTariffThb`,
 *    bounded by `min(monthlyGenKwh, daytimeDemandKwh)`.
 * 4. Remaining solar output (`exportedKwh = monthlyGenKwh - selfUsedKwh`) is exported at `fitBuybackRateThb`.
 * 5. Hard cap: `monthlySavingsThb` never exceeds `monthlyBillThb`.
 */
export function calculateElectricitySavings(
  monthlyBillThb: number,
  params: SavingsCalcParams = DEFAULT_SAVINGS_PARAMS
): SavingsEstimate {
  const safeBill = Number.isFinite(monthlyBillThb) ? Math.max(0, Math.round(monthlyBillThb)) : 0;

  if (
    safeBill <= 0 ||
    params.monthlyGenKwh <= 0 ||
    params.residentialTariffThb <= 0
  ) {
    return {
      monthlyBillThb: safeBill,
      monthlySavingsThb: 0,
      yearlySavingsThb: 0,
      selfUsedKwh: 0,
      exportedKwh: 0,
      cappedByBill: false,
    };
  }

  const ratio = Math.min(1, Math.max(0, params.daytimeSelfUseRatio));
  const buybackRate = Math.max(0, params.fitBuybackRateThb);

  const monthlyUsageKwh = safeBill / params.residentialTariffThb;
  const daytimeDemandKwh = monthlyUsageKwh * ratio;

  const selfUsedKwh = Math.min(params.monthlyGenKwh, daytimeDemandKwh);
  const exportedKwh = Math.max(0, params.monthlyGenKwh - selfUsedKwh);

  const uncappedMonthlySavings =
    selfUsedKwh * params.residentialTariffThb + exportedKwh * buybackRate;

  const cappedByBill = uncappedMonthlySavings > safeBill;
  const monthlySavingsThb = Math.round(Math.min(safeBill, uncappedMonthlySavings));
  const yearlySavingsThb = monthlySavingsThb * 12;

  return {
    monthlyBillThb: safeBill,
    monthlySavingsThb,
    yearlySavingsThb,
    selfUsedKwh: Number(selfUsedKwh.toFixed(2)),
    exportedKwh: Number(exportedKwh.toFixed(2)),
    cappedByBill,
  };
}
