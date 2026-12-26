// "कला और भाषा": scripts, dance, raga, cloth, and two journeys through poetry.
import { b, src, wiki, type Chapter } from '../prachin/chapter';
import type { Spot, Stop } from '../../lib/yatra/kit';
const academy = src('संगीत नाटक अकादमी', 'Sangeet Natak Akademi', 'https://www.sangeetnatak.gov.in/');
export const CHAPTERS: Chapter[] = [
  { id: 'lipi-vriksha', ground: 'shila', name: b('एक ब्राह्मी, अनेक लिपियाँ', 'One Brahmi, many scripts'), line: b('अक्षर चुनिए और उसे देश-देश में बदलते देखिए', 'Choose a letter and watch it change from land to land'),
    verse: { text: 'नाकरिष्यद्यदि ब्रह्मा लिखितं चक्षुरुत्तमम् । तदेयमस्य लोकस्य नाभविष्यच्छुभा गतिः', means: b('यदि ब्रह्मा ने लेखन रूपी उत्तम नेत्र न रचा होता, तो इस लोक की शुभ गति न होती।', 'Had Brahma not made writing, that finest eye, the world would never have found its good path.'), from: b('नारद स्मृति', 'Narada Smriti') },
    held: b('लिपि ब्रह्मा की देन मानी गई, इसलिए ब्राह्मी। अक्षर का अर्थ ही है: जो नष्ट न हो।', 'Writing was held to be the gift of Brahma, and so it is called Brahmi. The word for a letter, akshara, means that which does not perish.'),
    proof: b('अशोक के शिलालेखों (तीसरी शताब्दी ई.पू.) की ब्राह्मी से भारत की लगभग सारी लिपियाँ निकली हैं, और थाई, खमेर और जावा की भी। यहाँ बीच के रूप आज के अक्षर-आकारों से दिखाए गए हैं।', 'Almost every script of India, and those of Thailand, Cambodia and Java, descend from the Brahmi of Ashoka’s rock edicts (third century BCE). The stages between are shown here in modern type.'),
    sources: [wiki('ब्राह्मी लिपि', 'Brahmi script', 'Brahmi_script'), wiki('ब्राह्मी से निकली लिपियाँ', 'Brahmic scripts', 'Brahmic_scripts')] },
  { id: 'nritya', ground: 'kumkum', name: b('आठ शास्त्रीय नृत्य', 'Eight classical dances'), line: b('एक नाट्यशास्त्र, आठ देह-भाषाएँ', 'One Natyashastra, eight languages of the body'),
    verse: { text: 'जग्राह पाठ्यमृग्वेदात् सामभ्यो गीतमेव च । यजुर्वेदादभिनयान् रसानाथर्वणादपि', means: b('ब्रह्मा ने ऋग्वेद से पाठ, सामवेद से गीत, यजुर्वेद से अभिनय और अथर्ववेद से रस लिया।', 'Brahma took the words from the Rigveda, song from the Samaveda, gesture from the Yajurveda and feeling from the Atharvaveda.'), from: b('नाट्यशास्त्र 1.17', 'Natyashastra 1.17') },
    held: b('नाट्य पाँचवाँ वेद है, जो सबके लिए है। पहला नर्तक स्वयं शिव हैं।', 'Drama and dance are the fifth Veda, open to all. The first dancer is Shiva himself.'),
    proof: b('संगीत नाटक अकादमी इन आठ को शास्त्रीय नृत्य मानती है। चिदंबरम के गोपुर पर नाट्यशास्त्र के 108 करण पत्थर में खुदे हैं।', 'The Sangeet Natak Akademi recognises these eight as classical. The 108 karanas of the Natyashastra are carved in stone on the gateways of Chidambaram.'),
    sources: [academy, wiki('भारतीय शास्त्रीय नृत्य', 'Indian classical dance', 'Indian_classical_dance')] },
  { id: 'raga', ground: 'neel', name: b('आठ प्रहर, आठ राग', 'Eight watches, eight ragas'), line: b('दिन का प्रहर चुनिए और तारों पर उसका राग सुनिए', 'Choose a watch of the day and hear its raga on strings'),
    verse: { text: 'योऽसौ ध्वनिविशेषस्तु स्वरवर्णविभूषितः । रञ्जको जनचित्तानां स च राग उदाहृतः', means: b('स्वर और वर्ण से सजी वह विशेष ध्वनि, जो लोगों के चित्त को रँग दे, राग कहलाती है।', 'That special sound, adorned with notes and movement, which colours the minds of people, is called raga.'), from: b('मतंग, बृहद्देशी', 'Matanga, Brihaddeshi') },
    held: b('प्रत्येक राग का अपना प्रहर है। भैरव भोर में खिलता है और मालकौंस आधी रात के पश्चात।', 'Every raga has its own hour. Bhairav opens at dawn, and Malkauns after midnight.'),
    proof: b('यहाँ केवल आरोह और अवरोह हैं, वास्तविक तारों की ध्वनि पर। राग इससे बहुत बड़ा है: उसकी गति, ठहराव और भाव गुरु से ही मिलते हैं। समय की परंपरा उत्तर भारत के संगीत की है।', 'Here you hear only the ascent and descent, played on recorded strings. A raga is far more than that: its movement, its rests and its mood come from a teacher. The hours belong to the music of north India.'),
    sources: [wiki('राग', 'Raga', 'Raga'), wiki('बृहद्देशी', 'Brihaddeshi', 'Brihaddeshi'), academy] },
  { id: 'vastra', ground: 'ret', name: b('करघे पर भारत', 'India on the loom'), line: b('बुनते जाइए: प्रत्येक प्रदेश का अपना ताना-बाना', 'Weave on: each region has its own warp and weft'),
    verse: { text: 'तन्तुं तन्वन् रजसो भानुमन्विहि', means: b('सूत्र को तानते हुए आकाश के प्रकाश का अनुसरण करो।', 'Stretching the thread, follow the light of the sky.'), from: b('ऋग्वेद 10.53.6', 'Rigveda 10.53.6') },
    held: b('दिन और रात दो बहनें हैं जो काल का वस्त्र बुनती हैं (अथर्ववेद 10.7)। बुनना हमारे यहाँ सृष्टि का रूपक है।', 'Day and night are two sisters who weave the cloth of time (Atharvaveda 10.7). For us weaving is an image of creation itself.'),
    proof: b('यहाँ की आकृतियाँ हमने रेखाओं से बनाई हैं, ये किसी वास्तविक साड़ी के चित्र नहीं हैं। इन सब वस्त्रों को भौगोलिक चिह्न (GI) मिला हुआ है।', 'The patterns here are our own drawings, not pictures of real cloth. All of these textiles hold a geographical indication (GI).'),
    sources: [src('GI की सूची', 'GI registry', 'https://ipindia.gov.in/'), wiki('भारत के हथकरघा वस्त्र', 'Textile arts of India', 'Textile_arts_of_India')] },
  { id: 'megh', ground: 'sagar', name: b('मेघदूत', 'The cloud messenger'), line: b('कालिदास का मेघ रामगिरि से कैलास तक: उसके साथ उड़िए', 'Fly with Kalidasa’s cloud from Ramagiri to Kailasa'),
    verse: { text: 'धूमज्योतिःसलिलमरुतां संनिपातः क्व मेघः संदेशार्थाः क्व पटुकरणैः प्राणिभिः प्रापणीयाः', means: b('कहाँ धुआँ, प्रकाश, जल और वायु का मेल यह मेघ, और कहाँ चतुर प्राणियों से पहुँचाए जाने योग्य संदेश!', 'What is a cloud but smoke, light, water and wind? And what are messages, that only the living can carry!'), from: b('मेघदूत, पूर्वमेघ 5', 'Meghaduta, Purvamegha 5') },
    held: b('शाप से पत्नी से दूर हुआ यक्ष आषाढ़ के पहले दिन एक मेघ को मार्ग बताता है। वह मार्ग प्रेम का भी है और भारत का भी।', 'Parted from his wife by a curse, a yaksha tells a cloud the way on the first day of Ashadha. It is a road of love, and also a map of India.'),
    proof: b('कालिदास का काल लगभग चौथी-पाँचवीं शताब्दी माना जाता है। रामगिरि को अधिकतर विद्वान नागपुर के पास का रामटेक मानते हैं, जहाँ का उल्लेख वाकाटक ताम्रपत्रों में भी है।', 'Kalidasa is usually placed in the fourth or fifth century. Most scholars take Ramagiri to be Ramtek near Nagpur, which Vakataka copper plates also name.'),
    sources: [wiki('मेघदूत', 'Meghaduta', 'Meghadūta'), wiki('रामटेक', 'Ramtek', 'Ramtek')] },
  { id: 'tinai', ground: 'patta', name: b('तमिल की पाँच भूमियाँ', 'The five landscapes of Tamil'), line: b('संगम के कवियों ने प्रेम को भूमि में लिखा', 'The Sangam poets wrote love as landscape'),
    verse: { text: 'செம்புலப் பெயல்நீர் போல அன்புடை நெஞ்சம் தாம்கலந் தனவே', means: b('लाल मिट्टी पर बरसे जल की भाँति हमारे प्रेम भरे हृदय मिलकर एक हो गए।', 'Like rain poured on red earth, our loving hearts have mingled.'), from: b('कुरुंतोकै 40', 'Kuruntokai 40'), lang: 'ta' },
    held: b('पर्वत मिलन है, वन प्रतीक्षा, खेत रूठना, सागर-तट विरह और मरुभूमि बिछोह। कवि केवल पुष्प का नाम लेता था, और सुनने वाला मन की दशा जान जाता था।', 'The hill is union, the forest waiting, the field a quarrel, the shore longing and the desert parting. A poet had only to name a flower, and the listener knew the state of the heart.'),
    proof: b('यह विधान तोल्काप्पियम में है, जो तमिल का सबसे पुराना उपलब्ध व्याकरण है। संगम की लगभग 2,400 कविताएँ बची हैं, जिनमें अनेक स्त्रियों की हैं।', 'The system is laid down in the Tolkappiyam, the oldest surviving grammar of Tamil. About 2,400 Sangam poems survive, many of them by women.'),
    sources: [wiki('संगम की भूमियाँ', 'Sangam landscape', 'Sangam_landscape'), wiki('संगम साहित्य', 'Sangam literature', 'Sangam_literature')] },
];
export const LETTERS = [['KA', 'क', 'ka'], ['TA', 'त', 'ta'], ['NA', 'न', 'na'], ['PA', 'प', 'pa'], ['MA', 'म', 'ma'], ['RA', 'र', 'ra']] as const;
/** Where each script stands in the tree, a field 360 by 470, and which one it grew from. */
const t = (id: string, x: number, y: number, up: string, hi: string, en: string, wh: string, we: string) => ({ id, x, y, up, name: b(hi, en), what: b(wh, we) });
export const TREE = [
  t('brahmi', 180, 40, '', 'ब्राह्मी', 'Brahmi', 'तीसरी शताब्दी ई.पू. के शिलालेख। सरल रेखाएँ, जो पत्थर पर सुगमता से खुदती हैं।', 'The rock edicts of the third century BCE: plain strokes that are easy to cut in stone.'),
  t('siddham', 92, 136, 'brahmi', 'सिद्धम्', 'Siddham', 'गुप्त काल के पश्चात का रूप। जापान के मंदिरों में आज भी मंत्र इसी में लिखे जाते हैं।', 'It took shape after the Gupta age. In Japanese temples mantras are still written in it.'),
  t('grantha', 300, 136, 'brahmi', 'ग्रंथ', 'Grantha', 'दक्षिण में संस्कृत लिखने की लिपि, पल्लवों के समय से।', 'The script for Sanskrit in the south, from the time of the Pallavas.'),
  t('sharada', 34, 232, 'siddham', 'शारदा', 'Sharada', 'कश्मीर की लिपि, शारदा पीठ के नाम पर।', 'The script of Kashmir, named after Sharada Peeth.'),
  t('devanagari', 92, 232, 'siddham', 'देवनागरी', 'Devanagari', 'संस्कृत, हिंदी, मराठी और नेपाली की लिपि।', 'The script of Sanskrit, Hindi, Marathi and Nepali.'),
  t('bengali', 150, 232, 'siddham', 'बांग्ला', 'Bangla', 'बांग्ला और असमिया, दोनों इसी में।', 'Both Bangla and Assamese use it.'),
  t('gurmukhi', 34, 330, 'sharada', 'गुरमुखी', 'Gurmukhi', 'पंजाबी की लिपि, शारदा के परिवार से।', 'The script of Punjabi, from the family of Sharada.'),
  t('gujarati', 92, 330, 'devanagari', 'गुजराती', 'Gujarati', 'देवनागरी, जिसकी शिरोरेखा व्यापारियों ने शीघ्र लिखने के लिए हटा दी।', 'Devanagari without its top line, which merchants dropped to write faster.'),
  t('oriya', 150, 330, 'bengali', 'ओड़िया', 'Odia', 'ताड़पत्र सीधी रेखा से फट जाता है, इसलिए ऊपर गोल चाप।', 'A straight line would split a palm leaf, and so the top is a round arch.'),
  t('telugu', 206, 232, 'brahmi', 'तेलुगु', 'Telugu', 'गोल अक्षर, कन्नड़ के जुड़वाँ।', 'Round letters, the twins of Kannada.'),
  t('kannada', 260, 232, 'brahmi', 'कन्नड़', 'Kannada', 'कदंब राजाओं के हल्मिडि लेख (लगभग 450) से।', 'Known from the Halmidi inscription of the Kadambas, about 450.'),
  t('tamil', 326, 232, 'grantha', 'तमिल', 'Tamil', 'सबसे थोड़े व्यंजन, सबसे सधा रूप।', 'The fewest consonants, and the sparest form.'),
  t('malayalam', 326, 330, 'grantha', 'मलयालम', 'Malayalam', 'ग्रंथ लिपि की सीधी संतान।', 'The direct child of Grantha.'),
  t('khmer', 264, 330, 'grantha', 'खमेर', 'Khmer', 'पल्लवों की लिपि समुद्र पार करके कंबोडिया पहुँची।', 'The script of the Pallavas crossed the sea to Cambodia.'),
  t('javanese', 208, 330, 'grantha', 'जावा', 'Javanese', 'रामायण काकाविन इसी के पुराने रूप में लिखी गई।', 'The Kakawin Ramayana was written in an older form of it.'),
  t('thai', 264, 428, 'khmer', 'थाई', 'Thai', '1283 में राजा राम खमहेंग के लेख से, खमेर के माध्यम से।', 'From the inscription of King Ram Khamhaeng, 1283, by way of Khmer.'),
];
const d = (at: Spot, hi: string, en: string, wh: string, we: string) => ({ at, name: b(hi, en), what: b(wh, we) });
export const DANCES = [
  d([79.69, 11.4], 'भरतनाट्यम्', 'Bharatanatyam', 'तमिलनाडु के मंदिरों से। देह की रेखाएँ त्रिकोण बनाती हैं, और घुटने आधे बैठे रहते हैं।', 'From the temples of Tamil Nadu. The body makes triangles, and the knees stay half bent.'),
  d([81.5, 26.6], 'कथक', 'Kathak', 'कथा कहने वालों का नृत्य। सौ से अधिक घुँघरू, तीव्र चक्कर और तबले से संवाद।', 'The dance of storytellers: over a hundred ankle bells, fast spins, and a conversation with the tabla.'),
  d([76.2, 10.0], 'कथकली', 'Kathakali', 'केरल। घंटों की मुख-सज्जा, नायक का हरा मुख, और सारी कथा नेत्रों और मुद्राओं में।', 'Kerala. Hours of make-up, a green face for the hero, and the whole story in the eyes and hands.'),
  d([76.7, 11.1], 'मोहिनीयाट्टम', 'Mohiniyattam', 'केरल। विष्णु के मोहिनी रूप का नृत्य, लहराता हुआ, श्वेत और स्वर्ण वस्त्र में।', 'Kerala. The dance of Vishnu as Mohini, swaying like a palm, in white and gold.'),
  d([80.9, 16.2], 'कुचिपुड़ी', 'Kuchipudi', 'आंध्र के एक गाँव के नाम पर। नर्तक थाली के छोर पर खड़े होकर नाचता है।', 'Named after a village in Andhra. The dancer stands on the rim of a brass plate.'),
  d([85.83, 20.27], 'ओडिसी', 'Odissi', 'जगन्नाथ और गीतगोविंद का नृत्य। त्रिभंग: सिर, कटि और घुटना, तीन मोड़।', 'The dance of Jagannatha and the Gita Govinda. Its tribhanga bends the body at the neck, the waist and the knee.'),
  d([93.94, 24.8], 'मणिपुरी', 'Manipuri', 'रास की रात। पैर धरती को छूते नहीं, सहलाते हैं; घुँघरू नहीं पहने जाते।', 'The night of the Raas. The feet do not strike the earth but caress it, and no ankle bells are worn.'),
  d([94.2, 26.95], 'सत्रिया', 'Sattriya', 'असम के सत्रों से। शंकरदेव ने पंद्रहवीं शताब्दी में आरंभ किया, और 2000 में शास्त्रीय माना गया।', 'From the monasteries of Assam. Shankaradeva began it in the fifteenth century, and it was recognised as classical in 2000.'),
];
/** up and down are semitones from सा. */
export const RAGAS = [
  { hi: 'भैरव', en: 'Bhairav', time: '6–9', up: [0, 1, 4, 5, 7, 8, 11, 12], down: [12, 11, 8, 7, 5, 4, 1, 0], what: b('भोर की गंभीरता। रे और ध कोमल, और उनमें धीमा आंदोलन।', 'The gravity of dawn. Re and Dha are flat, and they tremble slowly.') },
  { hi: 'तोड़ी', en: 'Todi', time: '9–12', up: [0, 1, 3, 6, 8, 11, 12], down: [12, 11, 8, 7, 6, 3, 1, 0], what: b('करुणा और विनय। कहते हैं, इसे सुनने मृग वन से निकल आते थे।', 'Tenderness and pleading. They say deer came out of the forest to hear it.') },
  { hi: 'सारंग', en: 'Sarang', time: '12–3', up: [0, 2, 5, 7, 11, 12], down: [12, 10, 7, 5, 2, 0], what: b('वृंदावन की दोपहरी। ग और ध नहीं लगते, इसलिए खुला आकाश।', 'Noon in Vrindavan. Ga and Dha are left out, and the sky opens.') },
  { hi: 'भीमपलासी', en: 'Bhimpalasi', time: '3–6', up: [-2, 0, 3, 5, 7, 10, 12], down: [12, 10, 9, 7, 5, 3, 2, 0], what: b('ढलती धूप और किसी की प्रतीक्षा।', 'Slanting sunlight, and waiting for someone.') },
  { hi: 'यमन', en: 'Yaman', time: '6–9', up: [-1, 2, 4, 6, 9, 11, 12], down: [12, 11, 9, 7, 6, 4, 2, 0], what: b('संध्या का दीप। तीव्र म, और मन में शांति। सीखने वाले यहीं से आरंभ करते हैं।', 'The lamp of evening. A sharp Ma, and peace. Learners begin here.') },
  { hi: 'बागेश्री', en: 'Bageshri', time: '9–12', up: [0, 3, 5, 9, 10, 12], down: [12, 10, 9, 5, 3, 2, 0], what: b('रात का विरह। म पर ठहरता है, जैसे कोई द्वार की ओर देखे।', 'Longing at night. It rests on Ma, like someone looking at the door.') },
  { hi: 'मालकौंस', en: 'Malkauns', time: '12–3', up: [0, 3, 5, 8, 10, 12], down: [12, 10, 8, 5, 3, 0], what: b('आधी रात के पश्चात। केवल पाँच स्वर, और शिव की गहराई।', 'After midnight. Only five notes, and the depth of Shiva.') },
  { hi: 'ललित', en: 'Lalit', time: '3–6', up: [-1, 1, 4, 5, 6, 5, 4, 8, 11, 12], down: [12, 11, 8, 6, 5, 4, 1, 0], what: b('रात और भोर की संधि। दोनों म साथ-साथ, जैसे अँधेरा और प्रकाश।', 'The joint of night and dawn. Both kinds of Ma stand together, like dark and light.') },
];
export const CLOTHS = [
  { id: 'banaras', name: b('बनारसी', 'Banarasi'), place: b('काशी, उत्तर प्रदेश', 'Kashi, Uttar Pradesh'), what: b('कौशेय पर सोने-चाँदी के तार की बूटी और बेल।', 'Flowers and vines in gold and silver thread on silk.') },
  { id: 'kanchi', name: b('कांजीवरम', 'Kanjivaram'), place: b('कांचीपुरम, तमिलनाडु', 'Kanchipuram, Tamil Nadu'), what: b('भारी कौशेय, और कोर में मंदिर के शिखर। कोर अलग बुनकर जोड़ी जाती है।', 'Heavy silk with temple towers in the border. The border is woven apart and joined.') },
  { id: 'patola', name: b('पटोला', 'Patola'), place: b('पाटन, गुजरात', 'Patan, Gujarat'), what: b('ताना और बाना, दोनों पहले ही रँग लिए जाते हैं। दोनों ओर से एक समान।', 'Both warp and weft are dyed before weaving. It is the same on both sides.') },
  { id: 'sambalpur', name: b('संबलपुरी', 'Sambalpuri'), place: b('ओडिशा', 'Odisha'), what: b('बाँधकर रँगे सूत से शंख, चक्र और मछली।', 'Conch, wheel and fish, made with yarn tied and dyed.') },
  { id: 'phulkari', name: b('फुलकारी', 'Phulkari'), place: b('पंजाब', 'Punjab'), what: b('खद्दर पर उल्टी ओर से कौशेय की कढ़ाई। नानी ने नातिन के जन्म पर आरंभ की, विवाह तक पूरी हुई।', 'Silk embroidered on homespun from the back. A grandmother began it at a birth and finished it by the wedding.') },
  { id: 'paithani', name: b('पैठणी', 'Paithani'), place: b('पैठण, महाराष्ट्र', 'Paithan, Maharashtra'), what: b('सोने के पल्लू पर मोर और कमल। सातवाहनों के नगर की बुनाई।', 'Peacocks and lotuses on a golden end piece, from the old city of the Satavahanas.') },
  { id: 'muga', name: b('मूगा', 'Muga'), place: b('असम', 'Assam'), what: b('अपने आप सुनहरा कौशेय, जो केवल ब्रह्मपुत्र की घाटी में होता है और धुलने पर और चमकता है।', 'A silk that is golden by itself. It grows only in the Brahmaputra valley and shines more with every wash.') },
  { id: 'chanderi', name: b('चंदेरी', 'Chanderi'), place: b('मध्य प्रदेश', 'Madhya Pradesh'), what: b('इतना महीन कि आर-पार दिखे। मुद्रा जैसी छोटी स्वर्ण बूटियाँ।', 'So fine that you can see through it, with small gold motifs like coins.') },
] as const;
export const CLOUD: Stop[] = [
  { at: [79.33, 21.4], name: b('रामगिरि', 'Ramagiri'), when: b('आषाढ़ का पहला दिन', 'The first day of Ashadha'), what: b('यक्ष पर्वत से लिपटे मेघ को देखता है, हाथी जैसा, और उसे अपना मित्र बना लेता है।', 'The yaksha sees a cloud leaning on the hill like an elephant, and makes it his friend.') },
  { at: [81.75, 22.67], name: b('आम्रकूट', 'Amrakuta'), when: b('आज का अमरकंटक', 'Amarkantak today'), what: b('पके आमों से पीला पर्वत। काला मेघ उस पर बैठेगा तो धरती के वक्ष सा लगेगा।', 'A hill yellow with ripe mangoes. Rest there, dark cloud, and cool its forest fires.') },
  { at: [78.6, 22.8], name: b('रेवा', 'The Reva'), when: b('नर्मदा', 'The Narmada'), what: b('विंध्य के पाँव में बिखरी नदी, जैसे हाथी की देह पर बनी रेखाएँ।', 'The river breaks over the rocks at the foot of the Vindhya, like patterns painted on an elephant.') },
  { at: [77.81, 23.53], name: b('विदिशा', 'Vidisha'), what: b('दशार्ण की राजधानी। वेत्रवती का जल पीकर नीच पर्वत पर विश्राम।', 'The capital of Dasharna. Drink of the Vetravati and rest on its low hill.') },
  { at: [75.77, 23.18], name: b('उज्जयिनी', 'Ujjayini'), what: b('मार्ग से हटकर भी यहाँ अवश्य जाना। संध्या की आरती में मेघ का गर्जन महाकाल का मृदंग बनेगा।', 'Go there even if it is out of your way. At the evening worship let your thunder be the drum of Mahakala.') },
  { at: [75.07, 24.07], name: b('दशपुर', 'Dashapura'), when: b('आज का मंदसौर', 'Mandsaur today'), what: b('जहाँ की वधुओं के नेत्र मेघ को उठकर देखेंगे।', 'Where the women will lift their eyes to look at you.') },
  { at: [76.85, 29.97], name: b('कुरुक्षेत्र', 'Kurukshetra'), what: b('अर्जुन के बाणों की वर्षा की भूमि। सरस्वती का जल पीकर भीतर से निर्मल होना।', 'The field where Arjuna rained his arrows. Drink of the Sarasvati and be pure within.') },
  { at: [78.15, 29.93], name: b('कनखल', 'Kanakhala'), what: b('जहाँ गंगा हिमालय से उतरती है, सगर के पुत्रों के लिए स्वर्ग की सीढ़ी।', 'Where the Ganga comes down from the Himalaya, a stair to heaven for the sons of Sagara.') },
  { at: [81.31, 31.07], name: b('कैलास और अलका', 'Kailasa and Alaka'), what: b('शिव का उज्ज्वल हास्य बना पर्वत, और उसकी गोद में नगरी, जहाँ प्रिया दिन गिन रही है।', 'A mountain like the bright laughter of Shiva, and in its lap the city where she is counting the days.') },
];
export const LANDS = [
  { id: 'kurinji', name: b('कुरिंजि: पर्वत', 'Kurinji: the hills'), feel: b('मिलन', 'Union'), when: b('आधी रात, शीत ऋतु', 'Midnight, the cold season'), what: b('नीला कुरिंजि पुष्प, जो बारह वर्ष में एक बार खिलता है। देव मुरुगन, मधु और झरने।', 'The blue kurinji flower, which blooms once in twelve years. The god Murugan, honey and waterfalls.') },
  { id: 'mullai', name: b('मुल्लै: वन', 'Mullai: the forest'), feel: b('धैर्य से प्रतीक्षा', 'Patient waiting'), when: b('संध्या, वर्षा ऋतु', 'Evening, the rains'), what: b('चमेली खिली, गायें लौटीं, पर वे अभी नहीं लौटे। देव मायोन, अर्थात विष्णु।', 'The jasmine has opened and the cows have come home, but he has not. The god Mayon, who is Vishnu.') },
  { id: 'marutham', name: b('मरुतम: खेत', 'Marutham: the fields'), feel: b('रूठना', 'A quarrel'), when: b('भोर, सब ऋतुएँ', 'Before dawn, all seasons'), what: b('धान के खेत, ताल में भैंस और कमल। वह रात भर कहाँ रहा? देव इंद्र।', 'Paddy, a buffalo in the pond, lotuses. Where was he all night? The god Indra.') },
  { id: 'neytal', name: b('नेय्तल: सागर-तट', 'Neytal: the shore'), feel: b('विरह', 'Longing'), when: b('सूर्यास्त, सब ऋतुएँ', 'Sunset, all seasons'), what: b('नीलकमल, मछुआरों के जाल और लौटती लहरें। देव वरुण।', 'Blue water lilies, fishing nets, and waves that return when he does not. The god Varuna.') },
  { id: 'palai', name: b('पालै: मरुभूमि', 'Palai: the wasteland'), feel: b('बिछोह', 'Parting'), when: b('दोपहर, ग्रीष्म', 'Noon, high summer'), what: b('सूखी भूमि, गिद्ध और दूर जाता पथिक। देवी कोट्रवै, अर्थात दुर्गा।', 'Parched land, a vulture, and a traveller growing small. The goddess Korravai, who is Durga.') },
];
