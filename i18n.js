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
    todo: "What to do", money: "Small-value compensation", estimate: "Estimate: Rs {amount}, only if your bank finds you were negligent and the claim is genuine. This is not promised.",
    onlyIf: "Only if you report to your bank and to 1930 in time.", noMoney: "It does not seem to apply.",
    reportNow: "Report to your bank now",
    thirdPartyOnly: "This date is the 3 working day limit. It counts only if the bank finds a third-party breach: someone else's fault, not yours or the bank's.",
    notes: "Please note", again: "Start again", demo: "Test date in use: {date}",
    switchLang: "हिन्दी",
    banner: "Just lost money? Call 1930 and tell your bank now.", helpTitle: "Ask the assistant (needs your AI key)",
    helpIntro: "Chat in English or Hindi. It asks the Rules Desk for dates only after you agree. It cannot file a complaint or contact your bank.",
    helpNote: "Your chat messages go to the LLM provider you choose in the settings below. Do not type OTPs, PINs, passwords or card numbers.", drafts: "Ready-made messages", make: "Make my drafts", copy: "Copy", copied: "Copied",
    private: "These details stay in your browser. They are not sent anywhere.",
    never: "Never type an OTP, PIN, password or full card number.",
    brackets: "Check the words in [brackets] before you use this.",
    fullName: "Your name (optional)", bankName: "Bank name (optional)", accountLast4: "Last 4 digits of the account (optional)",
    transactionId: "Transaction ID (optional)", scammerAccountOrUpi: "Scammer's account or UPI ID (optional)",
    complaintNumber: "Complaint number (optional)", phoneNumber: "Your phone number (optional)", familyName: "Family member's name (optional)",
  },
  hi: {
    lost: "मेरा पैसा जा चुका है", call: "मैं अभी एक डराने वाली कॉल पर हूँ", otp: "किसी ने मेरा OTP माँगा है",
    safeCall: "फ़ोन काट दें। असली पुलिस वीडियो कॉल पर कभी किसी को गिरफ़्तार नहीं करती। पैसे न भेजें। OTP किसी को न बताएँ।",
    safeOtp: "OTP, PIN या पासवर्ड कभी किसी को न बताएँ। कॉल या चैट बंद कर दें।",
    left: "मेरे खाते से पैसा निकल चुका है", back: "पीछे जाएँ",
    date: "आपके खाते से पैसा किस तारीख को निकला", amount: "कितना पैसा गया (रुपये में)", bank: "आपका बैंक", what: "क्या हुआ",
    commercial: "सरकारी या प्राइवेट बैंक (SBI भी)", small_finance: "स्मॉल फ़ाइनेंस बैंक", payments: "पेमेंट्स बैंक",
    regional_rural: "क्षेत्रीय ग्रामीण बैंक", local_area: "लोकल एरिया बैंक", cooperative: "सहकारी (को-ऑपरेटिव) बैंक", unsure: "मुझे पक्का पता नहीं",
    coerced: "मुझे डराकर या दबाव डालकर पैसे भिजवाए गए", stolen_credentials: "किसी और ने मेरा कार्ड, UPI या लॉगिन इस्तेमाल किया",
    bank_fault: "बैंक से गलती हुई", voluntary: "मैंने अपनी मर्ज़ी से पैसे दिए, बाद में पता चला कि धोखा था", next: "आगे बढ़ें",
    consent: "आपकी तारीखें निकालने के लिए मैं सिर्फ़ ये बातें Pehla Ghanta Rules Desk ({desk}) को भेजूँगा। नाम, फ़ोन नंबर या खाता नंबर नहीं भेजा जाएगा।",
    agree: "मैं सहमत हूँ", notNow: "अभी नहीं", wait: "जाँच हो रही है…",
    steps: "अभी 1930 पर कॉल करें। अपने बैंक के 24x7 (हर समय खुले) नंबर या ऐप पर बताएँ। मैसेज और ट्रांज़ैक्शन ID संभालकर रखें।",
    failed: "Rules Desk से संपर्क नहीं हो पाया। {error}", retry: "फिर कोशिश करें",
    days: "{date} ({weekday}) तक। बचे हुए दिन: {days}, इंतज़ार न करें। अभी शिकायत करें।",
    todo: "क्या करना है", money: "छोटी रकम का मुआवज़ा", estimate: "अनुमान: ₹{amount} (सिर्फ़ तब, जब बैंक आपकी लापरवाही माने और दावा सच्चा पाए)। इसका वादा नहीं है।",
    onlyIf: "सिर्फ़ तब, जब आप समय पर अपने बैंक और 1930 दोनों को शिकायत करें।", noMoney: "लगता है कि यह लागू नहीं होता।",
    reportNow: "अभी अपने बैंक को बताएँ",
    thirdPartyOnly: "यह तारीख 3 कामकाजी दिन की सीमा है। यह तभी मायने रखती है जब बैंक माने कि गड़बड़ी किसी तीसरे पक्ष की थी, आपकी या बैंक की नहीं।",
    notes: "ध्यान दें", again: "फिर से शुरू करें", demo: "टेस्ट के लिए यह तारीख मानी जा रही है: {date}",
    switchLang: "English",
    banner: "अभी पैसा गया है? तुरंत 1930 पर कॉल करें और अपने बैंक को बताएँ।", helpTitle: "सहायक से पूछें (आपकी AI key चाहिए)",
    helpIntro: "हिन्दी या अंग्रेज़ी में बात करें। तारीखों के लिए यह Rules Desk से आपकी सहमति के बाद ही पूछता है। यह शिकायत दर्ज नहीं कर सकता और आपके बैंक से संपर्क नहीं कर सकता।",
    helpNote: "आपके चैट संदेश नीचे सेटिंग में चुनी गई AI कंपनी के पास जाते हैं। OTP, PIN, पासवर्ड या कार्ड नंबर न लिखें।", drafts: "तैयार संदेश", make: "मेरे संदेश बनाएँ", copy: "कॉपी करें", copied: "कॉपी हो गया",
    private: "ये जानकारी आपके ब्राउज़र में ही रहती है। इसे कहीं भेजा नहीं जाता।",
    never: "OTP, PIN, पासवर्ड या कार्ड का पूरा नंबर कभी न लिखें।",
    brackets: "इस्तेमाल करने से पहले [ब्रैकेट] में लिखे शब्द जाँच लें।",
    fullName: "आपका नाम (ज़रूरी नहीं)", bankName: "बैंक का नाम (ज़रूरी नहीं)", accountLast4: "खाते के आखिरी 4 अंक (ज़रूरी नहीं)",
    transactionId: "ट्रांज़ैक्शन ID (ज़रूरी नहीं)", scammerAccountOrUpi: "ठग का खाता या UPI ID (ज़रूरी नहीं)",
    complaintNumber: "शिकायत नंबर (ज़रूरी नहीं)", phoneNumber: "आपका फ़ोन नंबर (ज़रूरी नहीं)", familyName: "परिवार के सदस्य का नाम (ज़रूरी नहीं)",
  },
};

// Keys whose Hindi no native speaker has checked. After a check, add the key to HI_CHECKED.
const HI_CHECKED = [];
export const HI_REVIEW_NEEDED = Object.keys(STRINGS.hi).filter((key) => !HI_CHECKED.includes(key));

export function t(lang, key, vars = {}) {
  const text = STRINGS[lang]?.[key] ?? STRINGS.en[key] ?? key;
  return text.replace(/\{(\w+)\}/g, (all, name) => vars[name] ?? all);
}
