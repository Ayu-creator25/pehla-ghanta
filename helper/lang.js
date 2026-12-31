// How Rules Desk text is shown in each language.
import { DESK_HI } from "./desk-hi.js";
import { t } from "./i18n.js";
import { niceDate } from "./flow.js";

/** Hindi for a fixed Desk sentence; anything else stays as the Desk sent it. */
export function deskText(lang, text) {
  return lang === "hi" ? DESK_HI[text] ?? text : text;
}

export function actionText(lang, { title, detail }) {
  return `${deskText(lang, title)}${lang === "hi" ? "। " : ". "}${deskText(lang, detail)}`;
}

/** What the consent card shows: every value with its question, so "I am not sure" is never unclear. */
export function consentLines(lang, answers) {
  return [["date", answers.txnDate], ["amount", answers.amountInr], ["bank", t(lang, answers.bankType)], ["what", t(lang, answers.scenario)]]
    .map(([key, value]) => `${t(lang, key)}: ${value}`);
}

/** The top card. An old-rules window helps only in a third-party breach, so it must not lead with "zero liability". */
export function dueCard(lang, first) {
  const date = niceDate(first.date, lang), weekday = deskText(lang, first.weekday);
  const due = first.status === "passed" ? `${date} (${weekday}). ${t(lang, "steps")}`
    : t(lang, "days", { date, weekday, days: first.daysLeft });
  if (first.id !== "zero_liability_window") return { title: deskText(lang, first.label), lines: [due] };
  return { title: t(lang, "reportNow"), lines: [due, t(lang, "thirdPartyOnly")] };
}

/** "Please note" lines: each once, and none that repeats the text under the headline. */
export function notes(r) {
  return [...new Set([r.scope.note, ...r.warnings, ...r.assumptions])].filter((x) => x && x !== r.verdict.detail);
}
