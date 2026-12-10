/* ==========================================================================
   ShramSetu (श्रमसेतु) — Bilingual Data Store (English & हिंदी)
   ========================================================================== */

window.SHRAMSETU_DATA = {
  schemes: [
    {
      id: 'mgnrega',
      code: 'MN',
      category: 'employment',
      workTypes: ['rural', 'agriculture', 'construction'],
      ageGroups: ['18-40', '41-59', '60+'],
      requiredDocs: ['aadhaar', 'bank', 'jobcard'],
      badgeTone: 'green',
      icon: 'shovel',
      en: {
        name: 'MGNREGA (Mahatma Gandhi NREGA)',
        shortName: 'MGNREGA',
        ministry: 'Ministry of Rural Development',
        badge: '100 Days Guaranteed Work',
        extraBadge: '₹0 Application Fee',
        summary: 'Legal guarantee of at least 100 days of paid unskilled manual work every financial year to every rural household.',
        benefits: [
          '100 days of guaranteed wage employment per household per year (150 days in drought/forest areas).',
          'Wages transferred directly to your bank or post office account within 15 days of work.',
          'Free drinking water, shade, first-aid kit, and childcare (crèche) at every worksite.',
          'Extra 10% travel allowance if work is provided more than 5 km from your village.'
        ],
        documents: [
          { id: 'aadhaar', label: 'Aadhaar Card (or Voter ID / Ration Card)' },
          { id: 'bank', label: 'Bank or Post Office Passbook (for Direct Benefit Transfer)' },
          { id: 'photo', label: 'Passport-size photograph of adult household members' }
        ],
        steps: [
          'Visit your Gram Panchayat office or apply online via ShramSetu / CSC with ₹0 fee.',
          'Submit adult family member details and bank account for your free Job Card.',
          'Receive your Job Card within 15 days of registration.',
          'Submit a written "Demand for Work" receipt and get work within 15 days.'
        ],
        rights: [
          '15-Day Work Guarantee: If work is not given within 15 days of your written request, you have the legal right to daily Unemployment Allowance.',
          '5 km Radius Rule: Work must be within 5 km of your village, or you must receive 10% extra wages for travel.',
          '₹0 Application Fee: Job Card registration and work demand are 100% free — never pay a middleman.',
          'Delay Compensation: If wages are delayed beyond 15 days after muster roll closure, you are entitled to 0.05% per day compensation.'
        ],
        audioSummary: 'MGNREGA gives rural families 100 days of guaranteed paid work every year. Registration is completely free at your Gram Panchayat. You must get work within 15 days of applying, within 5 kilometers of your village, and wages in your bank within 15 days.'
      },
      hi: {
        name: 'मनरेगा (MGNREGA)',
        shortName: 'मनरेगा',
        ministry: 'ग्रामीण विकास मंत्रालय',
        badge: '100 दिन पक्के काम की गारंटी',
        extraBadge: '₹0 आवेदन शुल्क',
        summary: 'हर ग्रामीण परिवार को हर साल कम से कम 100 दिन के पक्के मजदूरी रोजगार की कानूनी गारंटी।',
        benefits: [
          'हर ग्रामीण परिवार को साल में 100 दिन के रोजगार की गारंटी (सूखा/जनजातीय क्षेत्रों में 150 दिन)।',
          'काम पूरा होने के 15 दिनों के भीतर मजदूरी सीधे आपके बैंक या डाकघर खाते में आती है।',
          'कार्यस्थल पर मुफ्त पीने का पानी, छाया, प्राथमिक उपचार और बच्चों की देखभाल की सुविधा।',
          'गांव से 5 किमी से दूर काम मिलने पर 10% अतिरिक्त यात्रा भत्ता।'
        ],
        documents: [
          { id: 'aadhaar', label: 'आधार कार्ड (या मतदाता पहचान पत्र / राशन कार्ड)' },
          { id: 'bank', label: 'बैंक या डाकघर पासबुक (सीधे खाते में पैसे के लिए)' },
          { id: 'photo', label: 'परिवार के वयस्क सदस्यों की पासपोर्ट साइज फोटो' }
        ],
        steps: [
          'अपनी ग्राम पंचायत में जाएं या श्रमसेतु / जन सेवा केंद्र (CSC) से ₹0 शुल्क में आवेदन करें।',
          'मुफ्त जॉब कार्ड के लिए परिवार के वयस्क सदस्यों का विवरण और बैंक खाता दें।',
          'पंजीकरण के 15 दिनों के भीतर अपना जॉब कार्ड प्राप्त करें।',
          'काम की मांग (Demand for Work) की रसीद लें और 15 दिन में काम पाएं।'
        ],
        rights: [
          '15 दिन काम की गारंटी: लिखित मांग देने के 15 दिन के अंदर काम न मिले तो आपको बेरोजगारी भत्ता पाने का कानूनी हक है।',
          '5 किमी नियम: काम आपके गांव के 5 किमी के अंदर होना चाहिए, वरना 10% अतिरिक्त मजदूरी मिलेगी।',
          '₹0 आवेदन शुल्क: जॉब कार्ड बनवाना और काम मांगना 100% मुफ्त है — किसी को रिश्वत न दें।',
          'देरी पर मुआवजा: 15 दिन से ज्यादा मजदूरी लेट होने पर प्रतिदिन अतिरिक्त मुआवजा मिलता है।'
        ],
        audioSummary: 'मनरेगा के तहत ग्रामीण परिवारों को हर साल 100 दिन के पक्के काम की गारंटी मिलती है। ग्राम पंचायत में पंजीकरण बिल्कुल मुफ्त है। आवेदन के 15 दिनों के अंदर गांव के 5 किलोमीटर के दायरे में काम और 15 दिनों में खाते में मजदूरी मिलना आपका अधिकार है।'
      }
    },
    {
      id: 'eshram',
      code: 'ES',
      category: 'insurance',
      workTypes: ['rural', 'construction', 'agriculture', 'vendor', 'domestic'],
      ageGroups: ['18-40', '41-59'],
      requiredDocs: ['aadhaar', 'bank'],
      badgeTone: 'saffron',
      icon: 'card',
      en: {
        name: 'e-Shram Card (Universal Worker ID)',
        shortName: 'e-Shram',
        ministry: 'Ministry of Labour & Employment',
        badge: '₹2 Lakh Accident Cover',
        extraBadge: 'Lifetime National ID',
        summary: 'Free national identity card (UAN) for all unorganized workers with ₹2 Lakh accidental death/disability cover and direct welfare access.',
        benefits: [
          '₹2 Lakh accidental insurance cover (death or permanent disability) and ₹1 Lakh for partial disability.',
          'One 12-digit Universal Account Number (UAN) valid across every state in India.',
          'Priority access to ration portability, disaster relief, and state pension/skill schemes.',
          'Completely free registration at CSCs or online — card downloads immediately.'
        ],
        documents: [
          { id: 'aadhaar', label: 'Aadhaar Card (linked to mobile or verified via fingerprint at CSC)' },
          { id: 'bank', label: 'Active Bank Account Number & IFSC Code' }
        ],
        steps: [
          'Keep your Aadhaar number, mobile number, and bank passbook ready.',
          'Apply online through ShramSetu or visit your nearest Common Service Centre (CSC).',
          'Verify mobile OTP (or biometric fingerprint at CSC) and select your occupation.',
          'Download your 12-digit e-Shram Card immediately after submission.'
        ],
        rights: [
          'Valid Nationwide: Your e-Shram UAN stays valid even if you migrate to another state for work.',
          'Free Registration: Self-registration and first CSC card issuance carry ₹0 fee from the worker.',
          'No Renewal Needed: Once generated, your e-Shram UAN is valid for life; only update bank/address if changed.',
          'Eligible Age 16–59: Any unorganized worker aged 16–59 not paying Income Tax or EPFO/ESIC can join.'
        ],
        audioSummary: 'e-Shram is a free national card for all unorganized workers aged 16 to 59. It gives 2 lakh rupees accidental insurance and works across all states in India. You only need Aadhaar and a bank account.'
      },
      hi: {
        name: 'ई-श्रम कार्ड (e-Shram)',
        shortName: 'ई-श्रम',
        ministry: 'श्रम एवं रोजगार मंत्रालय',
        badge: '₹2 लाख दुर्घटना बीमा',
        extraBadge: 'आजीवन राष्ट्रीय पहचान',
        summary: 'सभी असंगठित कामगारों के लिए मुफ्त राष्ट्रीय पहचान पत्र (UAN), जिसमें ₹2 लाख दुर्घटना बीमा और सरकारी योजनाओं का सीधा लाभ मिलता है।',
        benefits: [
          'दुर्घटना में मृत्यु या पूर्ण दिव्यांगता पर ₹2 लाख और आंशिक दिव्यांगता पर ₹1 लाख का बीमा।',
          'पूरे भारत में मान्य 12 अंकों का यूनिवर्सल अकाउंट नंबर (UAN)।',
          'आपदा राहत, राशन और अन्य सरकारी योजनाओं में प्राथमिकता।',
          'जन सेवा केंद्र (CSC) या ऑनलाइन बिल्कुल मुफ्त पंजीकरण और तुरंत कार्ड डाउनलोड।'
        ],
        documents: [
          { id: 'aadhaar', label: 'आधार कार्ड (मोबाइल से लिंक या CSC पर फिंगरप्रिंट द्वारा)' },
          { id: 'bank', label: 'सक्रिय बैंक खाता संख्या और IFSC कोड' }
        ],
        steps: [
          'अपना आधार नंबर, मोबाइल नंबर और बैंक पासबुक तैयार रखें।',
          'श्रमसेतु से ऑनलाइन आवेदन करें या नजदीकी जन सेवा केंद्र (CSC) जाएं।',
          'मोबाइल OTP (या CSC पर अंगूठे के निशान) से सत्यापन करें और अपना काम चुनें।',
          'सबमिट करते ही तुरंत अपना ई-श्रम कार्ड डाउनलोड करें।'
        ],
        rights: [
          'हर राज्य में मान्य: काम के लिए दूसरे राज्य जाने पर भी आपका ई-श्रम कार्ड पूरी तरह मान्य रहता है।',
          'मुफ्त पंजीकरण: ई-श्रम पंजीकरण और कार्ड बनवाने का शुल्क कामगार के लिए ₹0 है।',
          'आजीवन वैधता: कार्ड को बार-बार रिन्यू कराने की जरूरत नहीं होती।',
          'पात्रता (16–59 वर्ष): आयकर या EPFO/ESIC न भरने वाले सभी असंगठित कामगार पात्र हैं।'
        ],
        audioSummary: 'ई-श्रम कार्ड 16 से 59 वर्ष के सभी असंगठित कामगारों के लिए मुफ्त राष्ट्रीय कार्ड है। इसमें 2 लाख रुपये का दुर्घटना बीमा मिलता है और यह पूरे देश में मान्य है। इसके लिए केवल आधार और बैंक खाता चाहिए।'
      }
    },
    {
      id: 'pmsym',
      code: 'PM',
      category: 'pension',
      workTypes: ['rural', 'construction', 'agriculture', 'vendor', 'domestic'],
      ageGroups: ['18-40'],
      requiredDocs: ['aadhaar', 'bank', 'eshram'],
      badgeTone: 'navy',
      icon: 'pension',
      en: {
        name: 'PM Shram Yogi Maandhan (PM-SYM)',
        shortName: 'PM-SYM Pension',
        ministry: 'Ministry of Labour & Employment',
        badge: '₹3,000/month Pension',
        extraBadge: '50% Govt Contribution',
        summary: 'Guaranteed ₹3,000 monthly old-age pension after age 60 for unorganized workers aged 18–40 earning up to ₹15,000/month.',
        benefits: [
          'Assured minimum pension of ₹3,000 every month after turning 60 years old.',
          'Small monthly contribution (₹55 to ₹200 based on age) — the Central Government matches 100% of your contribution.',
          'If the worker passes away, the spouse receives 50% (₹1,500/month) as family pension.',
          'Easy exit rule: If you leave after 10 years, you get back all your contributions with savings interest.'
        ],
        documents: [
          { id: 'aadhaar', label: 'Aadhaar Card' },
          { id: 'bank', label: 'Savings Bank / Jan Dhan Account Passbook' },
          { id: 'eshram', label: 'e-Shram Card (recommended for faster verification)' }
        ],
        steps: [
          'Confirm your age is between 18 and 40 years and monthly income is ₹15,000 or less.',
          'Visit your nearest CSC or apply via ShramSetu with Aadhaar and Savings Bank details.',
          'Pay the first small contribution in cash/UPI and sign the auto-debit mandate.',
          'Download your Shram Yogi Pension Card with your unique Pension Account Number.'
        ],
        rights: [
          'Equal Government Match: Whatever amount (₹55–₹200) you put in each month, the Government puts in the exact same amount.',
          'Safe Money Guarantee: LIC manages the fund; your money is 100% government-backed.',
          'Spouse Protection: After the subscriber’s demise, the spouse gets 50% lifelong family pension.',
          'Transparent Exit: Even if you cannot continue paying, your deposited money is returned with interest.'
        ],
        audioSummary: 'PM Shram Yogi Maandhan gives a guaranteed pension of 3,000 rupees every month after age 60. Workers aged 18 to 40 can join by saving 55 to 200 rupees per month, and the government contributes the exact same amount.'
      },
      hi: {
        name: 'पीएम श्रम योगी मानधन (PM-SYM)',
        shortName: 'पीएम श्रम योगी पेंशन',
        ministry: 'श्रम एवं रोजगार मंत्रालय',
        badge: '₹3,000/माह पक्की पेंशन',
        extraBadge: 'सरकार भी बराबर अंशदान देगी',
        summary: '18 से 40 वर्ष के असंगठित कामगारों (आय ₹15,000/माह तक) को 60 वर्ष की आयु के बाद हर महीने ₹3,000 पक्की पेंशन।',
        benefits: [
          '60 वर्ष की आयु के बाद हर महीने कम से कम ₹3,000 की पक्की पेंशन।',
          'आपकी उम्र के हिसाब से ₹55 से ₹200 प्रति माह जमा करें — सरकार भी उतना ही पैसा हर महीने जोड़ेगी।',
          'कामगार के न रहने पर जीवनसाथी को ₹1,500/माह (50%) पारिवारिक पेंशन मिलती है।',
          'योजना से बाहर निकलने पर जमा की गई राशि ब्याज सहित वापस मिलती है।'
        ],
        documents: [
          { id: 'aadhaar', label: 'आधार कार्ड' },
          { id: 'bank', label: 'बचत बैंक या जन-धन खाता पासबुक' },
          { id: 'eshram', label: 'ई-श्रम कार्ड (तेज सत्यापन के लिए सहायक)' }
        ],
        steps: [
          'सुनिश्चित करें कि आपकी उम्र 18 से 40 वर्ष के बीच है और मासिक आय ₹15,000 से अधिक नहीं है।',
          'आधार और बैंक पासबुक लेकर नजदीकी CSC केंद्र जाएं या श्रमसेतु से आवेदन शुरू करें।',
          'पहली छोटी किस्त जमा करें और बैंक ऑटो-डेबिट की सहमति दें।',
          'अपना श्रम योगी पेंशन कार्ड डाउनलोड करें।'
        ],
        rights: [
          'बराबर सरकारी योगदान: आप जितना जमा करेंगे, केंद्र सरकार हर महीने ठीक उतना ही पैसा आपके पेंशन खाते में डालेगी।',
          'पूरी सुरक्षा: इस फंड का संचालन LIC द्वारा किया जाता है — पैसा 100% सुरक्षित है।',
          'जीवनसाथी सुरक्षा: आपके बाद जीवनसाथी को आजीवन 50% पेंशन मिलती रहेगी।',
          'बाहर निकलने का अधिकार: किसी कारण योजना छोड़ने पर आपका जमा पैसा ब्याज के साथ वापस मिलता है।'
        ],
        audioSummary: 'पीएम श्रम योगी मानधन योजना में 60 साल की उम्र के बाद हर महीने 3,000 रुपये पक्की पेंशन मिलती है। 18 से 40 वर्ष के कामगार 55 से 200 रुपये महीना जमा करके जुड़ सकते हैं, और सरकार भी बराबर पैसा मिलाती है।'
      }
    },
    {
      id: 'pmjjby',
      code: 'JJ',
      category: 'insurance',
      workTypes: ['rural', 'construction', 'agriculture', 'vendor', 'domestic'],
      ageGroups: ['18-40', '41-59'],
      requiredDocs: ['aadhaar', 'bank'],
      badgeTone: 'blue',
      icon: 'shield',
      en: {
        name: 'PM Jeevan Jyoti Bima Yojana (PMJJBY)',
        shortName: 'PMJJBY Life Cover',
        ministry: 'Ministry of Finance',
        badge: '₹2 Lakh Life Cover',
        extraBadge: '₹436/Year Premium',
        summary: 'Low-cost ₹2 Lakh life insurance for workers aged 18–50 with a bank account, protecting families against any cause of death.',
        benefits: [
          '₹2,00,000 life insurance payout to the nominee in case of death due to any reason.',
          'Affordable annual premium of just ₹436 (about ₹1.20 per day), auto-debited once a year.',
          'No medical test required to enroll.',
          'Easy claim settlement directly through your bank branch.'
        ],
        documents: [
          { id: 'aadhaar', label: 'Aadhaar Card (for Bank KYC)' },
          { id: 'bank', label: 'Savings Bank Account with Aadhaar linked' }
        ],
        steps: [
          'Check that your age is between 18 and 50 years and you have an active bank account.',
          'Visit your bank branch, Bank Mitra (BC), or apply through ShramSetu to submit consent.',
          'Fill in your nominee’s name and relationship carefully.',
          'Ensure ₹436 balance in your account during May–June each year for automatic renewal.'
        ],
        rights: [
          'All-Cause Coverage: Unlike accident-only policies, PMJJBY covers death due to illness as well as accident.',
          'Fixed Low Premium: Banks cannot charge more than the official ₹436 annual premium.',
          'Nominee Right: Claim money goes directly to the family nominee without middlemen.',
          'Coverage Till Age 55: Once enrolled before 50, life cover continues up to age 55 upon renewal.'
        ],
        audioSummary: 'PM Jeevan Jyoti Bima Yojana provides 2 lakh rupees life insurance for just 436 rupees a year. Workers aged 18 to 50 with a bank account can enroll without any medical test.'
      },
      hi: {
        name: 'पीएम जीवन ज्योति बीमा योजना (PMJJBY)',
        shortName: 'पीएम जीवन ज्योति बीमा',
        ministry: 'वित्त मंत्रालय',
        badge: '₹2 लाख जीवन बीमा',
        extraBadge: 'केवल ₹436/वर्ष प्रीमियम',
        summary: '18 से 50 वर्ष के बैंक खाताधारक कामगारों के लिए मात्र ₹436 सालाना में ₹2 लाख का जीवन बीमा सुरक्षा कवच।',
        benefits: [
          'किसी भी कारण से मृत्यु होने पर परिवार (नॉमिनी) को पूरे ₹2,00,000 की आर्थिक सहायता।',
          'साल में केवल ₹436 प्रीमियम (लगभग ₹1.20 प्रतिदिन) — सीधे बैंक खाते से ऑटो-डेबिट।',
          'जुड़ने के लिए किसी मेडिकल जांच की जरूरत नहीं।',
          'आसान क्लेम प्रक्रिया — सीधे बैंक शाखा से भुगतान।'
        ],
        documents: [
          { id: 'aadhaar', label: 'आधार कार्ड (बैंक केवाईसी के लिए)' },
          { id: 'bank', label: 'आधार से जुड़ा बचत बैंक खाता' }
        ],
        steps: [
          'सुनिश्चित करें कि आपकी उम्र 18 से 50 वर्ष के बीच है और बैंक खाता चालू है।',
          'अपनी बैंक शाखा, बैंक मित्र (BC) के पास जाएं या श्रमसेतु से आवेदन भरें।',
          'अपने नॉमिनी (परिवार के सदस्य) का नाम और रिश्ता सही-सही भरें।',
          'हर साल मई-जून में खाते में कम से कम ₹436 बैलेंस रखें।'
        ],
        rights: [
          'हर कारण से सुरक्षा: बीमारी या दुर्घटना — किसी भी कारण से मृत्यु होने पर ₹2 लाख का क्लेम मिलता है।',
          'निश्चित शुल्क: बैंक ₹436 सालाना से अधिक कोई शुल्क नहीं ले सकते।',
          'नॉमिनी का अधिकार: क्लेम की पूरी राशि सीधे परिवार के नॉमिनी के खाते में आती है।',
          '55 वर्ष तक सुरक्षा: 50 से पहले जुड़ने पर 55 वर्ष की आयु तक बीमा जारी रहता है।'
        ],
        audioSummary: 'पीएम जीवन ज्योति बीमा योजना में मात्र 436 रुपये सालाना में 2 लाख रुपये का जीवन बीमा मिलता है। 18 से 50 वर्ष के कामगार बिना किसी मेडिकल जांच के अपने बैंक से जुड़ सकते हैं।'
      }
    },
    {
      id: 'bocw',
      code: 'BC',
      category: 'construction',
      workTypes: ['construction'],
      ageGroups: ['18-40', '41-59'],
      requiredDocs: ['aadhaar', 'bank', 'eshram'],
      badgeTone: 'saffron',
      icon: 'helmet',
      en: {
        name: 'State BOCW Construction Workers Welfare',
        shortName: 'BOCW Board',
        ministry: 'State Labour Departments (BOCW Boards)',
        badge: 'Tools, Maternity & Education Aid',
        extraBadge: '90-Day Work Certificate',
        summary: 'Dedicated State welfare benefits for masons, carpenters, painters, plumbers, electricians, and helpers who worked 90+ days in construction.',
        benefits: [
          '₹3,000–₹5,000 toolkit grant and safety gear allowance.',
          'Maternity assistance (₹10,000–₹25,000 depending on state) and daughter marriage support.',
          'Annual school/college scholarships for construction workers’ children.',
          'Accidental death / disability support (up to ₹2–₹5 Lakh) & funeral assistance.'
        ],
        documents: [
          { id: 'aadhaar', label: 'Aadhaar Card & Passport Photo' },
          { id: 'bank', label: 'Bank Account Passbook' },
          { id: 'workcert', label: '90-Day Construction Work Certificate (from Employer / Contractor / Trade Union / Panchayat)' }
        ],
        steps: [
          'Obtain a 90-day construction work certificate from your contractor, Gram Panchayat, or registered labour union.',
          'Apply on your State BOCW Labour Portal via CSC or through ShramSetu.',
          'Pay the nominal state registration fee (usually ₹20–₹50 only).',
          'Collect your BOCW Worker ID Card to claim scholarships, toolkits, and maternity benefits.'
        ],
        rights: [
          'Cess-Funded Right: Builders pay 1% labour cess for your welfare — these benefits are your legal right, not charity.',
          'Union/Panchayat Certificate Valid: Even if your contractor refuses to sign, your Gram Panchayat or registered union can certify your 90 days of work.',
          'Portability: Inter-state migrant construction workers can register in the state where they currently work.',
          'Transparent Fee: Official BOCW registration is nominal (₹20–₹50); never pay agents extra money.'
        ],
        audioSummary: 'State BOCW Welfare Board supports construction workers like masons, painters, and helpers who worked at least 90 days in a year. Benefits include toolkits, children scholarships, maternity aid, and accident support.'
      },
      hi: {
        name: 'राज्य भवन एवं अन्य सन्निर्माण कर्मकार कल्याण (BOCW)',
        shortName: 'BOCW निर्माण बोर्ड',
        ministry: 'राज्य श्रम विभाग (BOCW बोर्ड)',
        badge: 'औजार, छात्रवृत्ति व मातृत्व लाभ',
        extraBadge: '90 दिन कार्य प्रमाणपत्र',
        summary: 'राजमिस्त्री, बढ़ई, पेंटर, प्लंबर, बिजली मिस्त्री और बेलदार जैसे निर्माण श्रमिकों (जिन्होंने साल में 90 दिन काम किया हो) के लिए राज्य कल्याण योजनाएं।',
        benefits: [
          'औजार (टूलकिट) और सुरक्षा उपकरण के लिए ₹3,000 से ₹5,000 की सहायता।',
          'मातृत्व सहायता (राज्य के अनुसार ₹10,000–₹25,000) और बेटी विवाह सहायता।',
          'निर्माण श्रमिकों के बच्चों की पढ़ाई के लिए सालाना छात्रवृत्ति।',
          'दुर्घटना सहायता (₹2–₹5 लाख तक) और अंत्येष्टि सहायता।'
        ],
        documents: [
          { id: 'aadhaar', label: 'आधार कार्ड और पासपोर्ट फोटो' },
          { id: 'bank', label: 'बैंक खाता पासबुक' },
          { id: 'workcert', label: '90 दिन निर्माण कार्य प्रमाणपत्र (ठेकेदार / ग्राम पंचायत / श्रमिक यूनियन से)' }
        ],
        steps: [
          'अपने ठेकेदार, ग्राम पंचायत या पंजीकृत श्रमिक संघ से पिछले 12 महीनों में 90 दिन काम करने का प्रमाणपत्र लें।',
          'श्रमसेतु या CSC केंद्र के माध्यम से अपने राज्य के BOCW पोर्टल पर आवेदन करें।',
          'न्यूनतम सरकारी पंजीकरण शुल्क (आमतौर पर केवल ₹20–₹50) जमा करें।',
          'अपना BOCW श्रमिक कार्ड प्राप्त करें और छात्रवृत्ति व टूलकिट लाभ के लिए आवेदन करें।'
        ],
        rights: [
          'सेस फंड पर आपका हक: बिल्डर के 1% लेबर सेस से यह पैसा आता है — यह आपका कानूनी अधिकार है।',
          'ठेकेदार मना करे तो विकल्प: यदि ठेकेदार लिखकर न दे, तो ग्राम पंचायत या पंजीकृत यूनियन 90 दिन का प्रमाणपत्र दे सकती है।',
          'प्रवासी श्रमिकों को भी हक: आप जिस राज्य में काम कर रहे हैं, वहां भी पंजीकरण करा सकते हैं।',
          'कम शुल्क: आधिकारिक पंजीकरण केवल ₹20–₹50 है — दलालों को अतिरिक्त पैसे न दें।'
        ],
        audioSummary: 'राज्य BOCW कल्याण बोर्ड निर्माण मजदूरों, राजमिस्त्री, पेंटर और बेलदार को औजार सहायता, बच्चों की छात्रवृत्ति, मातृत्व लाभ और दुर्घटना सुरक्षा देता है। इसके लिए साल में 90 दिन निर्माण कार्य का प्रमाणपत्र जरूरी है।'
      }
    },
    {
      id: 'ayushman',
      code: 'AB',
      category: 'health',
      workTypes: ['rural', 'construction', 'agriculture', 'vendor', 'domestic'],
      ageGroups: ['18-40', '41-59', '60+'],
      requiredDocs: ['aadhaar', 'jobcard', 'eshram'],
      badgeTone: 'green',
      icon: 'heart',
      en: {
        name: 'Ayushman Bharat (PM-JAY)',
        shortName: 'Ayushman Bharat',
        ministry: 'National Health Authority (MoHFW)',
        badge: '₹5 Lakh Free Health Cover',
        extraBadge: 'Cashless Hospitalization',
        summary: 'Up to ₹5 Lakh per family per year for free, cashless secondary & tertiary hospital treatment across public and empaneled private hospitals.',
        benefits: [
          '₹5,00,000 cashless health cover per family every year — no cap on family size or age.',
          'Covers surgeries, medicines, diagnostics, and 15 days post-hospitalization care.',
          'Senior citizens aged 70+ are eligible regardless of income under Vaya Vandana extension.',
          'Valid across all empaneled hospitals nationwide (portability for migrant workers).'
        ],
        documents: [
          { id: 'aadhaar', label: 'Aadhaar Card' },
          { id: 'ration', label: 'Ration Card / SECC / BOCW / MGNREGA Card (for eligibility match)' }
        ],
        steps: [
          'Check eligibility with your mobile number or Ration/Aadhaar Card at a CSC or hospital Ayushman Mitra desk.',
          'Complete quick e-KYC using Aadhaar OTP or fingerprint.',
          'Download your Golden Ayushman Card (₹0 charge at government hospital kiosks).',
          'Show your Ayushman Card at any empaneled hospital for 100% cashless admission.'
        ],
        rights: [
          'Zero Upfront Cash: Empaneled hospitals cannot ask you for advance cash for covered treatments.',
          'Pre-Existing Diseases Covered: Illnesses present before getting the card are covered from Day 1.',
          'All-India Portability: A worker from Bihar or UP can get free treatment in Delhi, Maharashtra, or any state.',
          '24x7 Helpline 14555: Call 14555 immediately if any empaneled hospital denies admission or demands money.'
        ],
        audioSummary: 'Ayushman Bharat gives up to 5 lakh rupees per year for free cashless hospital treatment for your entire family. Show your Aadhaar and Ration Card at an Ayushman Mitra desk or CSC to check eligibility and get your card.'
      },
      hi: {
        name: 'आयुष्मान भारत (PM-JAY)',
        shortName: 'आयुष्मान भारत',
        ministry: 'राष्ट्रीय स्वास्थ्य प्राधिकरण',
        badge: '₹5 लाख मुफ्त इलाज',
        extraBadge: 'कैशलेस अस्पताल सुविधा',
        summary: 'सरकारी और सूचीबद्ध निजी अस्पतालों में हर परिवार को हर साल ₹5 लाख तक का पूरी तरह मुफ्त और कैशलेस इलाज।',
        benefits: [
          'हर परिवार को प्रति वर्ष ₹5,00,000 तक का मुफ्त इलाज — परिवार के आकार या उम्र की कोई सीमा नहीं।',
          'ऑपरेशन, दवाइयां, जांच और डिस्चार्ज के 15 दिन बाद तक का खर्च शामिल।',
          '70 वर्ष से अधिक के बुजुर्ग आय की परवाह किए बिना वय वंदना कार्ड के पात्र।',
          'देश के किसी भी राज्य के सूचीबद्ध अस्पताल में मान्य (प्रवासी मजदूरों के लिए पोर्टेबल)।'
        ],
        documents: [
          { id: 'aadhaar', label: 'आधार कार्ड' },
          { id: 'ration', label: 'राशन कार्ड / SECC / BOCW / मनरेगा कार्ड (पात्रता मिलान के लिए)' }
        ],
        steps: [
          'CSC केंद्र या सरकारी अस्पताल के आयुष्मान मित्र डेस्क पर मोबाइल या राशन कार्ड से पात्रता जांचें।',
          'आधार OTP या अंगूठे के निशान से तुरंत e-KYC पूरा करें।',
          'अपना गोल्डन आयुष्मान कार्ड डाउनलोड करें (सरकारी अस्पताल में ₹0 शुल्क)।',
          'किसी भी सूचीबद्ध अस्पताल में कार्ड दिखाकर बिना पैसे दिए भर्ती हों।'
        ],
        rights: [
          'एडवांस पैसे नहीं: सूचीबद्ध अस्पताल योजना के तहत आने वाले इलाज के लिए आपसे एडवांस रुपये नहीं मांग सकते।',
          'पुरानी बीमारियां भी शामिल: कार्ड बनते ही पहले से चल रही बीमारियों का भी पहले दिन से इलाज होता है।',
          'पूरे देश में मान्य: गांव से बाहर दूसरे राज्य में काम करते समय भी मुफ्त इलाज मिलेगा।',
          'हेल्पलाइन 14555: यदि कोई अस्पताल भर्ती करने से मना करे या पैसे मांगे, तो तुरंत 14555 पर कॉल करें।'
        ],
        audioSummary: 'आयुष्मान भारत योजना से पूरे परिवार को हर साल 5 लाख रुपये तक का मुफ्त कैशलेस इलाज मिलता है। आयुष्मान मित्र डेस्क या CSC केंद्र पर आधार और राशन कार्ड दिखाकर अपनी पात्रता जांचें।'
      }
    },
    {
      id: 'pmsvanidhi',
      code: 'SV',
      category: 'employment',
      workTypes: ['vendor'],
      ageGroups: ['18-40', '41-59', '60+'],
      requiredDocs: ['aadhaar', 'bank'],
      badgeTone: 'saffron',
      icon: 'cart',
      en: {
        name: 'PM SVANidhi (Street Vendor Micro-Credit)',
        shortName: 'PM SVANidhi',
        ministry: 'Ministry of Housing & Urban Affairs',
        badge: '₹10k–₹50k Collateral-Free Loan',
        extraBadge: '7% Interest Subsidy',
        summary: 'Working capital loans starting at ₹10,000 with zero collateral, 7% interest subsidy, and digital cashback for street vendors & hawkers.',
        benefits: [
          'First loan up to ₹10,000, second up to ₹20,000, and third up to ₹50,000 without any guarantor or collateral.',
          '7% annual interest subsidy credited directly to your bank account every quarter.',
          'Up to ₹1,200/year cashback on accepting UPI / QR digital payments.',
          'No penalty for early repayment.'
        ],
        documents: [
          { id: 'aadhaar', label: 'Aadhaar Card (linked with mobile)' },
          { id: 'bank', label: 'Savings Bank Account' },
          { id: 'vending', label: 'Certificate of Vending / ULB Letter of Recommendation' }
        ],
        steps: [
          'Get your Certificate of Vending or Letter of Recommendation from your Municipal Body / Town Vending Committee.',
          'Apply via CSC or ShramSetu with Aadhaar and Bank details.',
          'Select your nearest bank branch for fast digital approval.',
          'Repay monthly installments on time to unlock ₹20,000 and ₹50,000 loans.'
        ],
        rights: [
          'Zero Collateral: Banks cannot demand property papers, gold, or a guarantor for SVANidhi loans.',
          'Right to Vending Dignity: Registered vendors get official protection from arbitrary eviction.',
          'Transparent Interest Subsidy: The 7% interest subsidy comes directly to your account on timely repayment.',
          'No Middleman Fee: Apply directly at CSC or municipal helpdesk without paying brokers.'
        ],
        audioSummary: 'PM SVANidhi helps street vendors and cart sellers get loans of 10,000 to 50,000 rupees without any guarantee or collateral, plus a 7 percent interest subsidy.'
      },
      hi: {
        name: 'पीएम स्वनिधि (PM SVANidhi)',
        shortName: 'पीएम स्वनिधि',
        ministry: 'आवासन एवं शहरी कार्य मंत्रालय',
        badge: '₹10k–₹50k बिना गारंटी लोन',
        extraBadge: '7% ब्याज सब्सिडी',
        summary: 'रेहड़ी-पटरी, ठेले और छोटे दुकानदारों को बिना किसी गारंटी के ₹10,000 से ₹50,000 तक कार्यशील पूंजी ऋण और 7% ब्याज सब्सिडी।',
        benefits: [
          'पहली बार ₹10,000, समय पर चुकाने पर दूसरी बार ₹20,000 और तीसरी बार ₹50,000 का बिना गारंटी लोन।',
          '7% सालाना ब्याज सब्सिडी सीधे आपके बैंक खाते में वापस आती है।',
          'UPI / QR से डिजिटल पेमेंट लेने पर सालाना ₹1,200 तक कैशबैक।',
          'समय से पहले लोन चुकाने पर कोई जुर्माना नहीं।'
        ],
        documents: [
          { id: 'aadhaar', label: 'आधार कार्ड (मोबाइल लिंक)' },
          { id: 'bank', label: 'बचत बैंक खाता' },
          { id: 'vending', label: 'वेंडिंग प्रमाणपत्र / नगर पालिका अनुशंसा पत्र (LoR)' }
        ],
        steps: [
          'नगर निगम / नगर पालिका या टाउन वेंडिंग कमेटी से वेंडिंग प्रमाणपत्र या LoR प्राप्त करें।',
          'आधार और बैंक खाते के साथ CSC या श्रमसेतु से आवेदन करें।',
          'लोन के लिए अपनी नजदीकी बैंक शाखा चुनें।',
          'समय पर किस्त चुकाकर अगले ₹20,000 और ₹50,000 के लोन का लाभ पाएं।'
        ],
        rights: [
          'बिना गारंटी लोन: बैंक आपसे कोई जमीन के कागज, सोना या गारंटर नहीं मांग सकते।',
          'पंजीकृत विक्रेता सुरक्षा: आधिकारिक प्रमाणपत्र से काम करने का कानूनी आधार मिलता है।',
          'ब्याज सब्सिडी का हक: समय पर किस्त भरने पर 7% सब्सिडी सीधे खाते में आती है।',
          'दलाल से बचें: नगर पालिका हेल्पडेस्क या CSC से सीधे आवेदन करें।'
        ],
        audioSummary: 'पीएम स्वनिधि योजना से रेहड़ी-पटरी और ठेला चलाने वाले साथियों को बिना गारंटी के 10,000 से 50,000 रुपये का लोन और 7 प्रतिशत ब्याज सब्सिडी मिलती है।'
      }
    }
  ],

  states: [
    {
      id: 'up',
      en: 'Uttar Pradesh',
      hi: 'उत्तर प्रदेश',
      districts: [
        { en: 'Varanasi', hi: 'वाराणसी' },
        { en: 'Lucknow', hi: 'लखनऊ' },
        { en: 'Prayagraj', hi: 'प्रयागराज' },
        { en: 'Gorakhpur', hi: 'गोरखपुर' },
        { en: 'Jaunpur', hi: 'जौनपुर' }
      ]
    },
    {
      id: 'br',
      en: 'Bihar',
      hi: 'बिहार',
      districts: [
        { en: 'Patna', hi: 'पटना' },
        { en: 'Gaya', hi: 'गया' },
        { en: 'Muzaffarpur', hi: 'मुजफ्फरपुर' },
        { en: 'Darbhanga', hi: 'दरभंगा' },
        { en: 'Purnia', hi: 'पूर्णिया' }
      ]
    },
    {
      id: 'mh',
      en: 'Maharashtra',
      hi: 'महाराष्ट्र',
      districts: [
        { en: 'Pune', hi: 'पुणे' },
        { en: 'Nagpur', hi: 'नागपुर' },
        { en: 'Nashik', hi: 'नासिक' },
        { en: 'Thane', hi: 'ठाणे' },
        { en: 'Chhatrapati Sambhajinagar', hi: 'छत्रपति संभाजीनगर' }
      ]
    },
    {
      id: 'mp',
      en: 'Madhya Pradesh',
      hi: 'मध्य प्रदेश',
      districts: [
        { en: 'Bhopal', hi: 'भोपाल' },
        { en: 'Indore', hi: 'इंदौर' },
        { en: 'Jabalpur', hi: 'जबलपुर' },
        { en: 'Rewa', hi: 'रीवा' },
        { en: 'Sagar', hi: 'सागर' }
      ]
    },
    {
      id: 'rj',
      en: 'Rajasthan',
      hi: 'राजस्थान',
      districts: [
        { en: 'Jaipur', hi: 'जयपुर' },
        { en: 'Udaipur', hi: 'उदयपुर' },
        { en: 'Jodhpur', hi: 'जोधपुर' },
        { en: 'Barmer', hi: 'बाड़मेर' },
        { en: 'Kota', hi: 'कोटा' }
      ]
    },
    {
      id: 'jh',
      en: 'Jharkhand',
      hi: 'झारखंड',
      districts: [
        { en: 'Ranchi', hi: 'रांची' },
        { en: 'Dhanbad', hi: 'धनबाद' },
        { en: 'Hazaribagh', hi: 'हजारीबाग' },
        { en: 'Dumka', hi: 'दुमका' }
      ]
    },
    {
      id: 'od',
      en: 'Odisha',
      hi: 'ओडिशा',
      districts: [
        { en: 'Cuttack', hi: 'कटक' },
        { en: 'Kalahandi', hi: 'कालाहांडी' },
        { en: 'Koraput', hi: 'कोरापुट' },
        { en: 'Balasore', hi: 'बालासोर' }
      ]
    },
    {
      id: 'wb',
      en: 'West Bengal',
      hi: 'पश्चिम बंगाल',
      districts: [
        { en: 'Murshidabad', hi: 'मुर्शिदाबाद' },
        { en: 'Bankura', hi: 'बांकुड़ा' },
        { en: 'Purulia', hi: 'पुरुलिया' },
        { en: 'Malda', hi: 'मालदा' }
      ]
    }
  ],

  ifscDirectory: {
    SBIN0001234: { bank: 'State Bank of India (SBI)', branch: 'Gramin Vikas Branch, Main Market', district: 'Varanasi, UP' },
    PUNB0123400: { bank: 'Punjab National Bank (PNB)', branch: 'Block Road Branch', district: 'Patna, Bihar' },
    BARB0GRAMIN: { bank: 'Bank of Baroda', branch: 'Jan Dhan Sewa Kendra Branch', district: 'Jaipur, Rajasthan' },
    HDFC0000456: { bank: 'HDFC Bank', branch: 'District Collectorate Road', district: 'Pune, Maharashtra' },
    IPOS0000001: { bank: 'India Post Payments Bank (IPPB)', branch: 'Gramin Dak Sewa Branch', district: 'Pan-India Post Office' }
  },

  sampleTracking: {
    'MN-2026-8841': {
      id: 'MN-2026-8841',
      applicant: 'Ramesh Kumar Yadav',
      schemeId: 'mgnrega',
      schemeEn: 'MGNREGA Job Card & Wage Disbursement',
      schemeHi: 'मनरेगा जॉब कार्ड और मजदूरी भुगतान',
      locationEn: 'Chiraigaon Block, Varanasi (UP)',
      locationHi: 'चिरईगांव ब्लॉक, वाराणसी (उ.प्र.)',
      currentStep: 3, // 0..3 (3 = all 4 completed!)
      steps: [
        {
          key: 'submitted',
          date: '02 Dec 2026',
          status: 'done',
          enTitle: 'Application Submitted',
          hiTitle: 'आवेदन जमा किया गया',
          enDesc: 'Work demand & Job Card request registered at Gram Panchayat portal (Fee: ₹0).',
          hiDesc: 'ग्राम पंचायत पोर्टल पर काम की मांग और जॉब कार्ड आवेदन दर्ज हुआ (शुल्क: ₹0)।'
        },
        {
          key: 'verified',
          date: '04 Dec 2026',
          status: 'done',
          enTitle: 'Gram Panchayat / CSC Verification',
          hiTitle: 'ग्राम पंचायत / CSC सत्यापन',
          enDesc: 'Aadhaar & household bank passbook verified by Gram Rozgar Sevak.',
          hiDesc: 'ग्राम रोजगार सेवक द्वारा आधार और बैंक पासबुक का सत्यापन पूरा हुआ।'
        },
        {
          key: 'issued',
          date: '06 Dec 2026',
          status: 'done',
          enTitle: 'Job Card Issued',
          hiTitle: 'जॉब कार्ड जारी हुआ',
          enDesc: 'Job Card #UP-42-009-8841 issued; 14 days work allotted at Panchayat Check-Dam.',
          hiDesc: 'जॉब कार्ड #UP-42-009-8841 जारी हुआ और पंचायत चेक-डैम पर 14 दिन का काम मिला।'
        },
        {
          key: 'disbursed',
          date: '10 Dec 2026',
          status: 'done',
          enTitle: 'Wage Disbursed',
          hiTitle: 'मजदूरी खाते में भेजी गई',
          enDesc: '₹3,318 credited via DBT to SBI Account ending in ••••4821.',
          hiDesc: '₹3,318 सीधे आपके SBI खाते (••••4821) में DBT द्वारा भेजे गए।'
        }
      ]
    },
    'ES-2026-4192': {
      id: 'ES-2026-4192',
      applicant: 'Sunita Devi',
      schemeId: 'eshram',
      schemeEn: 'e-Shram Universal Worker Card',
      schemeHi: 'ई-श्रम कार्ड (असंगठित श्रमिक)',
      locationEn: 'Phulwari Sharif, Patna (Bihar)',
      locationHi: 'फुलवारी शरीफ, पटना (बिहार)',
      currentStep: 2,
      steps: [
        {
          key: 'submitted',
          date: '07 Dec 2026',
          status: 'done',
          enTitle: 'Application Submitted',
          hiTitle: 'आवेदन जमा किया गया',
          enDesc: 'e-Shram registration submitted with Aadhaar & PNB bank details.',
          hiDesc: 'आधार और PNB बैंक विवरण के साथ ई-श्रम पंजीकरण जमा हुआ।'
        },
        {
          key: 'verified',
          date: '08 Dec 2026',
          status: 'done',
          enTitle: 'Gram Panchayat / CSC Verification',
          hiTitle: 'ग्राम पंचायत / CSC सत्यापन',
          enDesc: 'Biometric e-KYC & occupation code (Domestic & Agri Labour) verified at CSC.',
          hiDesc: 'CSC केंद्र पर बायोमेट्रिक e-KYC और कार्य श्रेणी का सत्यापन पूरा हुआ।'
        },
        {
          key: 'issued',
          date: '09 Dec 2026',
          status: 'current',
          enTitle: 'e-Shram UAN Card Issued',
          hiTitle: 'ई-श्रम UAN कार्ड जारी',
          enDesc: 'UAN Card active with ₹2 Lakh accident cover; Aadhaar-NPCI bank seeding in progress.',
          hiDesc: '₹2 लाख दुर्घटना बीमा के साथ UAN कार्ड जारी; बैंक NPCI लिंकिंग प्रक्रिया में है।'
        },
        {
          key: 'disbursed',
          date: 'Pending',
          status: 'pending',
          enTitle: 'Scheme Benefits Linked',
          hiTitle: 'योजना लाभ सक्रियण',
          enDesc: 'Eligible state welfare & ration portability benefits activate after NPCI sync.',
          hiDesc: 'NPCI सिंक होते ही राज्य कल्याण लाभ सक्रिय हो जाएंगे।'
        }
      ]
    },
    'PM-2026-7033': {
      id: 'PM-2026-7033',
      applicant: 'Mahesh Vishwakarma',
      schemeId: 'pmsym',
      schemeEn: 'PM Shram Yogi Maandhan (PM-SYM)',
      schemeHi: 'पीएम श्रम योगी मानधन पेंशन',
      locationEn: 'Sanganer Block, Jaipur (Rajasthan)',
      locationHi: 'सांगानेर ब्लॉक, जयपुर (राजस्थान)',
      currentStep: 1,
      steps: [
        {
          key: 'submitted',
          date: '08 Dec 2026',
          status: 'done',
          enTitle: 'Application Submitted',
          hiTitle: 'आवेदन जमा किया गया',
          enDesc: 'Enrolled at age 32 with ₹120/month contribution + ₹120 Govt match.',
          hiDesc: '32 वर्ष की आयु में ₹120/माह अंशदान और ₹120 सरकारी योगदान के साथ पंजीकरण।'
        },
        {
          key: 'verified',
          date: '10 Dec 2026',
          status: 'current',
          enTitle: 'Gram Panchayat / CSC Verification',
          hiTitle: 'ग्राम पंचायत / CSC सत्यापन',
          enDesc: 'Bank auto-debit mandate verification in progress with Bank of Baroda.',
          hiDesc: 'बैंक ऑफ बड़ौदा के साथ ऑटो-डेबिट सत्यापन चल रहा है।'
        },
        {
          key: 'issued',
          date: 'Expected 13 Dec',
          status: 'pending',
          enTitle: 'Pension Card Issued',
          hiTitle: 'पेंशन कार्ड जारी होना',
          enDesc: 'Digital Shram Yogi Mandhan Card will be ready for download.',
          hiDesc: 'डिजिटल श्रम योगी मानधन कार्ड डाउनलोड के लिए तैयार होगा।'
        },
        {
          key: 'disbursed',
          date: 'At Age 60',
          status: 'pending',
          enTitle: 'Monthly Pension Active',
          hiTitle: '₹3,000 मासिक पेंशन सक्रिय',
          enDesc: '₹3,000/month guaranteed pension starts automatically at age 60.',
          hiDesc: '60 वर्ष की आयु पर हर माह ₹3,000 पक्की पेंशन शुरू होगी।'
        }
      ]
    }
  },

  helplines: [
    {
      number: '1800-11-1555',
      enTitle: 'MGNREGA Toll-Free Helpline',
      hiTitle: 'मनरेगा टोल-फ्री हेल्पलाइन',
      enDesc: 'Work denial, Job Card delay, or wage payment complaints',
      hiDesc: 'काम न मिलने, जॉब कार्ड या मजदूरी देरी की शिकायत',
      tag: '24x7 Free'
    },
    {
      number: '14434',
      enTitle: 'e-Shram & PM-SYM Helpline',
      hiTitle: 'ई-श्रम व श्रम योगी हेल्पलाइन',
      enDesc: 'e-Shram card update, UAN help & pension queries',
      hiDesc: 'ई-श्रम कार्ड सुधार, UAN और पेंशन सहायता',
      tag: 'Toll-Free'
    },
    {
      number: '14555',
      enTitle: 'Ayushman Bharat (PM-JAY)',
      hiTitle: 'आयुष्मान भारत हेल्पलाइन',
      enDesc: 'Hospital admission denial or ₹5 Lakh health card check',
      hiDesc: 'अस्पताल में भर्ती से मना करने या कार्ड जांच हेतु',
      tag: '24x7 Free'
    },
    {
      number: '15100',
      enTitle: 'NALSA Free Legal Aid',
      hiTitle: 'मुफ्त कानूनी सहायता (NALSA)',
      enDesc: 'Free lawyer & labour rights support for workers',
      hiDesc: 'मजदूरों के लिए मुफ्त वकील और कानूनी मदद',
      tag: 'Toll-Free'
    }
  ],

  centers: [
    {
      id: 'c1',
      type: 'panchayat',
      stateId: 'up',
      mapX: 95,
      mapY: 92,
      enName: 'Chiraigaon Gram Panchayat Bhavan',
      hiName: 'चिरईगांव ग्राम पंचायत भवन',
      enAddress: 'Near Primary School, Chiraigaon Block, Varanasi',
      hiAddress: 'प्राथमिक विद्यालय के पास, चिरईगांव ब्लॉक, वाराणसी',
      distance: '1.2 km',
      hours: '10:00 AM – 5:00 PM (Mon–Sat)',
      phone: '0542-2280112',
      enServices: ['Free MGNREGA Job Card (₹0)', 'Work Demand Receipt', 'Grievance Register'],
      hiServices: ['मुफ्त मनरेगा जॉब कार्ड (₹0)', 'काम की मांग रसीद', 'शिकायत रजिस्टर']
    },
    {
      id: 'c2',
      type: 'csc',
      stateId: 'up',
      mapX: 225,
      mapY: 72,
      enName: 'Jan Seva Kendra (CSC) — Rameshwar Bazar',
      hiName: 'जन सेवा केंद्र (CSC) — रामेश्वर बाजार',
      enAddress: 'Shop 4, Main Market Road, Varanasi',
      hiAddress: 'दुकान 4, मुख्य बाजार रोड, वाराणसी',
      distance: '2.4 km',
      hours: '9:00 AM – 7:00 PM (Daily)',
      phone: '98390-11223',
      enServices: ['e-Shram Biometric Registration', 'PM-SYM Pension Enrollment', 'Ayushman Card Print'],
      hiServices: ['ई-श्रम बायोमेट्रिक पंजीकरण', 'पीएम श्रम योगी पेंशन', 'आयुष्मान कार्ड प्रिंट']
    },
    {
      id: 'c3',
      type: 'labour',
      stateId: 'br',
      mapX: 345,
      mapY: 135,
      enName: 'District Labour & BOCW Facilitation Desk',
      hiName: 'जिला श्रम एवं BOCW सहायता केंद्र',
      enAddress: 'Block Campus, Phulwari Sharif, Patna',
      hiAddress: 'प्रखंड परिसर, फुलवारी शरीफ, पटना',
      distance: '3.1 km',
      hours: '10:00 AM – 5:00 PM (Mon–Fri)',
      phone: '0612-2550410',
      enServices: ['90-Day BOCW Certificate Help', 'Construction Toolkit Grant', 'Wage Dispute Ombudsman'],
      hiServices: ['90 दिन BOCW प्रमाणपत्र मदद', 'औजार सहायता आवेदन', 'मजदूरी विवाद निवारण']
    },
    {
      id: 'c4',
      type: 'csc',
      stateId: 'mh',
      mapX: 155,
      mapY: 165,
      enName: 'Aaple Sarkar Seva Kendra (CSC)',
      hiName: 'आपले सरकार सेवा केंद्र (CSC)',
      enAddress: 'Near Bus Stand, Chakan, Pune District',
      hiAddress: 'बस स्टैंड के पास, चाकण, पुणे जिला',
      distance: '1.8 km',
      hours: '9:30 AM – 6:30 PM (Mon–Sat)',
      phone: '020-2789045',
      enServices: ['BOCW Mahakamgar Registration', 'PM SVANidhi Form', 'Bank Aadhaar Seeding Check'],
      hiServices: ['BOCW निर्माण कामगार पंजीकरण', 'पीएम स्वनिधि फॉर्म', 'बैंक आधार लिंकिंग जांच']
    }
  ]
};
