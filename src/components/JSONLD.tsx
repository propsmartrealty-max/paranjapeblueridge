import React from 'react';
import { getPseoBySlug } from '@/data/seo-matrix';
import { projects } from '@/data/master-data';

const SITE_URL = 'https://paranjapeblueridge.com';

function getSiloFAQs(silo: string, title: string, isMarathi: boolean) {
  const t = (en: string, mr: string) => isMarathi ? mr : en;
  switch(silo) {
    case 'investor':
      return [
        { 
          q: t(`Is ${title} a good investment in 2026?`, `२०२६ मध्ये ${title} ही एक चांगली गुंतवणूक आहे का?`), 
          a: t(`Yes. Blue Ridge Hinjewadi offers 4-5% rental yields and 12% annual capital appreciation — the highest in western Pune. Metro Line 3 proximity adds a further 15-20% premium.`, `होय. ब्लू रिज हिंजवडी ४-५% रेंटल यील्ड आणि १२% वार्षिक भांडवली वाढ प्रदान करते — जे पश्चिम पुण्यातील सर्वाधिक आहे. मेट्रो लाईन ३ च्या जवळीकतेमुळे अतिरिक्त १५-२०% प्रीमियम मिळतो.`) 
        },
        { 
          q: t('What is the expected ROI at Blue Ridge?', 'ब्लू रिजमध्ये अपेक्षित आरओआय (ROI) किती आहे?'), 
          a: t('Blue Ridge has seen 12% annual capital appreciation over 3 years. Rental yield of 4-5% makes it the best-yielding gated community in Hinjewadi Phase 1.', 'ब्लू रिजमध्ये गेल्या ३ वर्षांत १२% वार्षिक भांडवली वाढ झाली आहे. ४-५% चे रेंटल यील्ड याला हिंजवडी फेज १ मधील सर्वोत्तम परतावा देणारी गेटेड कम्युनिटी बनवते.') 
        }
      ];
    case 'corporate':
      return [
        { 
          q: t(`How far is ${title} from Hinjewadi IT Park?`, `हिंजवडी आयटी पार्कपासून ${title} किती अंतरावर आहे?`), 
          a: t('Infosys Phase 1 is 1.2 KM, Wipro 1.5 KM, TCS 1.8 KM, Embassy Tech Zone 2.5 KM. Blue Ridge SEZ is inside the township — zero commute for many residents.', 'इन्फोसिस फेज १ हे १.२ किमी, विप्रो १.५ किमी, टीसीएस १.८ किमी, एम्बसी टेक झोन २.५ किमी अंतरावर आहेत. ब्लू रिज एसईझेड टाउनशिपच्या आत आहे — ज्यामुळे रहिवाशांचा प्रवासाचा वेळ वाचतो.') 
        },
        { 
          q: t('Is there a walk-to-work lifestyle at Blue Ridge?', 'ब्लू रिजमध्ये वॉक-टू-वर्क जीवनशैली उपलब्ध आहे का?'), 
          a: t('Yes. Blue Ridge is the only 138-acre integrated township in Hinjewadi Phase 1 with an office park inside its gates. True walk-to-work lifestyle.', 'होय. ब्लू रिज ही हिंजवडी फेज १ मधील एकमेव १३८ एकरची एकात्मिक टाउनशिप आहे ज्याच्या गेटच्या आत ऑफिस पार्क (SEZ) आहे. खरी वॉक-टू-वर्क जीवनशैली.') 
        }
      ];
    case 'battleground': {
      const vsLabel = title.split('vs')[1]?.trim() || (isMarathi ? 'इतर टाउनशिप्स' : 'other townships');
      return [
        { 
          q: t(`Why choose Blue Ridge over ${vsLabel}?`, `${vsLabel} ऐवजी ब्लू रिज का निवडावे?`), 
          a: t('Blue Ridge offers a 138-acre ready integrated ecosystem with ICSE school, 9-hole golf course, private boat club, and walk-to-work SEZ — a complete lifestyle no competitor can match.', 'ब्लू रिज एक १३८ एकरची तयार एकात्मिक परिसंस्था प्रदान करते ज्यामध्ये आयसीएसई शाळा, ९-होल गोल्फ कोर्स, खाजगी बोट क्लब आणि वॉक-टू-वर्क एसईझेड समाविष्ट आहे — जे इतर कोणताही स्पर्धक देऊ शकत नाही.') 
        },
        { 
          q: t('Is possession ready at Blue Ridge Hinjewadi?', 'ब्लू रिज हिंजवडीमध्ये ताबा (Possession) मिळण्यास तयार आहे का?'), 
          a: t('Multiple clusters are ready or near-ready. Ridges 41: Dec 2028. Promenade: Sept 2029. Resale units in older towers available for immediate possession.', 'अनेक क्लस्टर्स तयार किंवा जवळजवळ तयार आहेत. रिजेस ४१: डिसेंबर २०२८. प्रोमेनेड: सप्टेंबर २०२९. जुन्या टॉवर्समधील पुनर्विक्रीचे युनिट्स त्वरित ताब्यासाठी उपलब्ध आहेत.') 
        }
      ];
    }
    case 'infrastructure':
    case 'infra-guide':
      return [
        { 
          q: t('When will Pune Metro Line 3 be ready near Blue Ridge?', 'ब्लू रिजजवळ पुणे मेट्रो लाईन ३ कधी सुरू होईल?'), 
          a: t('The Hinjewadi-Balewadi section of Pune Metro Line 3 is expected to open by late 2027, with the full corridor to Shivajinagar operational by 2029. The nearest station is just 800 meters from the entrance of the Blue Ridge township.', 'पुणे मेट्रो लाईन ३ चा हिंजवडी-बालेवाडी टप्पा २०२७ च्या अखेरीस सुरू होण्याची अपेक्षा आहे, आणि शिवाजीनगरपर्यंतचा संपूर्ण कॉरिडॉर २०२९ पर्यंत कार्यान्वित होईल. सर्वात जवळचे स्टेशन ब्लू रिज टाउनशिपच्या प्रवेशद्वारापासून अवघ्या ८०० मीटर अंतरावर आहे.') 
        },
        { 
          q: t('How will the Metro impact property appreciation at Blue Ridge Hinjewadi?', 'मेट्रोमुळे ब्लू रिज हिंजवडी येथील मालमत्ता मूल्य वाढीवर काय परिणाम होईल?'), 
          a: t('Properties located within a 1-kilometer radius of new metro stations historically command a 15-25% price premium post-launch. Blue Ridge is ideally positioned at 800 meters from the station to maximize this capital appreciation.', 'नवीन मेट्रो स्टेशनच्या १ किमी त्रिज्येतील मालमत्तांच्या किमती मेट्रो सुरू झाल्यानंतर १५-२५% वाढतात. ब्लू रिज या भांडवली वाढीचा जास्तीत जास्त फायदा घेण्यासाठी स्टेशनपासून ८०० मीटर अंतरावर योग्य ठिकाणी स्थित आहे.') 
        },
        { 
          q: t('What major roads connect Paranjape Blue Ridge to Baner, Balewadi, and Wakad?', 'परंजपे ब्लू रिजला बाणेर, बालेवाडी आणि वाकडशी जोडणारे मुख्य रस्ते कोणते आहेत?'), 
          a: t('Blue Ridge has direct access via the Hinjewadi-Wakad link road and the Rajiv Gandhi Infotech Park main road. It connects to Baner and Balewadi via the upcoming Balewadi-Hinjewadi bridge and the NH-48 Mumbai-Bangalore Highway, reducing travel times to under 15 minutes.', 'ब्लू रिजला हिंजवडी-वाकड लिंक रोड आणि राजीव गांधी इन्फोटेक पार्क मुख्य रस्त्यावरून थेट प्रवेश आहे. हे आगामी बालेवाडी-हिंजवडी पूल आणि NH-48 मुंबई-बंगलोर महामार्गाद्वारे बाणेर आणि बालेवाडीशी जोडले जाते, ज्यामुळे प्रवासाचा वेळ १५ मिनिटांपेक्षा कमी होतो.') 
        },
        { 
          q: t('How far is the Pune Railway Station and Pune Airport from Blue Ridge?', 'पुणे रेल्वे स्टेशन आणि पुणे विमानतळ ब्लू रिजपासून किती अंतरावर आहे?'), 
          a: t('Pune International Airport (PNQ) in Lohegaon is approximately 26 KM away via the airport road route, and Pune Junction Railway Station is about 20 KM. The upcoming Metro Line 3 will offer direct rapid transit connectivity from Hinjewadi to these key transit hubs.', 'लोहेगाव येथील पुणे आंतरराष्ट्रीय विमानतळ (PNQ) साधारण २६ किमी अंतरावर आहे आणि पुणे जंक्शन रेल्वे स्टेशन सुमारे २० किमी अंतरावर आहे. आगामी मेट्रो लाईन ३ हिंजवडीपासून या प्रमुख वाहतूक केंद्रांना थेट जलद कनेक्टिव्हिटी देईल.') 
        },
        { 
          q: t('What schools and healthcare options are close to Blue Ridge Hinjewadi?', 'ब्लू रिज हिंजवडीजवळ कोणते शाळा आणि आरोग्य सेवा पर्याय उपलब्ध आहेत?'), 
          a: t('Blue Ridge features the operational ICSE-affiliated Blue Ridge Public School directly within the township gates. Multi-specialty medical care is available at Ruby Hall Clinic Hinjewadi (1.5 KM), Sanjeevani Hospital, and Lifepoint Multispecialty Hospital nearby.', 'ब्लू रिजच्या आत आयसीएसई-संलग्न ब्लू रिज पब्लिक स्कूल कार्यरत आहे. जवळील रूबी हॉल क्लिनिक हिंजवडी (१.५ किमी), संजीवनी हॉस्पिटल आणि लाईफपॉईंट मल्टीस्पेशालिटी हॉस्पिटलमध्ये वैद्यकीय सेवा उपलब्ध आहेत.') 
        }
      ];
    case 'price-list': {
      const coreTitle = title.split('Price')[0].trim();
      return [
        { 
          q: t(`What is the price of ${coreTitle} at Blue Ridge?`, `ब्लू रिजमध्ये ${coreTitle} ची किंमत किती आहे?`), 
          a: t('2 BHK Ridges 41: from ₹97.60 L | 3 BHK Promenade: from ₹1.65 Cr | The Altius (3 & 4 BHK): from ₹1.80 Cr. Prices subject to floor rise and applicable taxes.', '२ बीएचके रिजेस ४१: ₹९७.६० लाख पासून | ३ बीएचके प्रोमेनेड: ₹१.६५ कोटी पासून | द आल्टियस (३ आणि ४ बीएचके): ₹१.८० कोटी पासून. किमती मजल्यानुसार आणि लागू करांनुसार बदलू शकतात.') 
        },
        { 
          q: t('What is the payment plan at Blue Ridge Hinjewadi?', 'ब्लू रिज हिंजवडी येथे पेमेंट प्लॅन कसा आहे?'), 
          a: t('Construction-linked plan: 10% on booking, 80% linked to milestones, 10% on possession. Home loans from SBI, HDFC, ICICI, Axis available. Contact sales for current schemes.', 'कन्स्ट्रक्शन-लिंक्ड प्लॅन: बुकिंगवर १०%, कामाच्या टप्प्यांनुसार ८०%, आणि ताब्यावेळी १०%. एसबीआय, एचडीएफसी, आयसीआयसीआय, ॲक्सिस बँकांकडून गृहकर्ज उपलब्ध. सध्याच्या ऑफर्ससाठी सेल्स टीमशी संपर्क साधा.') 
        }
      ];
    }
    case 'floor-plan': {
      const coreTitle = title.split('Floor')[0].trim();
      return [
        { 
          q: t(`What is the carpet area for ${coreTitle}?`, `${coreTitle} साठी कारपेट एरिया किती आहे?`), 
          a: t('2 BHK: 793-970 sq ft | 3 BHK: 1,180-1,316 sq ft | 4 BHK: 1,633-1,858 sq ft. All carpet areas as per RERA registered plans.', '२ बीएचके: ७९३-९७० चौ. फूट | ३ बीएचके: ११८०-१३१६ चौ. फूट | ४ बीएचके: १६३३-१८५८ चौ. फूट. सर्व कारपेट एरिया रेरा (RERA) नोंदणीकृत प्लॅन्सच्या आधारे आहेत.') 
        },
        { 
          q: t('How do I get the floor plan for Blue Ridge?', 'मला ब्लू रिजचा फ्लोअर प्लॅन कसा मिळू शकतो?'), 
          a: t('WhatsApp +91-7744009295 or use the enquiry form on this page. We dispatch the full PDF with all configurations within 30 minutes during business hours.', 'व्हॉट्सॲप +९१-७७४४००९२९५ वर संपर्क साधा किंवा या पेजवरील चौकशी फॉर्म भरा. आम्ही ऑफिस वेळेत ३० मिनिटांच्या आत सर्व कॉन्फिगरेशनसह संपूर्ण पीडीएफ पाठवतो.') 
        }
      ];
    }
    case 'site-visit':
      return [
        { 
          q: t('How do I book a site visit to Blue Ridge Hinjewadi?', 'मी ब्लू रिज हिंजवडीच्या साईट व्हिजिटसाठी बुकिंग कसे करू?'), 
          a: t('Call +91-20-67210000 or WhatsApp +91-7744009295. We offer 7-day slots including weekends. Sales Gallery at Blue Ridge Township, Phase 1, Hinjewadi, Pune - 411057. Open 9 AM-8 PM.', '+९१-२०-६७२१०००० वर कॉल करा किंवा व्हॉट्सॲप +९१-७७४४००९२९५ करा. आम्ही शनिवार-रविवारसह ७ दिवस बुकिंग देतो. सेल्स गॅलरी: ब्लू रिज टाउनशिप, फेज १, हिंजवडी, पुणे - ४११०५७. वेळ सकाळी ९ ते रात्री ८.') 
        },
        { 
          q: t('Is there a virtual tour of Blue Ridge available?', 'ब्लू रिजचा व्हर्च्युअल टूर उपलब्ध आहे का?'), 
          a: t('Yes. Request a 360-degree virtual walkthrough of all towers and amenities via our enquiry form. Available instantly via WhatsApp.', 'होय. आमच्या चौकशी फॉर्मद्वारे सर्व टॉवर्स आणि सुविधांचा ३६०-डिग्री व्हर्च्युअल टूर मागवा. व्हॉट्सॲपवर त्वरित उपलब्ध.') 
        }
      ];
    case 'amenities':
      return [
        { 
          q: t(`What amenities does ${title} offer?`, `${title} मध्ये कोणत्या सुविधा उपलब्ध आहेत?`), 
          a: t('Paranjape Blue Ridge offers: 9-hole golf course, private boat club on Mula river, ICSE school inside, infinity pool, gymnasium, pet park, work-from-home pods, and 24/7 security.', 'परंजपे् ब्लू रिजमध्ये ९-होल गोल्फ कोर्स, मुळा नदीवर खाजगी बोट क्लब, आयसीएसई शाळा, इन्फिनिटी पूल, जिम, पेट पार्क, वर्क-फ्रॉम-होम पॉड्स आणि २४/७ सुरक्षा उपलब्ध आहे.') 
        },
        { 
          q: t('Is Blue Ridge Hinjewadi a fully gated community?', 'ब्लू रिज हिंजवडी पूर्णपणे गेटेड कम्युनिटी आहे का?'), 
          a: t('Yes. 138-acre fully gated township with CCTV, video door phones, intercom, and 24/7 manned checkpoints. Pets welcome in dedicated pet park.', 'होय. १३८ एकरची पूर्णपणे गेटेड टाउनशिप ज्यामध्ये सीसीटीव्ही, व्हिडिओ डोअर फोन, इंटरकॉम आणि २४/७ सुरक्षा चौक्या आहेत. समर्पित पेट पार्कमध्ये पाळीव प्राण्यांचे स्वागत आहे.') 
        }
      ];
    case 'towers':
    case 'clusters':
      return [
        { 
          q: t(`What configurations are available in ${title}?`, `${title} मध्ये कोणते पर्याय उपलब्ध आहेत?`), 
          a: t('Blue Ridge features premium 2, 3, and 4 BHK luxury residences across its massive 138-acre township, including Promenade Residences, The Altius and Ridges 41 clusters.', 'ब्लू रिजमध्ये त्याच्या भव्य १३८ एकरच्या टाउनशिपमध्ये प्रीमियम २, ३ आणि ४ बीएचके लक्झरी घरे आहेत, ज्यात प्रोमेनेड रेसिडेन्सेस, द आल्टियस आणि रिजेस ४१ क्लस्टर्स समाविष्ट आहेत.') 
        },
        { 
          q: t(`What are the possession dates for ${title}?`, `${title} साठी ताब्याची तारीख (Possession Date) काय आहे?`), 
          a: t('Many towers in Blue Ridge are ready-to-move-in. Newer clusters like Ridges 41 are slated for Dec 2028 possession, while The Altius and Promenade offer near-ready possession.', 'ब्लू रिजमधील अनेक टॉवर्स रेडी-टू-मूव्ह आहेत. रिजेस ४१ सारख्या नवीन क्लस्टर्सचा ताबा डिसेंबर २०२८ पर्यंत आहे, तर द आल्टियस आणि प्रोमेनेड लवकरच ताब्यासाठी तयार आहेत.') 
        }
      ];
    case 'luxury-west-pune':
      return [
        { 
          q: t(`Why is Blue Ridge the best choice for ${title}?`, `${title} साठी ब्लू रिज सर्वोत्तम पर्याय का आहे?`), 
          a: t('Unlike standalone luxury projects in Baner or Wakad, Blue Ridge is a self-sufficient 138-acre integrated township offering a golf course, boat club, and walk-to-work IT park proximity.', 'बाणेर किंवा वाकडमधील इतर लक्झरी प्रकल्पांच्या तुलनेत, ब्लू रिज ही एक स्वावलंबी १३८ एकरची एकात्मिक टाउनशिप आहे जी गोल्फ कोर्स, बोट क्लब आणि वॉक-टू-वर्क आयटी पार्क कनेक्टिव्हिटी प्रदान करते.') 
        },
        { 
          q: t('Is Hinjewadi Phase 1 better than Balewadi for luxury real estate?', 'लक्झरी रिअल इस्टेटसाठी बालेवाडीपेक्षा हिंजवडी फेज १ चांगली आहे का?'), 
          a: t('Yes. Hinjewadi Phase 1 offers zero-commute access to major IT hubs (Infosys, TCS) and features massive integrated townships like Blue Ridge that provide unmatched luxury amenities.', 'होय. हिंजवडी फेज १ प्रमुख आयटी कंपन्यांच्या जवळ प्रवासाचा वेळ वाचवते आणि ब्लू रिज सारख्या भव्य टाउनशिप्स येथे अतुलनीय लक्झरी सुविधा देतात.') 
        }
      ];
    case 'duplex-simplex':
      return [
        { 
          q: t(`What makes duplex and simplex apartments at Blue Ridge unique?`, `ब्लू रिज येथील ड्युप्लेक्स आणि सिम्प्लेक्स अपार्टमेंट्सचे वैशिष्ट्य काय आहे?`), 
          a: t(`Duplex and simplex apartments at Blue Ridge offer double-height ceiling voids, floor-to-ceiling glass facades, private sky terraces, and complete vertical floor separation for multi-generational families.`, `ब्लू रिज येथील ड्युप्लेक्स आणि सिम्प्लेक्स अपार्टमेंट्स डबल-हाइट सिलिंग, फ्लोअर-टू-सिलिंग काचेच्या खिडक्या, खाजगी स्काय टेरेस आणि संयुक्त कुटुंबांसाठी उत्कृष्ट लेआउट प्रदान करतात.`) 
        },
        { 
          q: t(`What configurations of duplex apartments are available?`, `ड्युप्लेक्स अपार्टमेंटचे कोणते प्रकार उपलब्ध आहेत?`), 
          a: t(`Blue Ridge features 3 BHK, 4 BHK, and 5 BHK ultra-luxury duplexes and penthouses with carpet areas ranging from 1,600 sq ft to 2,800 sq ft as per RERA specifications.`, `ब्लू रिजमध्ये रेराच्या निकषांनुसार १६०० चौ. फूट ते २८०० चौ. फूट कारपेट एरिया असलेले ३ बीएचके, ४ बीएचके आणि ५ बीएचके अति-लक्झरी ड्युप्लेक्स आणि पेंटहाउस उपलब्ध आहेत.`) 
        }
      ];
    case 'pune-micro-market':
      return [
        { 
          q: t(`What are the property appreciation trends in ${title}?`, `${title} मध्ये मालमत्ता मूल्यांकनाचे ट्रेंड कसे आहेत?`), 
          a: t(`The West Pune micro-market corridor has delivered 10-12% average annual capital growth. Proximity to Metro Line 3 and Rajiv Gandhi Infotech Park continues to drive prime demand.`, `पश्चिम पुणे मायक्रो-मार्केट कॉरिडॉरने सरासरी १०-१२% वार्षिक भांडवली वाढ दिली आहे. मेट्रो लाईन ३ आणि राजीव गांधी इन्फोटेक पार्कच्या जवळीकतेमुळे मागणी सातत्याने वाढत आहे.`) 
        },
        { 
          q: t(`Why invest in luxury property near ${title}?`, `${title} जवळ लक्झरी प्रॉपर्टीमध्ये गुंतवणूक का करावी?`), 
          a: t(`High rental yields (4-5%), steady corporate tenant demand from IT multinational executives, and rapid infrastructure expansion make it Pune's top real estate investment hub.`, `उच्च रेंटल यील्ड (४-५%), आयटी मल्टीनॅशनल एक्झिक्युटिव्हकडून सातत्यपूर्ण मागणी आणि जलद पायाभूत सुविधांमुळे हे पुण्यातील सर्वोच्च रिअल इस्टेट गुंतवणूक केंद्र बनले आहे.`) 
        }
      ];
    case 'luxury-ecosystem':
      return [
        { 
          q: t(`What eco-friendly and township infrastructure features are in Blue Ridge?`, `ब्लू रिजमध्ये कोणत्या इको-फ्रेंडली आणि टाउनशिप सुविधा आहेत?`), 
          a: t(`Blue Ridge is a 138-acre township with captive STPs, solar water heating, rain water harvesting, 9-hole golf course, Blue Ridge Public School, and a private boat club on the Mula river.`, `ब्लू रिज ही १३८ एकरची टाउनशिप आहे ज्यामध्ये एसटीपी, सौर जल तापन, पर्जन्य जल संचयन, ९-होल गोल्फ कोर्स, ब्लू रिज पब्लिक स्कूल आणि मुळा नदीवर खाजगी बोट क्लब कार्यरत आहे.`) 
        }
      ];
    case 'transactions':
      return [
        { 
          q: t(`How can I proceed with ${title}?`, `मी ${title} साठी पुढे कसे जाऊ?`), 
          a: t('You can easily browse all current Blue Ridge inventory, resale deals, and corporate rentals by contacting the official Paranjape Schemes sales gallery directly through this portal.', 'तुम्ही या अधिकृत पोर्टलद्वारे थेट संपर्क साधून सर्व ब्लू रिज इन्व्हेंटरी, रिसेल डील्स आणि कॉर्पोरेट रेंटल्स सहज पाहू शकता.') 
        },
        { 
          q: t('What is the resale value at Blue Ridge Hinjewadi?', 'ब्लू रिज हिंजवडी येथे रिसेलचे मूल्य किती आहे?'), 
          a: t('Blue Ridge commands the highest resale and rental value in Hinjewadi Phase 1 due to its mature infrastructure, active 9-hole golf course, and the operational Blue Ridge Public School.', 'ब्लू रिज हिंजवडी फेज १ मध्ये त्याचे विकसित इन्फ्रास्ट्रक्चर, सक्रिय ९-होल गोल्फ कोर्स आणि शाळेमुळे सर्वाधिक रिसेल आणि रेंटल व्हॅल्यू मिळवते.') 
        }
      ];
    case 'paranjape-schemes': {
      const lower = title.toLowerCase();
      if (lower.includes('forest trails')) {
        return [
          {
            q: t('What is Paranjape Forest Trails and what amenities does it offer?', 'परंजपे फॉरेस्ट ट्रेल्स काय आहे आणि येथे कोणत्या सुविधा आहेत?'),
            a: t('Paranjape Forest Trails is a 170-acre nature township in Bhugaon near Kothrud, Pune. It features luxury villas, nature towers, Pune’s only residential equestrian club, The Cliff ICSE school, and lifestyle clubhouses surrounded by the Western Ghats.', 'परंजपे फॉरेस्ट ट्रेल्स ही पुण्यातील कोथरूडजवळ भुगाव येथे १७० एकरांची निसर्गरम्य टाउनशिप आहे. यात लक्झरी व्हिला, निसर्ग टॉवर्स, पुण्यातील एकमेव निवासी अश्वारोहण क्लब, द क्लिफ आयसीएसई शाळा आणि निसर्गाने वेढलेले क्लबहाऊस आहेत.')
          },
          {
            q: t('How far is Forest Trails Bhugaon from Kothrud and Chandani Chowk?', 'फॉरेस्ट ट्रेल्स भुगाव हे कोथरूड आणि चांदणी चौकापासून किती अंतरावर आहे?'),
            a: t('Forest Trails is situated just 10 minutes from Chandani Chowk and Kothrud, offering quick access to Pune city center while providing tranquil, pollution-free living.', 'फॉरेस्ट ट्रेल्स चांदणी चौक आणि कोथरूडपासून अवघ्या १० मिनिटांच्या अंतरावर आहे, ज्यामुळे पुणे शहराच्या मध्यवर्ती भागाशी जलद संपर्क आणि प्रदूषणमुक्त शांत जीवनशैली मिळते.')
          }
        ];
      }
      if (lower.includes('athashri')) {
        return [
          {
            q: t('What is Paranjape Athashri Senior Living and where are its Pune campuses?', 'परंजपे अथश्री सीनियर लिव्हिंग काय आहे आणि याचे पुण्यात कुठे कॅम्पस आहेत?'),
            a: t('Paranjape Athashri is India’s pioneering senior citizen housing brand created by Paranjape Schemes. With campuses across Bavdhan, Baner, Hinjewadi, and Hadapsar, it provides zero-barrier architecture, 24/7 geriatric medical care, and an active retired lifestyle for over 3,000 senior citizens.', 'परंजपे अथश्री हा भारतातील ज्येष्ठ नागरिकांच्या घरांचा अग्रगण्य ब्रँड आहे. बावधन, बाणेर, हिंजवडी आणि हडपसर येथील कॅम्पसमध्ये व्हीलचेअर-सुलभ रचना, २४/७ वैद्यकीय सेवा आणि ३,००० हून अधिक ज्येष्ठांसाठी सक्रिय जीवनशैली प्रदान केली जाते.')
          },
          {
            q: t('What medical and lifestyle facilities are provided at Athashri?', 'अथश्री येथे कोणत्या वैद्यकीय आणि जीवनशैली सुविधा पुरवल्या जातात?'),
            a: t('Facilities include on-campus geriatric nursing, doctor-on-call, emergency alert switches in every room, diet-specific dining mess, library, meditation halls, and daily cultural events.', 'सुविधांमध्ये निवासी नर्सिंग, डॉक्टर-ऑन-कॉल, प्रत्येक खोलीत इमर्जन्सी अलार्म, विशेष आहार मेस, लायब्ररी, ध्यान केंद्र आणि सांस्कृतिक कार्यक्रमांचा समावेश आहे.')
          }
        ];
      }
      if (lower.includes('trident')) {
        return [
          {
            q: t('What configurations and amenities are available at Paranjape Trident Towers Wakad?', 'परंजपे ट्रायडेंट टॉवर्स वाकड येथे कोणते पर्याय आणि सुविधा आहेत?'),
            a: t('Paranjape Trident Towers offers premium 2 & 3 BHK high-rise residences with expansive deck balconies, rooftop infinity amenities, fitness studios, and podium landscaped gardens adjacent to the Hinjewadi flyover.', 'परंजपे ट्रायडेंट टॉवर्समध्ये भव्य बाल्कनीसह २ आणि ३ बीएचके प्रीमियम घरे, रूफटॉप इन्फिनिटी सुविधा, फिटनेस स्टुडिओ आणि सुंदर उद्याने उपलब्ध आहेत.')
          },
          {
            q: t('How close is Trident Towers Wakad to Hinjewadi Phase 1 IT Park?', 'ट्रायडेंट टॉवर्स वाकड हे हिंजवडी फेज १ आयटी पार्कपासून किती अंतरावर आहे?'),
            a: t('Trident Towers is located directly at the Wakad-Hinjewadi junction, just 3 minutes from Blue Ridge and Rajiv Gandhi Infotech Park Phase 1.', 'ट्रायडेंट टॉवर्स थेट वाकड-हिंजवडी जंक्शनवर स्थित आहे, जे ब्लू रिज आणि राजीव गांधी इन्फोटेक पार्क फेज १ पासून अवघ्या ३ मिनिटांच्या अंतरावर आहे.')
          }
        ];
      }
      if (lower.includes('highgardens')) {
        return [
          {
            q: t('What makes Paranjape Highgardens in Hinjewadi Phase 1 unique?', 'हिंजवडी फेज १ मधील परंजपे हायगार्डन्सचे वैशिष्ट्य काय आहे?'),
            a: t('Paranjape Highgardens is a high-rise boutique tower offering ergonomic 1 & 2 BHK smart homes tailored for IT innovators, featuring co-working lounges, sky cafes, and walking proximity to Wipro and Infosys.', 'परंजपे हायगार्डन्स हे आयटी व्यावसायिकांसाठी १ आणि २ बीएचके स्मार्ट घरे देणारे आधुनिक टॉवर आहे, ज्यामध्ये को-वर्किंग लाउंज, स्काय कॅफे आणि विप्रो व इन्फोसिसच्या जवळ चालत जाण्याचे अंतर आहे.')
          },
          {
            q: t('Is Paranjape Highgardens suitable for rental investment in Hinjewadi?', 'परंजपे हायगार्डन्स हिंजवडीत भाड्याच्या गुंतवणुकीसाठी फायदेशीर आहे का?'),
            a: t('Yes. Due to its prime location in Phase 1 and compact smart configurations, Highgardens delivers exceptional 5%+ gross rental yields and continuous corporate tenant occupancy.', 'होय. फेज १ मधील उत्तम स्थान आणि कॉम्पॅक्ट स्मार्ट घरांच्या डिझाइनमुळे हायगार्डन्स ५%+ चे उत्कृष्ट रेंटल यील्ड आणि सातत्यपूर्ण कॉर्पोरेट भाडेकरू मिळवून देते.')
          }
        ];
      }
      if (lower.includes('swaniketan')) {
        return [
          {
            q: t('What is Paranjape Swaniketan and how does it support adults with special needs?', 'परंजपे स्वनिकेतन काय आहे आणि ते विशेष गरजा असलेल्या व्यक्तींना कशी मदत करते?'),
            a: t('Paranjape Swaniketan in Bhugaon, Pune is India’s first dedicated residential community engineered for adults with intellectual challenges and special needs, offering lifelong assisted living, vocational therapy, sensory gardens, and 24/7 care.', 'परंजपे स्वनिकेतन ही भारतातील पहिली विशेष गरजा असलेल्या व्यक्तींसाठी तयार केलेली निवासी कम्युनिटी आहे, जी आयुष्यभरासाठी सहाय्यक जीवनशैली, व्यावसायिक थेरपी आणि २४/७ काळजी प्रदान करते.')
          },
          {
            q: t('Where is Swaniketan located and what is its community environment?', 'स्वनिकेतन कुठे आहे आणि त्याचे वातावरण कसे आहे?'),
            a: t('Swaniketan is nestled within the tranquil 170-acre Forest Trails campus in Bhugaon, providing a secure, serene, green environment with dedicated medical attendants and activity coordinators.', 'स्वनिकेतन भुगाव येथील १७० एकरांच्या फॉरेस्ट ट्रेल्स कॅम्पसमध्ये सुरक्षित, निसर्गरम्य आणि हिरवेगार वातावरणात वसलेले आहे.')
          }
        ];
      }
      if (lower.includes('windermere')) {
        return [
          {
            q: t('What makes Paranjape Windermere Koregaon Park Pune’s premier luxury address?', 'परंजपे विंडरमीअर कोरेगाव पार्क हे पुण्यातील सर्वात लक्झरी निवासस्थान का मानले जाते?'),
            a: t('Paranjape Windermere is an iconic ultra-luxury residential development in Koregaon Park featuring expansive full-floor presidential apartments, private elevators, and lush tree canopy views in Pune’s most elite neighborhood.', 'परंजपे विंडरमीअर हे कोरेगाव पार्क मधील एक भव्य अति-लक्झरी प्रकल्प आहे ज्यामध्ये संपूर्ण मजल्याचे प्रेसिडेन्शियल अपार्टमेंट्स, खाजगी लिफ्ट्स आणि कोरेगाव पार्कच्या निसर्गरम्य परिसराचे दर्शन घडते.')
          },
          {
            q: t('What are the configurations and key features of Paranjape Windermere?', 'परंजपे विंडरमीअरचे कॉन्फिगरेशन्स आणि प्रमुख वैशिष्ट्ये काय आहेत?'),
            a: t('Windermere offers ultra-exclusive 4 & 5 BHK bespoke apartments with private temperature-controlled pools, concierge services, and ultra-high security in Koregaon Park, Pune.', 'विंडरमीअर कोरेगाव पार्कमध्ये खाजगी तापमान-नियंत्रित पूल, कॉन्सिअर्ज सेवा आणि कडक सुरक्षेसह ४ आणि ५ बीएचके घरे प्रदान करते.')
          }
        ];
      }
      return [
        { 
          q: t(`What is the developer reputation of Paranjape Schemes across Pune real estate?`, `पुणे रिअल इस्टेटमध्ये परंजपे स्कीम्सची डेव्हलपर म्हणून प्रतिष्ठा कशी आहे?`), 
          a: t('Paranjape Schemes (Construction) Ltd (PSCL) has over 35 years of engineering excellence in Pune, delivering 20M+ sq. ft. of residential and commercial spaces across 50+ landmark projects with over 75,000 happy residents and 100% MahaRERA statutory compliance.', 'परंजपे स्कीम्स (कन्स्ट्रक्शन) लि. चा पुण्यात ३५ पेक्षा जास्त वर्षांचा गौरवशाली इतिहास आहे, ५० हून अधिक प्रकल्पांमधून २ कोटी+ चौ. फूट क्षेत्र पूर्ण केले आहे आणि ७५,००० हून अधिक समाधानी नागरिक येथे राहतात.') 
        },
        { 
          q: t(`What are the major ongoing and completed township projects by Paranjape Schemes in Pune?`, `परंजपे स्कीम्सचे पुण्यातील प्रमुख चालू आणि पूर्ण झालेले टाउनशिप प्रकल्प कोणते आहेत?`), 
          a: t('Key landmark projects include Paranjape Blue Ridge (138-acre integrated IT township in Hinjewadi Phase 1 with Promenade, The Altius, and Ridges 41), Forest Trails (170-acre nature township in Bhugaon), Athashri Senior Living campuses, Trident Towers in Wakad, and Highgardens in Hinjewadi.', 'प्रमुख प्रकल्पांमध्ये परंजपे ब्लू रिज (हिंजवडी फेज १ मधील १३८ एकरांची आयटी टाउनशिप ज्यामध्ये प्रोमेनेड, द आल्टियस, रिजेस ४१ समाविष्ट आहेत), फॉरेस्ट ट्रेल्स (भुगाव येथील १७० एकरांची टाउनशिप), अथश्री सीनियर लिव्हिंग, ट्रायडेंट टॉवर्स वाकड आणि हायगार्डन्स हिंजवडी यांचा समावेश आहे.') 
        }
      ];
    }
    case 'pune-dominance':
      return [
        {
          q: t(`Why is Paranjape Blue Ridge ranked #1 among townships in Pune real estate?`, `पुणे रिअल इस्टेटमधील टाउनशिप्समध्ये परंजपे ब्लू रिज प्रथम क्रमांकावर का आहे?`),
          a: t('Paranjape Blue Ridge stands apart as Pune’s only 138-acre fully operational township with an on-site ICSE school, 9-hole executive golf course, private riverfront marina boat club, captive 3M+ sq.ft IT SEZ, and direct 800m connectivity to Pune Metro Line 3.', 'परंजपे ब्लू रिज ही पुण्यातील एकमेव १३८ एकरांची पूर्णपणे कार्यरत टाउनशिप आहे ज्यामध्ये कॅम्पसमध्ये आयसीएसई शाळा, ९-होल गोल्फ कोर्स, मुळा नदीवरील खाजगी बोट क्लब, ३० लाख+ चौ.फूट आयटी एसईझेड आणि पुणे मेट्रो लाईन ३ पासून ८०० मीटर अंतर आहे.')
        },
        {
          q: t(`How does Pune West (Hinjewadi, Wakad, Baner) compare for property investment?`, `मालमत्ता गुंतवणुकीसाठी पश्चिम पुणे (हिंजवडी, वाकड, बाणेर) कसे आहे?`),
          a: t('Pune West represents the highest-velocity real estate corridor driven by 400,000+ technology professionals in Rajiv Gandhi Infotech Park. Average gross rental yields stand at 4.8% to 5.2% with annual capital appreciation between 10% and 12.8%.', 'पश्चिम पुणे हा पुण्यातील सर्वाधिक मागणी असलेला कॉरिडॉर आहे. सरासरी रेंटल यील्ड ४.८% ते ५.२% आणि वार्षिक भांडवली वाढ १०% ते १२.८% आहे.')
        }
      ];
    case 'nri':
      return [
        {
          q: t('Can NRIs buy property in India at Paranjape Blue Ridge?', 'NRI (अनिवासी भारतीय) परंजपे ब्लू रिजमध्ये मालमत्ता खरेदी करू शकतात का?'),
          a: t('Yes. NRIs, PIOs, and OCIs can purchase residential property in India under FEMA regulations without RBI approval. Blue Ridge is MahaRERA certified and bank-approved (SBI, HDFC, ICICI). Funds can be remitted via NRE or NRO accounts. Our dedicated NRI desk handles documentation end-to-end.', 'होय. FEMA नियमांतर्गत RBI च्या परवानगीशिवाय NRI, PIO आणि OCI भारतात निवासी मालमत्ता खरेदी करू शकतात. ब्लू रिज महारेरा प्रमाणित आणि बँक-मान्यताप्राप्त (SBI, HDFC, ICICI) आहे.')
        },
        {
          q: t('What is the ROI for NRI investment in Blue Ridge Hinjewadi?', 'ब्लू रिज हिंजवडीमध्ये NRI गुंतवणुकीवर परतावा (ROI) किती आहे?'),
          a: t('Blue Ridge delivers 4-5% annual rental yield and 12% capital appreciation. A 3 BHK purchased at ₹1.65 Cr in 2023 is now valued at ₹2.1 Cr. With Metro Line 3 (800m away) opening by 2027, NRI investors can expect an additional 15-20% appreciation. Rental income is repatriable via NRO account.', 'ब्लू रिज ४-५% वार्षिक भाड्याचे उत्पन्न आणि १२% भांडवली वाढ देते.')
        },
        {
          q: t('How can I buy a flat in Blue Ridge from the USA/UAE/UK without visiting India?', 'मी भारतात न येता USA/UAE/UK मधून ब्लू रिजमध्ये फ्लॅट कसा खरेदी करू शकतो?'),
          a: t('100% remote purchase is possible. We offer: (1) 360° virtual tours via WhatsApp, (2) video-call with the sales team, (3) Power of Attorney executed at your nearest Indian Consulate for document signing. Payment via wire transfer to our designated bank account. Our NRI desk closes deals for buyers across USA, UAE, UK, Singapore, Canada, and Australia.', 'भारतात न येता खरेदी शक्य आहे. आम्ही व्हर्च्युअल टूर, व्हिडिओ कॉल आणि पॉवर ऑफ अटर्नीद्वारे संपूर्ण प्रक्रिया पूर्ण करतो.')
        },
        {
          q: t('Is NRI home loan available for Blue Ridge Hinjewadi?', 'ब्लू रिज हिंजवडीसाठी NRI गृहकर्ज उपलब्ध आहे का?'),
          a: t('Yes. SBI, HDFC, ICICI, Axis and Kotak offer NRI home loans for Blue Ridge at competitive rates (8.5-9.5%). Loan eligibility up to 80% of property value based on foreign income. Repayment via NRE/NRO/FCNR accounts permitted under FEMA. Our team provides end-to-end loan assistance including documentation.', 'होय. SBI, HDFC, ICICI, Axis आणि Kotak ब्लू रिजसाठी NRI गृहकर्ज देतात.')
        }
      ];
    default:
      return [
        { 
          q: t(`What are the key features of ${title} at Blue Ridge?`, `ब्लू रिज येथील ${title} ची मुख्य वैशिष्ट्ये कोणती आहेत?`), 
          a: t('9-hole golf course, private boat club, Blue Ridge Public School (ICSE), pet park, infinity pool, and multi-tier security. MahaRERA registered.', '९-होल गोल्फ कोर्स, खाजगी बोट क्लब,ि ब्लू रिज पब्लिक स्कूल (ICSE), pet park, infinity pool, आणि बहुस्तरीय सुरक्षा. महारेरा नोंदणीकृत.') 
        },
        { 
          q: t('Is Blue Ridge RERA registered?', 'ब्लू रिज महारेरा (RERA) नोंदणीकृत आहे का?'), 
          a: t('Yes. Promenade: P52100055581, Altius: P52100078116, Ridges 41: P52100000054. All MahaRERA certified and compliant.', 'होय. प्रोमेनेड: P52100055581, आल्टियस: P52100078116, रिजेस ४१: P52100000054. सर्व महारेरा प्रमाणित आहेत.') 
        }
      ];
  }
}


interface JSONLDProps {
  pathname?: string;
  projectData?: any;
  pseoData?: any;
}

export default function JSONLD({ pathname = '/', projectData: projectDataProp, pseoData: pseoDataProp }: JSONLDProps) {
  const slug = pathname === '/' ? '' : pathname.replace(/^\/+|\/+$/g, '');
  const baseSlug = slug.replace(/^mr-/, '');
  const pseoData = pseoDataProp || getPseoBySlug(slug);
  const projectData = projectDataProp || projects.find(p => p.slug === baseSlug || p.id === baseSlug);

  const isMarathi = slug === 'mr' || slug.startsWith('mr-') || pathname.includes('lang=mr');
  const t = (en: string, mr: string) => isMarathi ? mr : en;

  // --- Core Schemas (present on every page) ---

  const organizationSchema = {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    "name": t("Paranjape Schemes (Construction) Ltd.", "परंजपे स्कीम्स (कन्स्ट्रक्शन) लि."),
    "alternateName": [
      "Paranjape Schemes",
      "Paranjape Schemes Construction Ltd",
      "Paranjape Schemes Projects",
      "Paranjape Blue Ridge",
      "Paranjape Blue Ridge Hinjewadi",
      "Paranjape Blue Ridge Phase 1",
      "Blue Ridge Hinjewadi",
      "Blue Ridge Township Pune",
      "Paranjape Schemes Construction Limited",
      "PSCL Pune",
      "Paranjape Builders Pune"
    ],
    "url": `${SITE_URL}/`,
    "logo": {
      "@type": "ImageObject",
      "url": `${SITE_URL}/assets/images/paranjape-logo.svg`,
      "width": 300,
      "height": 60
    },
    "image": `${SITE_URL}/assets/images/township-night.png`,
    "description": t("Paranjape Schemes (Construction) Ltd. is a Pune-based real estate developer with 40+ years of experience and 50+ delivered projects. Blue Ridge Hinjewadi is their flagship 138-acre integrated township in Hinjewadi Phase 1, Pune.", "परंजपे स्कीम्स (कन्स्ट्रक्शन) लि. हा पुण्यातील ४०+ वर्षांचा अनुभव असलेला आणि ५०+ यशस्वी प्रकल्प पूर्ण केलेला अग्रगण्य रिअल इस्टेट डेव्हलपर आहे. ब्लू रिज हिंजवडी हा त्यांचा हिंजवडी फेज १ मधील १३८ एकरचा फ्लॅगशिप टाउनशिप प्रकल्प आहे."),
    "paymentAccepted": ["Cash", "Credit Card", "UPI", "Net Banking"],
    "foundingDate": "1987",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": t("Blue Ridge, Phase 1, Hinjewadi", "ब्लू रिज, फेज १, हिंजवडी"),
      "addressLocality": t("Pune", "पुणे"),
      "addressRegion": t("Maharashtra", "महाराष्ट्र"),
      "postalCode": "411057",
      "addressCountry": "IN"
    },
    "founder": {
      "@type": "Person",
      "name": "Shrikant Paranjape"
    },
    "numberOfEmployees": {
      "@type": "QuantitativeValue",
      "value": 1500
    },
    "award": [
      "Best Integrated Township Pune",
      "Excellence in Real Estate Development 35+ Years",
      "MahaRERA Quality & Delivery Benchmark"
    ],
    "knowsAbout": [
      "Pune Real Estate Market",
      "Paranjape Schemes Projects",
      "Paranjape Schemes Construction Ltd",
      "Paranjape Blue Ridge Hinjewadi",
      "Paranjape Blue Ridge Phase 1 Pune",
      "Promenade Residences Blue Ridge",
      "The Altius Riverside Blue Ridge",
      "Ridges 41 Blue Ridge",
      "Paranjape Forest Trails Bhugaon",
      "Paranjape Athashri Senior Living",
      "Paranjape Trident Towers Wakad",
      "Paranjape Highgardens Hinjewadi",
      "138-Acre Integrated Townships",
      "MahaRERA Certified Projects",
      "NRI Real Estate Investment India",
      "Mivan Construction Technology",
      "Luxury High-Rise Apartments Pune",
      "Walk-to-Work IT Park Housing",
      "Blue Ridge IT SEZ Tech Park",
      "Blue Ridge Public School ICSE"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-20-67210000",
      "contactType": "sales",
      "areaServed": ["IN", "US", "GB", "AE", "SG", "AU", "CA"],
      "availableLanguage": ["English", "Marathi", "Hindi"]
    },
    "sameAs": [
      "https://www.pscl.in",
      "https://en.wikipedia.org/wiki/Paranjape_Schemes",
      "https://www.wikidata.org/wiki/Q110291993",
      "https://www.facebook.com/paranjapeschemes",
      "https://www.instagram.com/paranjapeschemes",
      "https://www.linkedin.com/company/paranjape-schemes",
      "https://twitter.com/ParanjapeSchemes",
      "https://www.youtube.com/@ParanjapeSchemes",
      "https://www.crunchbase.com/organization/paranjape-schemes"
    ]
  };

  const webSiteSchema = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    "url": `${SITE_URL}/`,
    "name": t("Paranjape Blue Ridge", "परंजपे ब्लू रिज"),
    "alternateName": [
      "Paranjape Blue Ridge Hinjewadi",
      "Blue Ridge Hinjewadi",
      "Paranjape Schemes Blue Ridge",
      "Blue Ridge Township Hinjewadi",
      "Blue Ridge Pune",
      "paranjapeblueridge.com"
    ],
    "description": t("Official portal for Paranjape Blue Ridge — Pune's premier 138-acre integrated township in Hinjewadi Phase 1.", "परंजपे ब्लू रिज - हिंजवडी फेज १ मधील पुण्याचा प्रमुख १३८ एकरचा टाउनशिप प्रकल्प अधिकृत पोर्टल."),
    "publisher": { "@id": `${SITE_URL}/#organization` },
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${SITE_URL}/?s={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  };

  // --- Breadcrumb Schema (Hierarchical Deep Parsing) ---
  const breadcrumbItems: { name: string; url: string }[] = [
    { name: t("Home", "होम"), url: `${SITE_URL}/` }
  ];

  const pathSegments = pathname.split('/').filter(Boolean);
  let accumulatedPath = '';

  pathSegments.forEach((segment) => {
    // Strip language prefixes for clean matching
    const matchSegment = segment.replace(/^mr-/, '');
    accumulatedPath += `/${segment}`;

    // Map cluster parent segment (/blue-ridge) to its canonical clusters page (never emit 404 /blue-ridge)
    if (accumulatedPath === '/blue-ridge') {
      if (pathname !== '/blue-ridge/ongoing-projects') {
        breadcrumbItems.push({
          name: t("Blue Ridge Clusters", "ब्लू रिज क्लस्टर्स"),
          url: `${SITE_URL}/blue-ridge/ongoing-projects`
        });
      }
      return;
    }

    // 1. Check if it's a project
    const proj = projects.find(p => p.slug === matchSegment || p.slug === segment);
    if (proj) {
      breadcrumbItems.push({ name: proj.name, url: `${SITE_URL}${accumulatedPath}` });
      return;
    }

    // 2. Check if it's a configuration inside any project
    const allConfigs = projects.flatMap(p => p.configurations || []);
    const conf = allConfigs.find(c => c.slug === matchSegment || c.slug === segment);
    if (conf) {
      breadcrumbItems.push({ name: conf.title, url: `${SITE_URL}${accumulatedPath}` });
      return;
    }

    // 3. Check if it's a PSEO page
    const pseo = getPseoBySlug(matchSegment) || getPseoBySlug(segment);
    if (pseo) {
      breadcrumbItems.push({ name: pseo.title, url: `${SITE_URL}${accumulatedPath}` });
      return;
    }

    // 4. Default clean fallback representation
    const fallbackName = segment
      .split('-')
      .map(w => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
    breadcrumbItems.push({ name: fallbackName, url: `${SITE_URL}${accumulatedPath}` });
  });

  const breadcrumbSchema = {
    "@type": "BreadcrumbList",
    "@id": `${SITE_URL}/${slug}#breadcrumb`,
    "itemListElement": breadcrumbItems.map((item, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "name": item.name,
      "item": item.url
    }))
  };

  // --- Real Estate & Business Schemas ---
  let regionName = "Hinjewadi Phase 1";
  let postalCodeVal = "411057";
  let geoVal = { latitude: 18.5786825, longitude: 73.7370331 };

  // Knowledge Graph Trust Flow via Wikipedia & Wikidata geocoding anchors
  const trustBridges = [
    "https://en.wikipedia.org/wiki/Pune",
    "https://www.wikidata.org/wiki/Q1538", // Pune Wikidata
    "https://en.wikipedia.org/wiki/Hinjawadi",
    "https://www.wikidata.org/wiki/Q5766952", // Hinjawadi Wikidata
    "https://en.wikipedia.org/wiki/Paranjape_Schemes"
  ];

  if (slug) {
    if (slug.includes('wakad')) {
      regionName = "Wakad";
      postalCodeVal = "411057";
      geoVal = { latitude: 18.5987, longitude: 73.7753 };
      trustBridges.push("https://en.wikipedia.org/wiki/Wakad", "https://www.wikidata.org/wiki/Q7960783");
    } else if (slug.includes('baner')) {
      regionName = "Baner";
      postalCodeVal = "411045";
      geoVal = { latitude: 18.5590, longitude: 73.7868 };
      trustBridges.push("https://en.wikipedia.org/wiki/Baner", "https://www.wikidata.org/wiki/Q4856903");
    } else if (slug.includes('balewadi')) {
      regionName = "Balewadi";
      postalCodeVal = "411045";
      geoVal = { latitude: 18.5772, longitude: 73.7844 };
      trustBridges.push("https://en.wikipedia.org/wiki/Balewadi", "https://www.wikidata.org/wiki/Q4850785");
    } else if (slug.includes('punawale')) {
      regionName = "Punawale";
      postalCodeVal = "411033";
      geoVal = { latitude: 18.6305, longitude: 73.7542 };
      trustBridges.push("https://en.wikipedia.org/wiki/Punawale", "https://www.wikidata.org/wiki/Q110291993");
    }
  }


  const businessName = projectData 
    ? t(`${projectData.name} - Official Sales Gallery`, `${projectData.name} - अधिकृत सेल्स गॅलरी`)
    : slug && (slug.includes('wakad') || slug.includes('baner') || slug.includes('balewadi') || slug.includes('punawale'))
      ? t(`Paranjape Schemes - Local Real Estate Gallery (${regionName} Region)`, `परंजपे स्कीम्स - स्थानिक रिअल इस्टेट गॅलरी (${regionName} विभाग)`)
      : t("Paranjape Blue Ridge Hinjewadi Pune", "परांजपे ब्लू रिज हिंजवडी पुणे");

  const realEstateAgentSchema = {
    "@type": ["LocalBusiness", "RealEstateAgent", "Residence", "ApartmentComplex"],
    "@id": `${SITE_URL}/${slug}#business`,
    "name": businessName,
    "alternateName": [
      "Paranjape Schemes Projects",
      "Paranjape Schemes Pune",
      "Paranjape Blue Ridge Hinjewadi",
      "Paranjape Blue Ridge Phase 1",
      "Paranjape Schemes Construction Ltd",
      projectData?.name || "Blue Ridge Township"
    ],
    "description": t("Pune's premier 138-acre integrated township offering premium 2, 3 & 4 BHK luxury apartments in Hinjewadi Phase 1 near Rajiv Gandhi Infotech Park. Features include a 9-hole golf course, private boat club, ICSE school, walk-to-work SEZ, and Pune Metro Line 3 connectivity.", "राजीव गांधी इन्फोटेक पार्क जवळ हिंजवडी फेज १ मध्ये प्रीमियम २, ३ आणि ४ बीएचके लक्झरी अपार्टमेंट्स देणारा पुण्याचा प्रमुख १३८ एकरचा टाउनशिप प्रकल्प. सुविधांमध्ये ९-होल गोल्फ कोर्स, खाजगी बोट क्लब, आयसीएसई शाळा आणि पुणे मेट्रो लाईन ३ कनेक्टिव्हिटी समाविष्ट आहे."),
    "url": `${SITE_URL}/${slug}`,
    "telephone": "+91-20-67210000",
    "image": [
      `${SITE_URL}/assets/images/pscl-blue-ridge-aerial-drone.webp`,
      `${SITE_URL}/assets/images/pscl-blue-ridge-township-skyline.jpg`,
      `${SITE_URL}/assets/images/pscl-blue-ridge-sez.webp`,
      `${SITE_URL}/assets/images/pscl-blue-ridge-golf.webp`,
      `${SITE_URL}/assets/images/pscl-blue-ridge-school.webp`
    ],
    "priceRange": "₹97L - ₹2.65Cr",
    "priceSpecification": [
      {
        "@type": "PriceSpecification",
        "priceCurrency": "INR",
        "minPrice": "9700000",
        "maxPrice": "26500000"
      },
      {
        "@type": "PriceSpecification",
        "priceCurrency": "USD",
        "minPrice": "115000",
        "maxPrice": "315000"
      },
      {
        "@type": "PriceSpecification",
        "priceCurrency": "AED",
        "minPrice": "422000",
        "maxPrice": "1150000"
      }
    ],
    "hasMap": "https://www.google.com/maps/place/Blue+Ridge,+Phase+1,+Rajiv+Gandhi+Infotech+Park,+Hinjawadi,+Maharashtra+411057/@18.5776944,73.7342787,1760m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3bc2bbe4d114d579:0xfec1d303cfb8941a!8m2!3d18.5786825!4d73.7370331!16s%2Fg%2F11g6jqsr1q?entry=ttu&g_ep=EgoyMDI2MDgwNS4xIKXMDSoASAFQAw%3D%3D",
    "paymentAccepted": "Cash, Credit Card, Cheque, Wire Transfer, International Remittance (USD, GBP, AED)",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": t("Blue Ridge Township, Phase 1, Hinjewadi, Rajiv Gandhi Infotech Park", "ब्लू रिज टाउनशिप, फेज १, हिंजवडी, Rajiv Gandhi Infotech Park"),
      "addressLocality": t(regionName, regionName === "Hinjewadi Phase 1" ? "हिंजवडी फेज १" : regionName),
      "addressRegion": t("Maharashtra", "महाराष्ट्र"),
      "postalCode": "411057",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 18.5786825,
      "longitude": 73.7370331
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "09:00",
        "closes": "20:00"
      }
    ],
    "areaServed": [
      {
        "@type": "GeoCircle",
        "geoMidpoint": { "@type": "GeoCoordinates", "latitude": 18.5786825, "longitude": 73.7370331 },
        "geoRadius": "5000"
      },
      { "@type": "Country", "name": "USA" },
      { "@type": "Country", "name": "UAE" },
      { "@type": "Country", "name": "UK" }
    ],
    "amenityFeature": [
      { "@type": "LocationFeatureSpecification", "name": "9-Hole Professional Golf Course", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Private Boat Club on Mula River", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Blue Ridge Public School (ICSE)", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Infinity Swimming Pool", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Walk-to-Work SEZ", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Gymnasium", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Jogging & Cycling Track", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Pet Park", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "24/7 Security", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "High-Speed Elevators", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Captive Power Substation", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "Pune Metro Line 3 Connectivity (800m)", "value": true },
      { "@type": "LocationFeatureSpecification", "name": "MahaRERA Certified", "value": true }
    ],
    "sameAs": trustBridges,
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "384",
      "bestRating": "5",
      "worstRating": "1"
    },
    "review": [
      {
        "@type": "Review",
        "author": {
          "@type": "Person",
          "name": "Amit Deshmukh"
        },
        "datePublished": "2025-11-14",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        },
        "reviewBody": "Living in Blue Ridge Hinjewadi for over 3 years. The integrated township amenities including the golf course and river promenade make it the best gated community in West Pune."
      },
      {
        "@type": "Review",
        "author": {
          "@type": "Person",
          "name": "Priyanka Sharma"
        },
        "datePublished": "2026-01-20",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5",
          "bestRating": "5"
        },
        "reviewBody": "Walk-to-work to Infosys Phase 1 in literally 5 minutes. The ICSE Blue Ridge Public school inside the campus solved our child schooling needs seamlessly."
      }
    ]
  };



  const videoSchema = {
    "@type": "VideoObject",
    "name": "Paranjape Blue Ridge - Official Township Walkthrough",
    "description": "A complete 360° virtual walkthrough of the 138-acre Paranjape Blue Ridge integrated township in Hinjewadi Phase 1, Pune. Explore the 9-hole golf course, private boat club, ready-possession clusters, and the inside-campus ICSE Blue Ridge Public School.",
    "thumbnailUrl": [
      `${SITE_URL}/assets/images/real-township-day.jpg`
    ],
    "uploadDate": "2024-01-15T08:00:00+08:00",
    "duration": "PT3M45S",
    "embedUrl": "https://www.youtube.com/embed/_VlWDJunSW8",

    "interactionStatistic": {
      "@type": "InteractionCounter",
      "interactionType": { "@type": "WatchAction" },
      "userInteractionCount": 15420
    }
  };

  // --- Open House / Site Visit Event Schema ---
  const currentYear = new Date().getFullYear();
  const announcementSchema = {
    "@type": "Event",
    "@id": `${SITE_URL}/${slug}#launch-event`,
    "name": "Paranjape Blue Ridge Open House & Site Visit — Hinjewadi Pune",
    "description": "Visit the Paranjape Blue Ridge sales gallery and experience India's finest integrated township. Book a guided site tour of the 138-acre campus, golf course, boat club, and luxury show flats.",
    "startDate": `${currentYear}-01-01T09:00:00+05:30`,
    "endDate": `${currentYear}-12-31T20:00:00+05:30`,
    "eventStatus": "https://schema.org/EventScheduled",
    "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
    "location": {
      "@type": "Place",
      "name": "Paranjape Blue Ridge Sales Gallery",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Blue Ridge Township, Phase 1, Hinjewadi, Rajiv Gandhi Infotech Park",
        "addressLocality": "Pune",
        "addressRegion": "Maharashtra",
        "postalCode": "411057",
        "addressCountry": "IN"
      }
    },
    "image": [
      `${SITE_URL}/assets/images/township-night.png`
    ],
    "organizer": { "@id": `${SITE_URL}/#organization` },
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "INR",
      "availability": "https://schema.org/InStock",
      "priceValidUntil": `${currentYear}-12-31`,
      "url": `${SITE_URL}/paranjape-blue-ridge-site-visit-booking-and-sales-gallery`
    }
  };

  // --- Place Schema (Pune Real Estate Authority) ---
  const placeSchema = {
    "@type": "Place",
    "@id": `${SITE_URL}/${slug}#place`,
    "name": t("Paranjape Blue Ridge - 138 Acre Mega Township in West Pune", "परंजपे ब्लू रिज - पश्चिम पुण्यातील १३८ एकर मेगा टाउनशिप"),
    "description": t("Pune's premier real estate destination and luxury township located in the heart of Hinjewadi. Dominating the West Pune real estate market with premium 2, 3, and 4 BHK apartments, a 9-hole golf course, and a massive IT SEZ.", "हिंजवडीच्या मध्यभागी असलेला पुण्याचा प्रमुख रिअल इस्टेट आणि लक्झरी टाउनशिप प्रकल्प. पश्चिम पुण्याच्या रिअल इस्टेट मार्केटमध्ये प्रीमियम २, ३ आणि ४ बीएचके फ्लॅट्स, ९-होल गोल्फ कोर्स आणि भव्य आयटी एसईझेड सह वर्चस्व."),
    "url": `${SITE_URL}/${slug}`,
    "image": `${SITE_URL}/assets/images/township-aerial-night.jpg`,
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": geoVal.latitude,
      "longitude": geoVal.longitude
    },
    "geoShape": {
      "@type": "GeoShape",
      "polygon": "18.5786,73.7370 18.5801,73.7395 18.5765,73.7420 18.5740,73.7380 18.5786,73.7370"
    },
    "hasMap": "https://www.google.com/maps/place/Blue+Ridge,+Phase+1,+Rajiv+Gandhi+Infotech+Park,+Hinjawadi,+Maharashtra+411057/@18.5776944,73.7342787,1760m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3bc2bbe4d114d579:0xfec1d303cfb8941a!8m2!3d18.5786825!4d73.7370331!16s%2Fg%2F11g6jqsr1q?entry=ttu&g_ep=EgoyMDI2MDgwNS4xIKXMDSoASAFQAw%3D%3D",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": t("Rajiv Gandhi Infotech Park, Phase 1", "राजीव गांधी इन्फोटेक पार्क, फेज १"),
      "addressLocality": t("Pune", "पुणे"),
      "addressRegion": t("Maharashtra", "महाराष्ट्र"),
      "postalCode": "411057",
      "addressCountry": "IN"
    },
    "containedInPlace": {
      "@type": "City",
      "name": t("Pune", "पुणे"),
      "url": "https://en.wikipedia.org/wiki/Pune"
    },
    "touristType": t("Pune Real Estate Landmark", "पुणे रिअल इस्टेट लँडमार्क"),
    "publicAccess": true
  };
  


  // --- SiteNavigationElement Schema (Helps Google generate sitelinks) ---
  const siteNavigationSchema = {
    "@type": "ItemList",
    "@id": `${SITE_URL}/${slug}#navigation`,
    "name": "Main Navigation",
    "itemListElement": [
      {
        "@type": "SiteNavigationElement",
        "position": 1,
        "name": "Promenade Residences",
        "url": `${SITE_URL}/paranjape-blue-ridge-promenade-hinjewadi-pune`
      },
      {
        "@type": "SiteNavigationElement",
        "position": 2,
        "name": "The Altius",
        "url": `${SITE_URL}/paranjape-blue-ridge-the-altius-hinjewadi-pune`
      },
      {
        "@type": "SiteNavigationElement",
        "position": 3,
        "name": "Ridges 41",
        "url": `${SITE_URL}/paranjape-blue-ridge-41-hinjewadi-pune`
      },
      {
        "@type": "SiteNavigationElement",
        "position": 4,
        "name": "Hinjewadi Market Guide",
        "url": `${SITE_URL}/hinjewadi-micro-market`
      },
      {
        "@type": "SiteNavigationElement",
        "position": 5,
        "name": "Price List & Cost Sheet",
        "url": `${SITE_URL}/paranjape-blue-ridge-price-list-and-cost-sheet-2026`
      },
      {
        "@type": "SiteNavigationElement",
        "position": 6,
        "name": "Floor Plans & Layouts",
        "url": `${SITE_URL}/paranjape-blue-ridge-floor-plans-and-layouts-pdf`
      },
      {
        "@type": "SiteNavigationElement",
        "position": 7,
        "name": "Paranjape Schemes Pune Projects",
        "url": `${SITE_URL}/paranjape-schemes-projects-in-pune`
      },
      {
        "@type": "SiteNavigationElement",
        "position": 8,
        "name": "NRI Investment Desk",
        "url": `${SITE_URL}/nri-investment`
      }
    ]
  };

  // --- WebPage Schema with Speakable specifications ---
  const webPageSchema = {
    "@type": "WebPage",
    "@id": `${SITE_URL}/${slug}#webpage`,
    "url": `${SITE_URL}/${slug}`,
    "name": pseoData?.title || projectData?.name || "Paranjape Blue Ridge Hinjewadi",
    "keywords": "Paranjape Blue Ridge Township Hinjewadi, Pune Real Estate Market, Blue Ridge Hinjewadi Pune, 2 BHK, 3 BHK, 4 BHK Flats in Hinjewadi, Paranjape Schemes",
    "isPartOf": { "@id": `${SITE_URL}/#website` },
    "about": { "@id": `${SITE_URL}/${slug}#place` },
    "mainEntity": { "@id": `${SITE_URL}/${slug}#business` },
    "primaryImageOfPage": { "@id": `${SITE_URL}/#listing` },
    "inLanguage": isMarathi ? "mr-IN" : "en-IN",
    "dateModified": new Date().toISOString().split('T')[0],
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": ["h1", "h2", ".hero-subheading", ".speakable-summary", "#speakable-title", "#speakable-summary", "p"]
    }
  };

  // --- Build the Graph ---

  // HowTo Schema — targets "how to book / visit / buy at Blue Ridge" queries
  const howToSchema = {
    "@type": "HowTo",
    "@id": `${SITE_URL}/${slug}#howto`,
    "name": t("How to Book a Flat at Paranjape Blue Ridge Hinjewadi", "परंजपे ब्लू रिज हिंजवडी मध्ये फ्लॅट कसा बुक करावा"),
    "description": t("Step-by-step guide to booking your luxury residence at Paranjape Blue Ridge, Hinjewadi Phase 1, Pune.", "परंजपे ब्लू रिज, हिंजवडी फेज १, पुणे येथे लक्झरी घर बुक करण्यासाठी टप्प्याटप्प्याने मार्गदर्शक."),
    "totalTime": "PT30M",
    "step": [
      {
        "@type": "HowToStep",
        "position": 1,
        "name": t("Choose Your Configuration", "तुमचे कॉन्फिगरेशन निवडा"),
        "text": t("Browse 2 BHK, 3 BHK, and 4 BHK options across Ridges 41, Promenade Residences, and The Altius. Prices start from ₹97.60 Lakhs.", "रिजेस ४१, प्रोमेनेड रेसिडेन्सेस आणि द आल्टियस मधील २ बीएचके, ३ बीएचके आणि ४ बीएचके पर्याय पहा. किमती ₹९७.६० लाखांपासून सुरू होतात."),
        "url": `${SITE_URL}/#projects`
      },
      {
        "@type": "HowToStep",
        "position": 2,
        "name": t("Register Your Interest", "तुमची आवड नोंदवा"),
        "text": t("Fill the enquiry form on this page or WhatsApp +91-7744009295 to connect with a relationship manager.", "या पेजवरील चौकशी फॉर्म भरा किंवा रिलेशनशिप मॅनेजरशी संपर्क साधण्यासाठी व्हॉट्सॲप +९१-७७४४००९२९५ करा."),
        "url": `${SITE_URL}/#enquiry`
      },
      {
        "@type": "HowToStep",
        "position": 3,
        "name": t("Schedule a Site Visit", "साइट व्हिजिटचे नियोजन करा"),
        "text": t("Book a complimentary site visit at Blue Ridge Township, Phase 1, Hinjewadi, Pune. Sales gallery open 9 AM to 8 PM, 7 days a week.", "ब्लू रिज टाउनशिप, फेज १, हिंजवडी, पुणे येथे मोफत साइट व्हिजिट बुक करा. सेल्स गॅलरी आठवड्याचे ७ दिवस सकाळी ९ ते रात्री ८ वाजेपर्यंत उघडी असते."),
        "url": `${SITE_URL}/paranjape-blue-ridge-site-visit-booking-and-sales-gallery`
      },
      {
        "@type": "HowToStep",
        "position": 4,
        "name": t("Review RERA Details", "रेरा (RERA) तपशील तपासा"),
        "text": t("Verify MahaRERA numbers: Promenade P52100055581, Altius P52100078116, Ridges 41 P52100000054 on the official MahaRERA portal.", "अधिकृत महारेरा पोर्टलवर महारेरा क्रमांक: प्रोमेनेड P52100055581, आल्टियस P52100078116, रिजेस ४१ P52100000054 तपासा."),
        "url": "https://maharera.maharerait.gov.in"
      },
      {
        "@type": "HowToStep",
        "position": 5,
        "name": t("Apply for Home Loan", "गृहकर्जासाठी अर्ज करा"),
        "text": t("Blue Ridge is approved by all major banks: SBI, HDFC, ICICI, Axis, Kotak. Our team assists with home loan documentation and approval.", "ब्लू रिज सर्व प्रमुख बँकांद्वारे मंजूर आहे: SBI, HDFC, ICICI, Axis, Kotak. आमची टीम गृहकर्ज मंजुरीसाठी मदत करते."),
        "url": `${SITE_URL}/#enquiry`
      }
    ]
  };

  const graph: any[] = [
    organizationSchema,
    realEstateAgentSchema,
    videoSchema,
    webSiteSchema,
    webPageSchema,
    breadcrumbSchema,
    announcementSchema,
    siteNavigationSchema,
    placeSchema,
    howToSchema,
    // --- ImageObject for township photos (helps Google index images + image pack) ---
    {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/#primary-image`,
      "url": `${SITE_URL}/assets/images/township-night.png`,
      "contentUrl": `${SITE_URL}/assets/images/township-night.png`,
      "name": "Paranjape Blue Ridge Hinjewadi — 138-Acre Integrated Township Night View",
      "description": "Aerial view of Paranjape Blue Ridge, Hinjewadi Phase 1, Pune — Pune's premier 138-acre integrated township with 5,000+ luxury residences.",
      "width": 1200,
      "height": 630,
      "inLanguage": "en-IN"
    },
    {
      "@type": "ImageObject",
      "url": `${SITE_URL}/assets/images/real-township-day.jpg`,
      "contentUrl": `${SITE_URL}/assets/images/real-township-day.jpg`,
      "name": "Paranjape Blue Ridge Hinjewadi Township Daytime View",
      "description": "Daytime aerial photograph of Blue Ridge township, Hinjewadi, showing the 9-hole golf course, private boat club on Mula river, and luxury residential towers.",
      "width": 1920,
      "height": 1080,
      "inLanguage": "en-IN"
    },
  ];

  // --- Per-Property Apartment, RealEstateListing & Product Schemas ---
  if (projectData) {
    projectData.configurations.forEach(config => {
      // Add Apartment Schema
      graph.push({
        "@type": "Apartment",
        "@id": `${SITE_URL}/${projectData.slug}/${config.slug}#apartment`,
        "name": `${config.title} in ${projectData.name} - Blue Ridge Hinjewadi`,
        "description": `${config.title} at ${projectData.name}, Paranjape Blue Ridge Hinjewadi Phase 1. ${projectData.tagline}.`,
        "url": `${SITE_URL}/${projectData.slug}/${config.slug}`,
        "numberOfRooms": config.numberOfRooms || 3,
        "floorSize": config.floorSizeSqFt ? {
          "@type": "QuantitativeValue",
          "value": config.floorSizeSqFt,
          "unitCode": "FTK"
        } : undefined,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Blue Ridge, Phase 1, Hinjewadi",
          "addressLocality": "Pune",
          "postalCode": "411057",
          "addressCountry": "IN"
        },
        "identifier": projectData.reraNumber,
        "offers": config.priceValue ? {
          "@type": "Offer",
          "price": String(config.priceValue),
          "priceCurrency": "INR",
          "availability": "https://schema.org/InStock",
          "url": `${SITE_URL}/${projectData.slug}/${config.slug}`,
          "validFrom": "2026-01-01"
        } : undefined
      });

      // RealEstateListing schema — the most specific schema for real estate rich results
      if (config.priceValue) {
        graph.push({
          "@type": "RealEstateListing",
          "@id": `${SITE_URL}/${projectData.slug}/${config.slug}#listing`,
          "name": `${config.title} — ${projectData.name}, Paranjape Blue Ridge Hinjewadi`,
          "url": `${SITE_URL}/${projectData.slug}/${config.slug}`,
          "datePosted": "2026-01-01",
          "validThrough": "2027-12-31",
          "description": `Official listing for ${config.title} at ${projectData.name}. Paranjape Blue Ridge 138-acre integrated township, Hinjewadi Phase 1, Pune. MahaRERA: ${projectData.reraNumber}.`,
          "image": `${SITE_URL}${config.image || '/assets/images/township-night.png'}`,
          "offers": {
            "@type": "Offer",
            "price": String(config.priceValue),
            "priceCurrency": "INR",
            "availability": "https://schema.org/InStock"
          },
          "about": { "@id": `${SITE_URL}/${projectData.slug}/${config.slug}#apartment` },
          "identifier": { "@type": "PropertyValue", "name": "MahaRERA", "value": projectData.reraNumber },
          "seller": { "@id": `${SITE_URL}/#organization` }
        });
      }

      // Product schema for Google Shopping/Search Tab rich results
      graph.push({
        "@type": "Product",
        "@id": `${SITE_URL}/${projectData.slug}/${config.slug}#product`,
        "name": `${config.title} - ${projectData.name}`,
        "image": `${SITE_URL}${config.image || '/assets/images/township-night.png'}`,
        "description": `Premium ${config.title} with world-class amenities at Paranjape Blue Ridge Hinjewadi.`,
        "sku": `${projectData.id}-${config.slug}`,
        "brand": { "@type": "Brand", "name": "Paranjape Schemes" },
        offers: {
          "@type": "Offer",
          "url": `${SITE_URL}/${projectData.slug}/${config.slug}`,
          "priceCurrency": "INR",
          "price": String(config.priceValue || 9500000),
          "availability": "https://schema.org/InStock"
        }
      });
    });
  }

  // --- PSEO-Specific Schemas ---
  if (pseoData) {
    graph.push({
      "@type": "Product",
      "name": pseoData.title,
      "description": pseoData.intent,
      "image": {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/${pseoData.slug}#primary-image`,
        "url": `${SITE_URL}/assets/images/pscl-blue-ridge-aerial-drone.webp`,
        "width": 1200,
        "height": 630
      },
      "brand": { "@type": "Brand", "name": "Paranjape Schemes" },
      "offers": {
        "@type": "AggregateOffer",
        "priceCurrency": "INR",
        "lowPrice": "9760000",
        "highPrice": "26500000",
        "offerCount": "120",
        "url": `${SITE_URL}/${pseoData.slug}`,
        "availability": "https://schema.org/InStock"
      }
    });

    // ItemList schema representing available projects on this configuration/category page
    graph.push({
      "@type": "ItemList",
      "@id": `${SITE_URL}/${pseoData.slug}#project-list`,
      "name": t(`Available Projects for ${pseoData.title}`, `${pseoData.title} साठी उपलब्ध प्रकल्प`),
      "description": t(`Premium residential clusters offering configurations for ${pseoData.title} in Paranjape Blue Ridge Hinjewadi.`, `परंजपे ब्लू रिज हिंजवडी मध्ये ${pseoData.title} साठी घरे उपलब्ध करून देणारे लक्झरी गृहप्रकल्प.`),
      "numberOfItems": projects.length,
      "itemListElement": projects.map((proj, idx) => ({
        "@type": "ListItem",
        "position": idx + 1,
        "item": {
          "@type": "RealEstateAgent",
          "@id": `${SITE_URL}/${proj.slug}#realestateagent`,
          "name": proj.name,
          "url": `${SITE_URL}/${proj.slug}`,
          "description": t(proj.description.slice(0, 150), proj.descriptionMr ? proj.descriptionMr.slice(0, 150) : proj.description.slice(0, 150))
        }
      }))
    });

    // Inject Silo FAQ
    const faqs = getSiloFAQs(pseoData.silo, pseoData.title, isMarathi);
    graph.push({
      "@type": "FAQPage",
      "@id": `${SITE_URL}/${pseoData.slug}#faq`,
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": ["h1", "h2", ".faq-answer", "p"]
      },
      "mainEntity": faqs.map(f => ({
        "@type": "Question",
        "name": f.q,
        "acceptedAnswer": { "@type": "Answer", "text": f.a }
      }))
    });
  }

  // --- Homepage FAQ Schema ---
  if (!slug || slug === '') {
    graph.push({
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": ["h1", "h2", ".faq-answer", "p"]
      },
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is Paranjape Blue Ridge good for investment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, Blue Ridge is Hinjewadi's most successful integrated township with high rental yields (4-5%) and consistent capital appreciation due to its proximity to Infosys, Wipro, and the upcoming Metro Line 3."
          }
        },
        {
          "@type": "Question",
          "name": "What is the price of a 2 BHK in Blue Ridge Hinjewadi?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Prices for 2 BHK residences in Ridges 41 start from ₹ 97.60 L onwards. Resale prices in older towers vary based on the cluster and facing."
          }
        },
        {
          "@type": "Question",
          "name": "How far is Blue Ridge from Hinjewadi Phase 1 IT Park?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Blue Ridge is located inside Hinjewadi Phase 1, offering a true 'Walk-to-Work' lifestyle. Major campuses like Infosys and Wipro are within 1.5 KM."
          }
        },
        {
          "@type": "Question",
          "name": "Does Blue Ridge have a school inside?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, the township features the Blue Ridge Public School (ICSE), ensuring your children have top-tier education within walking distance."
          }
        }
      ]
    });
  }

  const schema = {
    "@context": "https://schema.org",
    "@graph": graph
  };
  return React.createElement('script', { type: 'application/ld+json', dangerouslySetInnerHTML: { __html: JSON.stringify(schema) } });
}
