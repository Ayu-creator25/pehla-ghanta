// Where to report online banking fraud in India, as data the page and other sites can read.
// "basis" says where each step comes from, so nobody mistakes a summary for the official text:
//   "rbi_text"  - named in the RBI directions we read in full (RBI/2026-27/167).
//   "secondary" - reported by news or law-firm pages we did not check against the official site.
export const REPORTING_STEPS = [
  {
    id: "helpline_1930",
    title: "Call the National Cyber Crime Helpline, 1930",
    when: "As soon as money has left your account. Speed is what lets banks try to hold it.",
    have_ready: ["Date and time of the payment", "Amount", "Transaction ID or UTR from the bank SMS or UPI app", "The scammer's account number or UPI ID", "Your bank and account type"],
    link: "https://cybercrime.gov.in",
    basis: "rbi_text",
    source: "RBI/2026-27/167, paras 76G and 76J: banks must advise customers to report on the National Cyber Crime Reporting Portal or 1930 at the earliest.",
  },
  {
    id: "cybercrime_portal",
    title: "File a complaint at cybercrime.gov.in",
    when: "Right after the call, or instead of it. Keep the acknowledgement or complaint number.",
    have_ready: ["Same details as the call", "Screenshots of messages and call logs"],
    link: "https://cybercrime.gov.in",
    basis: "rbi_text",
    source: "RBI/2026-27/167, para 76G and Annex II(1), which asks for the complaint number from the portal or 1930.",
  },
  {
    id: "bank_24x7",
    title: "Report to your bank through its 24x7 channel",
    when: "At the same time. For the small-value compensation, you must report to the bank AND to 1930 or the portal within 5 calendar days of the transaction.",
    have_ready: ["Transaction details", "A request to block further debits", "Ask for the complaint number, date and time"],
    link: null,
    basis: "rbi_text",
    source: "RBI/2026-27/167, paras 76G (24x7 channels, link on the bank's home page, number in the alert SMS), 76I (complaint number and acknowledgement), 76J (prompt steps to stop further fraud), 76O (loss after reporting is the bank's).",
  },
  {
    id: "compensation_form",
    title: "Ask the bank for the small-value compensation form (Annex II(1))",
    when: "If your loss is Rs 50,000 or less and the bank finds your complaint genuine. The bank must give you the form.",
    have_ready: ["Your 1930 or portal complaint number", "Your account or card number"],
    link: null,
    basis: "rbi_text",
    source: "RBI/2026-27/167, para 76T(4) and Annex II(1). The bank pays within 5 calendar days of receiving the application (76T(5)).",
  },
  {
    id: "chakshu",
    title: "Report the scammer's call, SMS or WhatsApp number (Sanchar Saathi Chakshu)",
    when: "For the number that contacted you. It is separate from reporting the lost money.",
    have_ready: ["The number or message", "A screenshot"],
    link: "https://sancharsaathi.gov.in/sfc",
    basis: "secondary",
    source: "Reported on news and law-firm pages. Check the official Sanchar Saathi site for the current steps before relying on this.",
  },
  {
    id: "rbi_complaint",
    title: "If your bank does not answer in time, complain to the RBI",
    when: "After the bank's deadline passes (45 calendar days under the new rules) or if you disagree with its decision.",
    have_ready: ["Your complaint number and dates", "The bank's reply, if any"],
    link: "https://cms.rbi.org.in",
    basis: "secondary",
    source: "The route is reported on secondary pages. Check the official RBI site for the current scheme and steps.",
  },
];

export function reportingSteps() {
  return {
    steps: REPORTING_STEPS,
    note: "Steps marked basis rbi_text are named in the RBI directions we read. Steps marked secondary come from other pages: check the official site before relying on them.",
    helpline: "1930",
  };
}
