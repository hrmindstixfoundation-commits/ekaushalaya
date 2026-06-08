import React, { createContext, useContext, useState, useCallback } from 'react';
import { csvTranslations } from './csvTranslations';

// ─── Translation Dictionaries ───────────────────────────────────────────
const translations = {
  // ═══════════════════════════════════════════════════════════════════════
  //  ENGLISH
  // ═══════════════════════════════════════════════════════════════════════
  en: {
    // ── Navbar ──
    'nav.digitalITI': 'E-Kaushalaya Hub',
    'nav.learningPlatform': 'Learning Platform',
    'nav.searchPlaceholder': 'Search for lessons, trades, modules...',
    'nav.searchMobile': 'Search lessons...',
    'nav.feedback': 'Feedback',
    'nav.contact': 'Contact',
    'nav.mockTest': "Mock Test 'Nimi'",
    'nav.nimiPortal': 'NIMI Portal',
    'nav.customCSV': 'Custom CSV',
    'nav.customCSVLoaded': 'Custom CSV Loaded',
    'nav.menuDirectory': 'MENU DIRECTORY',
    'nav.feedbackSurvey': 'Feedback Survey',
    'nav.contactMindstix': 'Contact Mindstix',

    // ── Hero Banner ──
    'hero.badge': 'MINDSTIX FOUNDATION TRUST',
    'hero.titlePrefix': 'Digital Empowerment for ',
    'hero.titleHighlight': 'ITI Academy',
    'hero.description': 'Discover a comprehensive library of premium, 100% free digital vocational resources. Access interactive video lectures, downloadable worksheets, and official curriculum materials designed exclusively for offline and low-bandwidth environments to elevate your technical career.',
    'hero.exploreCourses': 'Explore Courses',
    'hero.ourMission': 'Our Mission',
    'hero.continueLearning': 'Continue Learning',
    'hero.statVideos': 'Videos Imported',
    'hero.statTrades': 'Core ITI Trades',
    'hero.statFree': 'Free Education',
    'hero.statOffline': 'Offline',
    'hero.statOfflineLabel': 'Video Downloads',

    // ── Language Popup ──
    'langPopup.title': 'Choose Your Language',
    'langPopup.subtitle': 'Select your preferred language for the platform',
    'langPopup.continue': 'Continue',
    'langPopup.english': 'English',
    'langPopup.hindi': 'हिंदी (Hindi)',
    'langPopup.marathi': 'मराठी (Marathi)',

    // ── Home ──
    'home.whatTrade': 'What trade do you want to learn today?',
    'home.searchResults': 'Search Results',
    'home.itemsFound': 'items found',
    'home.watchNow': 'Watch Now',
    'home.noLessonsMatch': 'No lessons match your query. Try searching "OSI", "Lathe", or "Earthing".',
    'home.coreTradesTitle': 'Core ITI Courseware Trades',
    'home.noTradesParsed': 'No trades parsed. Please upload a valid CSV syllabus to populate.',
    'home.digitalEducation': 'DIGITAL EDUCATION INITIATIVE',
    'home.visionImpact': 'Our Vision & Impact',
    'home.visionP1': 'Mindstix Foundation Trust spearheads high-impact educational setups at vocational institutes to bridge the technical divide. Many students in rural areas lack high-speed connectivity, making streaming video lectures difficult.',
    'home.visionP2': 'By supplying direct offline video and worksheet resource links via dynamic spreadsheet interfaces, we enable teachers to quickly curate study programs, and students to download items during school hours to review offline anytime.',
    'home.itiCenters': 'ITI Centers Partnered',
    'home.worksheetsServed': 'Worksheets Served',
    'home.mobileFirst': 'Mobile First',
    'home.mobileFirstDesc': 'Optimized specifically for low-end Android phones.',
    'home.offlineReady': 'Offline Ready',
    'home.offlineReadyDesc': 'Dedicated MP4 video downloading options.',
    'home.lowBandwidth': 'Low Bandwidth',
    'home.lowBandwidthDesc': 'Lightweight static loading avoids hefty javascript.',
    'home.curatedContent': 'Curated Content',
    'home.curatedContentDesc': 'NIMI and standard national ITI alignment.',
    'home.govResources': 'OFFICIAL GOVERNMENT VOCATIONAL RESOURCES',
    'home.nimiTitle': 'NIMI Mock Test & Bharat Skills Portal',
    'home.nimiDesc': 'Mindstix Foundation Trust highly refers all ITI trainees to complement our offline video lecture suites with the official government exam preparation resources. You can practice online mock tests matching national standards or download syllabus manuals directly from the Bharat Skills resource index.',
    'home.nimiMockTestApp': 'Nimi Mock Test App',
    'home.visitBharatSkills': 'Visit Bharat Skills',

    // ── Trade ──
    'trade.overview': 'TRADE OVERVIEW',
    'trade.chooseSemester': 'Choose a semester to access custom curriculum video packages, downloadable workbooks, and resource files.',
    'trade.selectYear': 'Select Year / Semester',
    'trade.noSemesters': 'No semesters found matching',
    'trade.tryDifferent': 'Try a different term.',

    // ── Modules ──
    'modules.title': 'Curriculum Syllabus Modules',
    'modules.description': 'Access specific chapters and lessons curated by Mindstix Foundation for deep hands-on learning.',
    'modules.noModules': 'No modules found matching',

    // ── Lessons ──
    'lessons.title': 'Video Lecture Lessons',
    'lessons.description': 'Watch high-quality visual demonstrations or download resources to your smartphone for offline learning.',
    'lessons.playVideo': 'Play Video',
    'lessons.test': 'Test',
    'lessons.noLessons': 'No video lessons found matching',

    // ── VideoPlayer ──
    'vp.lessonNotFound': 'Lesson Not Found',
    'vp.lessonNotFoundDesc': 'The video lesson may have been moved or parsing parameters have changed.',
    'vp.backToHome': 'Back to Home',
    'vp.noVideoEmbed': 'No video embed available',
    'vp.upNextInCourse': 'UP NEXT IN COURSE',
    'vp.playingIn': 'Playing in',
    'vp.playNow': 'Play Now',
    'vp.cancel': 'Cancel',
    'vp.courseComplete': 'COURSE COMPLETE',
    'vp.allModulesFinished': 'All Modules Finished!',
    'vp.courseCompleteDesc1': 'You have successfully watched all visual lectures inside',
    'vp.courseCompleteDesc2': 'Excellent achievement!',
    'vp.takeFinalAssessment': 'Take Final Assessment',
    'vp.keepReviewing': 'Keep Reviewing',
    'vp.lessonDescription': 'LESSON DESCRIPTION',
    'vp.noDescription': 'कोई पूर्ण ट्रांसक्रिप्ट या विवरण उपलब्ध नहीं है। वीडियो लेक्चर के साथ आगे बढ़ें और विवरण के लिए पूरक PDF वर्कशीट्स तथा प्रशिक्षण मैनुअल डाउनलोड करें।',
    'vp.moduleEvaluation': 'MODULE EVALUATION',
    'vp.assessmentAvailable': 'Assessment Available:',
    'vp.takeOfficialTest': 'Take the official online test curated for this module syllabus.',
    'vp.takeTest': 'Take Test',
    'vp.downloadVideo': 'Download Video',
    'vp.nextVideos': 'Next Videos',
    'vp.autoplay': 'AUTOPLAY',
    'vp.searchPlaylist': 'Search upcoming playlist...',
    'vp.noMatchingLessons': 'No matching lessons found in course.',
    'vp.currentModule': 'CURRENT MODULE:',
    'vp.playing': 'PLAYING',
    'vp.watchVisualDemo': 'Watch visual demonstration lecture',
    'vp.nextModule': 'NEXT MODULE:',
    'vp.prevModule': 'PREVIOUS MODULE:',
    'vp.moduleVideoSeq': 'Module Video Sequence',
    'vp.endOfCourse': 'End of Course Playlist',
    'vp.endOfCourseDesc1': 'You are playing the final video lecture.',
    'vp.endOfCourseDesc2': 'Hit "Take Test" to complete your assessment!',
    'vp.endOfCourseDesc3': 'Excellent job completing your course playlist!',
    'vp.moduleAssessment': 'Module Assessment',
    'vp.testEvaluation': 'Test Evaluation',
    'vp.openInNewTab': 'Open in New Tab',
    'vp.completeAllQuestions': 'Complete all questions before submitting',
    'vp.poweredByGF': 'Powered by Google Forms',
    'vp.enjoyedCourse': 'Enjoyed the course?',
    'vp.feedbackMsg1': 'We hope you enjoyed the visual lectures for',
    'vp.feedbackMsg2': 'of',
    'vp.feedbackMsg3': 'Would you like to share your feedback or take the module assessment now?',
    'vp.notNow': 'Not now',
    'vp.yesNow': 'Yes, now',

    // ── Contact ──
    'contact.backToHome': 'Back to Home',
    'contact.getInTouch': 'GET IN TOUCH',
    'contact.title': 'Contact Mindstix Foundation',
    'contact.subtitle': 'Have questions about the ITI Learning Platform, syllabus modules, or technical support? Feel free to reach out to us.',
    'contact.orgName': 'Mindstix Foundation Trust',
    'contact.officeAddress': 'Office Address',
    'contact.address': '604, Block A, Ashar Belleza, Road No. 16, Waghle Estate, Thane (W): 400604, Maharashtra, India.',
    'contact.emailInquiries': 'Email Inquiries',
    'contact.officialWebsite': 'Official Website',
    'contact.sendMessage': 'Send Us a Message',
    'contact.messageReceived': 'Message Received!',
    'contact.thankYou': 'Thank you for your feedback. We will get back to you shortly.',
    'contact.yourName': 'Your Name',
    'contact.emailAddress': 'Email Address',
    'contact.subjectTopic': 'Subject Topic',
    'contact.howCanWeHelp': 'How can we help you?',
    'contact.sendBtn': 'Send Message →',
    'contact.close': 'Close',
    'contact.showPopup': 'Show Popup',

    // ── Footer ──
    'footer.orgName': 'Mindstix Foundation Trust',
    'footer.aboutText': 'Mindstix Foundation Trust is a registered non-profit organization dedicated to expanding access to top-tier technical training resources for vocational and ITI students across the nation.',
    'footer.contactOffice': 'Contact NGO Office',
    'footer.copyright': '© {year} Mindstix Foundation Trust. All rights reserved. | E-Kaushalaya Hub is a free public vocational education project.',

    // ── TradeCard ──
    'tradeCard.modules': 'Modules',
    'tradeCard.module': 'Module',
    'tradeCard.lectures': 'Lectures',
    'tradeCard.lecture': 'Lecture',
    'tradeCard.mods': 'Mods',
    'tradeCard.mod': 'Mod',
    'tradeCard.lecs': 'Lecs',
    'tradeCard.lec': 'Lec',
    'tradeCard.desc.chnm': 'Computer Hardware & Network Maintenance. Setup, manage, and fix core networking devices and PC hardware.',
    'tradeCard.desc.fitter': 'Fitting, structuring and assembling mechanical components. Hands-on workshop training on precision tools.',
    'tradeCard.desc.electrician': 'Power generation, wiring, AC/DC circuit analysis, and safety protocols for industrial electrical systems.',
    'tradeCard.desc.copa': 'Computer programming, software installation, basic database creation, HTML/CSS design, and office packages.',
    'tradeCard.desc.welder': 'Professional metal joining techniques including Arc, Gas, and modern gas metal arc welding (MIG/TIG).',
    'tradeCard.desc.mechanic': 'Motor vehicle engine architecture, combustion cycles, mechanical servicing, and chassis repairs.',
    'tradeCard.desc.turner': 'Lathe machine operations, precision metal turning, component fabrication, and industrial lathe safety protocols.',
    'tradeCard.desc.draftsman': 'Technical drawing, engineering graphics, CAD/CAM models, architectural schematics, and blueprint mapping.',
    'tradeCard.desc.default': 'Comprehensive training syllabus and lectures for advanced vocational modules.',

    // ── ModuleCard ──
    'moduleCard.description': 'Comprehensive video lectures, worksheets, notes and digital study assets',
    'moduleCard.videos': 'Videos',
    'moduleCard.video': 'Video',
    'moduleCard.takeTest': 'Take Test',

    // ── LessonCard ──
    'lessonCard.playVideo': 'Play Video',
    'lessonCard.test': 'Test',

    // ── SemesterCard ──
    'semesterCard.description': 'Standard curricular modules, theory explanations, and practical guidebooks.',
    'semesterCard.modules': 'Modules',
    'semesterCard.videoLessons': 'Video Lessons',

    // ── Breadcrumb ──
    'breadcrumb.back': 'Back',
    'breadcrumb.home': 'Home',
  },

  // ═══════════════════════════════════════════════════════════════════════
  //  HINDI
  // ═══════════════════════════════════════════════════════════════════════
  hi: {
    // ── Navbar ──
    'nav.digitalITI': 'E-Kaushalaya Hub',
    'nav.learningPlatform': 'लर्निंग प्लेटफ़ॉर्म',
    'nav.searchPlaceholder': 'पाठ, ट्रेड, मॉड्यूल खोजें...',
    'nav.searchMobile': 'पाठ खोजें...',
    'nav.feedback': 'फीडबैक',
    'nav.contact': 'संपर्क',
    'nav.mockTest': "मॉक टेस्ट 'निमी'",
    'nav.nimiPortal': 'निमी पोर्टल',
    'nav.customCSV': 'कस्टम CSV',
    'nav.customCSVLoaded': 'कस्टम CSV लोडेड',
    'nav.menuDirectory': 'मेनू',
    'nav.feedbackSurvey': 'फीडबैक सर्वे',
    'nav.contactMindstix': 'माइंडस्टिक्स से संपर्क',

    // ── Hero Banner ──
    'hero.badge': 'माइंडस्टिक्स फाउंडेशन ट्रस्ट',
    'hero.titlePrefix': 'ITI अकादमी के लिए ',
    'hero.titleHighlight': 'डिजिटल सशक्तिकरण',
    'hero.description': 'प्रीमियम डिजिटल व्यावसायिक संसाधनों की व्यापक लाइब्रेरी एक्सेस करें। ऑफ़लाइन और कम बैंडविड्थ वाले वातावरण के लिए डिज़ाइन किए गए इंटरैक्टिव वीडियो लेक्चर्स, डाउनलोड करने योग्य वर्कशीट्स और आधिकारिक पाठ्यक्रम सामग्री देखें।',
    'hero.exploreCourses': 'कोर्स देखें',
    'hero.ourMission': 'हमारा मिशन',
    'hero.statVideos': 'वीडियो आयातित',
    'hero.statTrades': 'ITI ट्रेड',
    'hero.statFree': 'मुफ्त शिक्षा',
    'hero.statOffline': 'ऑफ़लाइन',
    'hero.statOfflineLabel': 'वीडियो डाउनलोड',

    // ── Language Popup ──
    'langPopup.title': 'अपनी भाषा चुनें',
    'langPopup.subtitle': 'प्लेटफ़ॉर्म के लिए अपनी पसंदीदा भाषा चुनें',
    'langPopup.continue': 'जारी रखें',
    'langPopup.english': 'English',
    'langPopup.hindi': 'हिंदी (Hindi)',
    'langPopup.marathi': 'मराठी (Marathi)',

    // ── Home ──
    'home.whatTrade': 'आज आप कौन सा ट्रेड सीखना चाहते हैं?',
    'home.searchResults': 'खोज परिणाम',
    'home.itemsFound': 'परिणाम मिले',
    'home.watchNow': 'अभी देखें',
    'home.noLessonsMatch': 'कोई पाठ मेल नहीं खाता। "OSI", "Lathe", या "Earthing" खोजने का प्रयास करें।',
    'home.coreTradesTitle': 'मुख्य ITI कोर्सवेयर ट्रेड',
    'home.noTradesParsed': 'कोई ट्रेड नहीं मिला। कृपया एक वैध CSV सिलेबस अपलोड करें।',
    'home.digitalEducation': 'डिजिटल शिक्षा पहल',
    'home.visionImpact': 'हमारी दृष्टि और प्रभाव',
    'home.visionP1': 'माइंडस्टिक्स फाउंडेशन ट्रस्ट तकनीकी विभाजन को पाटने के लिए व्यावसायिक संस्थानों में उच्च-प्रभाव वाली शैक्षिक व्यवस्थाएँ चलाता है। ग्रामीण क्षेत्रों में कई छात्रों के पास हाई-स्पीड कनेक्टिविटी नहीं है, जिससे वीडियो लेक्चर स्ट्रीम करना कठिन हो जाता है।',
    'home.visionP2': 'डायनेमिक स्प्रेडशीट इंटरफेस के जरिए सीधे ऑफ़लाइन वीडियो और वर्कशीट लिंक उपलब्ध कराकर, हम शिक्षकों को तेजी से पढ़ाई कार्यक्रम बनाने और छात्रों को स्कूल के समय डाउनलोड कर बाद में ऑफ़लाइन देखने में सक्षम बनाते हैं।',
    'home.itiCenters': 'ITI केंद्र साझेदार',
    'home.worksheetsServed': 'वर्कशीट वितरित',
    'home.mobileFirst': 'मोबाइल फर्स्ट',
    'home.mobileFirstDesc': 'कम क्षमता वाले एंड्रॉइड फोन के लिए अनुकूलित।',
    'home.offlineReady': 'ऑफ़लाइन तैयार',
    'home.offlineReadyDesc': 'MP4 वीडियो डाउनलोड के विकल्प उपलब्ध।',
    'home.lowBandwidth': 'कम बैंडविड्थ',
    'home.lowBandwidthDesc': 'हल्की स्टैटिक लोडिंग, कम जावास्क्रिप्ट।',
    'home.curatedContent': 'क्यूरेटेड कंटेंट',
    'home.curatedContentDesc': 'निमी और राष्ट्रीय ITI मानकों के अनुसार।',
    'home.govResources': 'सरकारी व्यावसायिक संसाधन',
    'home.nimiTitle': 'निमी मॉक टेस्ट और भारत स्किल्स पोर्टल',
    'home.nimiDesc': 'माइंडस्टिक्स फाउंडेशन ट्रस्ट सभी ITI प्रशिक्षुओं को हमारे ऑफ़लाइन वीडियो लेक्चर्स को आधिकारिक सरकारी परीक्षा तैयारी संसाधनों के साथ जोड़ने की सलाह देता है। आप राष्ट्रीय मानकों के अनुरूप ऑनलाइन मॉक टेस्ट दे सकते हैं या भारत स्किल्स से सिलेबस मैन्युअल सीधे डाउनलोड कर सकते हैं।',
    'home.nimiMockTestApp': 'निमी मॉक टेस्ट ऐप',
    'home.visitBharatSkills': 'भारत स्किल्स देखें',

    // ── Trade ──
    'trade.overview': 'ट्रेड अवलोकन',
    'trade.chooseSemester': 'कस्टम पाठ्यक्रम वीडियो पैकेज, डाउनलोड करने योग्य वर्कबुक और संसाधन फ़ाइलों तक पहुँचने के लिए एक सेमेस्टर चुनें।',
    'trade.selectYear': 'वर्ष / सेमेस्टर चुनें',
    'trade.noSemesters': 'कोई सेमेस्टर नहीं मिला',
    'trade.tryDifferent': 'एक अलग शब्द आज़माएं।',

    // ── Modules ──
    'modules.title': 'पाठ्यक्रम सिलेबस मॉड्यूल',
    'modules.description': 'माइंडस्टिक्स फाउंडेशन द्वारा गहन प्रशिक्षण के लिए तैयार किए गए विशिष्ट अध्याय और पाठ एक्सेस करें।',
    'modules.noModules': 'कोई मॉड्यूल नहीं मिला',

    // ── Lessons ──
    'lessons.title': 'वीडियो लेक्चर पाठ',
    'lessons.description': 'उच्च गुणवत्ता वाले विजुअल डेमो देखें या ऑफ़लाइन सीखने के लिए अपने स्मार्टफ़ोन में संसाधन डाउनलोड करें।',
    'lessons.playVideo': 'वीडियो चलाएं',
    'lessons.test': 'टेस्ट',
    'lessons.noLessons': 'कोई वीडियो पाठ नहीं मिला',

    // ── VideoPlayer ──
    'vp.lessonNotFound': 'पाठ नहीं मिला',
    'vp.lessonNotFoundDesc': 'वीडियो पाठ स्थानांतरित हो गया है या पार्सिंग पैरामीटर बदल गए हैं।',
    'vp.backToHome': 'होम पर वापस जाएं',
    'vp.noVideoEmbed': 'कोई वीडियो उपलब्ध नहीं',
    'vp.upNextInCourse': 'कोर्स में आगे',
    'vp.playingIn': 'चल रहा है',
    'vp.playNow': 'अभी चलाएं',
    'vp.cancel': 'रद्द करें',
    'vp.courseComplete': 'कोर्स पूरा',
    'vp.allModulesFinished': 'सभी मॉड्यूल पूरे हुए!',
    'vp.courseCompleteDesc1': 'आपने सभी विजुअल लेक्चर सफलतापूर्वक देख लिए हैं',
    'vp.courseCompleteDesc2': 'उत्कृष्ट उपलब्धि!',
    'vp.takeFinalAssessment': 'अंतिम मूल्यांकन दें',
    'vp.keepReviewing': 'समीक्षा जारी रखें',
    'vp.lessonDescription': 'पाठ विवरण',
    'vp.noDescription': 'कोई पूर्ण विवरण उपलब्ध नहीं है। वीडियो लेक्चर देखें और पूरक PDF वर्कशीट और प्रशिक्षण मैनुअल डाउनलोड करें।',
    'vp.moduleEvaluation': 'मॉड्यूल मूल्यांकन',
    'vp.assessmentAvailable': 'मूल्यांकन उपलब्ध:',
    'vp.takeOfficialTest': 'इस मॉड्यूल सिलेबस के लिए तैयार किया गया आधिकारिक ऑनलाइन टेस्ट दें।',
    'vp.takeTest': 'टेस्ट दें',
    'vp.downloadVideo': 'वीडियो डाउनलोड',
    'vp.nextVideos': 'अगले वीडियो',
    'vp.autoplay': 'ऑटोप्ले',
    'vp.searchPlaylist': 'प्लेलिस्ट में खोजें...',
    'vp.noMatchingLessons': 'कोर्स में कोई मेल खाने वाला पाठ नहीं मिला।',
    'vp.currentModule': 'वर्तमान मॉड्यूल:',
    'vp.playing': 'चल रहा है',
    'vp.watchVisualDemo': 'विजुअल डेमो लेक्चर देखें',
    'vp.nextModule': 'अगला मॉड्यूल:',
    'vp.prevModule': 'पिछला मॉड्यूल:',
    'vp.moduleVideoSeq': 'मॉड्यूल वीडियो क्रम',
    'vp.endOfCourse': 'कोर्स प्लेलिस्ट समाप्त',
    'vp.endOfCourseDesc1': 'आप अंतिम वीडियो लेक्चर देख रहे हैं।',
    'vp.endOfCourseDesc2': 'अपना मूल्यांकन पूरा करने के लिए "टेस्ट दें" पर क्लिक करें!',
    'vp.endOfCourseDesc3': 'आपका कोर्स पूरा होने पर बधाई!',
    'vp.moduleAssessment': 'मॉड्यूल मूल्यांकन',
    'vp.testEvaluation': 'टेस्ट मूल्यांकन',
    'vp.openInNewTab': 'नई टैब में खोलें',
    'vp.completeAllQuestions': 'सबमिट करने से पहले सभी प्रश्न पूरे करें',
    'vp.poweredByGF': 'Google Forms द्वारा संचालित',
    'vp.enjoyedCourse': 'कोर्स पसंद आया?',
    'vp.feedbackMsg1': 'हमें आशा है कि आपने',
    'vp.feedbackMsg2': 'के',
    'vp.feedbackMsg3': 'विजुअल लेक्चर पसंद किए। क्या आप अपनी प्रतिक्रिया साझा करना चाहेंगे?',
    'vp.notNow': 'अभी नहीं',
    'vp.yesNow': 'हाँ, अभी',

    // ── Contact ──
    'contact.backToHome': 'होम पर वापस',
    'contact.getInTouch': 'संपर्क करें',
    'contact.title': 'माइंडस्टिक्स फाउंडेशन से संपर्क',
    'contact.subtitle': 'ITI लर्निंग प्लेटफ़ॉर्म, सिलेबस मॉड्यूल, या तकनीकी सहायता के बारे में प्रश्न हैं? बेझिझक हमसे संपर्क करें।',
    'contact.orgName': 'माइंडस्टिक्स फाउंडेशन ट्रस्ट',
    'contact.officeAddress': 'कार्यालय पता',
    'contact.address': '604, ब्लॉक A, अशर बेलेज़ा, रोड नं. 16, वाघले एस्टेट, ठाणे (पश्चिम): 400604, महाराष्ट्र, भारत।',
    'contact.emailInquiries': 'ईमेल पूछताछ',
    'contact.officialWebsite': 'आधिकारिक वेबसाइट',
    'contact.sendMessage': 'हमें संदेश भेजें',
    'contact.messageReceived': 'संदेश प्राप्त!',
    'contact.thankYou': 'आपकी प्रतिक्रिया के लिए धन्यवाद। हम जल्द ही आपसे संपर्क करेंगे।',
    'contact.yourName': 'आपका नाम',
    'contact.emailAddress': 'ईमेल पता',
    'contact.subjectTopic': 'विषय',
    'contact.howCanWeHelp': 'हम आपकी कैसे मदद कर सकते हैं?',
    'contact.sendBtn': 'संदेश भेजें →',
    'contact.close': 'बंद करें',
    'contact.showPopup': 'पॉपअप दिखाएं',

    // ── Footer ──
    'footer.orgName': 'माइंडस्टिक्स फाउंडेशन ट्रस्ट',
    'footer.aboutText': 'माइंडस्टिक्स फाउंडेशन ट्रस्ट एक पंजीकृत गैर-लाभकारी संगठन है जो देश भर में व्यावसायिक और ITI छात्रों के लिए उच्च-स्तरीय तकनीकी प्रशिक्षण संसाधनों तक पहुँच बढ़ाने के लिए समर्पित है।',
    'footer.contactOffice': 'NGO कार्यालय संपर्क',
    'footer.copyright': '© {year} माइंडस्टिक्स फाउंडेशन ट्रस्ट। सर्वाधिकार सुरक्षित। | E-Kaushalaya Hub एक मुफ्त सार्वजनिक व्यावसायिक शिक्षा परियोजना है।',

    // ── TradeCard ──
    'tradeCard.modules': 'मॉड्यूल',
    'tradeCard.module': 'मॉड्यूल',
    'tradeCard.lectures': 'लेक्चर',
    'tradeCard.lecture': 'लेक्चर',
    'tradeCard.mods': 'मॉड',
    'tradeCard.mod': 'मॉड',
    'tradeCard.lecs': 'लेक',
    'tradeCard.lec': 'लेक',
    'tradeCard.desc.chnm': 'कंप्यूटर हार्डवेयर और नेटवर्क रखरखाव। कोर नेटवर्किंग डिवाइस और PC हार्डवेयर सेटअप, प्रबंधन और मरम्मत।',
    'tradeCard.desc.fitter': 'मैकेनिकल घटकों की फिटिंग, संरचना और असेंबली। सटीक उपकरणों पर व्यावहारिक वर्कशॉप प्रशिक्षण।',
    'tradeCard.desc.electrician': 'बिजली उत्पादन, वायरिंग, AC/DC सर्किट विश्लेषण, और औद्योगिक विद्युत प्रणालियों के सुरक्षा प्रोटोकॉल।',
    'tradeCard.desc.copa': 'कंप्यूटर प्रोग्रामिंग, सॉफ्टवेयर इंस्टॉलेशन, बेसिक डेटाबेस, HTML/CSS डिजाइन, और ऑफिस पैकेज।',
    'tradeCard.desc.welder': 'आर्क, गैस, और आधुनिक गैस मेटल आर्क वेल्डिंग (MIG/TIG) सहित पेशेवर मेटल जॉइनिंग तकनीक।',
    'tradeCard.desc.mechanic': 'मोटर वाहन इंजन आर्किटेक्चर, दहन चक्र, मैकेनिकल सर्विसिंग, और चेसिस मरम्मत।',
    'tradeCard.desc.turner': 'लेथ मशीन संचालन, सटीक मेटल टर्निंग, कंपोनेंट फैब्रिकेशन, और औद्योगिक लेथ सुरक्षा।',
    'tradeCard.desc.draftsman': 'तकनीकी ड्राइंग, इंजीनियरिंग ग्राफिक्स, CAD/CAM मॉडल, वास्तुकला योजना, और ब्लूप्रिंट मैपिंग।',
    'tradeCard.desc.default': 'उन्नत व्यावसायिक मॉड्यूल के लिए व्यापक प्रशिक्षण सिलेबस और लेक्चर।',

    // ── ModuleCard ──
    'moduleCard.description': 'व्यापक वीडियो लेक्चर, वर्कशीट, नोट्स और डिजिटल अध्ययन संसाधन',
    'moduleCard.videos': 'वीडियो',
    'moduleCard.video': 'वीडियो',
    'moduleCard.takeTest': 'टेस्ट दें',

    // ── LessonCard ──
    'lessonCard.playVideo': 'वीडियो चलाएं',
    'lessonCard.test': 'टेस्ट',

    // ── SemesterCard ──
    'semesterCard.description': 'मानक पाठ्यक्रम मॉड्यूल, सिद्धांत व्याख्या, और व्यावहारिक गाइडबुक।',
    'semesterCard.modules': 'मॉड्यूल',
    'semesterCard.videoLessons': 'वीडियो पाठ',

    // ── Breadcrumb ──
    'breadcrumb.back': 'वापस',
    'breadcrumb.home': 'होम',
  },

  // ═══════════════════════════════════════════════════════════════════════
  //  MARATHI
  // ═══════════════════════════════════════════════════════════════════════
  mr: {
    // ── Navbar ──
    'nav.digitalITI': 'E-Kaushalaya Hub',
    'nav.learningPlatform': 'लर्निंग प्लॅटफॉर्म',
    'nav.searchPlaceholder': 'धडे, ट्रेड, मॉड्यूल शोधा...',
    'nav.searchMobile': 'धडे शोधा...',
    'nav.feedback': 'अभिप्राय',
    'nav.contact': 'संपर्क',
    'nav.mockTest': "मॉक टेस्ट 'निमी'",
    'nav.nimiPortal': 'निमी पोर्टल',
    'nav.customCSV': 'कस्टम CSV',
    'nav.customCSVLoaded': 'कस्टम CSV लोड झाले',
    'nav.menuDirectory': 'मेनू',
    'nav.feedbackSurvey': 'अभिप्राय सर्वे',
    'nav.contactMindstix': 'माइंडस्टिक्सशी संपर्क',

    // ── Hero Banner ──
    'hero.badge': 'माइंडस्टिक्स फाउंडेशन ट्रस्ट',
    'hero.titlePrefix': 'ITI अकॅडमीसाठी ',
    'hero.titleHighlight': 'डिजिटल सक्षमीकरण',
    'hero.description': 'प्रीमियम डिजिटल व्हिडिओ लेक्चर्स, इंटरॅक्टिव्ह साधने आणि डाउनलोड करण्यायोग्य वर्कशीट्स मिळवा. कमी बँडविड्थ असलेल्या वातावरणासाठी तयार केलेले, ऑफलाइन शिक्षण समर्थित आहे.',
    'hero.exploreCourses': 'कोर्सेस पहा',
    'hero.ourMission': 'आमचे ध्येय',
    'hero.statVideos': 'व्हिडिओ आयात',
    'hero.statTrades': 'ITI ट्रेड्स',
    'hero.statFree': 'मोफत शिक्षण',
    'hero.statOffline': 'ऑफलाइन',
    'hero.statOfflineLabel': 'व्हिडिओ डाउनलोड',

    // ── Language Popup ──
    'langPopup.title': 'तुमची भाषा निवडा',
    'langPopup.subtitle': 'प्लॅटफॉर्मसाठी तुमची पसंतीची भाषा निवडा',
    'langPopup.continue': 'पुढे जा',
    'langPopup.english': 'English',
    'langPopup.hindi': 'हिंदी (Hindi)',
    'langPopup.marathi': 'मराठी (Marathi)',

    // ── Home ──
    'home.whatTrade': 'आज तुम्हाला कोणता ट्रेड शिकायचा आहे?',
    'home.searchResults': 'शोध निकाल',
    'home.itemsFound': 'निकाल सापडले',
    'home.watchNow': 'आता पहा',
    'home.noLessonsMatch': 'कोणताही धडा जुळत नाही. "OSI", "Lathe", किंवा "Earthing" शोधण्याचा प्रयत्न करा.',
    'home.coreTradesTitle': 'मुख्य ITI कोर्सवेअर ट्रेड्स',
    'home.noTradesParsed': 'कोणतेही ट्रेड सापडले नाहीत. कृपया वैध CSV सिलॅबस अपलोड करा.',
    'home.digitalEducation': 'डिजिटल शिक्षण उपक्रम',
    'home.visionImpact': 'आमची दृष्टी आणि प्रभाव',
    'home.visionP1': 'माइंडस्टिक्स फाउंडेशन ट्रस्ट तांत्रिक अंतर कमी करण्यासाठी व्यावसायिक संस्थांमध्ये उच्च-प्रभाव शैक्षणिक सेटअप चालवतो. ग्रामीण भागातील अनेक विद्यार्थ्यांकडे हाय-स्पीड कनेक्टिव्हिटी नाही, ज्यामुळे व्हिडिओ लेक्चर स्ट्रीम करणे कठीण होते.',
    'home.visionP2': 'डायनॅमिक स्प्रेडशीट इंटरफेसद्वारे थेट ऑफलाइन व्हिडिओ आणि वर्कशीट लिंक उपलब्ध करून देऊन, आम्ही शिक्षकांना लवकर अभ्यासक्रम तयार करण्यात आणि विद्यार्थ्यांना शालेय वेळेत डाउनलोड करून नंतर ऑफलाइन पाहण्यास सक्षम करतो.',
    'home.itiCenters': 'ITI केंद्रे भागीदार',
    'home.worksheetsServed': 'वर्कशीट्स वितरित',
    'home.mobileFirst': 'मोबाइल फर्स्ट',
    'home.mobileFirstDesc': 'कमी क्षमतेच्या अँड्रॉइड फोनसाठी अनुकूलित.',
    'home.offlineReady': 'ऑफलाइन तयार',
    'home.offlineReadyDesc': 'समर्पित MP4 व्हिडिओ डाउनलोड पर्याय.',
    'home.lowBandwidth': 'कमी बँडविड्थ',
    'home.lowBandwidthDesc': 'हलके स्टॅटिक लोडिंग, कमी जावास्क्रिप्ट.',
    'home.curatedContent': 'क्युरेटेड कंटेंट',
    'home.curatedContentDesc': 'निमी आणि राष्ट्रीय ITI मानकांनुसार.',
    'home.govResources': 'सरकारी व्यावसायिक संसाधने',
    'home.nimiTitle': 'निमी मॉक टेस्ट आणि भारत स्किल्स पोर्टल',
    'home.nimiDesc': 'माइंडस्टिक्स फाउंडेशन ट्रस्ट सर्व ITI प्रशिक्षणार्थ्यांना अधिकृत सरकारी परीक्षा तयारी संसाधनांसह आमच्या ऑफलाइन व्हिडिओ लेक्चरचा पूरक वापर करण्याची शिफारस करतो. तुम्ही राष्ट्रीय मानकांनुसार ऑनलाइन मॉक टेस्ट देऊ शकता किंवा भारत स्किल्सवरून सिलॅबस मॅन्युअल थेट डाउनलोड करू शकता.',
    'home.nimiMockTestApp': 'निमी मॉक टेस्ट ॲप',
    'home.visitBharatSkills': 'भारत स्किल्स भेट द्या',

    // ── Trade ──
    'trade.overview': 'ट्रेड आढावा',
    'trade.chooseSemester': 'कस्टम अभ्यासक्रम व्हिडिओ पॅकेजेस, डाउनलोड करण्यायोग्य वर्कबुक्स आणि संसाधन फाइल्स ऍक्सेस करण्यासाठी सेमिस्टर निवडा.',
    'trade.selectYear': 'वर्ष / सेमिस्टर निवडा',
    'trade.noSemesters': 'कोणताही सेमिस्टर सापडला नाही',
    'trade.tryDifferent': 'वेगळा शब्द वापरा.',

    // ── Modules ──
    'modules.title': 'अभ्यासक्रम सिलॅबस मॉड्यूल्स',
    'modules.description': 'माइंडस्टिक्स फाउंडेशनने सखोल प्रशिक्षणासाठी तयार केलेले विशिष्ट अध्याय आणि धडे ऍक्सेस करा.',
    'modules.noModules': 'कोणताही मॉड्यूल सापडला नाही',

    // ── Lessons ──
    'lessons.title': 'व्हिडिओ लेक्चर धडे',
    'lessons.description': 'उच्च दर्जाचे व्हिज्युअल डेमो पहा किंवा ऑफलाइन शिक्षणासाठी तुमच्या स्मार्टफोनवर संसाधने डाउनलोड करा.',
    'lessons.playVideo': 'व्हिडिओ प्ले करा',
    'lessons.test': 'टेस्ट',
    'lessons.noLessons': 'कोणताही व्हिडिओ धडा सापडला नाही',

    // ── VideoPlayer ──
    'vp.lessonNotFound': 'धडा सापडला नाही',
    'vp.lessonNotFoundDesc': 'व्हिडिओ धडा हलवला गेला असावा किंवा पार्सिंग पॅरामीटर्स बदलले आहेत.',
    'vp.backToHome': 'होमवर परत जा',
    'vp.noVideoEmbed': 'कोणताही व्हिडिओ उपलब्ध नाही',
    'vp.upNextInCourse': 'कोर्समध्ये पुढे',
    'vp.playingIn': 'सुरू होत आहे',
    'vp.playNow': 'आता प्ले करा',
    'vp.cancel': 'रद्द करा',
    'vp.courseComplete': 'कोर्स पूर्ण',
    'vp.allModulesFinished': 'सर्व मॉड्यूल्स पूर्ण!',
    'vp.courseCompleteDesc1': 'तुम्ही सर्व व्हिज्युअल लेक्चर्स यशस्वीरित्या पाहिले आहेत',
    'vp.courseCompleteDesc2': 'उत्कृष्ट कामगिरी!',
    'vp.takeFinalAssessment': 'अंतिम मूल्यांकन द्या',
    'vp.keepReviewing': 'पुनरावलोकन सुरू ठेवा',
    'vp.lessonDescription': 'धडा वर्णन',
    'vp.noDescription': 'पूर्ण ट्रांस्क्रिप्ट किंवा वर्णन उपलब्ध नाही. व्हिडिओ लेक्चरच्या बरोबरीने पुढे जा आणि अधिक माहितीसाठी पूरक PDF वर्कशीट्स व प्रशिक्षण मॅन्युअल डाउनलोड करा.',
    'vp.moduleEvaluation': 'मॉड्यूल मूल्यांकन',
    'vp.assessmentAvailable': 'मूल्यांकन उपलब्ध:',
    'vp.takeOfficialTest': 'या मॉड्यूल सिलॅबससाठी तयार केलेली अधिकृत ऑनलाइन टेस्ट द्या.',
    'vp.takeTest': 'टेस्ट द्या',
    'vp.downloadVideo': 'व्हिडिओ डाउनलोड',
    'vp.nextVideos': 'पुढचे व्हिडिओ',
    'vp.autoplay': 'ऑटोप्ले',
    'vp.searchPlaylist': 'प्लेलिस्टमध्ये शोधा...',
    'vp.noMatchingLessons': 'कोर्समध्ये कोणताही जुळणारा धडा सापडला नाही.',
    'vp.currentModule': 'सध्याचा मॉड्यूल:',
    'vp.playing': 'सुरू आहे',
    'vp.watchVisualDemo': 'व्हिज्युअल डेमो लेक्चर पहा',
    'vp.nextModule': 'पुढचा मॉड्यूल:',
    'vp.prevModule': 'मागचा मॉड्यूल:',
    'vp.moduleVideoSeq': 'मॉड्यूल व्हिडिओ क्रम',
    'vp.endOfCourse': 'कोर्स प्लेलिस्ट संपली',
    'vp.endOfCourseDesc1': 'तुम्ही शेवटचा व्हिडिओ लेक्चर पाहत आहात.',
    'vp.endOfCourseDesc2': 'तुमचे मूल्यांकन पूर्ण करण्यासाठी "टेस्ट द्या" वर क्लिक करा!',
    'vp.endOfCourseDesc3': 'तुमची कोर्स प्लेलिस्ट पूर्ण केल्याबद्दल अभिनंदन!',
    'vp.moduleAssessment': 'मॉड्यूल मूल्यांकन',
    'vp.testEvaluation': 'टेस्ट मूल्यांकन',
    'vp.openInNewTab': 'नवीन टॅबमध्ये उघडा',
    'vp.completeAllQuestions': 'सबमिट करण्यापूर्वी सर्व प्रश्न पूर्ण करा',
    'vp.poweredByGF': 'Google Forms द्वारे चालवले',
    'vp.enjoyedCourse': 'कोर्स आवडला?',
    'vp.feedbackMsg1': 'आम्हाला आशा आहे तुम्हाला',
    'vp.feedbackMsg2': 'चे',
    'vp.feedbackMsg3': 'व्हिज्युअल लेक्चर्स आवडले. तुम्ही तुमचा अभिप्राय सामायिक करू इच्छिता?',
    'vp.notNow': 'आता नाही',
    'vp.yesNow': 'होय, आता',

    // ── Contact ──
    'contact.backToHome': 'होमवर परत',
    'contact.getInTouch': 'संपर्क साधा',
    'contact.title': 'माइंडस्टिक्स फाउंडेशनशी संपर्क',
    'contact.subtitle': 'ITI लर्निंग प्लॅटफॉर्म, सिलॅबस मॉड्यूल्स, किंवा तांत्रिक सहाय्याबद्दल प्रश्न आहेत? आम्हाला संपर्क करा.',
    'contact.orgName': 'माइंडस्टिक्स फाउंडेशन ट्रस्ट',
    'contact.officeAddress': 'कार्यालय पत्ता',
    'contact.address': '604, ब्लॉक A, अशर बेलेझा, रोड नं. 16, वाघले इस्टेट, ठाणे (पश्चिम): 400604, महाराष्ट्र, भारत.',
    'contact.emailInquiries': 'ईमेल चौकशी',
    'contact.officialWebsite': 'अधिकृत वेबसाइट',
    'contact.sendMessage': 'आम्हाला संदेश पाठवा',
    'contact.messageReceived': 'संदेश प्राप्त!',
    'contact.thankYou': 'तुमच्या अभिप्रायाबद्दल धन्यवाद. आम्ही लवकरच तुमच्याशी संपर्क करू.',
    'contact.yourName': 'तुमचे नाव',
    'contact.emailAddress': 'ईमेल पत्ता',
    'contact.subjectTopic': 'विषय',
    'contact.howCanWeHelp': 'आम्ही तुम्हाला कशी मदत करू शकतो?',
    'contact.sendBtn': 'संदेश पाठवा →',
    'contact.close': 'बंद करा',
    'contact.showPopup': 'पॉपअप दाखवा',

    // ── Footer ──
    'footer.orgName': 'माइंडस्टिक्स फाउंडेशन ट्रस्ट',
    'footer.aboutText': 'माइंडस्टिक्स फाउंडेशन ट्रस्ट ही एक नोंदणीकृत ना-नफा संस्था आहे जी देशभरातील व्यावसायिक आणि ITI विद्यार्थ्यांसाठी उच्च दर्जाच्या तांत्रिक प्रशिक्षण संसाधनांची उपलब्धता वाढवण्यासाठी समर्पित आहे.',
    'footer.contactOffice': 'NGO कार्यालय संपर्क',
    'footer.copyright': '© {year} माइंडस्टिक्स फाउंडेशन ट्रस्ट. सर्व हक्क राखीव. | E-Kaushalaya Hub ही एक मोफत सार्वजनिक व्यावसायिक शिक्षण योजना आहे.',

    // ── TradeCard ──
    'tradeCard.modules': 'मॉड्यूल्स',
    'tradeCard.module': 'मॉड्यूल',
    'tradeCard.lectures': 'लेक्चर्स',
    'tradeCard.lecture': 'लेक्चर',
    'tradeCard.mods': 'मॉड',
    'tradeCard.mod': 'मॉड',
    'tradeCard.lecs': 'लेक',
    'tradeCard.lec': 'लेक',
    'tradeCard.desc.chnm': 'कॉम्प्युटर हार्डवेअर आणि नेटवर्क देखभाल. कोर नेटवर्किंग डिव्हाइसेस आणि PC हार्डवेअर सेटअप, व्यवस्थापन आणि दुरुस्ती.',
    'tradeCard.desc.fitter': 'मेकॅनिकल घटकांची फिटिंग, संरचना आणि असेंबली. अचूक साधनांवर प्रॅक्टिकल वर्कशॉप प्रशिक्षण.',
    'tradeCard.desc.electrician': 'वीज निर्मिती, वायरिंग, AC/DC सर्किट विश्लेषण, आणि औद्योगिक विद्युत प्रणालींचे सुरक्षा प्रोटोकॉल.',
    'tradeCard.desc.copa': 'कॉम्प्युटर प्रोग्रामिंग, सॉफ्टवेअर इन्स्टॉलेशन, बेसिक डेटाबेस, HTML/CSS डिझाइन, आणि ऑफिस पॅकेजेस.',
    'tradeCard.desc.welder': 'आर्क, गॅस, आणि आधुनिक गॅस मेटल आर्क वेल्डिंग (MIG/TIG) सह प्रोफेशनल मेटल जॉइनिंग तंत्र.',
    'tradeCard.desc.mechanic': 'मोटर वाहन इंजिन आर्किटेक्चर, ज्वलन चक्र, मेकॅनिकल सर्व्हिसिंग, आणि चॅसिस दुरुस्ती.',
    'tradeCard.desc.turner': 'लेथ मशीन ऑपरेशन्स, अचूक मेटल टर्निंग, कंपोनंट फॅब्रिकेशन, आणि औद्योगिक लेथ सुरक्षा.',
    'tradeCard.desc.draftsman': 'तांत्रिक रेखाचित्र, अभियांत्रिकी ग्राफिक्स, CAD/CAM मॉडेल्स, वास्तुशास्त्रीय योजना, आणि ब्लूप्रिंट मॅपिंग.',
    'tradeCard.desc.default': 'प्रगत व्यावसायिक मॉड्यूल्ससाठी सर्वसमावेशक प्रशिक्षण सिलॅबस आणि लेक्चर्स.',

    // ── ModuleCard ──
    'moduleCard.description': 'सर्वसमावेशक व्हिडिओ लेक्चर्स, वर्कशीट्स, नोट्स आणि डिजिटल अभ्यास संसाधने',
    'moduleCard.videos': 'व्हिडिओज',
    'moduleCard.video': 'व्हिडिओ',
    'moduleCard.takeTest': 'टेस्ट द्या',

    // ── LessonCard ──
    'lessonCard.playVideo': 'व्हिडिओ प्ले करा',
    'lessonCard.test': 'टेस्ट',

    // ── SemesterCard ──
    'semesterCard.description': 'मानक अभ्यासक्रम मॉड्यूल्स, सिद्धांत स्पष्टीकरण, आणि प्रॅक्टिकल गाइडबुक्स.',
    'semesterCard.modules': 'मॉड्यूल्स',
    'semesterCard.videoLessons': 'व्हिडिओ धडे',

    // ── Breadcrumb ──
    'breadcrumb.back': 'मागे',
    'breadcrumb.home': 'होम',
  },
};

// ─── Language Context ───────────────────────────────────────────────────
const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    const saved = localStorage.getItem('iti_language');
    return saved || 'en';
  });

  const [hasChosenLanguage, setHasChosenLanguage] = useState(() => {
    return localStorage.getItem('iti_language') !== null;
  });

  const setLanguage = useCallback((lang) => {
    setLanguageState(lang);
    localStorage.setItem('iti_language', lang);
    setHasChosenLanguage(true);
  }, []);

  const t = useCallback((key, replacements = {}) => {
    let text = translations[language]?.[key] || csvTranslations[language]?.[key] || translations.en[key] || key;
    // Simple template replacement: {year} → 2026
    Object.entries(replacements).forEach(([k, v]) => {
      text = text.replace(`{${k}}`, v);
    });
    // Preserve ASCII acronyms: replace common Devanagari transliterations
    const acronymMap = {
      'आईसीटीएसएम': 'ICTSM',
      'एमएमवी': 'MMV'
    };
    Object.entries(acronymMap).forEach(([dev, ascii]) => {
      if (text.includes(dev)) {
        text = text.split(dev).join(ascii);
      }
    });
    return text;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, hasChosenLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

export default translations;
