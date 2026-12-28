// Hindi for the FIXED sentences the Rules Desk sends (rules/fraud-rules.js). Look up DESK_HI[text] ?? text.
// Sentences with changing parts are not here, so they stay English. No native speaker has checked any of these.
export const DESK_HI = {
  // Weekdays
  "Sunday": "रविवार", "Monday": "सोमवार", "Tuesday": "मंगलवार", "Wednesday": "बुधवार",
  "Thursday": "गुरुवार", "Friday": "शुक्रवार", "Saturday": "शनिवार",

  // Refusals
  "Give the date the money left your account as YYYY-MM-DD.": "खाते से पैसा निकलने की तारीख YYYY-MM-DD में दें।",
  "Give today's date as YYYY-MM-DD.": "आज की तारीख YYYY-MM-DD में दें।",
  "The transaction date is in the future.": "लेन-देन की तारीख आने वाले समय की है।",
  "This tool covers recent cases (up to one year back). Ask your bank about older ones.": "यह टूल सिर्फ़ हाल के मामलों के लिए है (एक साल पहले तक)। उससे पुराने मामलों के बारे में अपने बैंक से पूछें।",
  "Give the amount lost in rupees as a positive number.": "गई हुई रकम रुपये में लिखें, जो शून्य से ज़्यादा हो।",
  "recoveredInr must be between 0 and the amount lost.": "वापस मिली रकम 0 और गई हुई रकम के बीच होनी चाहिए।",

  // Scope and disclaimer
  "The June 2026 directions you are reading here apply to commercial banks other than small finance banks, payments banks, regional rural banks and local area banks (RBI/2026-27/167). Your bank type has its own directions, which this tool has not read. Ask your bank for its customer protection policy. The advice to report within 5 days to the bank and to 1930 is still the safe thing to do.": "जून 2026 के ये निर्देश कमर्शियल बैंकों पर लागू होते हैं, लेकिन स्मॉल फ़ाइनेंस बैंक, पेमेंट्स बैंक, क्षेत्रीय ग्रामीण बैंक और लोकल एरिया बैंक पर नहीं (RBI/2026-27/167)। आपके तरह के बैंक के अपने निर्देश हैं, जिन्हें इस टूल ने नहीं पढ़ा है। अपने बैंक से उसकी ग्राहक सुरक्षा नीति (customer protection policy) माँगें। फिर भी सुरक्षित यही है कि 5 दिन के अंदर बैंक और 1930 को शिकायत करें।",
  "This is a rules-based estimate from public RBI text, not legal advice and not a government service. Your bank decides how your case is classified. If you lost money, call 1930 now.": "यह RBI के सार्वजनिक नियमों से निकाला गया अनुमान है। यह कानूनी सलाह नहीं है और सरकारी सेवा भी नहीं है। आपका मामला किस तरह का माना जाएगा, यह आपका बैंक तय करता है। अगर आपका पैसा गया है, तो अभी 1930 पर कॉल करें।",

  // Deadline names and how they are counted
  "Report to your bank AND to 1930 / cybercrime.gov.in": "अपने बैंक को और 1930 / cybercrime.gov.in को, दोनों को शिकायत करें",
  "5 calendar days from the date of the transaction. Count the transaction day as day 0 and do not wait for the last day.": "लेन-देन की तारीख से 5 कैलेंडर दिन। लेन-देन वाले दिन को दिन 0 गिनें और आखिरी दिन का इंतज़ार न करें।",
  "Bank must answer your complaint by": "बैंक को आपकी शिकायत का जवाब इस तारीख तक देना होगा",
  "Bank must answer, if you report today, by": "अगर आप आज शिकायत करें, तो बैंक को इस तारीख तक जवाब देना होगा",
  "At most 45 calendar days from the day the bank receives your complaint (domestic transaction).": "बैंक को शिकायत मिलने के दिन से ज़्यादा से ज़्यादा 45 कैलेंडर दिन (भारत के अंदर का लेन-देन)।",
  "Credit card shadow reversal due by": "क्रेडिट कार्ड की अस्थायी वापसी (shadow reversal) इस तारीख तक होनी चाहिए",
  "Credit card shadow reversal, if you report today, by": "अगर आप आज शिकायत करें, तो क्रेडिट कार्ड की अस्थायी वापसी (shadow reversal) इस तारीख तक होनी चाहिए",
  "Within 5 calendar days of your notification, equal to the amount of the fraud.": "आपके बताने के 5 कैलेंडर दिन के अंदर, धोखाधड़ी की रकम के बराबर।",
  "Zero-liability reporting window ends (third-party breach)": "कोई नुकसान न भरने (zero liability) के लिए शिकायत का समय खत्म (जब गलती किसी तीसरे पक्ष की हो)",
  "Within 3 working days of receiving the bank's communication, not counting that day.": "बैंक का मैसेज मिलने के 3 कामकाजी दिनों के अंदर। मैसेज वाला दिन नहीं गिना जाता।",
  "Limited-liability window ends": "सीमित नुकसान (limited liability) वाला समय खत्म",
  "4 to 7 working days: you pay the lower of the transaction value and the cap for your account type. After 7, the bank's board-approved policy applies.": "4 से 7 कामकाजी दिन: लेन-देन की रकम और आपके खाते की तय सीमा में से जो कम हो, वह आपको भरना होता है। 7 दिन के बाद बैंक के बोर्ड की मंज़ूर नीति लागू होती है।",
  "Bank's shadow reversal due by": "बैंक की अस्थायी वापसी (shadow reversal) इस तारीख तक होनी चाहिए",
  "Shadow reversal, if you report today, by": "अगर आप आज शिकायत करें, तो अस्थायी वापसी (shadow reversal) इस तारीख तक होनी चाहिए",
  "Within 10 working days of your notification, value-dated to the transaction date.": "आपके बताने के 10 कामकाजी दिनों के अंदर, और खाते में इस रकम पर लेन-देन की तारीख (value date) लगती है।",
  "Bank must resolve by": "बैंक को मामला इस तारीख तक निपटाना होगा",
  "Bank must resolve, if you report today, by": "अगर आप आज शिकायत करें, तो बैंक को मामला इस तारीख तक निपटाना होगा",
  "At most 90 days from the complaint. If it cannot decide in 90 days, the compensation under 67 to 72 must be paid.": "शिकायत से ज़्यादा से ज़्यादा 90 दिन। अगर बैंक 90 दिन में फ़ैसला न कर पाए, तो पैरा 67 से 72 के तहत मुआवज़ा देना होता है।",

  // Verdicts, new rules
  "Counts as a fraudulent transaction under the new rules, even though you approved it.": "नए नियमों में इसे धोखाधड़ी वाला लेन-देन माना जाता है, भले ही आपने खुद मंज़ूरी दी हो।",
  "The new definition covers a payment the customer made after approval was obtained under coercion or duress from a third party (para 4(15A)). The bank must examine and classify the complaint, and the burden of proving your liability is on the bank (76K). Whether it is treated as your negligence or not is the bank's call, so keep every detail and message.": "नई परिभाषा में वह भुगतान भी आता है जिसकी मंज़ूरी किसी तीसरे व्यक्ति ने डरा-धमकाकर या दबाव डालकर ली हो (पैरा 4(15A))। बैंक को शिकायत की जाँच करके तय करना होता है कि मामला किस तरह का है, और आपकी ज़िम्मेदारी साबित करना बैंक का काम है (76K)। इसे आपकी लापरवाही माना जाए या नहीं, यह बैंक तय करता है, इसलिए हर जानकारी और मैसेज संभालकर रखें।",
  "Counts as a fraudulent transaction: someone used credentials obtained from you by fraud.": "इसे धोखाधड़ी वाला लेन-देन माना जाता है: किसी ने आपसे धोखे से ली गई लॉगिन जानकारी इस्तेमाल की।",
  "If the bank or a third party in the system is at fault, you get zero liability and reversal when you report within 5 calendar days (76L, 76M). If the bank finds you were negligent, for example by sharing an OTP or PIN, you bear the loss up to the point you report it, except for the small-value compensation below (76N, 76T).": "अगर गलती बैंक की या सिस्टम के किसी तीसरे पक्ष की है, तो 5 कैलेंडर दिन के अंदर शिकायत करने पर आपको कोई नुकसान नहीं भरना होता और पैसा वापस खाते में डाला जाता है (76L, 76M)। अगर बैंक को लगे कि आपकी लापरवाही थी, जैसे OTP या PIN बताना, तो शिकायत करने तक का नुकसान आपका होता है। इसमें नीचे बताया छोटी रकम का मुआवज़ा अलग है (76N, 76T)।",
  "If the loss came from the bank's own fault, you owe nothing, whether or not you report it.": "अगर नुकसान बैंक की अपनी गलती से हुआ है, तो आपको कुछ नहीं भरना होता, चाहे आपने शिकायत की हो या नहीं।",
  "Zero liability and reversal apply to bank negligence or deficiency irrespective of reporting (76L). Bank negligence includes missing mandatory alerts, not acting on your report, no 24x7 reporting channel, or system or internal fraud (para 4(20B)). Still report quickly: the bank has to prove its position.": "बैंक की लापरवाही या सेवा में कमी होने पर, शिकायत हुई हो या नहीं, आपको कोई नुकसान नहीं भरना होता और पैसा वापस खाते में डाला जाता है (76L)। बैंक की लापरवाही में ये आते हैं: ज़रूरी अलर्ट न भेजना, आपकी शिकायत पर काम न करना, 24x7 शिकायत का तरीका न होना, या सिस्टम की या बैंक के अंदर की धोखाधड़ी (पैरा 4(20B))। फिर भी जल्दी शिकायत करें: अपनी बात साबित करना बैंक का काम है।",
  "Unclear: a payment you made willingly may not be covered.": "साफ़ नहीं है: अपनी मर्ज़ी से किया गया भुगतान शायद इन नियमों में न आए।",
  "The new rules name unauthorised transactions and payments approved under coercion or duress. A payment you chose to make without pressure, such as a fake investment or job fee, is not named. The bank decides. Report to 1930 anyway: speed is what helps freeze the money.": "नए नियमों में बिना आपकी मंज़ूरी वाले लेन-देन और डर या दबाव में मंज़ूर किए गए भुगतान का नाम है। बिना किसी दबाव के खुद किया गया भुगतान, जैसे नकली निवेश या नौकरी की फ़ीस, इसमें लिखा नहीं है। फ़ैसला बैंक करता है। फिर भी 1930 पर शिकायत करें: जल्दी करने से ही पैसा रोकने में मदद मिलती है।",
  "Not sure how it was classified yet. Report first, the bank classifies.": "अभी पक्का नहीं कि यह किस तरह का मामला है। पहले शिकायत करें, यह बैंक तय करता है।",
  "Tell the bank and 1930 exactly what happened. The bank must register your complaint, give you a complaint number and examine it (76I, 76K).": "बैंक और 1930 को ठीक-ठीक बताएँ कि क्या हुआ। बैंक को आपकी शिकायत दर्ज करनी होती है, शिकायत नंबर देना होता है और जाँच करनी होती है (76I, 76K)।",

  // Verdicts, old rules
  "Bank fault: zero liability whether or not you report (67(1)).": "बैंक की गलती: आप शिकायत करें या न करें, आपको कोई नुकसान नहीं भरना होता (67(1))।",
  "Third-party breach reported within 3 working days: zero liability (67(2)).": "तीसरे पक्ष की गड़बड़ी (न बैंक की गलती, न आपकी) और 3 कामकाजी दिनों के अंदर शिकायत: आपको कोई नुकसान नहीं भरना होता (67(2))।",
  "Reported after 7 working days: the bank's board-approved policy decides (69).": "7 कामकाजी दिनों के बाद शिकायत: फ़ैसला बैंक के बोर्ड की मंज़ूर नीति से होता है (69)।",
  "Under the old rules, a payment you approved yourself is usually treated as customer negligence: you bear the loss until you report, and loss after your report is the bank's (68(1)). The old text does not mention coercion, so the bank decides.": "पुराने नियमों में, खुद मंज़ूर किया गया भुगतान आम तौर पर ग्राहक की लापरवाही माना जाता है: शिकायत करने तक का नुकसान आपका होता है, और शिकायत के बाद का नुकसान बैंक का (68(1))। पुराने नियमों में डर या दबाव की बात नहीं लिखी है, इसलिए फ़ैसला बैंक करता है।",
  "These are the rules for transactions before 1 January 2027. The small-value compensation scheme does not exist for them.": "ये 1 जनवरी 2027 से पहले के लेन-देन के नियम हैं। उनके लिए छोटी रकम के मुआवज़े की योजना नहीं है।",

  // Compensation
  "You are an individual (a sole proprietor also counts).": "आप एक व्यक्ति हैं (अकेले मालिक वाला कारोबार यानी sole proprietor भी गिना जाता है)।",
  "The gross loss is Rs 50,000 or less.": "कुल नुकसान ₹50,000 या उससे कम है।",
  "You have not taken this compensation before (once in a lifetime).": "आपने यह मुआवज़ा पहले नहीं लिया है (यह जीवन में एक ही बार मिलता है)।",
  "The loss happened within one year of 1 Jan 2027 (para 76U).": "नुकसान 1 जनवरी 2027 से एक साल के अंदर हुआ है (पैरा 76U)।",
  "You report to the bank AND to 1930 or cybercrime.gov.in within 5 calendar days of the transaction.": "आप लेन-देन के 5 कैलेंडर दिन के अंदर बैंक को, और 1930 या cybercrime.gov.in को भी, शिकायत करें।",
  "Your bank is a commercial bank covered by these directions.": "आपका बैंक एक कमर्शियल बैंक है जिस पर ये निर्देश लागू होते हैं।",
  "85% of the net loss or Rs 25,000, whichever is less, once in a lifetime (RBI table treats a loss of Rs 29,412 or more as Rs 25,000).": "बचे हुए नुकसान (net loss) का 85% या ₹25,000, जो भी कम हो, जीवन में एक बार (RBI की तालिका में ₹29,412 या ज़्यादा के नुकसान पर ₹25,000 माना गया है)।",
  "It is meant for cases where the bank finds the customer was negligent (para 76T refers to 76N). If the bank finds a third-party breach or its own fault, you get zero liability and reversal instead, which is better.": "यह उन मामलों के लिए है जहाँ बैंक को लगे कि ग्राहक की लापरवाही थी (पैरा 76T में 76N का ज़िक्र है)। अगर बैंक को तीसरे पक्ष की गड़बड़ी या अपनी गलती मिले, तो इसकी जगह आपको कोई नुकसान नहीं भरना होता और पैसा वापस खाते में डाला जाता है, जो बेहतर है।",
  "The bank must find your loss bona fide, and you apply on the bank's form (Annex II(1)). The bank pays within 5 calendar days of that application.": "बैंक को आपका नुकसान सच्चा (bona fide) लगना चाहिए, और आपको बैंक के फ़ॉर्म (Annex II(1)) पर आवेदन करना होता है। आवेदन के 5 कैलेंडर दिन के अंदर बैंक भुगतान करता है।",
  "If money is recovered later, the compensation is recalculated on the net loss.": "अगर बाद में कुछ पैसा वापस मिल जाए, तो मुआवज़ा बचे हुए नुकसान पर दोबारा निकाला जाता है।",
  "Your loss is above Rs 50,000, so the small-value compensation does not apply. The zero-liability rules above still can.": "आपका नुकसान ₹50,000 से ज़्यादा है, इसलिए छोटी रकम का मुआवज़ा लागू नहीं होता। ऊपर बताए zero liability (कोई नुकसान न भरने) वाले नियम फिर भी लागू हो सकते हैं।",

  // Actions
  "Call 1930 or file at cybercrime.gov.in": "1930 पर कॉल करें या cybercrime.gov.in पर शिकायत करें",
  "Report the fraud with the transaction ID, date, amount and the scammer's account or UPI ID. This is the step that lets banks try to hold the money, and it is required for the compensation above.": "ट्रांज़ैक्शन ID, तारीख, रकम और ठग का खाता या UPI ID बताकर धोखाधड़ी की शिकायत करें। इसी कदम से बैंक पैसा रोकने की कोशिश कर पाते हैं, और ऊपर बताए मुआवज़े के लिए यह ज़रूरी है।",
  "Report to your bank through its 24x7 channel": "अपने बैंक के 24x7 (हर समय खुले) नंबर या ऐप पर शिकायत करें",
  "Say the transaction was fraudulent, ask it to block further debits and to give you the complaint number, date and time. Loss after you report is the bank's, not yours.": "बताएँ कि लेन-देन धोखाधड़ी वाला था। बैंक से कहें कि आगे पैसा कटना रोके और आपको शिकायत नंबर, तारीख और समय दे। आपके शिकायत करने के बाद होने वाला नुकसान बैंक का है, आपका नहीं।",
  "Ask for the credit card shadow reversal": "क्रेडिट कार्ड की अस्थायी वापसी (shadow reversal) माँगें",
  "The bank must give a provisional credit within 5 calendar days of your report.": "आपकी शिकायत के 5 कैलेंडर दिन के अंदर बैंक को रकम अस्थायी तौर पर खाते में वापस डालनी होती है।",
  "Keep the evidence": "सबूत संभालकर रखें",
  "Screenshots of the messages, call logs, the UPI app history, the bank SMS alerts, and your complaint numbers.": "मैसेज के स्क्रीनशॉट, कॉल लॉग, UPI ऐप की हिस्ट्री, बैंक के SMS अलर्ट और आपके शिकायत नंबर।",
  "Ask the bank for the small-value compensation form": "बैंक से छोटी रकम के मुआवज़े का फ़ॉर्म माँगें",
  "If the bank is satisfied the complaint is genuine it must give you the application form (Annex II(1)). It needs your 1930 or portal complaint number.": "अगर बैंक को लगे कि शिकायत सच्ची है, तो उसे आपको आवेदन फ़ॉर्म (Annex II(1)) देना होता है। इसमें 1930 या पोर्टल का शिकायत नंबर लगता है।",
  "Report the scammer's number, if it was a call, SMS or WhatsApp": "अगर ठगी कॉल, SMS या WhatsApp से हुई, तो ठग के नंबर की रिपोर्ट करें",
  "Sanchar Saathi 'Chakshu' (sancharsaathi.gov.in) takes reports of suspected fraud communication. Check the official site for the current steps.": "Sanchar Saathi का 'Chakshu' (sancharsaathi.gov.in) शक वाली ठगी की कॉल और मैसेज की रिपोर्ट लेता है। अभी का तरीका सरकारी साइट पर देख लें।",
  "secondary source, check official site": "दूसरे स्रोत से ली गई जानकारी, सरकारी साइट पर जाँचें",
  "Report to your bank now through its 24x7 channel": "अभी अपने बैंक के 24x7 (हर समय खुले) नंबर या ऐप पर शिकायत करें",
  "Get the complaint number. Loss after you report is the bank's.": "शिकायत नंबर लें। शिकायत के बाद का नुकसान बैंक का होता है।",
  "Banks are told to advise customers to do this at the earliest. It also helps trace and hold the money.": "बैंकों से कहा गया है कि वे ग्राहकों को यह जल्द से जल्द करने की सलाह दें। इससे पैसे का पता लगाने और उसे रोकने में भी मदद मिलती है।",
  "Messages, call logs, UPI history, bank alerts and complaint numbers.": "मैसेज, कॉल लॉग, UPI हिस्ट्री, बैंक के अलर्ट और शिकायत नंबर।",

  // Assumptions and warnings
  "Day counting: the transaction day is day 0 and the 5 calendar days run from the date of the transaction (76M, 76T). The text does not say more, so do not wait for the last day.": "दिन गिनने का तरीका: लेन-देन वाला दिन 0 है और 5 कैलेंडर दिन लेन-देन की तारीख से गिने जाते हैं (76M, 76T)। नियम में इससे ज़्यादा नहीं लिखा, इसलिए आखिरी दिन का इंतज़ार न करें।",
  "The 5-day window has passed. For a third-party breach, your liability after 5 days is decided by the bank's own policy (76M). Report anyway and ask for the policy in writing.": "5 दिन का समय निकल चुका है। तीसरे पक्ष की गड़बड़ी वाले मामले में, 5 दिन के बाद आपकी ज़िम्मेदारी बैंक की अपनी नीति से तय होती है (76M)। फिर भी शिकायत करें और वह नीति लिखकर माँगें।",
  "You did not give the day you received the bank's message about the transaction, so the day of the transaction is used. The old rules count from the day you received the bank's communication (para 67, 71).": "आपने यह नहीं बताया कि इस लेन-देन के बारे में बैंक का मैसेज किस दिन मिला, इसलिए लेन-देन का दिन माना गया है। पुराने नियम बैंक का मैसेज मिलने के दिन से गिनते हैं (पैरा 67, 71)।",
  "Working days follow your home branch. We assume Monday to Saturday except Sundays and the 2nd and 4th Saturdays, with no local holidays, so treat these dates as estimates.": "कामकाजी दिन आपकी होम ब्रांच के हिसाब से होते हैं। हमने सोमवार से शनिवार माना है, रविवार और 2रे व 4थे शनिवार को छोड़कर, और कोई स्थानीय छुट्टी नहीं मानी है। इसलिए इन तारीखों को अनुमान समझें।",
  "Account type not given, so a savings account (cap Rs 5,000 in the 4 to 7 day window) is assumed. The cap is Rs 10,000 or Rs 25,000 for other account types (Table 1).": "खाते का प्रकार नहीं बताया गया, इसलिए बचत खाता माना गया है (4 से 7 दिन के समय में सीमा ₹5,000)। दूसरे तरह के खातों के लिए सीमा ₹10,000 या ₹25,000 है (Table 1)।",
  "If the bank finds you shared a PIN, OTP or password, that is customer negligence: you bear the whole loss until you report, and the bank bears loss after your report (68(1)).": "अगर बैंक को पता चले कि आपने PIN, OTP या पासवर्ड बताया था, तो यह ग्राहक की लापरवाही है: शिकायत करने तक का पूरा नुकसान आपका होता है, और उसके बाद का नुकसान बैंक का (68(1))।",
  "Today is after 1 January 2027, but a transaction before that date stays under the old rules.": "आज 1 जनवरी 2027 के बाद की तारीख है, लेकिन उससे पहले का लेन-देन पुराने नियमों में ही रहता है।",

  // Rules summary (get_rules_summary)
  "A fraudulent electronic banking transaction includes one the customer approved under coercion or duress from a third party.": "धोखाधड़ी वाले इलेक्ट्रॉनिक लेन-देन में वह लेन-देन भी आता है जिसे ग्राहक ने किसी तीसरे व्यक्ति के डर या दबाव में मंज़ूर किया हो।",
  "Zero liability and reversal if the fraud happened because of the bank's negligence or deficiency, whether or not the customer reports it.": "अगर धोखाधड़ी बैंक की लापरवाही या सेवा में कमी से हुई, तो ग्राहक को कोई नुकसान नहीं भरना होता और पैसा वापस डाला जाता है, चाहे ग्राहक शिकायत करे या नहीं।",
  "Zero liability and reversal for a third-party breach if reported to the bank within 5 calendar days of the transaction. After that, the bank's policy decides.": "तीसरे पक्ष की गड़बड़ी में, लेन-देन के 5 कैलेंडर दिन के अंदर बैंक को बताने पर कोई नुकसान नहीं भरना होता और पैसा वापस डाला जाता है। उसके बाद फ़ैसला बैंक की नीति से होता है।",
  "If the customer was negligent, the customer bears the loss until reporting, except for compensation under 76T.": "अगर ग्राहक की लापरवाही थी, तो शिकायत करने तक का नुकसान ग्राहक का होता है। 76T वाला मुआवज़ा इससे अलग है।",
  "Loss from unauthorised transactions after the customer reports is borne by the bank.": "ग्राहक के बताने के बाद बिना मंज़ूरी वाले लेन-देन से हुआ नुकसान बैंक भरता है।",
  "The bank must examine the complaint and respond within its policy time, at most 45 calendar days (60 for cross-border).": "बैंक को शिकायत की जाँच करके अपनी नीति के समय में जवाब देना होता है, जो ज़्यादा से ज़्यादा 45 कैलेंडर दिन है (विदेश वाले लेन-देन के लिए 60)।",
  "Credit card: shadow reversal within 5 calendar days of the customer's notification.": "क्रेडिट कार्ड: ग्राहक के बताने के 5 कैलेंडर दिन के अंदर अस्थायी वापसी (shadow reversal)।",
  "Individuals with a gross loss up to Rs 50,000 in negligence cases get 85% of the net loss or Rs 25,000, whichever is less, once in a lifetime, if bona fide and reported to the bank and to 1930 or the portal within 5 calendar days. The bank pays within 5 calendar days of the application.": "लापरवाही वाले मामलों में, ₹50,000 तक के कुल नुकसान वाले व्यक्ति को बचे हुए नुकसान का 85% या ₹25,000 (जो कम हो) जीवन में एक बार मिलता है, अगर मामला सच्चा (bona fide) हो और 5 कैलेंडर दिन के अंदर बैंक को, और 1930 या पोर्टल को भी, बताया गया हो। बैंक आवेदन के 5 कैलेंडर दिन के अंदर भुगतान करता है।",
  "The compensation covers losses within one year from the effective date.": "यह मुआवज़ा नियम लागू होने की तारीख से एक साल के अंदर हुए नुकसान के लिए है।",
  "Zero liability for contributory fraud, negligence or deficiency of the bank, whether or not reported.": "बैंक की वजह से हुई धोखाधड़ी, लापरवाही या सेवा में कमी में ग्राहक को कोई नुकसान नहीं भरना होता, चाहे शिकायत हुई हो या नहीं।",
  "Zero liability for a third-party breach reported within 3 working days of receiving the bank's communication.": "बैंक का मैसेज मिलने के 3 कामकाजी दिनों के अंदर बताने पर, तीसरे पक्ष की गड़बड़ी में कोई नुकसान नहीं भरना होता।",
  "Reported in 4 to 7 working days: liability is the lower of the transaction value and Rs 5,000 (savings), Rs 10,000 (PPI, MSME current, small individual current, credit card up to Rs 5 lakh) or Rs 25,000 (other current, credit card above Rs 5 lakh).": "4 से 7 कामकाजी दिनों में शिकायत: आपको लेन-देन की रकम और इस सीमा में से जो कम हो वह भरना होता है: ₹5,000 (बचत खाता), ₹10,000 (PPI, MSME करंट खाता, छोटा निजी करंट खाता, ₹5 लाख तक का क्रेडिट कार्ड) या ₹25,000 (बाकी करंट खाते, ₹5 लाख से ऊपर का क्रेडिट कार्ड)।",
  "After 7 working days, the bank's board-approved policy decides.": "7 कामकाजी दिनों के बाद फ़ैसला बैंक के बोर्ड की मंज़ूर नीति से होता है।",
  "Customer negligence such as sharing credentials: the customer bears the loss until reporting; the bank bears later loss.": "ग्राहक की लापरवाही, जैसे लॉगिन जानकारी बताना: शिकायत करने तक का नुकसान ग्राहक का, बाद का नुकसान बैंक का।",
  "Shadow reversal within 10 working days of notification; complaint resolved within 90 days.": "बताने के 10 कामकाजी दिनों के अंदर अस्थायी वापसी (shadow reversal); 90 दिन के अंदर शिकायत का निपटारा।",
  "RBI/2026-27/167 covers commercial banks other than small finance banks, payments banks, regional rural banks and local area banks.": "RBI/2026-27/167 कमर्शियल बैंकों पर लागू है, लेकिन स्मॉल फ़ाइनेंस बैंक, पेमेंट्स बैंक, क्षेत्रीय ग्रामीण बैंक और लोकल एरिया बैंक पर नहीं।",
};
