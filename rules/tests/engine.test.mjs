import { test } from "node:test";
import assert from "node:assert/strict";
import { assessCase, smallValueCompensation, nthWorkingDayAfter, parseDate, fmt, rulesSummary } from "../fraud-rules.js";

const base = { txnDate: "2027-01-03", today: "2027-01-04", amountInr: 20000, bankType: "commercial", scenario: "coerced" };

test("new rules: the 5 calendar day deadline counts from the transaction date (76M, 76T)", () => {
  const r = assessCase(base);
  assert.equal(r.ok, true);
  assert.equal(r.regime.id, "new_2027");
  const d = r.deadlines.find((x) => x.id === "report_bank_1930");
  assert.equal(d.date, "2027-01-08");
  assert.equal(d.daysLeft, 4);
  assert.equal(d.status, "open");
});

test("small-value compensation: 85% below 29,412, flat 25,000 from 29,412 (76T(2))", () => {
  assert.equal(smallValueCompensation(20000), 17000);
  assert.equal(smallValueCompensation(10000), 8500);
  assert.equal(smallValueCompensation(29411), 24999);
  assert.equal(smallValueCompensation(29412), 25000);
  assert.equal(smallValueCompensation(50000), 25000);
});

test("RBI illustration 1: Rs 40,000 lost, Rs 15,000 recovered first, net 25,000 gives 21,250 (76T(3))", () => {
  const r = assessCase({ ...base, amountInr: 40000, recoveredInr: 15000 });
  assert.equal(r.compensation.netLossInr, 25000);
  assert.equal(r.compensation.estimateInr, 21250);
});

test("reported on time to bank and 1930 and eligible: the compensation applies", () => {
  const r = assessCase({ ...base, reportedToBankOn: "2027-01-04", reportedTo1930On: "2027-01-04" });
  assert.equal(r.compensation.applies, true);
  assert.equal(r.compensation.estimateInr, 17000);
  assert.equal(r.compensation.conditionalOnReporting, false);
  assert.ok(r.compensation.conditions.every((c) => c.met));
});

test("before reporting, the estimate is shown but marked as depending on reporting in time", () => {
  const r = assessCase(base);
  assert.equal(r.compensation.applies, true);
  assert.equal(r.compensation.conditionalOnReporting, true);
});

test("a loss above Rs 50,000 gets no small-value compensation", () => {
  const r = assessCase({ ...base, amountInr: 60000 });
  assert.equal(r.compensation.applies, false);
  assert.equal(r.compensation.estimateInr, null);
});

test("a second claim is refused: once in a lifetime", () => {
  const r = assessCase({ ...base, priorCompensation: true });
  assert.equal(r.compensation.applies, false);
});

test("window passed: no compensation, liability for a third-party breach goes to bank policy (76M)", () => {
  const r = assessCase({ ...base, today: "2027-01-10" });
  const d = r.deadlines.find((x) => x.id === "report_bank_1930");
  assert.equal(d.status, "passed");
  assert.equal(r.compensation.applies, false);
  assert.ok(r.warnings.some((w) => w.includes("5-day window has passed")));
});

test("reported late to the bank even though today is inside the window", () => {
  const r = assessCase({ ...base, txnDate: "2027-01-03", today: "2027-01-12", reportedToBankOn: "2027-01-05", reportedTo1930On: "2027-01-12" });
  assert.equal(r.compensation.applies, false);
});

test("a bank type outside the June 2026 directions is flagged as out of scope", () => {
  const r = assessCase({ ...base, bankType: "payments" });
  assert.equal(r.scope.inScope, false);
  assert.equal(r.compensation.applies, false);
});

test("the voluntary scenario is marked unclear, not covered", () => {
  const r = assessCase({ ...base, scenario: "voluntary" });
  assert.equal(r.verdict.classification, "unclear_voluntary");
  assert.equal(r.compensation.applies, false);
});

test("credit card: shadow reversal due 5 calendar days after the report (76R)", () => {
  const r = assessCase({ ...base, accountKind: "credit_card_upto_5l", reportedToBankOn: "2027-01-04" });
  assert.equal(r.deadlines.find((x) => x.id === "card_shadow_reversal").date, "2027-01-09");
});

test("resolution deadline is 45 calendar days from the complaint (76Q)", () => {
  const r = assessCase({ ...base, reportedToBankOn: "2027-01-04" });
  assert.equal(r.deadlines.find((x) => x.id === "bank_resolution").date, "2027-02-18");
});

test("transactions on 31 Dec 2026 stay under the old rules, and on 1 Jan 2027 the new ones", () => {
  assert.equal(assessCase({ ...base, txnDate: "2026-12-31", today: "2027-01-02" }).regime.id, "old_pre2027");
  assert.equal(assessCase({ ...base, txnDate: "2027-01-01", today: "2027-01-02" }).regime.id, "new_2027");
});

test("old rules: working days exclude Sundays and 2nd/4th Saturdays and the alert day", () => {
  const alert = parseDate("2026-12-29"); // Tuesday
  assert.equal(fmt(nthWorkingDayAfter(alert, 3)), "2027-01-01"); // Wed, Thu, Fri
  assert.equal(fmt(nthWorkingDayAfter(alert, 7)), "2027-01-06"); // Sat 2 Jan (1st Saturday) works, Sun 3 Jan does not
});

test("old rules: report in 3 working days gives zero liability (67(2))", () => {
  const r = assessCase({ txnDate: "2026-12-29", today: "2026-12-30", amountInr: 20000, bankType: "commercial", scenario: "stolen_credentials", reportedToBankOn: "2026-12-30" });
  assert.equal(r.regime.id, "old_pre2027");
  assert.equal(r.verdict.likelyLiabilityInr, 0);
  assert.equal(r.compensation, null);
});

test("old rules: report in 4 to 7 working days caps liability by account type (68(2), Table 1)", () => {
  const input = { txnDate: "2026-12-29", today: "2027-01-05", amountInr: 20000, bankType: "commercial", scenario: "stolen_credentials", reportedToBankOn: "2027-01-05" };
  assert.equal(assessCase({ ...input, accountKind: "savings" }).verdict.likelyLiabilityInr, 5000);
  assert.equal(assessCase({ ...input, accountKind: "current_msme" }).verdict.likelyLiabilityInr, 10000);
  assert.equal(assessCase({ ...input, accountKind: "current_other" }).verdict.likelyLiabilityInr, 20000); // lower of amount and 25,000
});

test("old rules: report after 7 working days leaves liability to the bank's policy (69)", () => {
  const r = assessCase({ txnDate: "2026-12-01", today: "2026-12-23", amountInr: 20000, bankType: "commercial", scenario: "stolen_credentials", reportedToBankOn: "2026-12-23" });
  assert.equal(r.verdict.likelyLiabilityInr, null);
});

test("old rules: bank fault is zero liability whenever reported (67(1))", () => {
  const r = assessCase({ txnDate: "2026-12-01", today: "2026-12-23", amountInr: 20000, bankType: "commercial", scenario: "bank_fault" });
  assert.equal(r.verdict.likelyLiabilityInr, 0);
});

test("bad input is refused with a field and changes nothing", () => {
  assert.deepEqual(Object.keys(assessCase({ ...base, txnDate: "03/01/2027" })), ["ok", "reason", "field"]);
  assert.equal(assessCase({ ...base, txnDate: "2027-02-30" }).field, "txnDate");
  assert.equal(assessCase({ ...base, txnDate: "2027-01-09" }).field, "txnDate"); // future
  assert.equal(assessCase({ ...base, amountInr: -5 }).field, "amountInr");
  assert.equal(assessCase({ ...base, scenario: "hacked" }).field, "scenario");
  assert.equal(assessCase({ ...base, reportedToBankOn: "2027-01-02" }).field, "reportedToBankOn");
  assert.equal(assessCase({ ...base, recoveredInr: 99999 }).field, "recoveredInr");
});

test("the rules summary names both sources and paragraph numbers", () => {
  const s = rulesSummary();
  assert.equal(s.sources.new.id, "RBI/2026-27/167");
  assert.ok(s.newRules.some((x) => x.ref === "76T"));
  assert.ok(s.oldRules.some((x) => x.ref.includes("Table 1")));
});

test("old rules: excluded bank types get no dates or amounts", () => {
  const r = assessCase({ txnDate: "2026-12-20", amountInr: 20000, bankType: "cooperative", scenario: "stolen_credentials", today: "2026-12-29" });
  assert.equal(r.scope.inScope, false);
  assert.equal(r.verdict.likelyLiabilityInr, null);
  assert.deepEqual(r.deadlines, []);
});

test("old rules: no negligence claim for an approved payment, and an assumed alert date is said", () => {
  const base = { txnDate: "2026-12-20", amountInr: 20000, bankType: "commercial", today: "2026-12-29" };
  assert.doesNotMatch(assessCase({ ...base, scenario: "coerced" }).verdict.headline, /negligence/i);
  assert.match(assessCase({ ...base, scenario: "stolen_credentials" }).verdict.detail, /assumes/);
});

test("old rules: not sure how it happened gives no liability figure (CR-3)", () => {
  for (const today of ["2026-12-30", "2027-01-05"]) {
    const r = assessCase({ txnDate: "2026-12-29", today, amountInr: 20000, bankType: "commercial", scenario: "unsure" });
    assert.equal(r.verdict.likelyLiabilityInr, null);
    assert.doesNotMatch(r.verdict.headline, /zero/i);
    assert.match(r.verdict.headline, /bank decides/);
    assert.match(r.deadlines.find((d) => d.id === "limited_liability_window").label, /third-party breach/);
  }
});
