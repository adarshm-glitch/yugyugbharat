import { b } from './chapters';
type B = ReturnType<typeof b>;
// ---------- 9 तीर्थ ----------
/** The rivers named in the bathing verse, गङ्गे च यमुने चैव…; `deep` is the note each one sounds. */
export const RIVERS: { id: string; name: B; to: B; at: [number, number]; note: number }[] = [
  { id: 'ganga', name: b('गंगा', 'Ganga'), to: b('गोमुख से गंगासागर', 'Gomukh to Gangasagar'), at: [83.6, 26.35], note: 7 },
  { id: 'yamuna', name: b('यमुना', 'Yamuna'), to: b('यमुनोत्री से प्रयागराज', 'Yamunotri to Prayagraj'), at: [78.1, 26.35], note: 4 },
  { id: 'saraswati', name: b('सरस्वती', 'Sarasvati'), to: b('आदिबद्री से मरुभूमि में लुप्त', 'From Adi Badri, lost in the desert'), at: [73.4, 28.4], note: 9 },
  { id: 'sindhu', name: b('सिंधु', 'Sindhu'), to: b('कैलास से अरब सागर', 'Kailash to the Arabian Sea'), at: [76.4, 35.1], note: 0 },
  { id: 'narmada', name: b('नर्मदा', 'Narmada'), to: b('अमरकंटक से भरूच', 'Amarkantak to Bharuch'), at: [78.3, 23.3], note: 5 },
  { id: 'godavari', name: b('गोदावरी', 'Godavari'), to: b('त्र्यंबक से राजमहेंद्रवरम्', 'Tryambak to Rajahmundry'), at: [78.2, 18.6], note: 2 },
  { id: 'kaveri', name: b('कावेरी', 'Kaveri'), to: b('तलकावेरी से पूंपुहार', 'Talakaveri to Poompuhar'), at: [77.9, 12.1], note: 11 },
];
const spot = (id: string, hi: string, en: string, lat: number, lon: number, hi2: string, en2: string) => ({ id, name: b(hi, en), at: [lon, lat] as [number, number], what: b(hi2, en2) });
export const SPOTS = [
  spot('badri', 'बदरीनाथ', 'Badrinath', 30.744, 79.493, 'उत्तर का धाम, अलकनंदा के तट पर', 'the northern abode, on the Alaknanda'),
  spot('dwarka', 'द्वारका', 'Dwarka', 22.238, 68.968, 'पश्चिम का धाम, श्रीकृष्ण की नगरी', 'the western abode, the city of Krishna'),
  spot('puri', 'पुरी', 'Puri', 19.805, 85.818, 'पूर्व का धाम, जगन्नाथ की नगरी', 'the eastern abode, the city of Jagannatha'),
  spot('rameshwar', 'रामेश्वरम्', 'Rameswaram', 9.288, 79.317, 'दक्षिण का धाम और ज्योतिर्लिंग', 'the southern abode, and a jyotirlinga'),
  spot('somnath', 'सोमनाथ', 'Somnath', 20.888, 70.401, 'प्रथम ज्योतिर्लिंग, समुद्र के तट पर', 'the first jyotirlinga, beside the sea'),
  spot('mallika', 'मल्लिकार्जुन', 'Mallikarjuna', 16.074, 78.868, 'श्रीशैलम्, कृष्णा नदी के ऊपर', 'Srisailam, above the Krishna'),
  spot('ujjain', 'उज्जैन', 'Ujjain', 23.183, 75.768, 'महाकालेश्वर; अवंतिका पुरी; अगला सिंहस्थ 2028', 'Mahakaleshwar; the old city of Avantika; next Simhastha in 2028'),
  spot('omkar', 'ओंकारेश्वर', 'Omkareshwar', 22.245, 76.151, 'नर्मदा के द्वीप पर', 'on an island in the Narmada'),
  spot('kedar', 'केदारनाथ', 'Kedarnath', 30.735, 79.067, 'हिमालय में, मंदाकिनी के उद्गम पर', 'in the Himalaya, at the source of the Mandakini'),
  spot('bhima', 'भीमाशंकर', 'Bhimashankar', 19.072, 73.536, 'सह्याद्रि के वन में', 'in the forests of the Sahyadri'),
  spot('kashi', 'काशी', 'Kashi', 25.311, 83.011, 'विश्वनाथ; सात मोक्षदायिनी पुरियों में एक', 'Vishvanath; one of the seven cities that free'),
  spot('tryambak', 'त्र्यंबकेश्वर', 'Trimbakeshwar', 19.932, 73.531, 'गोदावरी का उद्गम', 'where the Godavari rises'),
  spot('vaidya', 'वैद्यनाथ', 'Vaidyanath', 24.492, 86.7, 'देवघर; कुछ परंपराओं में परली', 'Deoghar; in some traditions Parli'),
  spot('nagesh', 'नागेश्वर', 'Nageshwar', 22.336, 69.087, 'द्वारका के पास; कुछ परंपराओं में औंढा अथवा जागेश्वर', 'near Dwarka; in some traditions Aundha or Jageshwar'),
  spot('ghrishna', 'घृष्णेश्वर', 'Grishneshwar', 20.025, 75.17, 'एलोरा की गुफाओं के पास', 'beside the caves of Ellora'),
  spot('ayodhya', 'अयोध्या', 'Ayodhya', 26.795, 82.194, 'सरयू के तट पर श्रीराम की पुरी', 'the city of Rama, on the Sarayu'),
  spot('mathura', 'मथुरा', 'Mathura', 27.504, 77.67, 'यमुना के तट पर श्रीकृष्ण की जन्मभूमि', 'on the Yamuna, where Krishna was born'),
  spot('haridwar', 'हरिद्वार', 'Haridwar', 29.945, 78.164, 'माया पुरी; यहाँ गंगा मैदान में उतरती है; अर्धकुंभ 2027', 'the city of Maya, where the Ganga reaches the plains; Ardh Kumbh in 2027'),
  spot('kanchi', 'कांची', 'Kanchi', 12.838, 79.704, 'दक्षिण की एकमात्र मोक्ष-पुरी', 'the only one of the seven in the south'),
  spot('prayag', 'प्रयागराज', 'Prayagraj', 25.43, 81.885, 'तीर्थराज: गंगा, यमुना और अदृश्य सरस्वती का संगम; अगला कुंभ 2037', 'king of tirthas: Ganga, Yamuna and the unseen Sarasvati meet; next Kumbh in 2037'),
  spot('nashik', 'नासिक', 'Nashik', 19.998, 73.79, 'गोदावरी के तट पर; सिंहस्थ का पहला अमृत स्नान 2 अगस्त 2027', 'on the Godavari; first great bath of the Simhastha on 2 August 2027'),
];
export const ROUTES = [
  { id: 'nadi', name: b('सात नदियाँ', 'Seven rivers'), spots: [] as string[] },
  { id: 'dham', name: b('चार धाम', 'Four abodes'), spots: ['badri', 'dwarka', 'rameshwar', 'puri'] },
  { id: 'jyoti', name: b('बारह ज्योतिर्लिंग', 'Twelve jyotirlingas'), spots: ['somnath', 'mallika', 'ujjain', 'omkar', 'kedar', 'bhima', 'kashi', 'tryambak', 'vaidya', 'nagesh', 'rameshwar', 'ghrishna'] },
  { id: 'puri', name: b('सात पुरियाँ', 'Seven cities'), spots: ['ayodhya', 'mathura', 'haridwar', 'kashi', 'kanchi', 'ujjain', 'dwarka'] },
  { id: 'kumbh', name: b('चार कुंभ', 'Four Kumbhs'), spots: ['prayag', 'haridwar', 'nashik', 'ujjain'] },
];
/** Where a lamp set down at Haridwar floats by. */
export const LAMP: { name: B; at: [number, number] }[] = [
  { name: b('हरिद्वार', 'Haridwar'), at: [78.164, 29.945] }, { name: b('कानपुर', 'Kanpur'), at: [80.35, 26.47] }, { name: b('प्रयागराज', 'Prayagraj'), at: [81.885, 25.43] }, { name: b('काशी', 'Kashi'), at: [83.011, 25.311] }, { name: b('पाटलिपुत्र', 'Patna'), at: [85.14, 25.61] }, { name: b('गंगासागर', 'Gangasagar'), at: [88.08, 21.65] },
];
// ---------- 10 भक्ति ----------
export const STREAMS = { veda: b('वैदिक', 'Vedic'), shramana: b('बौद्ध और जैन', 'Buddhist and Jain'), sangam: b('संगम', 'Sangam'), bhakti: b('भक्ति', 'Bhakti'), sikh: b('सिख', 'Sikh') };
const voice = (stream: keyof typeof STREAMS, year: number, hi: string, en: string, placeHi: string, placeEn: string, lon: number, lat: number, tongueHi: string, tongueEn: string, script: string, says: string, meansHi: string, meansEn: string, whenHi?: string, whenEn?: string) => ({ stream, year, name: b(hi, en), place: b(placeHi, placeEn), at: [lon, lat] as [number, number], tongue: b(tongueHi, tongueEn), script, says, means: b(meansHi, meansEn), when: whenHi ? b(whenHi, whenEn!) : undefined });
/** In the order each tradition itself gives; a date is that tradition's own. */
export const VOICES = [
  voice('veda', -3000, 'याज्ञवल्क्य', 'Yajnavalkya', 'मिथिला', 'Mithila', 86.07, 26.35, 'संस्कृत', 'Sanskrit', 'deva', 'अहं ब्रह्मास्मि', 'मैं ब्रह्म हूँ।', 'I am Brahman.', 'राजा जनक की सभा में', 'at King Janaka’s court'),
  voice('shramana', -527, 'महावीर', 'Mahavira', 'पावापुरी', 'Pawapuri', 85.54, 25.09, 'संस्कृत सूत्र', 'Sanskrit sutra', 'deva', 'परस्परोपग्रहो जीवानाम्', 'जीव एक-दूसरे के सहारे जीते हैं। (तत्त्वार्थ सूत्र)', 'Souls live by helping one another. (Tattvartha Sutra)', 'निर्वाण 527 ईसा पूर्व', 'nirvana 527 BCE'),
  voice('shramana', -544, 'बुद्ध', 'The Buddha', 'सारनाथ', 'Sarnath', 83.023, 25.376, 'पालि', 'Pali', 'deva', 'न हि वेरेन वेरानि सम्मन्तीध कुदाचनं', 'वैर से वैर कभी शांत नहीं होता। (धम्मपद 5)', 'Hatred is never ended by hatred. (Dhammapada 5)', 'महापरिनिर्वाण 544 ईसा पूर्व', 'parinirvana 544 BCE'),
  voice('sangam', 100, 'कणियन पूंगुंद्रनार', 'Kaniyan Pungundranar', 'मदुरै', 'Madurai', 78.12, 9.925, 'तमिल', 'Tamil', 'tamil', 'யாதும் ஊரே யாவரும் கேளிர்', 'सब नगर हमारे, सब लोग हमारे अपने। (पुरनानूरु 192)', 'Every town is our town, everyone our kin. (Purananuru 192)', 'संगम काल', 'the age of the Sangam'),
  voice('bhakti', 650, 'अप्पर', 'Appar', 'तिरुवदिगै', 'Tiruvadigai', 79.56, 11.76, 'तमिल', 'Tamil', 'tamil', 'நாமார்க்கும் குடியல்லோம்', 'हम किसी की प्रजा नहीं। (राजा के बुलावे पर)', 'We are no one’s subjects. (When the king sent for him)', 'सातवीं शताब्दी', 'seventh century'),
  voice('veda', -507, 'आदि शंकराचार्य', 'Adi Shankara', 'कालडी', 'Kalady', 76.44, 10.17, 'संस्कृत', 'Sanskrit', 'deva', 'भज गोविन्दं भज गोविन्दं', 'गोविंद को भजो।', 'Worship Govinda.', 'जन्म 507 ईसा पूर्व, पुरी मठ के अनुसार', 'born 507 BCE, by the Puri matha'),
  voice('bhakti', 850, 'आंडाल', 'Andal', 'श्रीविल्लिपुत्तूर', 'Srivilliputhur', 77.633, 9.512, 'तमिल', 'Tamil', 'tamil', 'மார்கழித் திங்கள் மதி நிறைந்த நன்னாளால்', 'मार्गशीर्ष का मास, पूर्ण चंद्र का शुभ दिन। (तिरुप्पावै 1)', 'The month of Margali, the fair day of the full moon. (Tiruppavai 1)', 'बारह आळवारों में एकमात्र स्त्री', 'the only woman among the twelve Alvars'),
  voice('bhakti', 1160, 'बसवण्णा', 'Basavanna', 'कूडलसंगम', 'Kudalasangama', 76.06, 16.2, 'कन्नड', 'Kannada', 'kannada', 'ಎನ್ನ ಕಾಲೇ ಕಂಬ, ದೇಹವೇ ದೇಗುಲ', 'मेरे पाँव ही स्तंभ हैं, देह ही देवालय।', 'My legs are the pillars, my body the shrine.', 'बारहवीं शताब्दी', 'twelfth century'),
  voice('bhakti', 1290, 'ज्ञानेश्वर', 'Jnaneshwar', 'आळंदी', 'Alandi', 73.95, 18.6, 'मराठी', 'Marathi', 'deva', 'आतां विश्वात्मकें देवें । येणें वाग्यज्ञें तोषावें', 'अब विश्वरूप देव मेरे इस वाणी-यज्ञ से प्रसन्न हों। (पसायदान)', 'Now may the God of all be pleased with this sacrifice of words. (Pasayadan)', '1290', '1290'),
  voice('bhakti', 1360, 'लल्लेश्वरी', 'Lalleshwari', 'श्रीनगर के पास', 'near Srinagar', 74.87, 34.05, 'कश्मीरी', 'Kashmiri', 'deva', 'शिव छुय थलि थलि रोज़ान', 'शिव प्रत्येक स्थान में बसे हैं।', 'Shiva dwells in every place.', 'चौदहवीं शताब्दी', 'fourteenth century'),
  voice('bhakti', 1450, 'नरसी मेहता', 'Narsinh Mehta', 'जूनागढ़', 'Junagadh', 70.46, 21.52, 'गुजराती', 'Gujarati', 'gujarati', 'વૈષ્ણવ જન તો તેને કહીએ, જે પીડ પરાઈ જાણે રે', 'वैष्णव वही है जो दूसरे की पीड़ा जाने।', 'Call that one a Vaishnava who feels another’s pain.', 'पंद्रहवीं शताब्दी', 'fifteenth century'),
  voice('bhakti', 1455, 'कबीर', 'Kabir', 'काशी', 'Kashi', 82.7, 25.1, 'हिंदी', 'Hindi', 'deva', 'पोथी पढ़ि पढ़ि जग मुआ, पंडित भया न कोय', 'पोथियाँ पढ़-पढ़कर संसार मर गया, पंडित कोई न हुआ।', 'The world wore itself out over books, and no one grew wise.', 'पंद्रहवीं शताब्दी', 'fifteenth century'),
  voice('bhakti', 1470, 'अन्नमाचार्य', 'Annamacharya', 'तिरुपति', 'Tirupati', 79.35, 13.68, 'तेलुगु', 'Telugu', 'telugu', 'బ్రహ్మమొక్కటే పరబ్రహ్మమొక్కటే', 'ब्रह्म एक ही है, परब्रह्म एक ही है।', 'Brahman is one, the highest Brahman is one.', 'पंद्रहवीं शताब्दी', 'fifteenth century'),
  voice('bhakti', 1480, 'रविदास', 'Ravidas', 'काशी', 'Kashi', 83.35, 25.62, 'हिंदी', 'Hindi', 'deva', 'ऐसा चाहूँ राज मैं, जहाँ मिलै सबन को अन्न', 'मैं ऐसा राज चाहता हूँ जहाँ सबको अन्न मिले।', 'I want a kingdom where everyone has food.', 'पंद्रहवीं शताब्दी', 'fifteenth century'),
  voice('sikh', 1500, 'गुरु नानक', 'Guru Nanak', 'सुल्तानपुर लोधी', 'Sultanpur Lodhi', 75.2, 31.21, 'पंजाबी', 'Punjabi', 'gurmukhi', 'ੴ ਸਤਿ ਨਾਮੁ', 'ईश्वर एक है, सत्य उसका नाम है। (मूल मंतर)', 'One God, whose name is truth. (Mul Mantar)', 'लगभग 1500', 'about 1500'),
  voice('bhakti', 1510, 'चैतन्य महाप्रभु', 'Chaitanya', 'नवद्वीप', 'Nabadwip', 88.37, 23.4, 'संस्कृत', 'Sanskrit', 'deva', 'तृणादपि सुनीचेन तरोरपि सहिष्णुना', 'तिनके से भी विनम्र और वृक्ष से भी सहनशील होकर। (शिक्षाष्टकम् 3)', 'Humbler than a blade of grass, more patient than a tree. (Shikshashtakam 3)', 'लगभग 1510', 'about 1510'),
  voice('bhakti', 1515, 'जगन्नाथ दास', 'Jagannatha Dasa', 'पुरी', 'Puri', 85.82, 19.81, 'ओड़िया', 'Odia', 'odia', 'ନମଇଁ ନୃସିଂହ ଚରଣ', 'नृसिंह के चरणों को नमन। (ओड़िया भागवत)', 'I bow to the feet of Narasimha. (Odia Bhagabata)', 'सोलहवीं शताब्दी', 'sixteenth century'),
  voice('bhakti', 1520, 'शंकरदेव', 'Sankardev', 'बटद्रवा', 'Batadrava', 92.7, 26.35, 'असमिया', 'Assamese', 'bangla', 'মন মেৰি ৰাম চৰণহি লাগু', 'मेरे मन, राम के चरणों में लग। (बरगीत)', 'Cling, my mind, to the feet of Rama. (Borgeet)', 'सोलहवीं शताब्दी', 'sixteenth century'),
  voice('bhakti', 1540, 'मीराबाई', 'Mirabai', 'मेड़ता', 'Merta', 74.03, 26.65, 'राजस्थानी', 'Rajasthani', 'deva', 'मेरे तो गिरधर गोपाल, दूसरो न कोई', 'मेरे तो गिरधर गोपाल ही हैं, दूसरा कोई नहीं।', 'Mine is Giridhar Gopal, and there is no other.', 'सोलहवीं शताब्दी', 'sixteenth century'),
  voice('bhakti', 1545, 'सूरदास', 'Surdas', 'ब्रज', 'Braj', 77.75, 27.3, 'ब्रजभाषा', 'Braj', 'deva', 'मैया मोरी मैं नहिं माखन खायो', 'मैया, मैंने माखन नहीं खाया।', 'Mother, it was not I who ate the butter.', 'सोलहवीं शताब्दी', 'sixteenth century'),
  voice('bhakti', 1574, 'तुलसीदास', 'Tulsidas', 'अयोध्या', 'Ayodhya', 82.19, 26.79, 'अवधी', 'Awadhi', 'deva', 'सीय राममय सब जग जानी', 'सारे जगत को सीता और राम से भरा जानकर। (रामचरितमानस)', 'Knowing the whole world to be filled with Sita and Rama. (Ramcharitmanas)', '1574', '1574'),
  voice('bhakti', 1590, 'एषुत्तच्चन', 'Ezhuthachan', 'तिरूर', 'Tirur', 75.92, 10.91, 'मलयालम', 'Malayalam', 'malayalam', 'ശ്രീരാമ രാമ രാമ ശ്രീരാമചന്ദ്ര ജയ', 'श्रीराम, राम, राम, श्रीरामचंद्र की जय। (अध्यात्म रामायणम् किळिप्पाट्टु)', 'Rama, Rama, Rama, victory to Ramachandra. (Adhyatma Ramayanam Kilippattu)', 'सोलहवीं शताब्दी', 'sixteenth century'),
  voice('bhakti', 1640, 'तुकाराम', 'Tukaram', 'देहू', 'Dehu', 73.55, 19.0, 'मराठी', 'Marathi', 'deva', 'वृक्षवल्ली आम्हां सोयरीं वनचरें', 'वृक्ष, लताएँ और वन के जीव हमारे स्वजन हैं।', 'Trees, vines and the creatures of the forest are our kin.', 'सत्रहवीं शताब्दी', 'seventeenth century'),
].sort((x, y) => x.year - y.year);
// ---------- 11 भारत के पार ----------
const far = (hi: string, en: string, landHi: string, landEn: string, lon: number, lat: number, zoom: number, whenHi: string, whenEn: string, whatHi: string, whatEn: string) => ({ name: b(hi, en), land: b(landHi, landEn), at: [lon, lat] as [number, number], zoom, when: b(whenHi, whenEn), what: b(whatHi, whatEn) });
export const FAR = [
  far('पशुपतिनाथ', 'Pashupatinath', 'नेपाल', 'Nepal', 85.35, 27.71, 34, 'पाँचवीं शताब्दी से', 'from the fifth century', 'बागमती के तट पर शिव का धाम।', 'The abode of Shiva on the Bagmati.'),
  far('मितन्नी की संधि', 'The Mitanni treaty', 'तुर्की', 'Turkey', 34.62, 40.02, 56, 'लगभग 1380 ईसा पूर्व', 'about 1380 BCE', 'दो राजाओं की संधि में मित्र, वरुण, इंद्र और नासत्य साक्षी हैं।', 'Two kings call Mitra, Varuna, Indra and the Nasatyas to witness their treaty.'),
  far('कुताई के यूप', 'The yupas of Kutai', 'बोर्नियो, इंडोनेशिया', 'Borneo, Indonesia', 116.7, -0.2, 44, 'लगभग 400', 'about 400', 'राजा मूलवर्मन के सात यज्ञ-स्तंभ, संस्कृत लेख के साथ।', 'Seven stone sacrificial posts of King Mulavarman, inscribed in Sanskrit.'),
  far('मी सन', 'My Son', 'वियतनाम', 'Vietnam', 108.12, 15.76, 36, 'चौथी से तेरहवीं शताब्दी', 'fourth to thirteenth century', 'चंपा राज्य के शिव मंदिर, ईंटों से बने।', 'Brick temples to Shiva in the kingdom of Champa.'),
  far('बोरोबुदुर', 'Borobudur', 'जावा, इंडोनेशिया', 'Java, Indonesia', 110.2, -7.61, 36, 'आठवीं और नवीं शताब्दी', 'eighth and ninth centuries', 'पत्थर का मंडल: बुद्ध का मार्ग, सीढ़ी-सीढ़ी ऊपर।', 'A mandala in stone: the Buddha’s path, climbed step by step.'),
  far('प्रम्बानन', 'Prambanan', 'जावा, इंडोनेशिया', 'Java, Indonesia', 110.49, -7.75, 36, 'नवीं शताब्दी', 'ninth century', 'ब्रह्मा, विष्णु और शिव के मंदिर। भित्तियों पर रामायण।', 'Temples to Brahma, Vishnu and Shiva, with the Ramayana on their walls.'),
  far('अंगकोर वाट', 'Angkor Wat', 'कंबोडिया', 'Cambodia', 103.87, 13.41, 36, 'बारहवीं शताब्दी', 'twelfth century', 'विष्णु के लिए बना, संसार के सबसे विशाल मंदिरों में एक। भित्ति पर समुद्र-मंथन उकेरा है।', 'Built for Vishnu, one of the largest temples on Earth, with the Churning of the Ocean carved along its wall.'),
  far('अयुत्थया', 'Ayutthaya', 'थाईलैंड', 'Thailand', 100.57, 14.36, 36, '1350 से', 'from 1350', 'नाम अयोध्या से। यहाँ की रामकथा रामकियेन है।', 'Named after Ayodhya. Its Ramayana is the Ramakien.'),
  far('बाली', 'Bali', 'इंडोनेशिया', 'Indonesia', 115.2, -8.4, 36, 'आज भी', 'today', 'यहाँ प्रत्येक 210 दिन में सरस्वती का दिन मनाया जाता है।', 'Every 210 days the island keeps the day of Saraswati.'),
  far('बेंज़ाइतेन', 'Benzaiten', 'जापान', 'Japan', 139.48, 35.3, 48, 'आठवीं शताब्दी से', 'from the eighth century', 'सरस्वती जापान में: हाथ में वीणा के स्थान पर बिवा, और धाम जल के पास।', 'Saraswati in Japan: a biwa in her hands for the veena, her shrines beside water.'),
];
