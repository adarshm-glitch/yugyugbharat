import { b, dcs, src, type Chapter } from './chapter';
const texts = dcs('मूल ग्रंथों के पाठ', 'The original texts');
export const CHAPTERS: Chapter[] = [
  { id: 'rashtra', ground: 'kumkum', name: b('राष्ट्र की प्रार्थना', 'A prayer for the nation'), line: b('वैदिक ऋषि ने देश के लिए क्या माँगा: एक-एक दीप जलाइए', 'What the Vedic seer asked for his land: light the lamps one by one'),
    verse: { text: 'योगक्षेमो नः कल्पताम्', means: b('जो नहीं मिला वह मिले, और जो मिला है वह सुरक्षित रहे।', 'May we gain what we lack, and keep safe what we have.'), from: b('शुक्ल यजुर्वेद 22.22', 'Shukla Yajurveda 22.22') },
    held: b('यह प्रार्थना अश्वमेध में होती थी। इसमें राजा के लिए नहीं, पूरे राष्ट्र के लिए माँगा गया है: विद्या, वीरता, गाय, अश्व, स्त्री, युवा, वर्षा और अन्न।', 'This prayer belonged to the Ashvamedha. It asks nothing for the king alone but for the whole land: learning, courage, cattle, horses, women, youth, rain and grain.'),
    proof: b('शतपथ ब्राह्मण (13.1.9) इसका एक-एक वाक्य समझाता है। यह मंत्र आज भी यज्ञ के अंत में बोला जाता है।', 'The Shatapatha Brahmana (13.1.9) explains it phrase by phrase. It is still spoken at the close of a yajna.'),
    sources: [src('राष्ट्रसूक्त का पाठ', 'Text of the Rashtra Sukta', 'https://sanskritdocuments.org/doc_veda/rAShTrasUktam.html'), texts] },
  { id: 'sabha', ground: 'haldi', name: b('सभा और समिति', 'Sabha and Samiti'), line: b('परिवार से राष्ट्र तक पाँच घेरे, और सबके बीच संवाद', 'Five circles from family to nation, and talk at the heart of all'),
    verse: { text: 'सभा च मा समितिश्चावतां प्रजापतेर्दुहितरौ संविदाने', means: b('सभा और समिति, प्रजापति की दो पुत्रियाँ, एकमत होकर मेरी रक्षा करें।', 'May Sabha and Samiti, the two daughters of Prajapati, protect me with one mind.'), from: b('अथर्ववेद 7.12.1', 'Atharvaveda 7.12.1') },
    held: b('राजा भी सभा की रक्षा माँगता है। प्रजा उसे चाहे, यही उसकी स्थिरता है: “सब विश् तुम्हें चाहें” (ऋग्वेद 10.173.1)।', 'Even the king asks the assembly for protection. He is firm only while the people want him: “may all the clans desire you” (Rigveda 10.173.1).'),
    proof: b('ऋग्वेद का अंतिम सूक्त (10.191) सभा का ही गीत है: साथ चलो, साथ बोलो, तुम्हारे मन एक हों।', 'The last hymn of the Rigveda (10.191) is itself a song of the assembly: walk together, speak together, let your minds agree.'),
    sources: [texts] },
  { id: 'ratna', ground: 'kumkum', name: b('राजा के रत्न', 'The jewels of the king'), line: b('राज्याभिषेक से पहले राजा स्वयं इनके घर जाता है', 'Before he is crowned, the king himself goes to their homes'),
    verse: { text: 'तदेतत्क्षत्रस्य क्षत्रं यद्धर्मः तस्माद्धर्मात्परं नास्ति', means: b('धर्म राजाओं का भी राजा है। धर्म से ऊपर कुछ नहीं।', 'Dharma is the ruler of rulers. Nothing stands above dharma.'), from: b('बृहदारण्यक उपनिषद् 1.4.14', 'Brihadaranyaka Upanishad 1.4.14') },
    held: b('अभिषेक के समय राजा शपथ लेता है: यदि मैं प्रजा से द्रोह करूँ, तो जन्म से मृत्यु तक का मेरा सारा पुण्य चला जाए (ऐतरेय ब्राह्मण 8.15)।', 'At his consecration the king swears: if I betray you, may I lose all the good I have done from birth to death (Aitareya Brahmana 8.15).'),
    proof: b('शतपथ ब्राह्मण (5.3.1) एक-एक घर, आहुति और दक्षिणा लिखता है। उसमें रानी, सेनापति, ग्राम का मुखिया, सारथी और दूत सब “रत्न” हैं।', 'The Shatapatha Brahmana (5.3.1) records every house, offering and gift. The queen, the general, the village head, the charioteer and the courier are all called jewels.'),
    sources: [texts] },
  { id: 'prashna', ground: 'haldi', name: b('नारद के प्रश्न', 'Narada’s questions'), line: b('आज राजा आप हैं। युधिष्ठिर से पूछे गए प्रश्नों के उत्तर दीजिए', 'Today you are the king. Answer what Yudhishthira was asked'),
    verse: { text: 'कालो वा कारणं राज्ञो राजा वा कालकारणम् । इति ते संशयो मा भूद्राजा कालस्य कारणम्', means: b('समय राजा को बनाता है अथवा राजा समय को? इसमें संशय मत करो: राजा ही समय को बनाता है।', 'Does the age make the king, or the king the age? Have no doubt: the king makes the age.'), from: b('महाभारत, उद्योगपर्व 130', 'Mahabharata, Udyoga Parva 130') },
    held: b('इंद्रप्रस्थ की सभा में नारद ने युधिष्ठिर से सौ से अधिक प्रश्न पूछे (सभापर्व 5)। वनवास में राम ने भरत से ऐसे ही प्रश्न किए (अयोध्याकांड 94)।', 'In the hall of Indraprastha Narada asked Yudhishthira more than a hundred questions (Sabha Parva 5). In exile Rama asked Bharata the same kind (Ayodhya Kanda 94).'),
    proof: b('यहाँ के बारह प्रश्न सभापर्व के श्लोकों से लिए गए हैं। श्लोक की संख्या भंडारकर संस्थान के शोधित संस्करण के अध्याय की है।', 'The twelve questions here are taken from verses of the Sabha Parva. Chapters are those of the critical edition of the Bhandarkar Institute.'),
    sources: [texts] },
  { id: 'varna', ground: 'kumkum', name: b('चार वर्ण, एक शरीर', 'Four varnas, one body'), line: b('सब अंग मिलकर ही पुरुष पूर्ण होता है', 'Only with every limb is the Purusha whole'),
    verse: { text: 'स्वे स्वे कर्मण्यभिरतः संसिद्धिं लभते नरः', means: b('अपने-अपने कर्म में लगा हुआ प्रत्येक मनुष्य परम सिद्धि पाता है।', 'Devoted to his own work, every person reaches perfection.'), from: b('गीता 18.45', 'Gita 18.45') },
    held: b('पुरुषसूक्त में चारों वर्ण एक ही पुरुष के अंग हैं। ज्ञान, रक्षा, समृद्धि और शिल्प-सेवा: एक के बिना दूसरा नहीं चलता। यहाँ वही लिखा है जो शास्त्र का आदर्श है।', 'In the Purusha Sukta the four varnas are limbs of one Person. Knowledge, protection, prosperity, and craft with service: none can go on without the others. What stands here is the ideal of the texts.'),
    proof: b('यजुर्वेद चारों के लिए एक ही तेज माँगता है, रुद्राध्याय बढ़ई और कुम्हार को नमस्कार करता है, और महाभारत राजा की मंत्रणा में चार ब्राह्मण, तीन शूद्र और एक सूत बैठाता है।', 'The Yajurveda asks one same radiance for all four, the Rudram bows to the carpenter and the potter, and the Mahabharata seats four Brahmins, three Shudras and a Suta in the king’s council.'),
    sources: [src('यजुर्वेद 18.48', 'Yajurveda 18.48', 'https://sacred-texts.com/hin/wyv/wyvbk18.htm'), src('श्रीरुद्रम् का पाठ', 'Text of the Shri Rudram', 'https://sanskritdocuments.org/doc_shiva/rudram.html'), texts] },
  { id: 'artha', ground: 'haldi', name: b('अन्न, धातु और शिल्प', 'Grain, metal and craft'), line: b('वैदिक घर की थाली, कर्मशाला और राजा का भाग', 'The Vedic plate, the workshop, and the king’s share'),
    verse: { text: 'केवलाघो भवति केवलादी', means: b('जो अकेला खाता है, वह अकेला पाप खाता है।', 'He who eats alone, eats sin alone.'), from: b('ऋग्वेद 10.117.6', 'Rigveda 10.117.6') },
    held: b('अन्न बाँटकर खाना धर्म है। हल से लेकर नौका तक, प्रत्येक शिल्प का अपना देवता और अपना मंत्र है।', 'To share food is dharma. From the plough to the boat, every craft has its deity and its mantra.'),
    proof: b('बारह अन्न और छह धातुएँ चमकम् में गिनाई गई हैं, जो आज भी शिव मंदिरों में गाया जाता है। राजा का भाग गौतम धर्मसूत्र बताता है: दसवाँ, आठवाँ अथवा छठा।', 'The twelve grains and six metals are counted in the Chamakam, still sung in the temples of Shiva. The king’s share is given by the Gautama Dharmasutra: a tenth, an eighth or a sixth.'),
    sources: [src('चमकम् का पाठ', 'Text of the Chamakam', 'https://sanskritdocuments.org/doc_shiva/rudram.html'), texts] },
  { id: 'nyaya', ground: 'kumkum', name: b('न्याय की सीढ़ियाँ', 'The steps of justice'), line: b('पहला न्याय घर में, अंतिम राजा के पास', 'Justice begins at home and ends with the king'),
    verse: { text: 'कुलानि श्रेणयश्चैव गणाश्चाधिकृतो नृपः', means: b('कुल, श्रेणी, गण, नियुक्त न्यायाधीश और राजा: प्रत्येक पिछले से बड़ा है।', 'Family, guild, community, appointed judge and king: each stands above the last.'), from: b('नारद स्मृति 1.7', 'Narada Smriti 1.7') },
    held: b('किसान, व्यापारी, पशुपालक, साहूकार और शिल्पी अपने-अपने वर्ग के नियम स्वयं बनाते हैं, और राजा उन्हीं से जानकर निर्णय देता है (गौतम धर्मसूत्र 11)।', 'Farmers, merchants, herders, lenders and craftsmen make the rules of their own groups, and the king decides after hearing them (Gautama Dharmasutra 11).'),
    proof: b('याज्ञवल्क्य स्मृति (2.192) राजा को आदेश देती है कि वह श्रेणियों और गणों की पुरानी रीति की रक्षा करे। गुप्तकाल के शिलालेखों में ऐसी श्रेणियाँ मिलती हैं।', 'The Yajnavalkya Smriti (2.192) tells the king to protect the customs of guilds and communities. Inscriptions of the Gupta age name such guilds.'),
    sources: [texts] },
];
const wish = (sa: string, hi: string, en: string, sign: string) => ({ sa, what: b(hi, en), sign });
export const WISHES = [
  wish('ब्रह्मवर्चसी ब्राह्मणः', 'ज्ञान के तेज वाला ब्राह्मण', 'A Brahmin radiant with knowledge', 'M6 12C14 8 20 9 24 13C28 9 34 8 42 12V37C34 33 28 34 24 38C20 34 14 33 6 37ZM24 13V38M11 18L19 18M11 24L19 24M29 18L37 18M29 24L37 24'),
  wish('शूर इषव्यः', 'शूर और बाण चलाने में निपुण क्षत्रिय', 'A brave warrior, sure with the bow', 'M14 5C34 12 34 36 14 43M14 5V43M8 24H42M42 24L35 19M42 24L35 29'),
  wish('दोग्ध्री धेनुः', 'दूध देने वाली गाय', 'The cow that gives milk', 'M9 18C15 13 31 13 38 17L43 14L42 22L38 25V41M9 18C6 24 7 30 8 41M15 41V31C22 34 28 34 32 31V41M38 17L36 10M42 15L45 9M8 20L5 30'),
  wish('वोढानड्वान्', 'भार ढोने वाला बैल', 'The ox that bears the load', 'M7 24C9 15 18 13 23 15C26 8 32 10 33 16L40 18L43 24L37 27V41M7 24V41M13 41V32H31V41M36 16C36 10 41 8 44 10M4 41H45'),
  wish('आशुः सप्तिः', 'वेगवान अश्व', 'The swift horse', 'M8 41L12 28C10 20 16 16 25 17L33 8L36 5L37 10L43 16L40 20L35 19L32 29L37 41M18 41L20 31H29L28 41M12 24L5 30M27 17L33 8'),
  wish('पुरन्धिर्योषा', 'नगर को धारण करने वाली गुणवती स्त्री', 'The gifted woman who upholds the town', 'M24 14A5 5 0 1 0 24 4A5 5 0 0 0 24 14M17 20C20 17 28 17 31 20L38 43H10ZM17 20L10 30M31 20L38 30M24 24V43'),
  wish('सभेयो युवा', 'सभा में बोलने योग्य युवा', 'The youth fit to speak in the assembly', 'M14 14A5 5 0 1 0 14 4A5 5 0 0 0 14 14M6 43V24C6 18 22 18 22 24V43M27 8H44V23H36L30 29V23H27ZM31 13H40M31 18H37'),
  wish('निकामे निकामे पर्जन्यः', 'जब चाहें, तब वर्षा', 'Rain whenever it is wished for', 'M14 26C6 26 6 15 14 15C15 7 30 6 32 13C42 11 45 26 35 26ZM15 32L12 40M24 32L21 42M33 32L30 40'),
  wish('फलवत्यो ओषधयः', 'फलों और अन्न से लदी वनस्पतियाँ', 'Plants heavy with fruit and grain', 'M24 45V12M24 12C20 8 21 4 24 2C27 4 28 8 24 12M24 21C17 21 14 17 14 12C20 12 24 15 24 21M24 21C31 21 34 17 34 12C28 12 24 15 24 21M24 32C17 32 14 28 14 23C20 23 24 26 24 32M24 32C31 32 34 28 34 23C28 23 24 26 24 32'),
  wish('योगक्षेमः', 'सबको मिले, और सबका सुरक्षित रहे', 'Plenty for all, and safety for what they have', 'M16 14H32M18 14C18 18 10 21 10 30C10 39 17 43 24 43C31 43 38 39 38 30C38 21 30 18 30 14M17 14C13 9 18 6 24 9C30 6 35 9 31 14M13 27H35M13 33H35'),
];
export const CIRCLES = [
  { name: b('कुल', 'Kula'), head: b('कुलपा', 'Kulapa'), what: b('परिवार। घर का बड़ा सबको साथ रखता है।', 'The family. Its elder keeps everyone together.') },
  { name: b('ग्राम', 'Grama'), head: b('ग्रामणी', 'Gramani'), what: b('गाँव। ग्रामणी राजा के रत्नों में गिना जाता है।', 'The village. Its head is counted among the jewels of the king.') },
  { name: b('विश्', 'Vish'), head: b('विशपति', 'Vishpati'), what: b('अनेक गाँवों का समुदाय। यही राजा का वरण करता है।', 'A community of many villages. It is this that chooses the king.') },
  { name: b('जन', 'Jana'), head: b('राजा, जन का गोप', 'The king, guardian of the people'), what: b('पूरा जन। राजा उसका स्वामी नहीं, गोप अर्थात रक्षक कहलाता है।', 'The whole people. The king is called not its owner but its gopa, its guardian.') },
  { name: b('राष्ट्र', 'Rashtra'), head: b('धर्म', 'Dharma'), what: b('सब जनों की साझी भूमि। उसके ऊपर केवल धर्म है।', 'The land all peoples share. Above it there is only dharma.') },
];
const jewel = (hi: string, en: string, whatHi: string, whatEn: string, godHi: string, godEn: string) => ({ name: b(hi, en), what: b(whatHi, whatEn), god: b(godHi, godEn) });
export const JEWELS = [
  jewel('सेनानी', 'Senani', 'सेनापति', 'the general', 'अग्नि', 'Agni'), jewel('पुरोहित', 'Purohita', 'राजा का गुरु और पुरोहित', 'the king’s teacher and priest', 'बृहस्पति', 'Brihaspati'), jewel('महिषी', 'Mahishi', 'रानी', 'the queen', 'अदिति', 'Aditi'), jewel('सूत', 'Suta', 'वंश की कथा सुनाने वाला', 'the bard who keeps the story of the line', 'वरुण', 'Varuna'), jewel('ग्रामणी', 'Gramani', 'गाँव का मुखिया, प्रजा का प्रतिनिधि', 'the village head, who stands for the people', 'मरुत्', 'the Maruts'), jewel('क्षत्ता', 'Kshatta', 'राजभवन का व्यवस्थापक', 'the chamberlain', 'सविता', 'Savitar'), jewel('संग्रहीता', 'Samgrahita', 'रथ की लगाम सँभालने वाला सारथी', 'the charioteer who holds the reins', 'अश्विनीकुमार', 'the Ashvins'), jewel('भागदुघ', 'Bhagadugha', 'सबका भाग बाँटने वाला', 'the one who deals out the shares', 'पूषा', 'Pushan'), jewel('अक्षावाप', 'Akshavapa', 'अक्ष और गणना का अधिकारी', 'the keeper of dice and counting', 'रुद्र', 'Rudra'), jewel('गोविकर्त', 'Govikarta', 'वन और आखेट का अधिकारी', 'the officer of forest and hunt', 'रुद्र', 'Rudra'), jewel('पालागल', 'Palagala', 'दूर तक समाचार ले जाने वाला दूत', 'the courier who carries news afar', 'मार्ग', 'the road'),
];
const ask = (sa: string, hi: string, en: string, areaHi: string, areaEn: string) => ({ sa, ask: b(hi, en), area: b(areaHi, areaEn) });
export const QUESTIONS = [
  ask('कच्चिद्राष्ट्रे तडागानि पूर्णानि च महान्ति च', 'क्या राज्य में बड़े और भरे हुए सरोवर हैं, जिससे खेती केवल वर्षा पर न टिकी रहे?', 'Are there large, full lakes across the land, so that farming does not hang on rain alone?', 'जल', 'Water'),
  ask('कच्चिद्बीजं च भक्तं च कर्षकायावसीदते', 'संकट में पड़े किसान को बीज और अन्न मिलता है?', 'Does the farmer in trouble receive seed and food?', 'कृषि', 'Farming'),
  ask('प्रतिकं च शतं वृद्ध्या ददास्यृणमनुग्रहम्', 'क्या आप सौ पर केवल एक के ब्याज पर ऋण देते हैं?', 'Do you lend at a charge of only one in a hundred?', 'ऋण', 'Credit'),
  ask('कच्चिदायस्य चार्धेन चतुर्भागेन वा पुनः', 'क्या व्यय आय के आधे, चौथाई अथवा तीन चौथाई में पूरा हो जाता है?', 'Is spending kept to half, a quarter or three quarters of income?', 'कोश', 'Treasury'),
  ask('गणकलेखकाः अनुतिष्ठन्ति पूर्वाह्णे नित्यमायव्ययं तव', 'क्या लेखक और गणक प्रतिदिन सवेरे आय-व्यय का लेखा दिखाते हैं?', 'Do your clerks and accountants show you the accounts every morning?', 'लेखा', 'Accounts'),
  ask('सम्प्राप्तकालं दातव्यं ददासि न विकर्षसि', 'क्या सैनिकों का वेतन और भोजन समय पर मिलता है?', 'Are your soldiers paid and fed on time?', 'सेना', 'Army'),
  ask('कच्चिद्दारान्मनुष्याणां तवार्थे मृत्युमीयुषाम् बिभर्षि', 'जो आपके लिए वीरगति को प्राप्त हुए, क्या उनके परिवार का पालन करते हैं?', 'Do you support the families of those who died for you?', 'परिवार', 'Families'),
  ask('कच्चिदन्धांश्च मूकांश्च पङ्गून्व्यङ्गानबान्धवान् पितेव पासि', 'नेत्रहीन, मूक, चलने में असमर्थ और अनाथ जनों को पिता के समान सँभालते हैं?', 'Do you care like a father for the blind, the mute, the lame and those with no one?', 'सेवा', 'Care'),
  ask('द्रव्योपकरणं कच्चित्सर्वदा सर्वशिल्पिनाम्', 'क्या सब शिल्पियों को न्यूनतम चार मास की सामग्री और उपकरण मिलते हैं?', 'Do all craftsmen get tools and materials for four months at least?', 'शिल्प', 'Craft'),
  ask('कच्चित्कृतं विजानीषे कर्तारं च प्रशंससि', 'अच्छा काम पहचानते हैं, और करने वाले की सभा में प्रशंसा करते हैं?', 'Do you notice good work, and praise its maker before the assembly?', 'सम्मान', 'Honour'),
  ask('आढ्यस्य च दरिद्रस्य च अर्थान्न मिथ्या पश्यन्ति तवामात्याः', 'क्या आपके मंत्री धनी और निर्धन का न्याय बिना धन लिए, एक समान करते हैं?', 'Do your ministers judge rich and poor alike, and take no money?', 'न्याय', 'Justice'),
  ask('समश्च नाभिशङ्क्यश्च यथा माता यथा पिता', 'क्या आप सबके लिए माता-पिता जैसे एक समान और विश्वसनीय हैं?', 'Are you even-handed and trusted by all, like a mother and a father?', 'विश्वास', 'Trust'),
];
export const LIMBS = [
  { id: 'mukha', name: b('ब्राह्मण', 'Brahmin'), limb: b('मुख', 'the mouth'), gives: b('ज्ञान', 'Knowledge'), what: b('शम, तप, क्षमा और विद्या। पढ़ना, पढ़ाना और यज्ञ कराना।', 'Calm, austerity, patience and learning: to study, to teach and to perform the yajna.'), from: b('गीता 18.42', 'Gita 18.42') },
  { id: 'bahu', name: b('क्षत्रिय', 'Kshatriya'), limb: b('भुजाएँ', 'the arms'), gives: b('रक्षा', 'Protection'), what: b('शौर्य, तेज, धैर्य और दान। युद्ध से पीछे न हटना और प्रजा की रक्षा।', 'Courage, vigour, steadiness and giving: never to turn from battle, and to guard the people.'), from: b('गीता 18.43', 'Gita 18.43') },
  { id: 'uru', name: b('वैश्य', 'Vaishya'), limb: b('जंघाएँ', 'the thighs'), gives: b('समृद्धि', 'Prosperity'), what: b('कृषि, गोपालन और वाणिज्य। इन्हीं पर सबका जीवन टिका है।', 'Farming, the care of cattle, and trade. Everyone’s life rests on these.'), from: b('गीता 18.44', 'Gita 18.44') },
  { id: 'pada', name: b('शूद्र', 'Shudra'), limb: b('चरण', 'the feet'), gives: b('सेवा और शिल्प', 'Service and craft'), what: b('सेवा, और वे शिल्प जिनसे घर, रथ और नगर बनते हैं। चरण ही पूरे शरीर को खड़ा रखते हैं।', 'Service, and the crafts that build house, chariot and town. It is the feet that hold the whole body up.'), from: b('गीता 18.44, मनुस्मृति 10.99-100', 'Gita 18.44, Manusmriti 10.99-100') },
];
export const SHARED = [
  { name: b('सबका एक धर्म', 'One dharma for all'), sa: 'अहिंसा सत्यमस्तेयं शौचमिन्द्रियनिग्रहः', what: b('अहिंसा, सत्य, चोरी न करना, पवित्रता और संयम: यह चारों वर्णों का साझा धर्म है।', 'To harm none, to speak truth, not to steal, to be clean and to master the senses: this is the dharma of all four together.'), from: b('मनुस्मृति 10.63', 'Manusmriti 10.63') },
  { name: b('सबको एक तेज', 'One light for all'), sa: 'रुचं नो धेहि ब्राह्मणेषु रुचं राजसु नस्कृधि । रुचं विश्येषु शूद्रेषु मयि धेहि रुचा रुचम्', what: b('हमारे ब्राह्मणों, क्षत्रियों, वैश्यों और शूद्रों में तेज दो, और मुझमें भी।', 'Give radiance to our Brahmins and our Kshatriyas, to our Vaishyas and our Shudras, and to me.'), from: b('शुक्ल यजुर्वेद 18.48', 'Shukla Yajurveda 18.48') },
  { name: b('शिल्पी को नमस्कार', 'A bow to the maker'), sa: 'नमस्तक्षभ्यो रथकारेभ्यश्च वो नमो नमः कुलालेभ्यः कर्मारेभ्यश्च वो नमः', what: b('बढ़ई, रथ बनाने वाले, कुम्हार और लोहार, आप सबको नमस्कार। ये सब रुद्र के ही रूप हैं।', 'Bows to you carpenters and chariot-makers, bows to you potters and smiths. All of them are forms of Rudra.'), from: b('श्रीरुद्रम्, तैत्तिरीय संहिता 4.5.4', 'Shri Rudram, Taittiriya Samhita 4.5.4') },
  { name: b('मंत्रणा में सब', 'All in council'), sa: 'चतुरो ब्राह्मणान् … त्रींश्च शूद्रान् विनीतांश्च … सूतं पौराणिकं चरेत्', what: b('भीष्म का आदेश: राजा आठ मंत्रियों के बीच विचार करे, जिनमें चार ब्राह्मण, तीन शूद्र और एक सूत हों।', 'Bhishma’s rule: let the king take counsel among eight, four Brahmins, three Shudras and a Suta.'), from: b('महाभारत, शांतिपर्व 86', 'Mahabharata, Shanti Parva 86') },
  { name: b('अपने काम में प्रसन्न', 'Glad in their work'), sa: 'स्वकर्मसु प्रवर्तन्ते तुष्टाः स्वैरेव कर्मभिः', what: b('राम के राज्य में सब अपने-अपने काम में लगे थे, और उसी में संतुष्ट थे।', 'In Rama’s kingdom all were busy with their own work, and content in it.'), from: b('रामायण, युद्धकांड 116', 'Ramayana, Yuddha Kanda 116') },
];
const grain = (sa: string, hi: string, en: string, colour: string) => ({ sa, now: b(hi, en), colour });
export const GRAINS = [grain('व्रीहि', 'धान, चावल', 'Rice', '#f7efd8'), grain('यव', 'जौ', 'Barley', '#d9b45a'), grain('माष', 'उड़द', 'Black gram', '#2f2a2a'), grain('तिल', 'तिल', 'Sesame', '#efe3c2'), grain('मुद्ग', 'मूँग', 'Green gram', '#5d8a3a'), grain('खल्व', 'चने जैसा एक दलहन', 'A pulse like the chickpea', '#b7742c'), grain('गोधूम', 'गेहूँ', 'Wheat', '#d79a45'), grain('मसूर', 'मसूर', 'Lentil', '#c8543a'), grain('प्रियंगु', 'कंगनी', 'Foxtail millet', '#efc338'), grain('अणु', 'चेना', 'Proso millet', '#e8d08a'), grain('श्यामाक', 'साँवा', 'Barnyard millet', '#8d7a5c'), grain('नीवार', 'वन का तिन्नी चावल', 'Wild rice', '#7a4a34')];
export const METALS = [grain('हिरण्य', 'सोना', 'Gold', '#f2c230'), grain('अयस्', 'धातु, काँसा', 'Metal, bronze', '#b8792e'), grain('सीस', 'सीसा', 'Lead', '#7c838f'), grain('त्रपु', 'राँगा', 'Tin', '#c9ced6'), grain('श्याम', 'लोहा', 'Iron', '#3c3f49'), grain('लोह', 'ताँबा', 'Copper', '#c4602f')];
export const CRAFTS = [
  { sa: 'तक्षा', now: b('बढ़ई', 'Carpenter') }, { sa: 'रथकार', now: b('रथ बनाने वाला', 'Chariot-maker') }, { sa: 'कुलाल', now: b('कुम्हार', 'Potter') }, { sa: 'कर्मार', now: b('लोहार', 'Smith') }, { sa: 'इषुकृत्', now: b('बाण बनाने वाला', 'Arrow-maker') }, { sa: 'धन्वकृत्', now: b('धनुष बनाने वाला', 'Bow-maker') },
];
export const COURTS = [
  { name: b('कुल', 'Family'), what: b('घर के बड़े बैठकर विवाद सुलझाते हैं।', 'The elders of the house settle the quarrel.') },
  { name: b('श्रेणी', 'Guild'), what: b('एक ही काम करने वालों की सभा: बुनकर, तेली, व्यापारी।', 'The assembly of one trade: weavers, oil-pressers, merchants.') },
  { name: b('गण', 'Community'), what: b('पूरे गाँव अथवा नगर की पंचायत।', 'The council of a whole village or town.') },
  { name: b('अधिकृत', 'Appointed judge'), what: b('राजा का नियुक्त किया हुआ, धर्मशास्त्र जानने वाला न्यायाधीश।', 'A judge named by the king, learned in the law.') },
  { name: b('राजा', 'King'), what: b('अंतिम द्वार। पर धर्म राजा से भी ऊपर है।', 'The last door. But dharma is above even the king.') },
];
export const WAR = [
  { sa: 'न कूटैरायुधैर्हन्यात्', what: b('छिपे हुए, विष लगे अथवा जलते हुए अस्त्र से न मारे।', 'Strike with no hidden, poisoned or burning weapon.') },
  { sa: 'न कृताञ्जलिम्', what: b('जो हाथ जोड़ ले अथवा कहे “मैं आपका हूँ”, उसे न मारे।', 'Do not strike one who folds his hands or says “I am yours”.') },
  { sa: 'न निरायुधम्', what: b('जिसके हाथ में शस्त्र नहीं, उसे न मारे।', 'Do not strike the unarmed.') },
  { sa: 'न सुप्तम्', what: b('सोए हुए को, और जो युद्ध नहीं कर रहा उसे न मारे।', 'Do not strike the sleeping, nor one who is not fighting.') },
];
