// How Rules Desk text is shown in each language.
import { DESK_HI } from "./desk-hi.js";

/** Hindi for a fixed Desk sentence; anything else stays as the Desk sent it. */
export function deskText(lang, text) {
  return lang === "hi" ? DESK_HI[text] ?? text : text;
}

export function actionText(lang, { title, detail }) {
  return `${deskText(lang, title)}${lang === "hi" ? "। " : ". "}${deskText(lang, detail)}`;
}
