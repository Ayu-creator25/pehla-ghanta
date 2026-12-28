// Every word the Helper shows. `hi` is for task W3; missing keys fall back to English.
export const STRINGS = {
  en: {
    lost: "I already lost money", call: "I'm on a scary call right now", otp: "Someone asked for my OTP",
    safeCall: "Hang up. Real police never arrest anyone on a video call. Do not send money. Do not share an OTP.",
    safeOtp: "Never share an OTP, PIN or password with anyone. End the call or chat.",
    left: "Money has already left my account", back: "Back",
    date: "Date the money left your account", amount: "Amount lost, in rupees", bank: "Your bank", what: "What happened",
    commercial: "Public or private bank (including SBI)", small_finance: "Small finance bank", payments: "Payments bank",
    regional_rural: "Regional rural bank", local_area: "Local area bank", cooperative: "Co-operative bank", unsure: "I am not sure",
    coerced: "I was scared or pressured into paying", stolen_credentials: "Someone used my card, UPI or login",
    bank_fault: "The bank made a mistake", voluntary: "I paid willingly, then found it was fake", next: "Next",
    consent: "To work out your dates I will send only these to the Pehla Ghanta Rules Desk ({desk}). No name, phone or account number.",
    agree: "Agree", notNow: "Not now", wait: "Checking…",
    steps: "Call 1930 now. Tell your bank through its 24x7 channel. Keep messages and transaction IDs.",
    failed: "Could not reach the Rules Desk. {error}", retry: "Try again",
    days: "{date} ({weekday}). Days left: {days}. Do not wait: report now.",
    todo: "What to do", money: "Small-value compensation", estimate: "Estimate: Rs {amount}. This is not promised. Your bank decides.",
    onlyIf: "Only if you report to your bank and to 1930 in time.", noMoney: "It does not seem to apply.",
    notes: "Please note", again: "Start again", demo: "Test date in use: {date}",
    switchLang: "हिन्दी", drafts: "Ready-made messages", make: "Make my drafts", copy: "Copy", copied: "Copied",
    private: "These details stay in your browser. They are not sent anywhere.",
    never: "Never type an OTP, PIN, password or full card number.",
    brackets: "Check the words in [brackets] before you use this.",
    fullName: "Your name (optional)", bankName: "Bank name (optional)", accountLast4: "Last 4 digits of the account (optional)",
    transactionId: "Transaction ID (optional)", scammerAccountOrUpi: "Scammer's account or UPI ID (optional)",
    complaintNumber: "Complaint number (optional)", phoneNumber: "Your phone number (optional)", familyName: "Family member's name (optional)",
  },
  hi: {},
};

export function t(lang, key, vars = {}) {
  const text = STRINGS[lang]?.[key] ?? STRINGS.en[key] ?? key;
  return text.replace(/\{(\w+)\}/g, (all, name) => vars[name] ?? all);
}
