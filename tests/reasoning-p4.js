(function () {
  var arr = window.MPSC_TESTS || [], t = null; for (var i = 0; i < arr.length; i++) { if (arr[i].id === 'reasoning-topicwise-04') { t = arr[i]; break; } }
  if (t) t.questions.push(
    {
      section: "8: Syllogism & Logical Deduction",
      sectionMr: "८: तर्क व अनुमान",
      question: "Statement: 'If it rains, the match will be cancelled.'\nWhich of the following is logically equivalent to this statement?",
      questionMr: "विधान: 'जर पाऊस पडला, तर सामना रद्द होईल.'\nखालीलपैकी कोणते विधान या विधानाशी तार्किकदृष्ट्या समतुल्य आहे?",
      options: ["If the match is cancelled, it rained", "If the match is not cancelled, it did not rain", "If it does not rain, the match will not be cancelled", "The match is cancelled only if it rains"],
      optionsMr: ["सामना रद्द झाला, तर पाऊस पडला", "सामना रद्द झाला नाही, तर पाऊस पडला नाही", "पाऊस पडला नाही, तर सामना रद्द होणार नाही", "फक्त पाऊस पडल्यासच सामना रद्द होतो"],
      answer: 1,
      explanation: "The contrapositive of 'If P then Q' is 'If not Q then not P'. Thus 'If the match is not cancelled, it did not rain' is logically equivalent.",
      explanationMr: "'जर P तर Q' चे विरुद्धार्थक (Contrapositive) 'जर Q नाही तर P नाही' असते. म्हणून 'सामना रद्द झाला नाही, तर पाऊस पडला नाही' हे समतुल्य आहे."
    },
    {
      section: "8: Syllogism & Logical Deduction",
      sectionMr: "८: तर्क व अनुमान",
      question: "Statements:\n1. Only a few trees are green.\n2. All green are fresh.\nConclusions:\nI. Some trees are not green.\nII. Some fresh are trees.",
      questionMr: "विधाने:\n१. फक्त काही झाडे हिरवी आहेत.\n२. सर्व हिरवे ताजे आहेत.\nनिष्कर्ष:\nI. काही झाडे हिरवी नाहीत.\nII. काही ताजे झाडे आहेत.",
      options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
      optionsMr: ["फक्त I बरोबर", "फक्त II बरोबर", "I आणि II दोन्ही बरोबर", "दोन्ही चूक"],
      answer: 2,
      explanation: "'Only a few trees are green' means 'Some trees are green AND some trees are not green' (so I follows). Since some trees are green and all green are fresh, some fresh are trees (II follows).",
      explanationMr: "'फक्त काही' म्हणजे काही आहेत आणि काही नाहीत (I बरोबर). काही झाडे हिरवी व सर्व हिरवे ताजे असल्याने काही ताजे झाडे आहेत (II बरोबर)."
    },
    {
      section: "8: Syllogism & Logical Deduction",
      sectionMr: "८: तर्क व अनुमान",
      question: "Either A will win or B will win. A did not win. What can be concluded?",
      questionMr: "एकतर A जिंकेल किंवा B जिंकेल. A जिंकला नाही. यावरून काय निष्कर्ष निघतो?",
      options: ["B won", "B did not win", "Both lost", "Cannot be determined"],
      optionsMr: ["B जिंकला", "B जिंकला नाही", "दोघेही हरले", "सांगता येत नाही"],
      answer: 0,
      explanation: "By disjunctive syllogism (A ∨ B, ¬A ⊢ B), B won.",
      explanationMr: "वैकल्पिक न्यायवाक्यानुसार (A किंवा B; A नाही ⇒ B), B जिंकला."
    },
    {
      section: "8: Syllogism & Logical Deduction",
      sectionMr: "८: तर्क व अनुमान",
      question: "Statements:\n1. All stars are moons.\n2. All moons are planets.\n3. No planet is a sun.\nConclusions:\nI. No star is a sun.\nII. Some planets are stars.",
      questionMr: "विधाने:\n१. सर्व तारे चंद्र आहेत.\n२. सर्व चंद्र ग्रह आहेत.\n३. एकही ग्रह सूर्य नाही.\nनिष्कर्ष:\nI. एकही तारा सूर्य नाही.\nII. काही ग्रह तारे आहेत.",
      options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
      optionsMr: ["फक्त I बरोबर", "फक्त II बरोबर", "I आणि II दोन्ही बरोबर", "दोन्ही चूक"],
      answer: 2,
      explanation: "All stars are inside planets, and no planet is a sun ⇒ No star is a sun (I). Also, all stars are planets ⇒ Some planets are stars (II).",
      explanationMr: "सर्व तारे ग्रहांत येतात व एकही ग्रह सूर्य नाही, म्हणून I बरोबर; तसेच सर्व तारे ग्रह असल्याने काही ग्रह तारे आहेत (II बरोबर)."
    },
    {
      section: "8: Syllogism & Logical Deduction",
      sectionMr: "८: तर्क व अनुमान",
      question: "On an island, Knights always tell the truth and Knaves always lie. You meet two residents P and Q. P says, 'We are both Knaves.' What are P and Q?",
      questionMr: "एका बेटावर 'नाईट्स' नेहमी खरे बोलतात आणि 'नेव्ह्ज' नेहमी खोटे बोलतात. P म्हणतो, 'आम्ही दोघेही नेव्ह्ज आहोत.' तर P आणि Q कोण आहेत?",
      options: ["P is Knight, Q is Knave", "P is Knave, Q is Knight", "Both are Knaves", "Both are Knights"],
      optionsMr: ["P नाईट, Q नेव्ह", "P नेव्ह, Q नाईट", "दोघेही नेव्ह्ज", "दोघेही नाईट्स"],
      answer: 1,
      explanation: "A Knight cannot say 'I am a Knave', so P must be a Knave. Since P is a Knave, his statement 'We are both Knaves' is false, meaning Q cannot be a Knave — so Q is a Knight.",
      explanationMr: "खरे बोलणारा स्वतःला खोटे म्हणू शकत नाही, म्हणून P खोटा (Knave) आहे. त्याचे विधान खोटे असल्याने दोघे खोटे नाहीत, म्हणून Q खरा (Knight) आहे."
    },
    {
      section: "8: Syllogism & Logical Deduction",
      sectionMr: "८: तर्क व अनुमान",
      question: "Statements:\n1. Some papers are files.\n2. Some files are folders.\n3. All folders are bags.\nConclusions:\nI. Some bags are files.\nII. Some bags are papers.",
      questionMr: "विधाने:\n१. काही कागद फाईल्स आहेत.\n२. काही फाईल्स फोल्डर आहेत.\n३. सर्व फोल्डर बॅगा आहेत.\nनिष्कर्ष:\nI. काही बॅगा फाईल्स आहेत.\nII. काही बॅगा कागद आहेत.",
      options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
      optionsMr: ["फक्त I बरोबर", "फक्त II बरोबर", "I आणि II दोन्ही बरोबर", "दोन्ही चूक"],
      answer: 0,
      explanation: "Some files are folders and all folders are bags ⇒ Some bags are files (I follows). Papers and bags have no definite overlap (II does not follow).",
      explanationMr: "काही फाईल्स फोल्डर व सर्व फोल्डर बॅगा असल्याने काही बॅगा फाईल्स आहेत (I बरोबर). कागद व बॅगांचा निश्चित संबंध नाही (II चूक)."
    },
    {
      section: "8: Syllogism & Logical Deduction",
      sectionMr: "८: तर्क व अनुमान",
      question: "All students in this class are hardworking. Rohit is not hardworking. Which conclusion is valid?",
      questionMr: "या वर्गातील सर्व विद्यार्थी मेहनती आहेत. रोहित मेहनती नाही. यावरून कोणता निष्कर्ष निघतो?",
      options: ["Rohit is a student in this class", "Rohit is not a student in this class", "Some students are not hardworking", "Rohit is intelligent"],
      optionsMr: ["रोहित या वर्गातील विद्यार्थी आहे", "रोहित या वर्गातील विद्यार्थी नाही", "काही विद्यार्थी मेहनती नाहीत", "रोहित हुशार आहे"],
      answer: 1,
      explanation: "Since every student in this class is hardworking and Rohit is not hardworking, Rohit cannot be a student in this class.",
      explanationMr: "वर्गातील सर्व विद्यार्थी मेहनती असल्याने आणि रोहित मेहनती नसल्याने रोहित या वर्गातील विद्यार्थी नाही."
    },
    {
      section: "8: Syllogism & Logical Deduction",
      sectionMr: "८: तर्क व अनुमान",
      question: "Statements:\n1. No table is a chair.\n2. No chair is a sofa.\nConclusions:\nI. No table is a sofa.\nII. Some sofas are tables.",
      questionMr: "विधाने:\n१. एकही टेबल खुर्ची नाही.\n२. एकही खुर्ची सोफा नाही.\nनिष्कर्ष:\nI. एकही टेबल सोफा नाही.\nII. काही सोफे टेबल आहेत.",
      options: ["Only I follows", "Only II follows", "Either I or II follows", "Neither I nor II follows"],
      optionsMr: ["फक्त I बरोबर", "फक्त II बरोबर", "I किंवा II बरोबर", "दोन्ही चूक"],
      answer: 2,
      explanation: "Table and Sofa have no definite relation from the two 'No' statements. Since I ('No') and II ('Some') form a complementary pair, Either I or II follows.",
      explanationMr: "दोन नकारात्मक विधानांवरून टेबल व सोफा यांचा निश्चित संबंध ठरत नाही; परंतु I व II ही पूरक जोडी असल्याने 'I किंवा II बरोबर' येते."
    },
    {
      section: "8: Syllogism & Logical Deduction",
      sectionMr: "८: तर्क व अनुमान",
      question: "If 'All A are B' is TRUE, which of the following statements MUST be FALSE?",
      questionMr: "जर 'सर्व A हे B आहेत' हे विधान सत्य असेल, तर खालीलपैकी कोणते विधान निश्चितपणे असत्य असले पाहिजे?",
      options: ["Some A are B", "Some B are A", "No A is B", "All B are A"],
      optionsMr: ["काही A हे B आहेत", "काही B हे A आहेत", "एकही A हा B नाही", "सर्व B हे A आहेत"],
      answer: 2,
      explanation: "'All A are B' and 'No A is B' are contraries (assuming A is non-empty); if all A are B, 'No A is B' must be false.",
      explanationMr: "'सर्व A हे B आहेत' सत्य असल्यास 'एकही A हा B नाही' हे विधान निश्चितपणे असत्य ठरते."
    },
    {
      section: "8: Syllogism & Logical Deduction",
      sectionMr: "८: तर्क व अनुमान",
      question: "Statements:\n1. All laptops are computers.\n2. Some computers are tablets.\nConclusions:\nI. Some laptops are tablets.\nII. All tablets being laptops is a possibility.",
      questionMr: "विधाने:\n१. सर्व लॅपटॉप संगणक आहेत.\n२. काही संगणक टॅबलेट आहेत.\nनिष्कर्ष:\nI. काही लॅपटॉप टॅबलेट आहेत.\nII. सर्व टॅबलेट लॅपटॉप असण्याची शक्यता आहे.",
      options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
      optionsMr: ["फक्त I बरोबर", "फक्त II बरोबर", "दोन्ही बरोबर", "दोन्ही चूक"],
      answer: 1,
      explanation: "There is no definite overlap between laptops and tablets (I fails), but there is no negative restriction either, so all tablets being laptops is possible (II follows).",
      explanationMr: "निश्चित संबंध नसल्याने I चूक, परंतु नकारात्मक बंधन नसल्याने सर्व टॅबलेट लॅपटॉप असण्याची शक्यता (II) बरोबर आहे."
    },
    // =========================================================================
    // Topic 9: Statements, Assumptions & Critical Reasoning (Q161 - Q180)
    // =========================================================================
    {
      section: "9: Statements, Assumptions & Critical Reasoning",
      sectionMr: "९: विधाने, गृहीतके व युक्तिवाद",
      question: "[MPSC PYQ 2026] Assertion (A): Cotton is grown in alluvial soils.\nReason (R): Alluvial soils are very fertile.\nChoose the correct option:",
      questionMr: "[MPSC PYQ 2026] विधान (A): कापूस गाळाच्या (Alluvial) मृदेत पिकवला जातो.\nकारण (R): गाळाची मृदा अत्यंत सुपीक असते.\nयोग्य पर्याय निवडा:",
      options: ["Both (A) and (R) are true, and (R) is the correct explanation of (A)", "Both (A) and (R) are true, but (R) is NOT the correct explanation of (A)", "(A) is true, but (R) is false", "(A) is false, but (R) is true"],
      optionsMr: ["(A) आणि (R) दोन्ही सत्य असून (R) हे (A) चे योग्य स्पष्टीकरण आहे", "(A) आणि (R) दोन्ही सत्य आहेत, पण (R) हे (A) चे योग्य स्पष्टीकरण नाही", "(A) सत्य, पण (R) असत्य", "(A) असत्य, पण (R) सत्य"],
      answer: 0,
      explanation: "Per MPSC 2026 official key, both Assertion (A) and Reason (R) are true, and the high fertility of alluvial soil (R) explains why cotton is grown in it (A).",
      explanationMr: "MPSC २०२६ च्या अधिकृत उत्तरतालिकेनुसार (A) आणि (R) दोन्ही सत्य असून गाळाच्या मृदेची सुपीकता (R) हे (A) चे योग्य स्पष्टीकरण आहे."
    },
    {
      section: "9: Statements, Assumptions & Critical Reasoning",
      sectionMr: "९: विधाने, गृहीतके व युक्तिवाद",
      question: "[MPSC PYQ 2022] Statement: 'Smoking is injurious to health.' — A statutory warning printed on cigarette packets.\nAssumptions:\n(i) People read printed warnings on cigarette packets.\n(ii) Smoking is dangerous to health.\nWhich assumption(s) is/are implicit?",
      questionMr: "[MPSC PYQ 2022] विधान: 'धूम्रपान आरोग्यास हानिकारक आहे.' — सिगारेटच्या पाकिटावर छापलेला वैधानिक इशारा.\nगृहीतके:\n(i) लोक सिगारेटच्या पाकिटावरील छापील इशारा वाचतात.\n(ii) धूम्रपान आरोग्यासाठी धोकादायक आहे.\nकोणते गृहीतक अंतर्निहित आहे?",
      options: ["Only (i) is implicit", "Only (ii) is implicit", "Both (i) and (ii) are correct", "Neither (i) nor (ii) is implicit"],
      optionsMr: ["फक्त (i) अंतर्निहित आहे", "फक्त (ii) अंतर्निहित आहे", "(i) आणि (ii) दोन्ही बरोबर आहेत", "दोन्हीही अंतर्निहित नाहीत"],
      answer: 2,
      explanation: "Printing a warning assumes people will read it (i), and the warning itself states that smoking is dangerous/injurious to health (ii). Thus both (i) and (ii) are implicit.",
      explanationMr: "इशारा छापण्यामागे लोक तो वाचतील (i) आणि धूम्रपान आरोग्यास धोकादायक आहे (ii) ही दोन्ही गृहीतके अंतर्निहित आहेत."
    },
    {
      section: "9: Statements, Assumptions & Critical Reasoning",
      sectionMr: "९: विधाने, गृहीतके व युक्तिवाद",
      question: "[MPSC PYQ 2021] Statements:\n(I) Mr. Hari was killed in a fire.\n(II) A fire broke out in the company.\nDetermine the cause-and-effect relationship:",
      questionMr: "[MPSC PYQ 2021] विधाने:\n(I) श्री. हरी आगीत मरण पावले.\n(II) कंपनीत आग लागली.\nकार्यकारणभाव (Cause & Effect) ठरवा:",
      options: ["Statement I is the cause and Statement II is its effect", "Statement II is the cause and Statement I is its effect", "Both I and II are effects of independent causes", "None of the above"],
      optionsMr: ["विधान I हे कारण आणि II हा त्याचा परिणाम आहे", "विधान II हे कारण आणि I हा त्याचा परिणाम आहे", "दोन्ही विधाने स्वतंत्र कारणांचे परिणाम आहेत", "वरीलपैकी काहीही नाही"],
      answer: 3,
      explanation: "There is no definite evidence linking Mr. Hari's death to the specific fire in the company (it is not stated that Mr. Hari was in that company or it was the same fire). Hence 'None of the above' (per MPSC 2021 official key).",
      explanationMr: "श्री. हरी कंपनीतच होते किंवा दोन्ही घटना एकाच आगीशी संबंधित आहेत याचा निश्चित पुरावा नाही. त्यामुळे MPSC २०२१ उत्तरतालिकेनुसार 'वरीलपैकी काहीही नाही' हे उत्तर बरोबर आहे."
    },
    {
      section: "9: Statements, Assumptions & Critical Reasoning",
      sectionMr: "९: विधाने, गृहीतके व युक्तिवाद",
      question: "[MPSC PYQ 2019] Argument: 'Every morning at 6 am, our neighbourhood temple plays the Bhagavad Geeta on loudspeakers, and everyone hears it. Therefore, all residents of our neighbourhood understand the philosophy of the Geeta.'\nWhat is the main flaw in this argument?",
      questionMr: "[MPSC PYQ 2019] युक्तिवाद: 'दररोज सकाळी ६ वाजता आमच्या परिसरातील मंदिरात लाऊडस्पीकरवर भगवद्गीता लावली जाते आणि ती सर्वांना ऐकू येते. म्हणूनच परिसरातील सर्व रहिवाशांना गीतेचे तत्त्वज्ञान समजते.'\nया युक्तिवादातील मुख्य दोष कोणता?",
      options: ["It ignores people who wake up after 6 am", "It assumes loudspeakers are audible everywhere", "Awareness (hearing) is not the same as understanding", "It assumes all residents belong to the same faith"],
      optionsMr: ["सकाळी ६ नंतर उठणाऱ्यांचा विचार केलेला नाही", "लाऊडस्पीकर सर्वत्र ऐकू येतो असे गृहीत धरले आहे", "जाण असणे (ऐकू येणे) म्हणजे समजणे नव्हे", "सर्व रहिवासी एकाच धर्माचे आहेत असे मानले आहे"],
      answer: 2,
      explanation: "Merely hearing or being aware of the recitation does not mean one understands its philosophy. The flaw is equating awareness with understanding.",
      explanationMr: "केवळ ऐकू येणे किंवा माहिती असणे म्हणजे त्याचा अर्थ किंवा तत्त्वज्ञान समजणे नव्हे — हा या युक्तिवादातील मुख्य दोष आहे."
    },
    {
      section: "9: Statements, Assumptions & Critical Reasoning",
      sectionMr: "९: विधाने, गृहीतके व युक्तिवाद",
      question: "[MPSC PYQ 2019] Argument: 'Cycling without a helmet should NOT be banned by law, because even though it is risky, adults should be free to take risks that endanger only themselves.'\nWhich of the following policies is supported by the exact same principle?",
      questionMr: "[MPSC PYQ 2019] युक्तिवाद: 'हेल्मेटशिवाय सायकल चालवण्यावर कायद्याने बंदी नसावी; कारण ते धोकादायक असले तरी प्रौढ व्यक्तींना स्वतःचा जीव धोक्यात घालण्याचे स्वातंत्र्य असावे.'\nखालीलपैकी कोणते धोरण याच तत्त्वाचे समर्थन करते?",
      options: ["Speed limits on highways should be abolished", "Recreational drinks or drugs should be legalised", "Seat belts in cars carrying children should be optional", "Smoking in public buses should be permitted"],
      optionsMr: ["महामार्गावरील वेग मर्यादा रद्द करावी", "मनोरंजनासाठीची पेये किंवा मादक पदार्थ कायदेशीर करावेत", "मुले असलेल्या कारमध्ये सीट बेल्ट ऐच्छिक असावा", "सार्वजनिक बसेसमध्ये धूम्रपानास परवानगी द्यावी"],
      answer: 1,
      explanation: "The principle is that the law should not ban activities that pose a risk only to the consenting adult performing them (not to others). Among the options, legalising recreational drinks or drugs for adults follows the same self-harm/autonomy principle.",
      explanationMr: "केवळ स्वतःला धोका पोहोचवणाऱ्या कृतींवर कायद्याने बंदी नसावी, या तत्त्वाशी 'मनोरंजनासाठीची पेये किंवा मादक पदार्थ कायदेशीर करावेत' हे धोरण सुसंगत आहे."
    },
    {
      section: "9: Statements, Assumptions & Critical Reasoning",
      sectionMr: "९: विधाने, गृहीतके व युक्तिवाद",
      question: "Statement: 'Please do not use mobile phones inside the ICU.' — A notice at a hospital.\nAssumptions:\nI. Visitors may carry mobile phones into the ICU.\nII. Mobile phones may interfere with medical equipment or disturb patients.",
      questionMr: "विधान: 'कृपया आयसीयू (ICU) मध्ये मोबाईल फोन वापरू नयेत.' — रुग्णालयातील सूचना.\nगृहीतके:\nI. अभ्यागत आयसीयूमध्ये मोबाईल फोन आणू शकतात.\nII. मोबाईल फोनमुळे वैद्यकीय उपकरणांमध्ये अडथळा येऊ शकतो किंवा रुग्णांना त्रास होऊ शकतो.",
      options: ["Only I is implicit", "Only II is implicit", "Both I and II are implicit", "Neither I nor II is implicit"],
      optionsMr: ["फक्त I अंतर्निहित", "फक्त II अंतर्निहित", "I आणि II दोन्ही अंतर्निहित", "दोन्ही अंतर्निहित नाहीत"],
      answer: 2,
      explanation: "The notice is put up because visitors carry phones (I) and using them in the ICU causes interference/disturbance (II).",
      explanationMr: "लोक मोबाईल आणतात (I) आणि त्यांच्या वापराने अडथळा/त्रास होतो (II) म्हणूनच ही सूचना लावली जाते. दोन्ही गृहीतके अंतर्निहित आहेत."
    },
    {
      section: "9: Statements, Assumptions & Critical Reasoning",
      sectionMr: "९: विधाने, गृहीतके व युक्तिवाद",
      question: "Statement: Should there be a complete ban on single-use plastic bags?\nArguments:\nI. Yes, it causes severe environmental pollution and chokes drainage systems.\nII. No, plastic bags are very cheap and convenient for daily shopping.",
      questionMr: "विधान: एकदाच वापरल्या जाणाऱ्या प्लास्टिक पिशव्यांवर पूर्ण बंदी घालावी का?\nयुक्तिवाद:\nI. होय, यामुळे मोठे पर्यावरणीय प्रदूषण होते आणि गटारे तुंबतात.\nII. नाही, प्लास्टिक पिशव्या स्वस्त आणि रोजच्या खरेदीसाठी सोयीस्कर असतात.",
      options: ["Only I is strong", "Only II is strong", "Both I and II are strong", "Neither I nor II is strong"],
      optionsMr: ["फक्त I प्रबळ आहे", "फक्त II प्रबळ आहे", "I आणि II दोन्ही प्रबळ आहेत", "दोन्ही प्रबळ नाहीत"],
      answer: 0,
      explanation: "Environmental harm and public infrastructure damage (I) is a strong, substantial argument. Mere cheapness/convenience (II) is weak against severe ecological damage.",
      explanationMr: "पर्यावरण व सार्वजनिक आरोग्याचे नुकसान (I) हा प्रबळ युक्तिवाद आहे; केवळ स्वस्तपणा व सोय (II) हा कमकुवत युक्तिवाद आहे."
    },
    {
      section: "9: Statements, Assumptions & Critical Reasoning",
      sectionMr: "९: विधाने, गृहीतके व युक्तिवाद",
      question: "Statement: Many students in rural schools are dropping out after Class 8.\nCourses of Action:\nI. The government should provide scholarships and transport facilities for secondary schooling.\nII. All rural schools should be closed down.",
      questionMr: "विधान: ग्रामीण शाळांमधील अनेक विद्यार्थी इयत्ता ८ वी नंतर शाळा सोडत आहेत.\nउपाययोजना:\nI. शासनाने माध्यमिक शिक्षणासाठी शिष्यवृत्ती व वाहतूक सुविधा उपलब्ध करून द्याव्यात.\nII. सर्व ग्रामीण शाळा बंद कराव्यात.",
      options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither I nor II follows"],
      optionsMr: ["फक्त I योग्य", "फक्त II योग्य", "I आणि II दोन्ही योग्य", "दोन्ही अयोग्य"],
      answer: 0,
      explanation: "Course I addresses financial and accessibility barriers constructively. Course II is extreme and counterproductive.",
      explanationMr: "उपाययोजना I व्यावहारिक व सकारात्मक आहे, तर II अत्यंत चुकीची व नुकसानकारक आहे."
    },
    {
      section: "9: Statements, Assumptions & Critical Reasoning",
      sectionMr: "९: विधाने, गृहीतके व युक्तिवाद",
      question: "Assertion (A): The boiling point of water decreases at high altitudes.\nReason (R): Atmospheric pressure decreases as altitude increases.",
      questionMr: "विधान (A): उंच डोंगरावर पाण्याचा उत्कलनांक (Boiling point) कमी होतो.\nकारण (R): उंची वाढल्यास वातावरणीय दाब कमी होतो.",
      options: ["Both A and R are true, and R is the correct explanation of A", "Both A and R are true, but R is not the correct explanation of A", "A is true, R is false", "A is false, R is true"],
      optionsMr: ["A आणि R दोन्ही सत्य असून R हे A चे योग्य स्पष्टीकरण आहे", "A आणि R दोन्ही सत्य पण R योग्य स्पष्टीकरण नाही", "A सत्य, R असत्य", "A असत्य, R सत्य"],
      answer: 0,
      explanation: "Lower atmospheric pressure at high altitudes means water boils at a lower temperature. Both A and R are true, and R explains A.",
      explanationMr: "उंचीवर हवेचा दाब कमी झाल्याने पाणी कमी तापमानाला उकळते. दोन्ही सत्य असून R हे A चे योग्य स्पष्टीकरण आहे."
    },
    {
      section: "9: Statements, Assumptions & Critical Reasoning",
      sectionMr: "९: विधाने, गृहीतके व युक्तिवाद",
      question: "Statement: 'If you want to learn coding quickly, join Institute X.' — An advertisement.\nAssumptions:\nI. People want to learn coding quickly.\nII. Institute X teaches coding.",
      questionMr: "विधान: 'जर तुम्हाला कोडिंग लवकर शिकायचे असेल, तर इन्स्टिट्यूट X मध्ये प्रवेश घ्या.' — एक जाहिरात.\nगृहीतके:\nI. लोकांना कोडिंग लवकर शिकण्याची इच्छा असते.\nII. इन्स्टिट्यूट X मध्ये कोडिंग शिकवले जाते.",
      options: ["Only I is implicit", "Only II is implicit", "Both I and II are implicit", "Neither I nor II is implicit"],
      optionsMr: ["फक्त I अंतर्निहित", "फक्त II अंतर्निहित", "I आणि II दोन्ही अंतर्निहित", "दोन्ही अंतर्निहित नाहीत"],
      answer: 2,
      explanation: "The advertisement assumes both that there is demand for quick coding learning (I) and that Institute X offers coding courses (II).",
      explanationMr: "लोकांची मागणी (I) आणि संस्थेची शिकवण्याची क्षमता (II) ही दोन्ही गृहीतके जाहिरातीत अंतर्निहित आहेत."
    },
    {
      section: "9: Statements, Assumptions & Critical Reasoning",
      sectionMr: "९: विधाने, गृहीतके व युक्तिवाद",
      question: "Statements:\nI. Heavy rains lashed the city over the last three days.\nII. Waterlogging occurred in low-lying areas of the city, disrupting traffic.",
      questionMr: "विधाने:\nI. गेल्या तीन दिवसांत शहरात मुसळधार पाऊस पडला.\nII. शहरातील सखल भागात पाणी साचल्याने वाहतूक विस्कळीत झाली.",
      options: ["I is cause, II is effect", "II is cause, I is effect", "Both are independent causes", "Both are effects of independent causes"],
      optionsMr: ["I कारण आणि II परिणाम आहे", "II कारण आणि I परिणाम आहे", "दोन्ही स्वतंत्र कारणे आहेत", "दोन्ही स्वतंत्र कारणांचे परिणाम आहेत"],
      answer: 0,
      explanation: "Heavy rain (I) directly caused the waterlogging and traffic disruption (II).",
      explanationMr: "मुसळधार पाऊस (I) हे कारण असून पाणी साचणे व वाहतूक विस्कळीत होणे (II) हा त्याचा परिणाम आहे."
    },
    {
      section: "9: Statements, Assumptions & Critical Reasoning",
      sectionMr: "९: विधाने, गृहीतके व युक्तिवाद",
      question: "Statement: Should voting be made compulsory in India?\nArguments:\nI. Yes, it will increase voter turnout and strengthen democracy.\nII. No, forcing citizens to vote violates their freedom of choice.",
      questionMr: "विधान: भारतात मतदान सक्तीचे करावे का?\nयुक्तिवाद:\nI. होय, यामुळे मतदानाची टक्केवारी वाढेल आणि लोकशाही बळकट होईल.\nII. नाही, नागरिकांवर मतदानाची सक्ती करणे त्यांच्या निवड स्वातंत्र्याचे उल्लंघन आहे.",
      options: ["Only I is strong", "Only II is strong", "Both I and II are strong", "Neither I nor II is strong"],
      optionsMr: ["फक्त I प्रबळ", "फक्त II प्रबळ", "I आणि II दोन्ही प्रबळ", "दोन्ही कमकुवत"],
      answer: 2,
      explanation: "Both arguments present valid, well-reasoned democratic perspectives (higher participation vs. individual liberty).",
      explanationMr: "लोकशाही बळकटी (I) आणि निवड स्वातंत्र्य (II) हे दोन्ही युक्तिवाद आपापल्या परीने प्रबळ आहेत."
    },
    {
      section: "9: Statements, Assumptions & Critical Reasoning",
      sectionMr: "९: विधाने, गृहीतके व युक्तिवाद",
      question: "Statement: A major cyberattack leaked customer data from Bank Z.\nCourses of Action:\nI. Bank Z should immediately patch the vulnerability and inform affected customers.\nII. Bank Z should permanently shut down all online banking services.",
      questionMr: "विधान: एका मोठ्या सायबर हल्ल्यात बँक Z मधील ग्राहकांचा डेटा लीक झाला.\nउपाययोजना:\nI. बँक Z ने तात्काळ सुरक्षा त्रुटी दुरुस्त करावी व संबंधित ग्राहकांना कळवावे.\nII. बँक Z ने सर्व ऑनलाइन बँकिंग सेवा कायमच्या बंद कराव्यात.",
      options: ["Only I follows", "Only II follows", "Both follow", "Neither follows"],
      optionsMr: ["फक्त I योग्य", "फक्त II योग्य", "दोन्ही योग्य", "दोन्ही अयोग्य"],
      answer: 0,
      explanation: "Patching the security flaw and notifying customers (I) is the right corrective step; shutting down online banking permanently (II) is disproportionate.",
      explanationMr: "त्रुटी दुरुस्त करून ग्राहकांना सतर्क करणे (I) योग्य आहे; सेवा कायमची बंद करणे (II) अयोग्य आहे."
    },
    {
      section: "9: Statements, Assumptions & Critical Reasoning",
      sectionMr: "९: विधाने, गृहीतके व युक्तिवाद",
      question: "Assertion (A): Copper is used to make electric wires.\nReason (R): Copper is a poor conductor of electricity.",
      questionMr: "विधान (A): विद्युत तारा बनवण्यासाठी तांब्याचा वापर केला जातो.\nकारण (R): तांबे हे विजेचे दुर्वाहक आहे.",
      options: ["Both A and R are true", "Both A and R are false", "A is true, R is false", "A is false, R is true"],
      optionsMr: ["A आणि R दोन्ही सत्य", "A आणि R दोन्ही असत्य", "A सत्य, R असत्य", "A असत्य, R सत्य"],
      answer: 2,
      explanation: "Copper is used for wires (A is true) because it is a very GOOD conductor of electricity, not a poor conductor (R is false).",
      explanationMr: "तांबे तारांसाठी वापरले जाते (A सत्य), कारण ते विजेचे उत्तम सुवाहक आहे, दुर्वाहक नाही (R असत्य)."
    },
    {
      section: "9: Statements, Assumptions & Critical Reasoning",
      sectionMr: "९: विधाने, गृहीतके व युक्तिवाद",
      question: "Statement: 'Buy pure organic honey from Farm Fresh — no added sugar.'\nWhich of the following can be inferred from this statement?",
      questionMr: "विधान: 'फार्म फ्रेशचे शुद्ध सेंद्रिय मध खरेदी करा — कोणतीही अतिरिक्त साखर नाही.'\nया विधानावरून काय अनुमान काढता येते?",
      options: ["All other brands add sugar to honey", "Some consumers prefer honey without added sugar", "Organic honey is cheaper than regular honey", "Farm Fresh sells only honey"],
      optionsMr: ["इतर सर्व ब्रँड मधात साखर मिसळतात", "काही ग्राहकांना अतिरिक्त साखर नसलेले मध आवडते", "सेंद्रिय मध नेहमीच्या मधापेक्षा स्वस्त असते", "फार्म फ्रेश फक्त मधच विकते"],
      answer: 1,
      explanation: "Highlighting 'no added sugar' implies that some consumers value or prefer honey without added sugar. The other options overgeneralize.",
      explanationMr: "'अतिरिक्त साखर नाही' या वैशिष्ट्याचा उल्लेख दर्शवतो की काही ग्राहकांना साखरविरहित मध पसंत असते."
    },
    {
      section: "9: Statements, Assumptions & Critical Reasoning",
      sectionMr: "९: विधाने, गृहीतके व युक्तिवाद",
      question: "Statements:\nI. The prices of vegetables have risen sharply this month.\nII. Unseasonal hailstorms damaged standing vegetable crops across the state.",
      questionMr: "विधाने:\nI. या महिन्यात भाज्यांचे दर मोठ्या प्रमाणात वाढले आहेत.\nII. अवकाळी गारपिटीमुळे राज्यातील उभ्या भाजीपाला पिकांचे नुकसान झाले.",
      options: ["I is cause, II is effect", "II is cause, I is effect", "Both are independent effects", "Both are independent causes"],
      optionsMr: ["I कारण आणि II परिणाम", "II कारण आणि I परिणाम", "दोन्ही स्वतंत्र परिणाम", "दोन्ही स्वतंत्र कारणे"],
      answer: 1,
      explanation: "Crop damage due to hailstorms (II) reduced supply, which caused vegetable prices to rise (I).",
      explanationMr: "गारपिटीमुळे पिकांचे नुकसान (II) हे कारण असून त्यामुळे भाज्यांचे दर वाढणे (I) हा परिणाम आहे."
    },
    {
      section: "9: Statements, Assumptions & Critical Reasoning",
      sectionMr: "९: विधाने, गृहीतके व युक्तिवाद",
      question: "Statement: 'Even though electric vehicles cost more upfront, they save money in the long run due to lower fuel and maintenance costs.'\nWhich of the following strengthens this claim?",
      questionMr: "विधान: 'इलेक्ट्रिक वाहनांची सुरुवातीची किंमत जास्त असली तरी इंधन आणि देखभाल खर्च कमी असल्याने दीर्घकाळात पैशांची बचत होते.'\nखालीलपैकी कोणता मुद्दा या दाव्याला बळकटी देतो?",
      options: ["Electric charging stations are still scarce in rural areas", "Electricity cost per kilometre is one-fifth of petrol cost, and EVs have fewer moving parts", "EV batteries need replacement every 15 years", "Petrol prices fell slightly last week"],
      optionsMr: ["ग्रामीण भागात चार्जिंग स्टेशन्स कमी आहेत", "प्रति किमी वीज खर्च पेट्रोलच्या १/५ आहे आणि ईव्हीमध्ये हलणारे भाग कमी असतात", "बॅटरी १५ वर्षांनी बदलावी लागते", "गेल्या आठवड्यात पेट्रोलचे दर थोडे कमी झाले"],
      answer: 1,
      explanation: "Lower per-km energy cost and fewer moving parts directly support lower fuel and maintenance costs.",
      explanationMr: "विजेचा कमी खर्च आणि कमी यांत्रिक भाग यामुळे इंधन व देखभाल खर्चात बचत होते, हे विधान दाव्याला बळकटी देते."
    },
    {
      section: "9: Statements, Assumptions & Critical Reasoning",
      sectionMr: "९: विधाने, गृहीतके व युक्तिवाद",
      question: "Statement: 'All employees must wear ID cards inside the office premises.' — HR circular.\nAssumptions:\nI. Some employees might not wear ID cards unless instructed.\nII. ID cards help identify authorized personnel.",
      questionMr: "विधान: 'सर्व कर्मचाऱ्यांनी कार्यालयाच्या आवारात ओळखपत्र परिधान करणे आवश्यक आहे.' — HR परिपत्रक.\nगृहीतके:\nI. सूचना न दिल्यास काही कर्मचारी ओळखपत्र घालणार नाहीत.\nII. ओळखपत्रामुळे अधिकृत व्यक्तींची ओळख पटण्यास मदत होते.",
      options: ["Only I is implicit", "Only II is implicit", "Both I and II are implicit", "Neither is implicit"],
      optionsMr: ["फक्त I अंतर्निहित", "फक्त II अंतर्निहित", "I आणि II दोन्ही अंतर्निहित", "दोन्ही नाहीत"],
      answer: 2,
      explanation: "Both assumptions are valid reasons behind issuing a mandatory ID card circular.",
      explanationMr: "सूचनेची गरज (I) आणि ओळख पटवण्याचा उद्देश (II) ही दोन्ही गृहीतके अंतर्निहित आहेत."
    },
    {
      section: "9: Statements, Assumptions & Critical Reasoning",
      sectionMr: "९: विधाने, गृहीतके व युक्तिवाद",
      question: "Statement: 'Should school homework be completely abolished for primary classes?'\nArguments:\nI. Yes, young children need time for play, rest, and creativity.\nII. No, small practice tasks help reinforce classroom learning.",
      questionMr: "विधान: 'प्राथमिक वर्गांसाठी शालेय गृहपाठ (Homework) पूर्णपणे बंद करावा का?'\nयुक्तिवाद:\nI. होय, लहान मुलांना खेळ, विश्रांती आणि सर्जनशीलतेसाठी वेळ हवा.\nII. नाही, थोड्या सरावामुळे वर्गात शिकलेले घटक पक्के होतात.",
      options: ["Only I is strong", "Only II is strong", "Both I and II are strong", "Neither is strong"],
      optionsMr: ["फक्त I प्रबळ", "फक्त II प्रबळ", "I आणि II दोन्ही प्रबळ", "दोन्ही कमकुवत"],
      answer: 2,
      explanation: "Both arguments raise valid pedagogical and child-development points.",
      explanationMr: "मुलांचा सर्वांगीण विकास (I) आणि अभ्यासाचा सराव (II) हे दोन्ही युक्तिवाद प्रबळ आहेत."
    },
    {
      section: "9: Statements, Assumptions & Critical Reasoning",
      sectionMr: "९: विधाने, गृहीतके व युक्तिवाद",
      question: "Statement: A city's air quality index (AQI) reached 'Severe' levels in November.\nCourses of Action:\nI. Authorities should temporarily restrict construction dust and promote public transport.\nII. Citizens should be advised to wear N95 masks outdoors.",
      questionMr: "विधान: नोव्हेंबरमध्ये एका शहराचा हवा गुणवत्ता निर्देशांक (AQI) 'अत्यंत खराब' पातळीवर पोहोचला.\nउपाययोजना:\nI. प्रशासनाने तात्पुरते बांधकाम धुळीवर नियंत्रण आणावे व सार्वजनिक वाहतुकीस प्रोत्साहन द्यावे.\nII. नागरिकांना बाहेर पडताना N95 मास्क वापरण्याचा सल्ला द्यावा.",
      options: ["Only I follows", "Only II follows", "Both I and II follow", "Neither follows"],
      optionsMr: ["फक्त I योग्य", "फक्त II योग्य", "I आणि II दोन्ही योग्य", "दोन्ही अयोग्य"],
      answer: 2,
      explanation: "Course I reduces pollution sources, and Course II protects citizens' health immediately. Both are appropriate.",
      explanationMr: "प्रदूषण नियंत्रण (I) आणि नागरिकांचे आरोग्य संरक्षण (II) या दोन्ही उपाययोजना योग्य आहेत."
    },

    // =========================================================================
    // Topic 10: Calendar, Clocks, Venn, Cubes & Counting Figures (Q181 - Q200)
    // =========================================================================
    {
      section: "10: Calendar, Clocks, Venn, Cubes & Counting Figures",
      sectionMr: "१०: दिनदर्शिका, घड्याळ, वेन आकृती व आकृत्या मोजणी",
      question: "[MPSC PYQ 2026] Which Venn diagram best represents the relationship among: Square, Quadrilaterals, and Rhombus?",
      questionMr: "[MPSC PYQ 2026] चौरस (Square), चौकोन (Quadrilaterals) आणि समभुज चौकोन (Rhombus) यांच्यातील संबंध कोणती वेन आकृती दर्शवते?",
      options: ["Three disjoint circles", "Two intersecting circles inside a larger circle", "Three concentric circles (Square inside Rhombus inside Quadrilaterals)", "One circle inside another, with the third separate"],
      optionsMr: ["तीन वेगवेगळी वर्तुळे", "मोठ्या वर्तुळात दोन छेदणारी वर्तुळे", "तीन समकेंद्री वर्तुळे (चौकोनाच्या आत समभुज चौकोन, त्याआत चौरस)", "एका वर्तुळात दुसरे व तिसरे वेगळे"],
      answer: 2,
      explanation: "Every Square is a Rhombus (all sides equal), and every Rhombus is a Quadrilateral (4 sides). Thus Square ⊂ Rhombus ⊂ Quadrilaterals — represented by three concentric circles.",
      explanationMr: "प्रत्येक चौरस हा समभुज चौकोन असतो आणि प्रत्येक समभुज चौकोन हा चौकोन असतो. म्हणून तीन समकेंद्री वर्तुळे (चौरस ⊂ समभुज चौकोन ⊂ चौकोन) योग्य आहेत."
    },
    {
      section: "10: Calendar, Clocks, Venn, Cubes & Counting Figures",
      sectionMr: "१०: दिनदर्शिका, घड्याळ, वेन आकृती व आकृत्या मोजणी",
      question: "[MPSC PYQ 2025] Study the 2×2 grid sequence of four figures rotating/inverting across steps:\n• Step 1: Filled circle at Top-Left, Hollow triangle at Bottom-Right.\n• Step 2: Elements rotate 90° clockwise and alternate fill.\n• Step 3: Elements rotate another 90° clockwise.\nIn the 4th figure (2×2 grid), where will the hollow rectangle (the inverted shape) be positioned?",
      questionMr: "[MPSC PYQ 2025] २×२ चौकोनातील आकृत्यांच्या क्रमाचे निरीक्षण करा:\n• टप्पा १ पासून प्रत्येक टप्प्यात आकृती ९०° घड्याळाच्या दिशेने फिरते आणि रंग/आकार बदलतो.\n• चौथ्या आकृतीत (२×२ चौकटीत) पोकळ आयत (Hollow rectangle) कोणत्या कोपऱ्यात येईल?",
      options: ["Top-left corner", "Top-right corner", "Bottom-right corner", "Bottom-left corner"],
      optionsMr: ["वर-डावा कोपरा", "वर-उजवा कोपरा", "खाली-उजवा कोपरा", "खाली-डावा कोपरा"],
      answer: 3,
      explanation: "Following the 90° clockwise quadrant rotation across the 4 steps (Top-Left → Top-Right → Bottom-Right → Bottom-Left), the hollow rectangle lands in the bottom-left corner.",
      explanationMr: "घड्याळाच्या दिशेने ९०° फिरण्याच्या क्रमाने (वर-डावी → वर-उजवी → खाली-उजवी → खाली-डावी) चौथ्या टप्प्यात पोकळ आयत खाली-डाव्या कोपऱ्यात येतो."
    },
    {
      section: "10: Calendar, Clocks, Venn, Cubes & Counting Figures",
      sectionMr: "१०: दिनदर्शिका, घड्याळ, वेन आकृती व आकृत्या मोजणी",
      question: "[MPSC PYQ 2025] A large triangle has 5 lines drawn from its top vertex to the base, dividing the base into 6 equal segments. How many total triangles are there in the figure?",
      questionMr: "[MPSC PYQ 2025] एका मोठ्या त्रिकोणाच्या वरच्या शिरोबिंदूतून पायावर ५ रेषा काढून पायाचे ६ भाग केले आहेत, तर आकृतीत एकूण किती त्रिकोण आहेत?",
      options: ["15", "18", "20", "21"],
      optionsMr: ["१५", "१८", "२०", "२१"],
      answer: 3,
      explanation: "Total triangles = 1 + 2 + 3 + 4 + 5 + 6 = 6 × 7 / 2 = 21.",
      explanationMr: "एकूण त्रिकोण = १ + २ + ३ + ४ + ५ + ६ = ६ × ७ / २ = २१."
    },
    {
      section: "10: Calendar, Clocks, Venn, Cubes & Counting Figures",
      sectionMr: "१०: दिनदर्शिका, घड्याळ, वेन आकृती व आकृत्या मोजणी",
      question: "[MPSC PYQ 2024] Three identical squares are placed side by side in a row to form a 3×1 rectangle. Each square has both its diagonals drawn, and a single horizontal midline passes through the centres of all three squares. How many total triangles are in the figure?",
      questionMr: "[MPSC PYQ 2024] तीन समान चौरस शेजारी-शेजारी ठेवले आहेत. प्रत्येक चौरसात दोन्ही कर्ण काढले आहेत आणि तिन्ही चौरसांच्या मध्यातून एक आडवी रेषा जाते. तर या आकृतीत एकूण किती त्रिकोण आहेत?",
      options: ["54", "60", "64", "68"],
      optionsMr: ["५४", "६०", "६४", "६८"],
      answer: 1,
      explanation: "Each square with 2 diagonals + 1 horizontal midline contributes individual and composite triangles, and combining triangles across the two junctions of the 3×1 row yields a total of 60 triangles (MPSC 2024 official key).",
      explanationMr: "प्रत्येक चौरसातील त्रिकोण आणि लगतच्या चौरसांना जोडून तयार होणारे संयुक्त त्रिकोण यांची एकूण संख्या ६० होते (MPSC २०२४ अधिकृत उत्तर: ६०)."
    },
    {
      section: "10: Calendar, Clocks, Venn, Cubes & Counting Figures",
      sectionMr: "१०: दिनदर्शिका, घड्याळ, वेन आकृती व आकृत्या मोजणी",
      question: "[MPSC PYQ 2023] How many total squares are there on a standard 8×8 chessboard?",
      questionMr: "[MPSC PYQ 2023] एका नेहमीच्या ८×८ बुद्धिबळाच्या पटावर एकूण किती चौरस असतात?",
      options: ["64", "204", "256", "100"],
      optionsMr: ["६४", "२०४", "२५६", "१००"],
      answer: 1,
      explanation: "Sum of squares from 1² to 8² = 1 + 4 + 9 + 16 + 25 + 36 + 49 + 64 = 204 (or n(n+1)(2n+1)/6 = 8×9×17/6 = 204).",
      explanationMr: "एकूण चौरस = १² + २² + ... + ८² = ८×९×१७ / ६ = २०४."
    },
    {
      section: "10: Calendar, Clocks, Venn, Cubes & Counting Figures",
      sectionMr: "१०: दिनदर्शिका, घड्याळ, वेन आकृती व आकृत्या मोजणी",
      question: "[MPSC PYQ 2023] In 2016, International Yoga Day (21 June) fell on a Tuesday. On which day of the week did National Science Day (28 February) fall in the same year?",
      questionMr: "[MPSC PYQ 2023] २०१६ साली आंतरराष्ट्रीय योग दिन (२१ जून) मंगळवारी आला होता, तर त्याच वर्षी राष्ट्रीय विज्ञान दिन (२८ फेब्रुवारी) कोणत्या वारी आला होता?",
      options: ["Friday", "Saturday", "Sunday", "Monday"],
      optionsMr: ["शुक्रवार", "शनिवार", "रविवार", "सोमवार"],
      answer: 2,
      explanation: "2016 was a leap year (Feb has 29 days). Days from 28 Feb to 21 June = 1 (Feb 29) + 31 (Mar) + 30 (Apr) + 31 (May) + 21 (Jun) = 114 days. 114 mod 7 = 2 odd days. Going backwards from Tuesday by 2 days gives Sunday.",
      explanationMr: "२०१६ हे लीप वर्ष होते (फेब्रुवारी २९ दिवसांचा). २८ फेब्रुवारी ते २१ जून दरम्यानचे दिवस = १ + ३१ + ३० + ३१ + २१ = ११४ दिवस. ११४ ÷ ७ → बाकी २ दिवस. मंगळवारपासून २ दिवस मागे गेल्यास रविवार येतो."
    },
    {
      section: "10: Calendar, Clocks, Venn, Cubes & Counting Figures",
      sectionMr: "१०: दिनदर्शिका, घड्याळ, वेन आकृती व आकृत्या मोजणी",
      question: "[MPSC PYQ 2023] A Venn diagram shows three mutually intersecting circles (each pair overlaps, and all three share a central region). Which group of three items does this diagram best represent?",
      questionMr: "[MPSC PYQ 2023] तीन परस्परांना छेदणाऱ्या वर्तुळांची वेन आकृती खालीलपैकी कोणत्या समूहाचे सर्वोत्तम प्रतिनिधित्व करते?",
      options: ["Dogs, Cats, Animals", "Men, Fathers, Brothers", "Flowers, Fragrant, White", "India, Maharashtra, Pune"],
      optionsMr: ["कुत्रे, मांजरी, प्राणी", "पुरुष, वडील, भाऊ", "फुले, सुगंधी, पांढरे", "भारत, महाराष्ट्र, पुणे"],
      answer: 2,
      explanation: "Some flowers are fragrant, some are white, some fragrant things are white, and some flowers are both fragrant and white (while other flowers/fragrant/white things are outside). Thus 'Flowers, Fragrant, White' forms three mutually intersecting circles.",
      explanationMr: "काही फुले सुगंधी असतात, काही पांढरी असतात, आणि काही दोन्ही असतात; तसेच फुलांव्यतिरिक्त इतर गोष्टीही सुगंधी किंवा पांढऱ्या असतात. म्हणून 'फुले, सुगंधी, पांढरे' योग्य आहे."
    },
    {
      section: "10: Calendar, Clocks, Venn, Cubes & Counting Figures",
      sectionMr: "१०: दिनदर्शिका, घड्याळ, वेन आकृती व आकृत्या मोजणी",
      question: "[MPSC PYQ 2021] Niraj's watch gains 5.5 minutes per day, while Piyush's watch loses 35 seconds per hour. Both watches are set to the correct time at 8:00 AM. What will be the difference between the times shown by the two watches at 12:00 midnight on the same day?",
      questionMr: "[MPSC PYQ 2021] नीरजचे घड्याळ दररोज ५.५ मिनिटे पुढे जाते, तर पियुषचे घड्याळ दर तासाला ३५ सेकंद मागे पडते. सकाळी ८:०० वाजता दोन्ही घड्याळे बरोबर लावली, तर त्याच दिवशी रात्री १२:०० वाजता दोन्ही घड्याळांनी दाखवलेल्या वेळांमधील फरक किती असेल?",
      options: ["11 minutes", "13 minutes", "14 minutes", "15 minutes"],
      optionsMr: ["११ मिनिटे", "१३ मिनिटे", "१४ मिनिटे", "१५ मिनिटे"],
      answer: 1,
      explanation: "Duration from 8:00 AM to 12:00 midnight = 16 hours. Niraj's gain = (5.5 / 24) × 16 = 3.667 minutes (3 min 40 sec). Piyush's loss = 35 × 16 = 560 seconds = 9.333 minutes (9 min 20 sec). Total difference = 3 min 40 sec + 9 min 20 sec = 13 minutes.",
      explanationMr: "सकाळी ८ ते रात्री १२ = १६ तास. नीरजचे घड्याळ (५.५/२४)×१६ = ३ मिनिटे ४० सेकंद पुढे जाईल. पियुषचे घड्याळ ३५×१६ = ५६० सेकंद = ९ मिनिटे २० सेकंद मागे पडेल. एकूण फरक = १३ मिनिटे."
    },
    {
      section: "10: Calendar, Clocks, Venn, Cubes & Counting Figures",
      sectionMr: "१०: दिनदर्शिका, घड्याळ, वेन आकृती व आकृत्या मोजणी",
      question: "[MPSC PYQ 2021] Which Venn diagram best represents: Teachers, Writers, and Married persons?",
      questionMr: "[MPSC PYQ 2021] शिक्षक, लेखक आणि विवाहित व्यक्ती यांच्यातील संबंध कोणती वेन आकृती दर्शवते?",
      options: ["Three mutually intersecting circles", "Three concentric circles", "One circle inside another, third separate", "Three completely separate circles"],
      optionsMr: ["तीन परस्परांना छेदणारी वर्तुळे", "तीन समकेंद्री वर्तुळे", "एकात एक वर्तुळ व तिसरे वेगळे", "तीन पूर्णपणे वेगळी वर्तुळे"],
      answer: 0,
      explanation: "Some teachers are writers, some writers are married, some teachers are married, and some persons belong to all three categories. Hence three mutually intersecting circles.",
      explanationMr: "काही शिक्षक लेखक असतात, काही लेखक विवाहित असतात आणि काही व्यक्ती तिन्ही वर्गांत येतात. म्हणून तीन परस्परांना छेदणारी वर्तुळे."
    },
    {
      section: "10: Calendar, Clocks, Venn, Cubes & Counting Figures",
      sectionMr: "१०: दिनदर्शिका, घड्याळ, वेन आकृती व आकृत्या मोजणी",
      question: "[MPSC PYQ 2019] An unfolded cross-shaped cube net has 6 square faces, each marked with one diagonal line such that when folded into a cube, diagonals meet at vertices. On the folded cube, at how many vertices do EXACTLY TWO diagonals meet?",
      questionMr: "[MPSC PYQ 2019] घनाची ६ चौरस पृष्ठे असलेली उघडलेली आकृती (net) दिली असून प्रत्येक पृष्ठावर एक कर्ण काढला आहे. ही आकृती दुमडून घन तयार केल्यास, किती शिरोबिंदूंवर (vertices) बरोबर दोन कर्ण एकमेकांना भेटतील?",
      options: ["2", "4", "6", "8"],
      optionsMr: ["२", "४", "६", "८"],
      answer: 1,
      explanation: "A cube has 6 faces (6 diagonals, 12 endpoints total) and 8 vertices. In the MPSC 2019 net configuration, the 12 diagonal endpoints distribute across vertices such that at exactly 4 vertices, 2 diagonals meet.",
      explanationMr: "घनाच्या ६ पृष्ठांवरील ६ कर्णांची १२ टोके असतात. MPSC २०१९ मधील आकृती दुमडल्यास बरोबर ४ शिरोबिंदूंवर दोन कर्ण भेटतात."
    },
    {
      section: "10: Calendar, Clocks, Venn, Cubes & Counting Figures",
      sectionMr: "१०: दिनदर्शिका, घड्याळ, वेन आकृती व आकृत्या मोजणी",
      question: "[MPSC PYQ 2018] A Venn diagram of 100 people speaking Marathi (M), Hindi (H), and English (E) shows:\n• Only M = 25, Only H = 20, Only E = 15\n• M & H only = 10, H & E only = 8, M & E only = 12\n• All three (M, H, E) = 10\nEvaluate the conclusions:\n(a) People speaking only one language are fewer than people speaking at least two languages.\n(b) Exactly 10 people speak all three languages.\n(c) Total people speaking Marathi is 57.\nWhich conclusion(s) is/are FALSE?",
      questionMr: "[MPSC PYQ 2018] १०० लोकांच्या वेन आकृतीत मराठी (M), हिंदी (H) व इंग्रजी (E) बोलणाऱ्यांची संख्या खालीलप्रमाणे आहे:\n• फक्त M = २५, फक्त H = २०, फक्त E = १५\n• फक्त M व H = १०, फक्त H व E = ८, फक्त M व E = १२\n• तिन्ही भाषा = १०\nनिष्कर्ष:\n(a) फक्त एक भाषा बोलणारे लोक किमान दोन भाषा बोलणाऱ्या लोकांपेक्षा कमी आहेत.\n(b) बरोबर १० लोक तिन्ही भाषा बोलतात.\n(c) मराठी बोलणारे एकूण लोक ५७ आहेत.\nयापैकी कोणते निष्कर्ष असत्य आहेत?",
      options: ["None except (a)", "None except (b)", "Both (a) and (c)", "Only (c)"],
      optionsMr: ["(a) वगळता एकही नाही (फक्त a असत्य)", "(b) वगळता एकही नाही", "(a) आणि (c) दोन्ही", "फक्त (c)"],
      answer: 0,
      explanation: "Only one language = 25 + 20 + 15 = 60. At least two languages = 10 + 8 + 12 + 10 = 40. Since 60 > 40, (a) is FALSE! (b) is true (10), and (c) is true (25+10+12+10 = 57). Thus 'None except (a)' is false.",
      explanationMr: "फक्त एक भाषा बोलणारे = २५+२०+१५ = ६०; किमान दोन भाषा बोलणारे = १०+८+१२+१० = ४०. ६० > ४० असल्याने विधान (a) असत्य आहे, तर (b) व (c) सत्य आहेत."
    },
    {
      section: "10: Calendar, Clocks, Venn, Cubes & Counting Figures",
      sectionMr: "१०: दिनदर्शिका, घड्याळ, वेन आकृती व आकृत्या मोजणी",
      question: "[MPSC PYQ 2018] Two identical cubes X and Y have their 6 faces painted with 6 colours: Red, Blue, Green, Yellow, Black, and White. In both cubes, Red is opposite Green, Blue is opposite Yellow, and Black is opposite White. If Cube X has Red on top, Green on bottom, Blue in front, and Yellow at the back, what colour can be on the right face of Cube X?",
      questionMr: "[MPSC PYQ 2018] X आणि Y हे दोन समान घन शेजारी ठेवले आहेत. दोन्ही घनांच्या ६ पृष्ठांवर लाल, निळा, हिरवा, पिवळा, काळा व पांढरा हे रंग आहेत. लालच्या विरुद्ध हिरवा, निळ्याच्या विरुद्ध पिवळा आणि काळ्याच्या विरुद्ध पांढरा रंग आहे. जर लाल वर आणि निळा समोर असेल, तर उजव्या पृष्ठावर कोणता रंग असेल?",
      options: ["Only Black", "Either Black or White", "Only White", "Either Red or Green"],
      optionsMr: ["फक्त काळा", "काळा किंवा पांढरा", "फक्त पांढरा", "लाल किंवा हिरवा"],
      answer: 1,
      explanation: "Top/Bottom are Red/Green and Front/Back are Blue/Yellow. The remaining pair (Black/White) occupies the Left and Right faces, so the right face can be either Black or White.",
      explanationMr: "वर-खाली (लाल-हिरवा) आणि समोर-मागे (निळा-पिवळा) निश्चित असल्याने उजव्या पृष्ठावर काळा किंवा पांढरा रंग असू शकतो."
    },
    {
      section: "10: Calendar, Clocks, Venn, Cubes & Counting Figures",
      sectionMr: "१०: दिनदर्शिका, घड्याळ, वेन आकृती व आकृत्या मोजणी",
      question: "What is the angle between the hour hand and the minute hand of a clock at 3:30?",
      questionMr: "दुपारी ३:३० वाजता घड्याळाच्या तास काटा व मिनिट काटा यांच्यात किती अंशाचा कोन असेल?",
      options: ["60°", "75°", "90°", "105°"],
      optionsMr: ["६०°", "७५°", "९०°", "१०५°"],
      answer: 1,
      explanation: "Angle = |30H − 5.5M| = |30(3) − 5.5(30)| = |90 − 165| = 75°.",
      explanationMr: "कोन = |30H − 5.5M| = |90 − 165| = ७५°."
    },
    {
      section: "10: Calendar, Clocks, Venn, Cubes & Counting Figures",
      sectionMr: "१०: दिनदर्शिका, घड्याळ, वेन आकृती व आकृत्या मोजणी",
      question: "If 15 August 2023 was a Tuesday, what day of the week was 15 August 2024?",
      questionMr: "जर १५ ऑगस्ट २०२३ रोजी मंगळवार होता, तर १५ ऑगस्ट २०२४ रोजी कोणता वार होता?",
      options: ["Wednesday", "Thursday", "Friday", "Saturday"],
      optionsMr: ["बुधवार", "गुरुवार", "शुक्रवार", "शनिवार"],
      answer: 1,
      explanation: "2024 is a leap year and 29 Feb 2024 falls between 15 Aug 2023 and 15 Aug 2024, so add 2 odd days: Tuesday + 2 = Thursday.",
      explanationMr: "२०२४ हे लीप वर्ष असून २९ फेब्रुवारी २०२४ दरम्यान येतो, म्हणून २ दिवस पुढे जावे लागेल: मंगळवार + २ = गुरुवार."
    },
    {
      section: "10: Calendar, Clocks, Venn, Cubes & Counting Figures",
      sectionMr: "१०: दिनदर्शिका, घड्याळ, वेन आकृती व आकृत्या मोजणी",
      question: "A clock shows 8:20 in a mirror. What is the actual time?",
      questionMr: "एका घड्याळाची आरशातील प्रतिमा ८:२० दाखवत असेल, तर खरी वेळ किती?",
      options: ["3:20", "3:40", "4:20", "4:40"],
      optionsMr: ["३:२०", "३:४०", "४:२०", "४:४०"],
      answer: 1,
      explanation: "Mirror time = 11:60 − 8:20 = 3:40.",
      explanationMr: "खरी वेळ = ११:६० − ८:२० = ३:४०."
    },
    {
      section: "10: Calendar, Clocks, Venn, Cubes & Counting Figures",
      sectionMr: "१०: दिनदर्शिका, घड्याळ, वेन आकृती व आकृत्या मोजणी",
      question: "A cube of side 4 cm is painted red on all six faces and then cut into smaller cubes of side 1 cm each. How many smaller cubes have ONLY TWO faces painted?",
      questionMr: "४ सेमी बाजू असलेल्या एका घनाच्या सर्व ६ पृष्ठांना लाल रंग देऊन त्याचे १ सेमी बाजूचे लहान घन कापले, तर फक्त दोन पृष्ठे रंगवलेले किती लहान घन मिळतील?",
      options: ["8", "12", "24", "36"],
      optionsMr: ["८", "१२", "२४", "३६"],
      answer: 2,
      explanation: "Here n = 4/1 = 4. Cubes with 2 faces painted = 12(n − 2) = 12 × (4 − 2) = 24.",
      explanationMr: "येथे n = ४. दोन पृष्ठे रंगवलेले घन = १२(n − २) = १२ × २ = २४."
    },
    {
      section: "10: Calendar, Clocks, Venn, Cubes & Counting Figures",
      sectionMr: "१०: दिनदर्शिका, घड्याळ, वेन आकृती व आकृत्या मोजणी",
      question: "Two positions of a dice are shown:\nPosition 1: Top = 3, Front = 2, Right = 5\nPosition 2: Top = 3, Front = 6, Right = 1\nWhich number is opposite to 2?",
      questionMr: "एका फाशाच्या दोन स्थिती दिल्या आहेत:\nस्थिती १: वर = ३, समोर = २, उजवीकडे = ५\nस्थिती २: वर = ३, समोर = ६, उजवीकडे = १\nतर २ च्या विरुद्ध पृष्ठावर कोणता अंक असेल?",
      options: ["1", "4", "5", "6"],
      optionsMr: ["१", "४", "५", "६"],
      answer: 3,
      explanation: "Face 3 is in the same position (Top) in both views. Corresponding faces are opposite: Front (2) is opposite Front (6), and Right (5) is opposite Right (1). Thus 6 is opposite to 2.",
      explanationMr: "दोन्ही स्थितींत ३ हा अंक वर (समान स्थानी) आहे; त्यामुळे समोरच्या २ च्या विरुद्ध समोरचा ६ हा अंक येईल."
    },
    {
      section: "10: Calendar, Clocks, Venn, Cubes & Counting Figures",
      sectionMr: "१०: दिनदर्शिका, घड्याळ, वेन आकृती व आकृत्या मोजणी",
      question: "How many times in a 24-hour day do the hour and minute hands of a clock coincide (overlap)?",
      questionMr: "एका २४ तासांच्या दिवसात घड्याळाचे तास काटा व मिनिट काटा किती वेळा एकमेकांवर येतात (०° कोन)?",
      options: ["11", "22", "24", "44"],
      optionsMr: ["११", "२२", "२४", "४४"],
      answer: 1,
      explanation: "The hands coincide 11 times in 12 hours, so 22 times in 24 hours.",
      explanationMr: "१२ तासांत ११ वेळा आणि २४ तासांत २२ वेळा दोन्ही काटे एकमेकांवर येतात."
    },
    {
      section: "10: Calendar, Clocks, Venn, Cubes & Counting Figures",
      sectionMr: "१०: दिनदर्शिका, घड्याळ, वेन आकृती व आकृत्या मोजणी",
      question: "Which year among the following is a leap year?",
      questionMr: "खालीलपैकी कोणते वर्ष लीप वर्ष (Leap Year) आहे?",
      options: ["1900", "2100", "2000", "2200"],
      optionsMr: ["१९००", "२१००", "२०००", "२२००"],
      answer: 2,
      explanation: "Century years must be divisible by 400 to be leap years. Only 2000 is divisible by 400.",
      explanationMr: "शतक वर्ष लीप वर्ष असण्यासाठी ४०० ने भाग जाणे आवश्यक असते; फक्त २००० ला ४०० ने भाग जातो."
    },
    {
      section: "10: Calendar, Clocks, Venn, Cubes & Counting Figures",
      sectionMr: "१०: दिनदर्शिका, घड्याळ, वेन आकृती व आकृत्या मोजणी",
      question: "How many rectangles (including squares) are there in a 3×3 grid?",
      questionMr: "एका ३×३ चौकटीत (grid) एकूण किती आयत (चौरसांसह) आहेत?",
      options: ["14", "27", "36", "45"],
      optionsMr: ["१४", "२७", "३६", "४५"],
      answer: 2,
      explanation: "Total rectangles in an n×n grid = [n(n+1)/2]² = [3×4/2]² = 6² = 36.",
      explanationMr: "३×३ चौकटीतील एकूण आयत = [३×४/२]² = ६² = ३६."
    }
  );
})();