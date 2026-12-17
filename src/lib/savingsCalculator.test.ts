import assert from "node:assert/strict";
import {
  calculateElectricitySavings,
  DEFAULT_SAVINGS_PARAMS,
  type SavingsCalcParams,
} from "./savingsCalculator.ts";

const TEST_PARAMS: SavingsCalcParams = {
  monthlyGenKwh: 360,
  fitBuybackRateThb: 2.2,
  daytimeSelfUseRatio: 0.5,
  residentialTariffThb: 4.2,
};

// 1. Default config alignment check
assert.deepEqual(DEFAULT_SAVINGS_PARAMS, TEST_PARAMS);

// 2. Low bill (500 THB): raw benefit exceeds 500 THB, must be strictly capped at 500 THB
{
  const res = calculateElectricitySavings(500, TEST_PARAMS);
  assert.equal(res.monthlySavingsThb, 500, "Savings at 500 THB bill cannot exceed 500 THB");
  assert.equal(res.yearlySavingsThb, 6000);
  assert.equal(res.cappedByBill, true);
}

// 3. 1,000 THB bill: raw benefit (~1,030 THB) still slightly exceeds 1,000 THB, capped at 1,000 THB
{
  const res = calculateElectricitySavings(1000, TEST_PARAMS);
  assert.equal(res.monthlySavingsThb, 1000);
  assert.equal(res.yearlySavingsThb, 12000);
  assert.equal(res.cappedByBill, true);
}

// 4. Typical small home (1,500 THB bill -> ~357 kWh total usage, ~178.57 kWh daytime self-use):
//    Self-use saves 750 THB + 181.43 kWh surplus sold @ 2.2 = 399.14 THB -> 1,149 THB/mo
{
  const res = calculateElectricitySavings(1500, TEST_PARAMS);
  assert.equal(res.monthlySavingsThb, 1149);
  assert.equal(res.yearlySavingsThb, 1149 * 12);
  assert.equal(res.cappedByBill, false);
}

// 5. Mid household (2,000 THB bill):
//    Daytime demand = (2000 / 4.2) * 0.5 = 238.10 kWh -> 1,000 THB self-use + 121.90 * 2.2 = 1,268 THB/mo
{
  const res = calculateElectricitySavings(2000, TEST_PARAMS);
  assert.equal(res.monthlySavingsThb, 1268);
  assert.equal(res.yearlySavingsThb, 15216);
  assert.equal(res.cappedByBill, false);
}

// 6. High daytime household (3,500–5,000 THB bill):
//    Daytime demand >= 360 kWh, so 100% of 3kW solar output (360 kWh) is self-used @ 4.2 THB = 1,512 THB/mo
{
  const res3500 = calculateElectricitySavings(3500, TEST_PARAMS);
  const res5000 = calculateElectricitySavings(5000, TEST_PARAMS);
  assert.equal(res3500.selfUsedKwh, 360);
  assert.equal(res3500.exportedKwh, 0);
  assert.equal(res3500.monthlySavingsThb, 1512);
  assert.equal(res3500.yearlySavingsThb, 18144);
  assert.equal(res5000.monthlySavingsThb, 1512);
}

// 7. Exhaustive slider sweep (500..5000 step 100):
//    - Never exceeds monthlyBillThb
//    - Monotonically non-decreasing
//    - Annual is always 12x monthly
let prevSavings = 0;
for (let bill = 500; bill <= 5000; bill += 100) {
  const r = calculateElectricitySavings(bill, TEST_PARAMS);
  assert.ok(
    r.monthlySavingsThb <= bill,
    `Monthly savings (${r.monthlySavingsThb}) exceeded bill (${bill})`
  );
  assert.ok(
    r.monthlySavingsThb >= prevSavings,
    `Savings should be monotonic: ${r.monthlySavingsThb} < ${prevSavings} at bill ${bill}`
  );
  assert.equal(r.yearlySavingsThb, r.monthlySavingsThb * 12);
  prevSavings = r.monthlySavingsThb;
}

// 8. Zero / negative / NaN edge cases
assert.equal(calculateElectricitySavings(0, TEST_PARAMS).monthlySavingsThb, 0);
assert.equal(calculateElectricitySavings(-300, TEST_PARAMS).monthlySavingsThb, 0);
assert.equal(calculateElectricitySavings(Number.NaN, TEST_PARAMS).monthlySavingsThb, 0);

console.log("PASS: All savingsCalculator unit assertions succeeded (500..5,000 THB sweep + edge cases).");
