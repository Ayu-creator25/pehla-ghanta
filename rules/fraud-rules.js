// Pehla Ghanta rules engine. Plain code, no network, no LLM. Every rule cites the RBI paragraph it comes from.
// Sources read in full: RBI/2026-27/167 (Third Amendment Directions, 24 Jun 2026, applies to transactions on or after 1 Jan 2027)
// and RBI/2025-26/170 (Responsible Business Conduct Directions 2025, updated 1 Oct 2026), paragraphs 64-76, for earlier transactions.
export const ENGINE_VERSION = "2026-12-30.1";
export const NEW_REGIME_START = "2027-01-01";
export const SOURCES = {
  new: { id: "RBI/2026-27/167", title: "Responsible Business Conduct Third Amendment Directions, 2026", date: "2026-06-24", applies: "electronic banking transactions on or after 2027-01-01" },
  old: { id: "RBI/2025-26/170", title: "Responsible Business Conduct Directions, 2025 (updated 2026-10-01), paras 64-76", date: "2025-11-28", applies: "electronic banking transactions before 2027-01-01" },
};
export const DISCLAIMER = "This is a rules-based estimate from public RBI text, not legal advice and not a government service. Your bank decides how your case is classified. If you lost money, call 1930 now.";

const DAY = 86400000;
const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const BANK_TYPES = ["commercial", "small_finance", "payments", "regional_rural", "local_area", "cooperative", "unsure"];
const SCENARIOS = ["coerced", "stolen_credentials", "bank_fault", "voluntary", "unsure"];
const ACCOUNT_KINDS = ["savings", "ppi", "current_msme", "current_individual_small", "current_other", "credit_card_upto_5l", "credit_card_above_5l"];

export function parseDate(s) {
  if (typeof s !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const [y, m, d] = s.split("-").map(Number);
  const t = Date.UTC(y, m - 1, d);
  const dt = new Date(t);
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) return null;
  return t;
}
export const fmt = (t) => new Date(t).toISOString().slice(0, 10);
export const weekday = (t) => WEEKDAYS[new Date(t).getUTCDay()];
export const addDays = (t, n) => t + n * DAY;
const daysBetween = (a, b) => Math.round((b - a) / DAY);
const label = (t) => `${weekday(t)}, ${fmt(t)}`;

// Working days follow the customer's home branch (para 71). We do not know it, so we assume
// Monday to Saturday except Sundays and the 2nd and 4th Saturdays, and no local holidays.
export function isAssumedWorkingDay(t) {
  const dt = new Date(t);
  const dow = dt.getUTCDay();
  if (dow === 0) return false;
  if (dow === 6) { const nth = Math.ceil(dt.getUTCDate() / 7); if (nth === 2 || nth === 4) return false; }
  return true;
}
// Date of the n-th working day after `from`; the day itself is excluded (para 71).
export function nthWorkingDayAfter(from, n) {
  let t = from, count = 0;
  while (count < n) { t = addDays(t, 1); if (isAssumedWorkingDay(t)) count++; }
  return t;
}
export function workingDaysBetween(from, to) {
  let c = 0;
  for (let t = addDays(from, 1); t <= to; t = addDays(t, 1)) if (isAssumedWorkingDay(t)) c++;
  return c;
}

const refuse = (reason, field) => ({ ok: false, reason, field });
export function checkInput(input) {
  const i = input || {};
  const txn = parseDate(i.txnDate), today = parseDate(i.today);
  if (txn === null) return refuse("Give the date the money left your account as YYYY-MM-DD.", "txnDate");
  if (today === null) return refuse("Give today's date as YYYY-MM-DD.", "today");
  if (txn > today) return refuse("The transaction date is in the future.", "txnDate");
  if (daysBetween(txn, today) > 366) return refuse("This tool covers recent cases (up to one year back). Ask your bank about older ones.", "txnDate");
  if (typeof i.amountInr !== "number" || !Number.isFinite(i.amountInr) || i.amountInr <= 0 || i.amountInr > 1e9) return refuse("Give the amount lost in rupees as a positive number.", "amountInr");
  if (!BANK_TYPES.includes(i.bankType)) return refuse(`bankType must be one of: ${BANK_TYPES.join(", ")}.`, "bankType");
  if (!SCENARIOS.includes(i.scenario)) return refuse(`scenario must be one of: ${SCENARIOS.join(", ")}.`, "scenario");
  if (i.accountKind !== undefined && !ACCOUNT_KINDS.includes(i.accountKind)) return refuse(`accountKind must be one of: ${ACCOUNT_KINDS.join(", ")}.`, "accountKind");
  for (const f of ["reportedToBankOn", "reportedTo1930On", "alertReceivedOn"]) {
    if (i[f] !== undefined && i[f] !== null && i[f] !== "") {
      const t = parseDate(i[f]);
      if (t === null) return refuse(`${f} must be YYYY-MM-DD or left empty.`, f);
      if (t < txn) return refuse(`${f} cannot be before the transaction date.`, f);
      if (t > today) return refuse(`${f} is in the future.`, f);
    }
  }
  if (typeof i.recoveredInr === "number" && (i.recoveredInr < 0 || i.recoveredInr > i.amountInr)) return refuse("recoveredInr must be between 0 and the amount lost.", "recoveredInr");
  return { ok: true, txn, today };
}

export function smallValueCompensation(netLoss) {
  // Para 76T(1) and (2): 85% of net loss or Rs 25,000, whichever is less. RBI's split table treats a loss of 29,412 or more as the flat 25,000.
  if (netLoss >= 29412) return 25000;
  return Math.round(netLoss * 0.85);
}

function deadline(id, labelText, t, today, basis, ref) {
  const daysLeft = daysBetween(today, t);
  return { id, label: labelText, date: fmt(t), weekday: weekday(t), daysLeft, status: daysLeft < 0 ? "passed" : daysLeft === 0 ? "today" : "open", basis, ref };
}

export function assessCase(input) {
  const v = checkInput(input);
  if (!v.ok) return v;
  const { txn, today } = v;
  const i = input;
  const regimeId = fmt(txn) >= NEW_REGIME_START ? "new_2027" : "old_pre2027";
  const assumptions = [], warnings = [], actions = [], deadlines = [];
  const reportedBank = i.reportedToBankOn ? parseDate(i.reportedToBankOn) : null;
  const reported1930 = i.reportedTo1930On ? parseDate(i.reportedTo1930On) : null;
  const individual = i.isIndividual !== false;
  let scope = { inScope: true, note: "" };
  let verdict, compensation = null;

  if (regimeId === "new_2027") {
    if (i.bankType !== "commercial") {
      scope = { inScope: false, note: "The June 2026 directions you are reading here apply to commercial banks other than small finance banks, payments banks, regional rural banks and local area banks (RBI/2026-27/167). Your bank type has its own directions, which this tool has not read. Ask your bank for its customer protection policy. The advice to report within 5 days to the bank and to 1930 is still the safe thing to do." };
    }
    const reportBy = addDays(txn, 5);
    deadlines.push(deadline("report_bank_1930", "Report to your bank AND to 1930 / cybercrime.gov.in", reportBy, today, "5 calendar days from the date of the transaction. Count the transaction day as day 0 and do not wait for the last day.", "76M, 76T(1)(b)"));
    const complaintDate = reportedBank ?? today;
    deadlines.push(deadline("bank_resolution", reportedBank ? "Bank must answer your complaint by" : "Bank must answer, if you report today, by", addDays(complaintDate, 45), today, "At most 45 calendar days from the day the bank receives your complaint (domestic transaction).", "76Q"));
    if (i.accountKind && i.accountKind.startsWith("credit_card")) {
      deadlines.push(deadline("card_shadow_reversal", reportedBank ? "Credit card shadow reversal due by" : "Credit card shadow reversal, if you report today, by", addDays(complaintDate, 5), today, "Within 5 calendar days of your notification, equal to the amount of the fraud.", "76R"));
    }
    const onTimeBank = reportedBank !== null ? reportedBank <= reportBy : today <= reportBy;
    const onTime1930 = reported1930 !== null ? reported1930 <= reportBy : today <= reportBy;
    const windowOpen = today <= reportBy;
    const cls = {
      coerced: { headline: "Counts as a fraudulent transaction under the new rules, even though you approved it.", classification: "fraudulent_ebt_coercion", detail: "The new definition covers a payment the customer made after approval was obtained under coercion or duress from a third party (para 4(15A)). The bank must examine and classify the complaint, and the burden of proving your liability is on the bank (76K). Whether it is treated as your negligence or not is the bank's call, so keep every detail and message." },
      stolen_credentials: { headline: "Counts as a fraudulent transaction: someone used credentials obtained from you by fraud.", classification: "fraudulent_ebt_credentials", detail: "If the bank or a third party in the system is at fault, you get zero liability and reversal when you report within 5 calendar days (76L, 76M). If the bank finds you were negligent, for example by sharing an OTP or PIN, you bear the loss up to the point you report it, except for the small-value compensation below (76N, 76T)." },
      bank_fault: { headline: "If the loss came from the bank's own fault, you owe nothing, whether or not you report it.", classification: "bank_negligence", detail: "Zero liability and reversal apply to bank negligence or deficiency irrespective of reporting (76L). Bank negligence includes missing mandatory alerts, not acting on your report, no 24x7 reporting channel, or system or internal fraud (para 4(20B)). Still report quickly: the bank has to prove its position." },
      voluntary: { headline: "Unclear: a payment you made willingly may not be covered.", classification: "unclear_voluntary", detail: "The new rules name unauthorised transactions and payments approved under coercion or duress. A payment you chose to make without pressure, such as a fake investment or job fee, is not named. The bank decides. Report to 1930 anyway: speed is what helps freeze the money." },
      unsure: { headline: "Not sure how it was classified yet. Report first, the bank classifies.", classification: "unclear", detail: "Tell the bank and 1930 exactly what happened. The bank must register your complaint, give you a complaint number and examine it (76I, 76K)." },
    }[i.scenario];
    verdict = { ...cls, windowOpen, reportedToBankOnTime: reportedBank !== null ? onTimeBank : null, reportedTo1930OnTime: reported1930 !== null ? onTime1930 : null };
    if (!windowOpen && reportedBank === null) warnings.push("The 5-day window has passed. For a third-party breach, your liability after 5 days is decided by the bank's own policy (76M). Report anyway and ask for the policy in writing.");
    // Small-value compensation, para 76T.
    const net = i.amountInr - (i.recoveredInr || 0);
    const conds = [];
    const checks = [
      { ok: individual, text: "You are an individual (a sole proprietor also counts)." },
      { ok: i.amountInr <= 50000, text: "The gross loss is Rs 50,000 or less." },
      { ok: i.priorCompensation !== true, text: "You have not taken this compensation before (once in a lifetime)." },
      { ok: fmt(txn) < "2028-01-01", text: "The loss happened within one year of 1 Jan 2027 (para 76U)." },
      { ok: onTimeBank && onTime1930, text: "You report to the bank AND to 1930 or cybercrime.gov.in within 5 calendar days of the transaction." },
      { ok: scope.inScope, text: "Your bank is a commercial bank covered by these directions." },
    ];
    const eligibleNow = checks.every((c) => c.ok);
    const naturalCases = i.scenario === "coerced" || i.scenario === "stolen_credentials" || i.scenario === "unsure";
    compensation = {
      applies: eligibleNow && naturalCases,
      // True while the visitor has not yet reported to both the bank and 1930: the estimate holds only if they do, inside the window.
      conditionalOnReporting: eligibleNow && naturalCases && !(reportedBank !== null && reported1930 !== null),
      estimateInr: eligibleNow && naturalCases ? smallValueCompensation(net) : null,
      formula: "85% of the net loss or Rs 25,000, whichever is less, once in a lifetime (RBI table treats a loss of Rs 29,412 or more as Rs 25,000).",
      netLossInr: net,
      conditions: checks.map((c) => ({ met: c.ok, text: c.text })),
      caveats: [
        "It is meant for cases where the bank finds the customer was negligent (para 76T refers to 76N). If the bank finds a third-party breach or its own fault, you get zero liability and reversal instead, which is better.",
        "The bank must find your loss bona fide, and you apply on the bank's form (Annex II(1)). The bank pays within 5 calendar days of that application.",
        "If money is recovered later, the compensation is recalculated on the net loss.",
      ],
      ref: "76T, 76U, Annex II(1)",
    };
    if (i.amountInr > 50000) compensation.caveats.push("Your loss is above Rs 50,000, so the small-value compensation does not apply. The zero-liability rules above still can.");
    // Action list.
    const urg = windowOpen ? "now" : "soon";
    actions.push({ order: 1, title: "Call 1930 or file at cybercrime.gov.in", detail: "Report the fraud with the transaction ID, date, amount and the scammer's account or UPI ID. This is the step that lets banks try to hold the money, and it is required for the compensation above.", urgency: urg, ref: "76G, 76J, 76T(1)(b)" });
    actions.push({ order: 2, title: "Report to your bank through its 24x7 channel", detail: "Say the transaction was fraudulent, ask it to block further debits and to give you the complaint number, date and time. Loss after you report is the bank's, not yours.", urgency: urg, ref: "76G, 76I, 76J, 76O" });
    if (i.accountKind && i.accountKind.startsWith("credit_card")) actions.push({ order: 3, title: "Ask for the credit card shadow reversal", detail: "The bank must give a provisional credit within 5 calendar days of your report.", urgency: "soon", ref: "76R" });
    actions.push({ order: actions.length + 1, title: "Keep the evidence", detail: "Screenshots of the messages, call logs, the UPI app history, the bank SMS alerts, and your complaint numbers.", urgency: "today", ref: "76I, 76K" });
    if (compensation.applies) actions.push({ order: actions.length + 1, title: "Ask the bank for the small-value compensation form", detail: "If the bank is satisfied the complaint is genuine it must give you the application form (Annex II(1)). It needs your 1930 or portal complaint number.", urgency: "soon", ref: "76T(4), Annex II(1)" });
    actions.push({ order: actions.length + 1, title: "Report the scammer's number, if it was a call, SMS or WhatsApp", detail: "Sanchar Saathi 'Chakshu' (sancharsaathi.gov.in) takes reports of suspected fraud communication. Check the official site for the current steps.", urgency: "later", ref: "secondary source, check official site" });
    assumptions.push("Day counting: the transaction day is day 0 and the 5 calendar days run from the date of the transaction (76M, 76T). The text does not say more, so do not wait for the last day.");
  } else if (i.bankType !== "commercial") {
    scope = { inScope: false, note: "The 2025 directions apply to commercial banks other than small finance banks, payments banks, regional rural banks and local area banks (RBI/2025-26/170). Your bank type has its own directions, which this tool has not read. Ask your bank for its customer protection policy, and report to your bank and 1930 now." };
    verdict = { headline: "These RBI rules may not cover your bank, so no dates or amounts are worked out.", classification: "old_rules", detail: "The 2025 directions apply to commercial banks other than small finance banks, payments banks, regional rural banks and local area banks (RBI/2025-26/170). Your bank type has its own directions, which this tool has not read. Ask your bank for its customer protection policy, and report to your bank and 1930 now.", likelyLiabilityInr: null, workingDaysUsed: null, windowOpen: null };
    actions.push({ order: 1, title: "Report to your bank now through its 24x7 channel", detail: "Get the complaint number.", urgency: "now", ref: "check your bank's policy" });
    actions.push({ order: 2, title: "Call 1930 or file at cybercrime.gov.in", detail: "Banks are told to advise customers to do this at the earliest. It also helps trace and hold the money.", urgency: "now", ref: "secondary source, check official site" });
    actions.push({ order: 3, title: "Keep the evidence", detail: "Messages, call logs, UPI history, bank alerts and complaint numbers.", urgency: "today", ref: "evidence" });
  } else {
    // Old rules: RBI/2025-26/170 paras 67-73.
    const alertDay = i.alertReceivedOn ? parseDate(i.alertReceivedOn) : txn;
    if (!i.alertReceivedOn) assumptions.push("You did not give the day you received the bank's message about the transaction, so the day of the transaction is used. The old rules count from the day you received the bank's communication (para 67, 71).");
    assumptions.push("Working days follow your home branch. We assume Monday to Saturday except Sundays and the 2nd and 4th Saturdays, with no local holidays, so treat these dates as estimates.");
    const z3 = nthWorkingDayAfter(alertDay, 3), z7 = nthWorkingDayAfter(alertDay, 7);
    deadlines.push(deadline("zero_liability_window", "Zero-liability reporting window ends (third-party breach)", z3, today, "Within 3 working days of receiving the bank's communication, not counting that day.", "67(2), 71"));
    deadlines.push(deadline("limited_liability_window", "Limited-liability window ends (third-party breach)", z7, today, "4 to 7 working days: you pay the lower of the transaction value and the cap for your account type. After 7, the bank's board-approved policy applies.", "68(2), 69, 70"));
    const complaintDate = reportedBank ?? today;
    deadlines.push(deadline("shadow_reversal", reportedBank ? "Bank's shadow reversal due by" : "Shadow reversal, if you report today, by", nthWorkingDayAfter(complaintDate, 10), today, "Within 10 working days of your notification, value-dated to the transaction date.", "72"));
    deadlines.push(deadline("bank_resolution", reportedBank ? "Bank must resolve by" : "Bank must resolve, if you report today, by", addDays(complaintDate, 90), today, "At most 90 days from the complaint. If it cannot decide in 90 days, the compensation under 67 to 72 must be paid.", "73"));
    const caps = { savings: 5000, ppi: 10000, current_msme: 10000, current_individual_small: 10000, credit_card_upto_5l: 10000, current_other: 25000, credit_card_above_5l: 25000 };
    const capInr = caps[i.accountKind || "savings"];
    if (!i.accountKind) assumptions.push("Account type not given, so a savings account (cap Rs 5,000 in the 4 to 7 day window) is assumed. The cap is Rs 10,000 or Rs 25,000 for other account types (Table 1).");
    const reportedOn = reportedBank ?? today;
    const wdUsed = workingDaysBetween(alertDay, reportedOn);
    let liability, tier;
    if (i.scenario === "bank_fault") { liability = 0; tier = "Bank fault: zero liability whether or not you report (67(1))."; }
    else if (i.scenario === "unsure") { liability = null; tier = "Not sure how it happened: under the old rules it depends on who was at fault. The bank decides. Report now."; }
    else if (i.scenario === "stolen_credentials") {
      if (wdUsed <= 3) { liability = 0; tier = "Third-party breach reported within 3 working days: zero liability (67(2))."; }
      else if (wdUsed <= 7) { liability = Math.min(i.amountInr, capInr); tier = `Third-party breach reported in 4 to 7 working days: you pay the lower of the amount and Rs ${capInr.toLocaleString("en-IN")} (68(2), Table 1).`; }
      else { liability = null; tier = "Reported after 7 working days: the bank's board-approved policy decides (69)."; }
      warnings.push("If the bank finds you shared a PIN, OTP or password, that is customer negligence: you bear the whole loss until you report, and the bank bears loss after your report (68(1)).");
    } else { liability = null; tier = "The old rules (paragraphs 64 to 76) do not say how to treat a payment you approved under pressure or made willingly. The bank decides. Report now."; }
    verdict = { headline: tier, classification: "old_rules", detail: i.scenario === "unsure" ? "These are the rules for transactions before 1 January 2027, and the small-value compensation scheme does not exist for them. If the bank finds a third-party breach, how soon you report changes what you may have to pay (67(2), 68(2)). If it finds you shared a PIN or OTP, you bear the loss until you report (68(1))." : !i.alertReceivedOn && i.scenario === "stolen_credentials" ? "These are the rules for transactions before 1 January 2027. You did not give the day the bank's message came, so this assumes it came on the day you paid. The small-value compensation scheme does not exist for them." : "These are the rules for transactions before 1 January 2027. The small-value compensation scheme does not exist for them.", likelyLiabilityInr: liability, workingDaysUsed: wdUsed, windowOpen: today <= z7 };
    if (fmt(today) >= NEW_REGIME_START) warnings.push("Today is after 1 January 2027, but a transaction before that date stays under the old rules.");
    actions.push({ order: 1, title: "Report to your bank now through its 24x7 channel", detail: "Get the complaint number. Loss after you report is the bank's.", urgency: "now", ref: "66, 68(1)" });
    actions.push({ order: 2, title: "Call 1930 or file at cybercrime.gov.in", detail: "Banks are told to advise customers to do this at the earliest. It also helps trace and hold the money.", urgency: "now", ref: "secondary source, check official site" });
    actions.push({ order: 3, title: "Keep the evidence", detail: "Messages, call logs, UPI history, bank alerts and complaint numbers.", urgency: "today", ref: "66" });
  }
  if (!scope.inScope) warnings.push(scope.note);
  return {
    ok: true, engineVersion: ENGINE_VERSION, regime: { id: regimeId, source: regimeId === "new_2027" ? SOURCES.new : SOURCES.old },
    today: label(today), transaction: label(txn), scope, verdict, deadlines, compensation, actions, assumptions, warnings, disclaimer: DISCLAIMER,
  };
}

export function rulesSummary() {
  return {
    engineVersion: ENGINE_VERSION, sources: SOURCES, newRegimeStart: NEW_REGIME_START,
    newRules: [
      { ref: "4(15A)", text: "A fraudulent electronic banking transaction includes one the customer approved under coercion or duress from a third party." },
      { ref: "76L", text: "Zero liability and reversal if the fraud happened because of the bank's negligence or deficiency, whether or not the customer reports it." },
      { ref: "76M", text: "Zero liability and reversal for a third-party breach if reported to the bank within 5 calendar days of the transaction. After that, the bank's policy decides." },
      { ref: "76N", text: "If the customer was negligent, the customer bears the loss until reporting, except for compensation under 76T." },
      { ref: "76O", text: "Loss from unauthorised transactions after the customer reports is borne by the bank." },
      { ref: "76Q", text: "The bank must examine the complaint and respond within its policy time, at most 45 calendar days (60 for cross-border)." },
      { ref: "76R", text: "Credit card: shadow reversal within 5 calendar days of the customer's notification." },
      { ref: "76T", text: "Individuals with a gross loss up to Rs 50,000 in negligence cases get 85% of the net loss or Rs 25,000, whichever is less, once in a lifetime, if bona fide and reported to the bank and to 1930 or the portal within 5 calendar days. The bank pays within 5 calendar days of the application." },
      { ref: "76U", text: "The compensation covers losses within one year from the effective date." },
    ],
    oldRules: [
      { ref: "67(1)", text: "Zero liability for contributory fraud, negligence or deficiency of the bank, whether or not reported." },
      { ref: "67(2)", text: "Zero liability for a third-party breach reported within 3 working days of receiving the bank's communication." },
      { ref: "68(2), Table 1", text: "Reported in 4 to 7 working days: liability is the lower of the transaction value and Rs 5,000 (savings), Rs 10,000 (PPI and gift cards; MSME current, cash credit or overdraft; individual current, cash credit or overdraft with average balance or limit up to Rs 25 lakh; credit card up to Rs 5 lakh) or Rs 25,000 (other current, cash credit or overdraft; credit card above Rs 5 lakh)." },
      { ref: "69", text: "After 7 working days, the bank's board-approved policy decides." },
      { ref: "68(1)", text: "Customer negligence such as sharing credentials: the customer bears the loss until reporting; the bank bears later loss." },
      { ref: "72, 73", text: "Shadow reversal within 10 working days of notification; complaint resolved within 90 days." },
    ],
    scopeNote: "RBI/2026-27/167 covers commercial banks other than small finance banks, payments banks, regional rural banks and local area banks.",
    disclaimer: DISCLAIMER,
  };
}
