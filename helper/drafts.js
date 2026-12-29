// Ready-made messages built from the Rules Desk's answer.
// Pure code: no network, no storage, no clock, no AI. Output is plain text, never HTML.

/** Placeholders and sentences. `{name}` is filled in by fill(). */
const TEXT = {
  en: {
    ph: {
      fullName: "[your name]", bankName: "[bank name]", accountLast4: "[last 4 digits of account]",
      transactionId: "[transaction ID]", scammerAccountOrUpi: "[scammer's account or UPI ID]",
      complaintNumber: "[complaint number]", phoneNumber: "[your phone number]", familyName: "[family member's name]",
      date: "[date of payment]", time: "[time of payment]", amount: "[amount]", what: "[what happened, in one line]",
    },
    rs: "Rs {n}",
    titles: {
      callScript: "What to say on the 1930 call", bankComplaint: "Complaint to your bank",
      familyMessage: "Message for your family", compensationApplication: "Details for the compensation form",
      checklist: "Your checklist",
    },
    how: {
      fraudulent_ebt_coercion: "I was scared or pressured into sending the money.",
      unclear_voluntary: "I paid willingly, and later found it was fake.",
      stolen_credentials: "Someone used my card, UPI or login without my approval.",
      bank_fault: "I believe this happened because of a mistake by the bank.",
    },
    netLoss: "Money lost (after any money got back): {amount}",
    amount: "Amount: {amount}",
    call: [
      "Hello, I want to report an online money fraud.",
      "My name is {fullName}. My phone number is {phoneNumber}.",
      "Date of payment: {date}. Time: {time}.",
      "{amountLine}.",
      "What happened: {how}",
      "My bank is {bankName}. Account ending {accountLast4}.",
      "Transaction ID: {transactionId}.",
      "The money went to: {scammerAccountOrUpi}.",
      "Please record my complaint and tell me the complaint number.",
    ],
    complaint: {
      head: "To: The Branch Manager / Fraud Desk, {bankName}\nSubject: Fraud complaint about a payment on {date}",
      intro: "Dear Sir or Madam,\nI am reporting a fraud payment from my account or card ending {accountLast4}.",
      facts: "Date: {date}\nTime: {time}\n{amountLine}\nTransaction ID: {transactionId}\nPaid to: {scammerAccountOrUpi}\nWhat happened: {how}\nComplaint number from 1930 or cybercrime.gov.in, if any: {complaintNumber}",
      ask: "Please:",
      number: "Register this complaint and give me the complaint number, date and time.",
      block: "Block any further debits that I did not approve, and secure my account.",
      card: "Give the credit card shadow reversal (a temporary credit) within 5 calendar days of this report (paragraph 76R).",
      shadow: "If the rules apply to my case, give the shadow reversal, a temporary credit (paragraph {ref}).",
      reply: "Tell me in writing how you classify this case, and why.",
      rules: "RBI rules: {id}, paragraphs {refs}.",
      end: "Yours faithfully,\n{fullName}\nPhone: {phoneNumber}",
    },
    family: "{familyName}, I may have lost money in a fraud on {date}. Please stay calm. Do not send any more money to anyone who calls or messages about this. Never share an OTP, PIN or password. Real police never arrest anyone on a video call. If a call scares you, hang up and call 1930. - {fullName}",
    comp: {
      note: "This is NOT the bank's form. Ask your bank for its Annex II(1) form and use these details to fill it.",
      head: "To: {bankName}\nSubject: Small-value compensation for a fraud payment on {date}",
      facts: "Name: {fullName}\nPhone: {phoneNumber}\nAccount ending: {accountLast4}\nTransaction ID: {transactionId}\nDate of payment: {date}\nAmount of payment: {gross}\nMoney got back: [amount got back, or 0]\nNet loss: {net}\nComplaint number from 1930 or cybercrime.gov.in: {complaintNumber} [check this is not the bank's number]\nDate reported to bank: [date]\nDate reported to 1930 or cybercrime.gov.in: [date]",
      ask: "Please consider my case for compensation under paragraph 76T. A rules-based estimate is {estimate}. I understand that the bank decides if my claim is genuine and qualifies, and that the amount follows RBI's formula.",
      condition: "[Send this only if you reported to your bank AND to 1930 or cybercrime.gov.in by {deadline}.]",
      declare: "The bank's form asks you to declare (read its exact words before you sign):\n1. I have not taken this compensation before, from any bank.\n2. If my claim is found false or repeated, I must return the compensation.\n3. If money is later recovered into my account, the bank may take back what I received above the amount I lost.",
      end: "The bank's form also asks for your branch, full account or card number, the date and amount of the bank's advice, your customer ID, address and signature. Write these only on the bank's form.",
    },
    list: {
      reportBy: "Report by {date} ({weekday}). Do not wait for the last day.",
      passed: "The {date} reporting date has passed. Still report now.",
      deadlines: {
        zero_liability_window: "Last day to report and pay nothing (if neither you nor the bank was at fault)",
        limited_liability_window: "Last day to report and pay only a limited amount (same case)",
        shadow_reversal: "Bank's temporary credit is due by",
        card_shadow_reversal: "Credit card temporary credit is due by",
        bank_resolution: "Bank must answer by",
      },
      ifToday: " (if you report today)",
      hasPassed: " (this date has passed)",
      outOfScope: "Your type of bank has its own rules, which this tool has not read. Ask your bank for its policy.",
      money: "Possible compensation: {estimate}. Only if the bank finds you were negligent and the claim is genuine.",
      onlyIf: "It holds only if you report to your bank AND to 1930 in time.",
      official: " (check the official site)",
      actions: {},
    },
  },

  hi: {
    ph: {
      fullName: "[आपका नाम]", bankName: "[बैंक का नाम]", accountLast4: "[खाते के आख़िरी 4 अंक]",
      transactionId: "[ट्रांज़ैक्शन ID]", scammerAccountOrUpi: "[ठग का खाता या UPI ID]",
      complaintNumber: "[शिकायत नंबर]", phoneNumber: "[आपका फ़ोन नंबर]", familyName: "[घर वाले का नाम]",
      date: "[भुगतान की तारीख]", time: "[भुगतान का समय]", amount: "[रकम]", what: "[क्या हुआ, एक लाइन में]",
    },
    rs: "{n} रुपये",
    titles: {
      callScript: "1930 पर कॉल में क्या बोलें", bankComplaint: "बैंक को शिकायत",
      familyMessage: "घर वालों के लिए संदेश", compensationApplication: "मुआवज़े के फ़ॉर्म के लिए जानकारी",
      checklist: "आपकी सूची",
    },
    how: {
      fraudulent_ebt_coercion: "मुझे डराकर या दबाव डालकर पैसे भिजवाए गए।",
      unclear_voluntary: "मैंने अपनी मर्ज़ी से पैसे दिए, बाद में पता चला कि यह धोखा था।",
      stolen_credentials: "मेरी मंज़ूरी के बिना किसी ने मेरा कार्ड, UPI या लॉगिन इस्तेमाल किया।",
      bank_fault: "मुझे लगता है कि यह बैंक की गलती से हुआ।",
    },
    netLoss: "गया पैसा (वापस मिला पैसा घटाकर): {amount}",
    amount: "रकम: {amount}",
    call: [
      "नमस्ते, मुझे ऑनलाइन पैसे की धोखाधड़ी की शिकायत करनी है।",
      "मेरा नाम {fullName} है। मेरा फ़ोन नंबर {phoneNumber} है।",
      "भुगतान की तारीख: {date}, समय: {time}।",
      "{amountLine}।",
      "क्या हुआ: {how}",
      "मेरा बैंक {bankName} है। खाते के आख़िरी अंक {accountLast4}।",
      "ट्रांज़ैक्शन ID: {transactionId}।",
      "पैसा यहाँ गया: {scammerAccountOrUpi}।",
      "कृपया मेरी शिकायत दर्ज करें और शिकायत नंबर बताएँ।",
    ],
    complaint: {
      head: "सेवा में: शाखा प्रबंधक / फ्रॉड डेस्क, {bankName}\nविषय: {date} के भुगतान में धोखाधड़ी की शिकायत",
      intro: "महोदय / महोदया,\nमैं अपने खाते या कार्ड (आख़िरी अंक {accountLast4}) से हुए धोखाधड़ी वाले भुगतान की शिकायत कर रहा/रही हूँ।",
      facts: "तारीख: {date}\nसमय: {time}\n{amountLine}\nट्रांज़ैक्शन ID: {transactionId}\nपैसा किसे गया: {scammerAccountOrUpi}\nक्या हुआ: {how}\n1930 या cybercrime.gov.in का शिकायत नंबर (अगर है): {complaintNumber}",
      ask: "कृपया:",
      number: "मेरी शिकायत दर्ज करें और शिकायत नंबर, तारीख और समय दें।",
      block: "मेरी मंज़ूरी के बिना आगे कोई पैसा न कटने दें और मेरा खाता सुरक्षित करें।",
      card: "इस शिकायत के 5 दिन के अंदर क्रेडिट कार्ड में अस्थायी रूप से रकम वापस डालें (shadow reversal, पैरा 76R)।",
      shadow: "अगर नियम मेरे मामले पर लागू होते हैं, तो अस्थायी रूप से रकम वापस डालें (shadow reversal, पैरा {ref})।",
      reply: "मुझे लिखकर बताएँ कि आपने इस मामले को किस श्रेणी में रखा है, और क्यों।",
      rules: "RBI के नियम: {id}, पैरा {refs}।",
      end: "भवदीय,\n{fullName}\nफ़ोन: {phoneNumber}",
    },
    family: "{familyName}, {date} को शायद धोखाधड़ी में मेरे पैसे चले गए हैं। घबराइए नहीं। इस बारे में कोई कॉल या मैसेज करे तो और पैसे न भेजें। OTP, PIN या पासवर्ड किसी को न बताएँ। असली पुलिस वीडियो कॉल पर कभी गिरफ़्तार नहीं करती। कोई कॉल डराए तो फ़ोन काटें और 1930 पर कॉल करें। - {fullName}",
    comp: {
      note: "बैंक अपना फ़ॉर्म (Annex II(1)) देता है। ये बातें उसमें भरें।",
      head: "सेवा में: {bankName}\nविषय: {date} के धोखाधड़ी वाले भुगतान के लिए छोटी रकम का मुआवज़ा",
      facts: "नाम: {fullName}\nफ़ोन: {phoneNumber}\nखाते के आख़िरी अंक: {accountLast4}\nट्रांज़ैक्शन ID: {transactionId}\nभुगतान की तारीख: {date}\nभुगतान की रकम: {gross}\nवापस मिला पैसा: [वापस मिली रकम, या 0]\nअसल नुकसान: {net}\n1930 या cybercrime.gov.in का शिकायत नंबर: {complaintNumber} [जाँच लें कि यह बैंक वाला नंबर नहीं है]\nबैंक को बताने की तारीख: [तारीख]\n1930 या cybercrime.gov.in पर बताने की तारीख: [तारीख]",
      ask: "कृपया पैरा 76T के तहत मेरे मामले में मुआवज़े पर विचार करें। नियमों के हिसाब से अनुमान {estimate} है। मैं समझता/समझती हूँ कि दावा सच्चा है और लागू होता है या नहीं, यह बैंक तय करेगा, और रकम RBI के फ़ॉर्मूले से तय होती है।",
      condition: "[इसे तभी भेजें जब आपने {deadline} तक बैंक को और 1930 या cybercrime.gov.in पर, दोनों जगह बताया हो।]",
      declare: "बैंक के फ़ॉर्म में आपको ये बातें माननी होती हैं (दस्तखत से पहले उसके शब्द पढ़ें):\n1. मैंने किसी भी बैंक से यह मुआवज़ा पहले नहीं लिया है।\n2. अगर मेरा दावा झूठा या दोबारा किया हुआ निकला, तो मुझे मुआवज़ा लौटाना होगा।\n3. अगर बाद में पैसा वापस मेरे खाते में आया, तो बैंक मेरे नुकसान से ज़्यादा मिली रकम वापस ले सकता है।",
      end: "बैंक के फ़ॉर्म में शाखा, पूरा खाता या कार्ड नंबर, बैंक की सूचना की तारीख और रकम, ग्राहक ID, पता और दस्तखत भी लगते हैं। ये सिर्फ़ बैंक के फ़ॉर्म पर लिखें।",
    },
    list: {
      reportBy: "{date} तक शिकायत करें। आख़िरी दिन का इंतज़ार न करें।",
      passed: "शिकायत की तारीख {date} निकल चुकी है। फिर भी अभी शिकायत करें।",
      deadlines: {
        zero_liability_window: "बताने का आख़िरी दिन, ताकि आपको कुछ न भरना पड़े (अगर गलती आपकी या बैंक की न हो)",
        limited_liability_window: "बताने का आख़िरी दिन, ताकि आपको सिर्फ़ तय सीमा तक भरना पड़े (वही स्थिति)",
        shadow_reversal: "बैंक को अस्थायी रकम वापस डालनी है",
        card_shadow_reversal: "क्रेडिट कार्ड में अस्थायी रकम वापस आनी है",
        bank_resolution: "बैंक को जवाब देना है",
      },
      ifToday: " (अगर आप आज शिकायत करें)",
      hasPassed: " (यह तारीख निकल चुकी है)",
      outOfScope: "आपके बैंक जैसे बैंकों के नियम अलग हैं, जो इस टूल ने नहीं पढ़े। अपने बैंक से उसकी नीति पूछें।",
      money: "मुआवज़ा मिल सकता है: {estimate}। सिर्फ़ तब, जब बैंक आपकी लापरवाही माने और दावा सच्चा पाए।",
      onlyIf: "यह तभी, जब आप बैंक को और 1930 पर, दोनों जगह समय पर बताएँ।",
      official: " (सरकारी वेबसाइट पर जाँचें)",
      actions: {
        call1930: "1930 पर फ़ोन करें या cybercrime.gov.in पर शिकायत करें",
        bank: "बैंक को उसके 24x7 नंबर या तरीके से बताएँ",
        card: "क्रेडिट कार्ड की अस्थायी रकम वापसी माँगें",
        evidence: "सबूत संभालकर रखें: मैसेज, कॉल लॉग, UPI हिस्ट्री, बैंक के अलर्ट",
        form: "बैंक से मुआवज़े का फ़ॉर्म माँगें",
        scammer: "ठग का नंबर Sanchar Saathi (Chakshu) पर बताएँ",
        disclaimer: "यह RBI के नियमों पर आधारित अनुमान है, कानूनी सलाह या सरकारी सेवा नहीं। आपका मामला किस श्रेणी का है, यह बैंक तय करता है। पैसा गया है तो अभी 1930 पर फ़ोन करें।",
      },
    },
  },
};

/** The visitor's own answer (details.scenario) to a `how` sentence. "unsure" has none. */
const SAID = {
  coerced: "fraudulent_ebt_coercion", voluntary: "unclear_voluntary",
  stolen_credentials: "stolen_credentials", bank_fault: "bank_fault",
};

/** Matches engine action titles, so the Hindi checklist keeps the engine's order. */
const ACTION_KEYS = [
  ["call1930", /1930/], ["card", /shadow reversal/i], ["form", /compensation form/i],
  ["evidence", /evidence/i], ["scammer", /scammer/i], ["bank", /your bank/i],
];

const fill = (template, vars) => template.replace(/\{(\w+)\}/g, (all, name) => vars[name] ?? all);

/** True if the text holds a 13 to 19 digit number that passes the card check (Luhn). */
function hasCardNumber(text) {
  return (text.match(/\d(?:[ -]?\d){12,18}/g) ?? []).some((run) => {
    const digits = [...run.replace(/\D/g, "")].reverse().map(Number);
    return digits.reduce((sum, d, i) => sum + (i % 2 ? (d * 2) % 10 + (d > 4 ? 1 : 0) : d), 0) % 10 === 0;
  });
}

/**
 * One line of visitor text, or "" (so a placeholder is shown) if it is empty
 * or looks like it holds a secret.
 */
function clean(value, max = 60) {
  const text = String(value ?? "").replace(/\s+/g, " ").trim();
  if (/\b(otp|pin|cvv|password)\b/i.test(text) || hasCardNumber(text)) return "";
  return text.slice(0, max);
}

/** The visitor's details, cleaned, with a placeholder for anything missing. */
function fields(details, words) {
  const limits = { fullName: 40, familyName: 30 };
  const out = {};
  for (const key of ["fullName", "bankName", "accountLast4", "transactionId", "scammerAccountOrUpi",
    "complaintNumber", "phoneNumber", "familyName"]) {
    out[key] = clean(details[key], limits[key]);
  }
  // Only ever the last 4 digits, even if a full account number was typed.
  const digits = String(details.accountLast4 ?? "").replace(/\D/g, "");
  out.accountLast4 = digits.length >= 4 ? digits.slice(-4) : "";
  for (const key of Object.keys(out)) out[key] ||= words.ph[key];
  return out;
}

/** The checklist: report-by date, the engine's actions in order, other dates, money, disclaimer. */
function checklist(a, words, lang, money) {
  const list = words.list;
  const first = [];
  const dates = [];
  for (const d of a.deadlines) {
    if (d.id === "report_bank_1930") {
      first.push(fill(d.status === "passed" ? list.passed : list.reportBy, d));
    } else if (a.scope.inScope) {
      const label = list.deadlines[d.id] ?? d.label;
      const extra = d.status === "passed" ? list.hasPassed
        : /if you report today/i.test(d.label) ? list.ifToday : "";
      dates.push(`${label}: ${d.date}${extra}`);
    }
  }
  const todo = a.actions.map((action) => {
    const key = ACTION_KEYS.find(([, pattern]) => pattern.test(action.title))?.[0];
    const note = action.ref.startsWith("secondary") ? list.official : "";
    return `${list.actions[key] ?? action.title}${note}`;
  });
  if (!a.scope.inScope) dates.push(list.outOfScope);
  const lines = [...first, ...todo, ...dates];
  const text = lines.map((line) => `[ ] ${line}`);
  if (a.compensation?.applies) {
    text.push("", fill(list.money, { estimate: money(a.compensation.estimateInr) }));
    if (a.compensation.conditionalOnReporting) text.push(list.onlyIf);
  }
  text.push("", lang === "hi" ? list.actions.disclaimer : a.disclaimer);
  return text.join("\n");
}

/** The bank complaint. Paragraph numbers are shown only for banks in scope. */
function complaint(a, words, vars) {
  const c = words.complaint;
  const asks = [c.number, c.block];
  const card = a.deadlines.some((d) => d.id === "card_shadow_reversal")
    || a.actions.some((x) => x.ref === "76R");
  const shadow = a.deadlines.find((d) => d.id === "shadow_reversal");
  if (a.scope.inScope && card) asks.push(c.card);
  if (a.scope.inScope && shadow) asks.push(fill(c.shadow, { ref: shadow.ref }));
  asks.push(c.reply);

  const bankAction = a.actions.find((x) => /^Report to your bank/.test(x.title));
  const parts = [
    fill(c.head, vars), fill(c.intro, vars), fill(c.facts, vars),
    `${c.ask}\n${asks.map((ask, i) => `${i + 1}. ${ask}`).join("\n")}`,
  ];
  if (a.scope.inScope && bankAction) {
    parts.push(fill(c.rules, { id: a.regime.source.id, refs: bankAction.ref }));
  }
  parts.push(fill(c.end, vars));
  return parts.join("\n\n");
}

/** The Annex II(1) details, or null when the Rules Desk says it does not apply. */
function application(a, words, vars, money) {
  const comp = a.compensation;
  if (!comp?.applies) return null;
  const c = words.comp;
  const values = { ...vars, net: money(comp.netLossInr), estimate: money(comp.estimateInr) };
  const parts = [c.note, fill(c.head, values), fill(c.facts, values), fill(c.ask, values)];
  if (comp.conditionalOnReporting) {
    const deadline = a.deadlines.find((d) => d.id === "report_bank_1930")?.date ?? words.ph.date;
    parts.push(fill(c.condition, { deadline }));
  }
  parts.push(c.declare, c.end);
  return parts.join("\n\n");
}

/**
 * Turns a successful assessment into ready-to-use text.
 *
 * :param assessment: assess_case output with ok === true.
 * :param details: Optional visitor details; see WORKSTREAMS.md, W2.
 * :param lang: "en" or "hi". Anything else gives English.
 * :return: {callScript, bankComplaint, familyMessage, compensationApplication, checklist},
 *   each {title, text, reviewNeeded}. compensationApplication is null when it does not apply.
 */
export function buildDrafts({ assessment, details = {}, lang = "en" }) {
  if (assessment?.ok !== true) throw new Error("buildDrafts needs a successful assessment.");
  const code = lang === "hi" ? "hi" : "en";
  const words = TEXT[code];
  const money = (n) => fill(words.rs, { n: Number(n).toLocaleString("en-IN") });
  const net = assessment.compensation?.netLossInr;
  const amount = Number(details?.amountInr);
  const gross = amount > 0 && Number.isFinite(amount) ? money(amount) : null;
  const vars = {
    gross: gross ?? words.ph.amount,
    ...fields(details ?? {}, words),
    date: /\d{4}-\d{2}-\d{2}/.exec(assessment.transaction)?.[0] ?? words.ph.date,
    time: words.ph.time,
    how: words.how[SAID[details?.scenario]] ?? words.how[assessment.verdict.classification] ?? words.ph.what,
    // The assessment has no transaction amount, only the net loss (new rules).
    amountLine: net === undefined
      ? fill(words.amount, { amount: gross ?? fill(words.rs, { n: words.ph.amount }) })
      : fill(words.netLoss, { amount: money(net) }),
  };
  const draft = (key, text) => ({ title: words.titles[key], text, reviewNeeded: code === "hi" });
  const comp = application(assessment, words, vars, money);

  return {
    callScript: draft("callScript", words.call.map((line) => fill(line, vars)).join("\n")),
    bankComplaint: draft("bankComplaint", complaint(assessment, words, vars)),
    familyMessage: draft("familyMessage", fill(words.family, vars)),
    compensationApplication: comp && draft("compensationApplication", comp),
    checklist: draft("checklist", checklist(assessment, words, code, money)),
  };
}
