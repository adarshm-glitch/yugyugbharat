// "विद्या और विज्ञान": surgery, grammar, metal, ships and the seats of learning.
import { b, wiki, type Chapter } from '../prachin/chapter';
import type { Spot } from '../../lib/yatra/kit';
export const CHAPTERS: Chapter[] = [
  { id: 'shalya', ground: 'ret', name: b('सुश्रुत की शल्यशाला', 'The surgery of Sushruta'), line: b('रोगी को छूने से पहले लौकी पर अभ्यास', 'Practise on a gourd before you touch a patient'),
    verse: { text: 'शरीरे चैव शास्त्रे च दृष्टार्थः स्याद्विशारदः', means: b('जिसने शरीर और शास्त्र, दोनों को देखकर अर्थ जाना हो, वही निपुण है।', 'Only one who has seen the matter both in the body and in the book is skilled.'), from: b('सुश्रुत संहिता, शारीरस्थान 5', 'Sushruta Samhita, Sharirasthana 5') },
    held: b('काशी के राजा दिवोदास धन्वंतरि ने सुश्रुत को शल्य सिखाया। शिष्य आठों कर्म पहले फल, चर्म और काष्ठ पर साधता था।', 'Divodasa Dhanvantari, king of Kashi, taught surgery to Sushruta. A pupil first mastered all eight operations on fruit, hide and wood.'),
    proof: b('संहिता में 186 अध्याय, 1,120 रोग और 700 औषधीय वनस्पतियाँ हैं। कटी हुई नाक फिर से बनाने की विधि यूरोप ने 1794 में पुणे के एक समाचार से जानी। ग्रंथ के काल पर विद्वान एकमत नहीं हैं।', 'The Samhita has 186 chapters, 1,120 illnesses and 700 medicinal plants. Europe learnt how to rebuild a cut nose from a report from Pune in 1794. Scholars do not agree on the date of the book.'),
    sources: [wiki('सुश्रुत संहिता', 'Sushruta Samhita', 'Sushruta_Samhita'), wiki('नासा-संधान का इतिहास', 'History of rhinoplasty', 'Rhinoplasty')] },
  { id: 'panini', ground: 'neel', name: b('पाणिनि का सूत्र-यंत्र', 'Panini’s machine of sounds'), line: b('चौदह सूत्र, और उनसे संस्कृत की सारी ध्वनियाँ', 'Fourteen lines that hold every sound of Sanskrit'),
    verse: { text: 'येनाक्षरसमाम्नायमधिगम्य महेश्वरात् । कृत्स्नं व्याकरणं प्रोक्तं तस्मै पाणिनये नमः', means: b('जिन्होंने महेश्वर से अक्षर-समूह पाकर सारा व्याकरण कहा, उन पाणिनि को नमस्कार।', 'Salutation to Panini, who received the sounds from Maheshvara and spoke the whole of grammar.'), from: b('पाणिनीय शिक्षा 57', 'Paniniya Shiksha 57') },
    held: b('नृत्य के अंत में शिव ने डमरू चौदह बार बजाया। उन्हीं नादों से ये चौदह सूत्र निकले।', 'At the end of his dance Shiva sounded his drum fourteen times. From those sounds came these fourteen lines.'),
    proof: b('अष्टाध्यायी में लगभग 4,000 सूत्र हैं। दो अक्षर बोलकर ध्वनियों का पूरा वर्ग पकड़ लेने की यह विधि आज की कंप्यूटर भाषाओं के व्याकरण जैसी है।', 'The Ashtadhyayi has about 4,000 rules. To name a whole class of sounds by just two letters is very like the grammars that define computer languages.'),
    sources: [wiki('अष्टाध्यायी', 'Ashtadhyayi', 'Aṣṭādhyāyī'), wiki('शिवसूत्र', 'Shiva Sutras', 'Shiva_Sutras')] },
  { id: 'bhatti', ground: 'kumkum', name: b('अग्नि और धातु', 'Fire and metal'), line: b('ताप बढ़ाइए: कौन सी धातु कब गलती है', 'Raise the heat: which metal yields, and when'),
    verse: { text: 'हिरण्यं च मेऽयश्च मे श्यामं च मे लोहं च मे सीसं च मे त्रपु च मे यज्ञेन कल्पन्ताम्', means: b('सोना, काँसा, लोहा, ताँबा, सीसा और टिन, ये सब मुझे यज्ञ से मिलें।', 'May gold, bronze, iron, copper, lead and tin be mine through the sacrifice.'), from: b('यजुर्वेद 18.13', 'Yajurveda 18.13') },
    held: b('यजुर्वेद की इस एक पंक्ति में छह धातुएँ हैं। शिल्पी विश्वकर्मा की संतान कहलाते हैं।', 'Six metals stand in this one line of the Yajurveda. Craftsmen are called the children of Vishvakarma.'),
    proof: b('दिल्ली का लौह स्तंभ 7.21 मीटर ऊँचा और 6 टन से भारी है, और लगभग 1,600 वर्षों में भी उस पर लौह-मल की पतली परत से अधिक कुछ नहीं आया। राजस्थान के ज़ावर में जस्ता तब बनता था जब यूरोप को उसकी विधि ज्ञात नहीं थी।', 'The iron pillar of Delhi is 7.21 metres high and weighs over 6 tonnes; in some 1,600 years it has grown no more than a thin film of rust. Zawar in Rajasthan was making zinc when Europe did not know how.'),
    sources: [wiki('दिल्ली का लौह स्तंभ', 'Iron pillar of Delhi', 'Iron_pillar_of_Delhi'), wiki('ज़ावर', 'Zawar', 'Zawar'), wiki('वुट्ज़ इस्पात', 'Wootz steel', 'Wootz_steel')] },
  { id: 'nauka', ground: 'sagar', name: b('वायु पर चलते पोत', 'Ships that rode the wind'), line: b('ऋतु बदलिए, पोत लौट आएँगे', 'Change the season, and the ships come home'),
    verse: { text: 'वेद नावः समुद्रियः', means: b('वरुण समुद्र में चलने वाली नौकाओं को जानते हैं।', 'Varuna knows the ships that travel on the ocean.'), from: b('ऋग्वेद 1.25.7', 'Rigveda 1.25.7') },
    held: b('ग्रीष्म में वायु समुद्र से भारत की ओर बहती है, शीत में भारत से समुद्र की ओर। सहस्रों वर्ष तक यही वायु हमारे व्यापार का पंचांग रही।', 'In summer the wind blows from the sea to India, in winter from India to the sea. For thousands of years this wind was the calendar of our trade.'),
    proof: b('रोम के प्लिनी ने लिखा कि भारत प्रतिवर्ष उनके साम्राज्य से पाँच करोड़ सेस्टर्स ले जाता है। रस्सी से सिले पुराने ढंग के पोत INSV कौंडिन्य ने 2025-26 में पोरबंदर से मस्कट की यात्रा की।', 'Pliny of Rome complained that India drained fifty million sesterces a year from his empire. INSV Kaundinya, a ship stitched with rope in the ancient way, sailed from Porbandar to Muscat in 2025-26.'),
    sources: [wiki('पेरिप्लस', 'Periplus of the Erythraean Sea', 'Periplus_of_the_Erythraean_Sea'), wiki('भारत-रोम व्यापार', 'Indo-Roman trade', 'Indo-Roman_trade_relations'), wiki('INSV कौंडिन्य', 'INSV Kaundinya', 'INSV_Kaundinya')] },
  { id: 'gurukul', ground: 'patta', name: b('विद्या के पीठ', 'Seats of learning'), line: b('जहाँ देश पढ़ने जाता था', 'Where the country went to learn'),
    verse: { text: 'सह वीर्यं करवावहै । तेजस्वि नावधीतमस्तु मा विद्विषावहै', means: b('हम साथ मिलकर पराक्रम करें। हमारा पढ़ा हुआ तेजस्वी हो, और हम एक दूसरे से द्वेष न करें।', 'May we work together with vigour. May what we study shine, and may we never hate each other.'), from: b('तैत्तिरीय उपनिषद् 2', 'Taittiriya Upanishad 2') },
    held: b('गुरु और शिष्य साथ बैठकर यह शांतिपाठ करते हैं। शुल्क पढ़ने के पश्चात दक्षिणा के रूप में था, पहले नहीं।', 'Teacher and pupil say this prayer together. The fee was a gift given after the learning, never before.'),
    proof: b('तमिलनाडु के एन्नायिरम का अभिलेख बताता है कि राजेंद्र चोल के समय मंदिर के विद्यालय में 340 विद्यार्थी थे, और प्रत्येक के अन्न का भाग लिखा है।', 'An inscription at Ennayiram in Tamil Nadu records 340 students at the temple college in the time of Rajendra Chola, with the ration of rice for each.'),
    sources: [wiki('तक्षशिला', 'Taxila', 'Taxila'), wiki('एन्नायिरम', 'Ennayiram', 'Ennayiram'), wiki('शारदा पीठ', 'Sharada Peeth', 'Sharada_Peeth'), wiki('नवद्वीप', 'Nabadwip', 'Nabadwip')] },
];
const k = (sign: string, hi: string, en: string, wh: string, we: string) => ({ sign, name: b(hi, en), what: b(wh, we) });
export const EIGHT = [
  k('gourd', 'छेद्य', 'Cutting out', 'लौकी, कुम्हड़े, ककड़ी और कलींदे पर: एक भाग काटकर अलग करना।', 'On bottle gourds, pumpkins, cucumbers and melons: to cut a part away.'),
  k('droplets', 'भेद्य', 'Cutting into', 'जल अथवा कीचड़ से भरी चर्म की थैली पर: भीतर तक चीरना, पर अधिक नहीं।', 'On a leather bag full of water or mud: to cut in, and no deeper than needed.'),
  k('layers', 'लेख्य', 'Scraping', 'रोम वाले फैले हुए चर्म पर: ऊपर की परत छीलना।', 'On a stretched hide with its hair: to scrape off the surface.'),
  k('flower-2', 'वेध्य', 'Piercing', 'कमल की नाल पर: ठीक स्थान पर ठीक गहराई का छेद।', 'On the stalk of a lotus: a hole of the right depth in the right place.'),
  k('bug', 'एष्य', 'Probing', 'घुन लगी लकड़ी, बाँस और सूखी लौकी के छिद्र में: भीतर का मार्ग टटोलना।', 'In worm-eaten wood, bamboo and dried gourds: to feel the way inside.'),
  k('nut', 'आहार्य', 'Drawing out', 'कटहल और बेल के गूदे से बीज निकालना: कुछ टूटे नहीं।', 'Taking seeds from the flesh of jackfruit and bael without breaking anything.'),
  k('rectangle-horizontal', 'विस्राव्य', 'Draining', 'मोम लगे सेमल के पटरे पर: दूषित द्रव को बहने का मार्ग देना।', 'On a plank of silk-cotton wood coated with wax: to give bad fluid a way out.'),
  k('needle', 'सीव्य', 'Stitching', 'मोटे और महीन वस्त्र और कोमल चर्म के छोरों पर: घाव को सीना।', 'On the edges of thick and thin cloth and soft hide: to sew up a wound.'),
];
/** The fourteen lines: sounds, then the marker that closes them. */
export const LINES: [string[], string][] = [[['अ', 'इ', 'उ'], 'ण्'], [['ऋ', 'ऌ'], 'क्'], [['ए', 'ओ'], 'ङ्'], [['ऐ', 'औ'], 'च्'], [['ह', 'य', 'व', 'र'], 'ट्'], [['ल'], 'ण्'], [['ञ', 'म', 'ङ', 'ण', 'न'], 'म्'], [['झ', 'भ'], 'ञ्'], [['घ', 'ढ', 'ध'], 'ष्'], [['ज', 'ब', 'ग', 'ड', 'द'], 'श्'], [['ख', 'फ', 'छ', 'ठ', 'थ', 'च', 'ट', 'त'], 'व्'], [['क', 'प'], 'य्'], [['श', 'ष', 'स'], 'र्'], [['ह'], 'ल्']];
/** name, first sound as line and place, line of the marker. */
export const CLASSES = [
  { n: 'अच्', from: [0, 0], to: 3, name: b('सारे स्वर', 'All the vowels'), what: b('अ से आरंभ करके "च्" तक जो भी आया, वह अच् है। पाणिनि को "स्वर" गिनाने की आवश्यकता नहीं।', 'Everything from अ to the marker च् is ac. Panini never needs to list the vowels again.') },
  { n: 'हल्', from: [4, 0], to: 13, name: b('सारे व्यंजन', 'All the consonants'), what: b('"ह" से "ल्" तक। इसी से व्यंजन के नीचे के चिह्न का नाम पड़ा: हलंत।', 'From ह to ल्. The mark under a bare consonant is still called halanta.') },
  { n: 'इक्', from: [0, 1], to: 1, name: b('इ उ ऋ ऌ', 'i u ṛ ḷ'), what: b('सूत्र है: इको यणचि। इक् के आगे स्वर आए तो इक् के स्थान पर यण् हो जाता है।', 'The rule is iko yaṇ aci: before a vowel, an ik turns into the matching yaṇ.') },
  { n: 'यण्', from: [4, 1], to: 5, name: b('य व र ल', 'y v r l'), what: b('इति + आदि = इत्यादि। सु + आगतम् = स्वागतम्। पाँच अक्षरों का सूत्र, सारी भाषा पर लागू।', 'iti + ādi = ityādi, su + āgatam = svāgatam. A rule of five syllables works for the whole language.') },
  { n: 'एच्', from: [2, 0], to: 3, name: b('ए ओ ऐ औ', 'e o ai au'), what: b('दो स्वरों से बने स्वर। ने + अनम् = नयनम्।', 'The vowels made of two. ne + anam = nayanam.') },
  { n: 'जश्', from: [9, 0], to: 9, name: b('ज ब ग ड द', 'j b g ḍ d'), what: b('कोमल व्यंजन। जगत् + ईश = जगदीश।', 'The soft consonants. jagat + īśa = jagadīśa.') },
  { n: 'शल्', from: [12, 0], to: 13, name: b('श ष स ह', 'ś ṣ s h'), what: b('ऊष्म ध्वनियाँ, जिनमें वायु घर्षण से निकलती है।', 'The warm sounds, made by breath that rubs its way out.') },
] as const;
/** Degrees Celsius at which each thing happens. */
export const HEAT = [
  { t: 232, name: b('टिन गला', 'Tin melts'), what: b('ताँबे में मिलाने पर काँसा बनता है।', 'Mixed with copper it makes bronze.') },
  { t: 327, name: b('सीसा गला', 'Lead melts'), what: b('सिंधुदुर्ग की नींव में शिवाजी ने यही डलवाया था।', 'Shivaji had it poured into the foundations of Sindhudurg.') },
  { t: 907, name: b('जस्ता उड़ा', 'Zinc boils away'), what: b('जस्ता गलाते ही वाष्प बनकर उड़ जाता है। ज़ावर के शिल्पियों ने उल्टे घड़े बनाए, जिनसे वाष्प नीचे जाकर ठंडी हुई और धातु मिली।', 'Zinc turns to vapour in the furnace. The smiths of Zawar hung their retorts upside down, so that the vapour cooled below and became metal.') },
  { t: 1064, name: b('सोना गला', 'Gold melts'), what: b('गुप्त सम्राटों की दीनार और मंदिरों की प्रतिमाएँ।', 'The dinars of the Guptas, and the images of the temples.') },
  { t: 1085, name: b('ताँबा गला', 'Copper melts'), what: b('मोम की मूर्ति, उस पर मिट्टी, फिर मोम के स्थान पर धातु। मोहनजोदड़ो की नर्तकी और चोल नटराज, दोनों इसी विधि से बने।', 'A figure in wax, clay around it, then metal in place of the wax. The dancer of Mohenjo-daro and the Nataraja of the Cholas were both made this way.') },
  { t: 1200, name: b('लोहा निकला', 'Iron comes out'), what: b('पूरा गलता नहीं, पिंड बनता है। ऐसे पिंडों को पीट-पीटकर जोड़ा गया और दिल्ली का स्तंभ बना, लगभग 400 में।', 'It does not melt but gathers in a lump. Such lumps were hammered together, about the year 400, into the pillar of Delhi.') },
  { t: 1400, name: b('वुट्ज़ इस्पात', 'Wootz steel'), what: b('बंद घड़े में लोहा, लकड़ी और पत्ते। दक्षिण भारत का यह इस्पात दमिश्क पहुँचकर संसार की सबसे प्रसिद्ध तलवार बना।', 'Iron, wood and leaves in a sealed crucible. This steel of south India went to Damascus and became the most famous sword in the world.') },
];
const g = (at: Spot, hi: string, en: string, dh: string, de: string, wh: string, we: string) => ({ at, name: b(hi, en), when: b(dh, de), what: b(wh, we) });
export const SEATS = [
  g([72.8, 33.75], 'तक्षशिला', 'Takshashila', 'लगभग 600 ई.पू. से', 'From about 600 BCE', 'पाणिनि, चाणक्य और वैद्य जीवक की नगरी। कोई एक भवन नहीं, प्रत्येक आचार्य का घर ही विद्यालय था।', 'The city of Panini, Chanakya and the physician Jivaka. There was no single campus: each teacher’s house was the school.'),
  g([83.01, 25.31], 'काशी', 'Kashi', 'सदा से', 'Always', 'वेद, व्याकरण और शास्त्रार्थ की राजधानी। 1916 में मालवीय जी ने यहीं हिंदू विश्वविद्यालय खोला।', 'The capital of Veda, grammar and debate. In 1916 Malaviya founded the Hindu University here.'),
  g([75.77, 23.18], 'उज्जयिनी', 'Ujjayini', 'पाँचवीं शताब्दी से', 'From the fifth century', 'भारत के ज्योतिष की मध्याह्न रेखा यहीं से निकलती थी। वराहमिहिर यहीं के थे।', 'India’s prime meridian for astronomy ran through it. Varahamihira belonged here.'),
  g([79.7, 12.84], 'कांची', 'Kanchi', 'चौथी शताब्दी से', 'From the fourth century', 'कदंब राजा मयूरशर्मा वेद पढ़ने यहीं की घटिका में आए थे।', 'Mayurasharma, who became the first Kadamba king, came to study the Veda at its ghatika.'),
  g([74.19, 34.79], 'शारदा पीठ', 'Sharada Peeth', 'आठवीं शताब्दी से पहले', 'Before the eighth century', 'नीलम घाटी का मंदिर, जिससे शारदा लिपि को नाम मिला। आज नियंत्रण रेखा के उस पार है।', 'A temple in the Neelam valley that gave its name to the Sharada script. Today it lies across the Line of Control.'),
  g([75.25, 13.42], 'शृंगेरी', 'Sringeri', 'आठवीं शताब्दी', 'Eighth century', 'आदि शंकराचार्य का पहला मठ, जहाँ पढ़ाई आज तक रुकी नहीं।', 'The first matha of Adi Shankaracharya, where teaching has never stopped.'),
  g([75.3, 22.6], 'धार', 'Dhar', 'लगभग 1034', 'About 1034', 'राजा भोज का सरस्वती-सदन। कहते थे, इस नगर का बुनकर भी कविता करता है।', 'The house of Sarasvati built by King Bhoja. They said that even the weavers of this city wrote poetry.'),
  g([79.55, 12.2], 'एन्नायिरम', 'Ennayiram', 'लगभग 1025', 'About 1025', 'मंदिर का विद्यालय: 270 छोटे और 70 बड़े विद्यार्थी, भोजन और आवास सहित।', 'A temple college with 270 junior and 70 senior students, fed and housed.'),
  g([85.9, 26.35], 'मिथिला', 'Mithila', 'जनक से', 'From the time of Janaka', 'याज्ञवल्क्य और गार्गी का संवाद यहीं हुआ। गंगेश उपाध्याय ने यहीं से नव्य-न्याय आरंभ किया।', 'Here Yajnavalkya and Gargi debated, and here Gangesha Upadhyaya began the new logic, Navya-Nyaya.'),
  g([88.37, 23.41], 'नवद्वीप', 'Navadvipa', 'पंद्रहवीं शताब्दी से', 'From the fifteenth century', 'कथा है कि मिथिला से ग्रंथ ले जाना वर्जित था, तो वासुदेव सार्वभौम सारा न्याय कंठस्थ करके बंगाल ले आए।', 'Books could not be taken out of Mithila, so the story goes that Vasudeva Sarvabhauma learnt the whole of logic by heart and brought it to Bengal.'),
];
