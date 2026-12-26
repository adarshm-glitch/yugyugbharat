// "समय-यात्रा": one map for all the years, with the world beside it, and the threads of civilisations side by side.
import { b, src, wiki, type Chapter } from '../prachin/chapter';
import rajya from '../play/rajya.json';
import { SITES } from '../prachin/sindhu';
import { HOUSES, LANDS } from '../prachin/uttar';
const met = src('मेट्रोपॉलिटन संग्रहालय: कला के इतिहास की समय-रेखा', 'The Met: Heilbrunn Timeline of Art History', 'https://www.metmuseum.org/toah/');
export const CHAPTERS: Chapter[] = [
  { id: 'samay', ground: 'raat', name: b('एक मानचित्र, सारा समय', 'One map, all of time'), line: b('वर्ष बदलिए: ऊपर भारत, नीचे उसी समय का संसार', 'Move the year: India above, and below it the world at that very time'),
    verse: { text: 'कालो अश्वो वहति सप्तरश्मिः सहस्राक्षो अजरो भूरिरेताः', means: b('सात रश्मियों वाला, सहस्र नेत्रों वाला, कभी बूढ़ा न होने वाला काल रूपी अश्व सबको लिए चलता है।', 'Time, the horse with seven reins and a thousand eyes, who never grows old, carries all along.'), from: b('अथर्ववेद 19.53.1', 'Atharvaveda 19.53.1') },
    held: b('परंपरा का काल इससे बहुत बड़ा है: वेद अनादि हैं और कलियुग 3102 ई.पू. से है। यह रेखा केवल वहाँ से आरंभ होती है जहाँ से नगर और शिलालेख साथ देते हैं।', 'Time in our tradition is far larger: the Veda has no beginning, and the Kali age runs from 3102 BCE. This line only starts where cities and inscriptions can walk beside it.'),
    proof: b('बिंदु राज्य का केंद्र है, उसकी सीमा नहीं। 600 ई.पू. से पहले के वर्ष अनुमानित हैं। संसार की घटनाएँ मानक समय-रेखाओं से हैं।', 'A point is the seat of a kingdom, not its border. Years before 600 BCE are approximate. Events elsewhere come from standard timelines.'),
    sources: [met, wiki('भारत के इतिहास की समय-रेखा', 'Timeline of Indian history', 'Timeline_of_Indian_history'), src('मध्यकाल के राज्य', 'The medieval kingdoms', '/madhya/')] },
  { id: 'vishva', ground: 'patta', name: b('कौन सा सूत्र नहीं टूटा', 'Which thread did not break'), line: b('पाँच सहस्र वर्षों की सभ्यताएँ साथ-साथ', 'The civilisations of five thousand years, side by side'), marks: [b('दृष्टि', 'A way to see it'), b('सीमा', 'Its limits')],
    verse: { text: 'एकं सद्विप्रा बहुधा वदन्ति', means: b('सत्य एक है, ज्ञानी उसे अनेक नामों से कहते हैं।', 'Truth is one; the wise call it by many names.'), from: b('ऋग्वेद 1.164.46', 'Rigveda 1.164.46') },
    held: b('मिस्र के देवताओं के मंदिर हैं, पर पूजा करने वाला कोई नहीं। भारत में आज भी वही मंत्र उसी स्वर में बोला जाता है जो तब बोला जाता था।', 'The temples of Egypt’s gods still stand, but no one worships in them. In India the same mantra is still spoken today, in the same tones as then.'),
    proof: b('पट्टी राज्य अथवा परंपरा के काल की है, लोगों की नहीं: मिस्र, ईरान और यूनान के लोग और उनकी भाषाओं के वंशज आज भी हैं। चीन की लिपि और संस्कार भी तीन सहस्र वर्ष से चले आ रहे हैं।', 'A bar shows the span of a state or tradition, not of a people: Egyptians, Iranians and Greeks are here today, and so are their languages in new forms. China’s script and rites have also come down three thousand years.'),
    sources: [met, wiki('सभ्यता का पालना', 'Cradle of civilization', 'Cradle_of_civilization')] },
];
/** A light on the map: seat, first and last year, name. Those of the other pages are used as they are. */
export interface Power { id: string; at: readonly [number, number]; from: number; to: number; name: { hi: string; en: string } }
const x = (id: string, lon: number, lat: number, from: number, to: number, hi: string, en: string): Power => ({ id, at: [lon, lat], from, to, name: b(hi, en) });
export const POWERS: Power[] = [
  ...SITES.map((s) => ({ id: s.id, at: s.at as readonly [number, number], from: -s.from, to: -s.to, name: s.name })),
  x('kuru', 77.95, 29.17, -1500, -601, 'कुरु', 'Kuru'), x('panchala', 79.28, 27.62, -1500, -601, 'पांचाल', 'Panchala'), x('kosala', 82.2, 26.8, -1300, -601, 'कोसल', 'Kosala'), x('kashi', 83.01, 25.31, -1300, -601, 'काशी', 'Kashi'), x('videha', 85.9, 26.35, -1300, -601, 'विदेह', 'Videha'),
  ...LANDS.map((l) => ({ id: `m-${l.name.en}`, at: l.at as readonly [number, number], from: -600, to: -346, name: l.name })),
  ...HOUSES.map((h) => ({ id: h.id, at: h.at as readonly [number, number], from: h.from, to: h.to, name: h.name })),
  ...rajya.map((r) => ({ id: r.id, at: r.at as unknown as readonly [number, number], from: r.from, to: r.to, name: r.name })),
  x('mysuru', 76.64, 12.3, 1610, 1947, 'मैसूरु', 'Mysuru'), x('hyderabad', 78.47, 17.36, 1724, 1948, 'हैदराबाद', 'Hyderabad'), x('awadh', 80.95, 26.85, 1722, 1856, 'अवध', 'Awadh'), x('nepal', 85.32, 27.7, 1768, 2026, 'नेपाल', 'Nepal'),
  x('company', 88.36, 22.57, 1757, 1858, 'ईस्ट इंडिया कंपनी', 'East India Company'), x('raj', 88.36, 22.57, 1859, 1911, 'ब्रिटिश राज', 'British Raj'), x('raj2', 77.21, 28.61, 1912, 1946, 'ब्रिटिश राज', 'British Raj'), x('bharat', 77.21, 28.61, 1947, 2100, 'भारत', 'Bharat'),
].filter((p, i, a) => a.findIndex((q) => q.id === p.id) === i);
/** The stops of the slider: the year, and what was happening in India. */
export const STOPS = ([
  [-3300, 'सरस्वती के तट पर पहले गाँव नगर बनने लगे।', 'On the Sarasvati the first villages begin to grow into towns.'],
  [-3000, 'धोलावीरा में जलाशय और दुर्ग।', 'Reservoirs and walls at Dholavira.'],
  [-2600, 'महानगरों का युग: एक सी ईंट, एक सी तौल, ढकी नालियाँ।', 'The age of great cities: one brick, one set of weights, covered drains.'],
  [-2350, 'लोथल से पोत मेसोपोटामिया जाते हैं।', 'Ships leave Lothal for Mesopotamia.'],
  [-1900, 'सरस्वती सूखने लगी। लोग गंगा की ओर बढ़े।', 'The Sarasvati begins to fail, and people move towards the Ganga.'],
  [-1500, 'कुरु और पांचाल के राज्य। यज्ञ, गोधन और जौ।', 'The kingdoms of Kuru and Panchala: sacrifice, cattle and barley.'],
  [-1200, 'गंगा के मैदान में लोहा।', 'Iron comes into use on the plain of the Ganga.'],
  [-800, 'उपनिषदों के संवाद: जनक की सभा में याज्ञवल्क्य और गार्गी।', 'The dialogues of the Upanishads: Yajnavalkya and Gargi at the court of Janaka.'],
  [-600, 'सोलह महाजनपद, और पहली मुद्राएँ।', 'Sixteen Mahajanapadas, and the first coins.'],
  [-450, 'पाणिनि ने संस्कृत का व्याकरण पूरा किया।', 'Panini completes the grammar of Sanskrit.'],
  [-320, 'चंद्रगुप्त मौर्य और चाणक्य। लगभग सारा देश एक शासन में।', 'Chandragupta Maurya and Chanakya bring almost the whole land under one rule.'],
  [-257, 'अशोक के शिलालेख।', 'The rock edicts of Ashoka.'],
  [-57, 'विक्रम संवत् का आरंभ।', 'The Vikrama era begins.'],
  [78, 'शक संवत्, जो आज भारत का राष्ट्रीय पंचांग है।', 'The Shaka era, now India’s national calendar, begins.'],
  [150, 'गिरनार में रुद्रदामन का संस्कृत अभिलेख।', 'Rudradaman’s Sanskrit inscription at Girnar.'],
  [350, 'समुद्रगुप्त। प्रयाग की प्रशस्ति।', 'Samudragupta, and the praise carved at Prayag.'],
  [400, 'कालिदास, और दिल्ली का लौह स्तंभ।', 'Kalidasa, and the iron pillar of Delhi.'],
  [499, 'आर्यभट ने लिखा: पृथ्वी अपनी धुरी पर घूमती है।', 'Aryabhata writes that the earth turns on its axis.'],
  [628, 'ब्रह्मगुप्त ने शून्य से गणना के नियम दिए।', 'Brahmagupta sets down the rules for reckoning with zero.'],
  [788, 'आदि शंकराचार्य का समय। एलोरा का कैलास एक ही चट्टान से कट रहा है।', 'The age of Adi Shankaracharya. At Ellora the Kailasa is being cut from a single rock.'],
  [1010, 'राजराज चोल ने तंजावूर का बृहदीश्वर मंदिर पूरा किया।', 'Rajaraja Chola completes the Brihadishvara temple at Thanjavur.'],
  [1025, 'राजेंद्र चोल का बेड़ा श्रीविजय तक। अगले वर्ष सोमनाथ पर आक्रमण।', 'Rajendra Chola’s fleet reaches Srivijaya. A year later Somnath is attacked.'],
  [1150, 'भास्कराचार्य का सिद्धांत शिरोमणि। खजुराहो और कोणार्क के बीच का काल।', 'Bhaskaracharya’s Siddhanta Shiromani, between the ages of Khajuraho and Konark.'],
  [1206, 'दिल्ली सल्तनत। दक्षिण में होयसल और काकतीय।', 'The Delhi Sultanate; in the south, Hoysalas and Kakatiyas.'],
  [1336, 'विजयनगर की स्थापना।', 'Vijayanagara is founded.'],
  [1443, 'हंपी संसार के सबसे बड़े नगरों में। कुंभलगढ़ बन रहा है।', 'Hampi is among the largest cities in the world. Kumbhalgarh is being built.'],
  [1498, 'वास्को द गामा कोझिकोड पहुँचा, एक गुजराती नाविक के मार्गदर्शन की कथा के साथ।', 'Vasco da Gama reaches Kozhikode, guided, as the story goes, by a sailor from Gujarat.'],
  [1526, 'पानीपत, और मुग़ल राज्य का आरंभ।', 'Panipat, and the start of Mughal rule.'],
  [1576, 'हल्दीघाटी। काशी में तुलसीदास मानस लिख चुके हैं।', 'Haldighati. In Kashi Tulsidas has just written the Ramcharitmanas.'],
  [1600, 'लंदन में ईस्ट इंडिया कंपनी बनी। अनुमान है कि तब संसार की आय का पाँचवाँ भाग भारत का था।', 'The East India Company is formed in London. By estimate India then earns a fifth of the world’s income.'],
  [1674, 'शिवाजी का राज्याभिषेक।', 'The coronation of Shivaji.'],
  [1757, 'पलासी। कंपनी व्यापारी से शासक बनी।', 'Plassey. The Company turns from trader into ruler.'],
  [1800, 'मराठे, सिख, मैसूरु और निज़ाम, और बढ़ती हुई कंपनी।', 'Marathas, Sikhs, Mysuru and the Nizam, and a Company that keeps growing.'],
  [1857, 'स्वाधीनता का महासंग्राम।', 'The great war of independence.'],
  [1893, 'शिकागो में स्वामी विवेकानंद।', 'Swami Vivekananda in Chicago.'],
  [1930, 'दांडी यात्रा। रमन को नोबेल।', 'The march to Dandi. Raman receives the Nobel Prize.'],
  [1947, 'स्वतंत्रता और विभाजन।', 'Freedom, and Partition.'],
  [1950, 'गणतंत्र।', 'The Republic.'],
  [1971, 'तेरह दिन का युद्ध और बांग्लादेश का जन्म।', 'A war of thirteen days, and the birth of Bangladesh.'],
  [1991, 'अर्थव्यवस्था के द्वार खुले।', 'The doors of the economy open.'],
  [2023, 'चंद्रयान-3 चंद्रमा के दक्षिणी ध्रुव के पास उतरा, सबसे पहले।', 'Chandrayaan-3 lands near the south pole of the Moon, the first to do so.'],
  [2026, 'आज।', 'Today.'],
] as const).map(([y, hi, en]) => ({ y, what: b(hi, en) }));
const lane = (sign: string, hi: string, en: string, list: [number, string, string][]) => ({ sign, name: b(hi, en), list: list.map(([y, h, e]) => ({ y, what: b(h, e) })) });
export const WORLD = [
  lane('pyramid', 'मिस्र और पश्चिम एशिया', 'Egypt and West Asia', [[-3300, 'सुमेर में लेखन का आरंभ', 'Writing begins in Sumer'], [-3000, 'मिस्र के पहले फ़राओ', 'The first pharaohs of Egypt'], [-2600, 'गीज़ा के पिरामिड', 'The pyramids of Giza'], [-2350, 'अक्काद का सरगोन', 'Sargon of Akkad'], [-1900, 'बेबीलोन का उदय', 'The rise of Babylon'], [-1500, 'मित्तानी, जिनके राजा मित्र और वरुण की शपथ लेते थे', 'The Mitanni, whose kings swore by Mitra and Varuna'], [-1200, 'रामेसेस महान का मिस्र', 'The Egypt of Ramesses the Great'], [-800, 'असीरिया का साम्राज्य', 'The empire of Assyria'], [-600, 'बेबीलोन में नबूकदनेज़र', 'Nebuchadnezzar in Babylon'], [-450, 'ईरान का विशाल साम्राज्य', 'The great empire of Persia'], [-320, 'सिकंदर के पश्चात टॉलेमी वंश', 'After Alexander, the Ptolemies'], [-257, 'अलेक्ज़ेंड्रिया का पुस्तकालय', 'The library of Alexandria'], [-57, 'क्लियोपेट्रा का बचपन', 'Cleopatra is a child'], [78, 'रोम के अधीन', 'Under Rome'], [350, 'ईरान में सासानी वंश', 'The Sasanians of Iran'], [628, 'इस्लाम का उदय', 'The rise of Islam'], [788, 'बग़दाद, जहाँ भारतीय अंक पढ़े जा रहे हैं', 'Baghdad, where Indian numerals are being studied'], [1150, 'धर्मयुद्ध चल रहे हैं', 'The Crusades'], [1336, 'उस्मानी राज्य का आरंभ', 'The Ottomans begin'], [1498, 'इस्तांबुल उस्मानी राजधानी', 'Istanbul is the Ottoman capital'], [1600, 'इस्फ़हान में शाह अब्बास', 'Shah Abbas in Isfahan'], [1857, 'स्वेज़ जलमार्ग की योजना', 'The Suez Canal is being planned'], [1930, 'तेल के पहले बड़े कुएँ', 'The first great oil wells'], [1950, 'स्वतंत्र अरब देश', 'Independent Arab states'], [1991, 'खाड़ी युद्ध', 'The Gulf War'], [2023, 'दुबई और रियाद के नए नगर', 'The new cities of Dubai and Riyadh']]),
  lane('landmark', 'यूनान, रोम और यूरोप', 'Greece, Rome and Europe', [[-3300, 'पाषाण युग के किसान', 'Farmers of the Stone Age'], [-2600, 'स्टोनहेंज के बड़े पत्थर', 'The great stones of Stonehenge'], [-1900, 'क्रीट के राजप्रासाद', 'The palaces of Crete'], [-1200, 'ट्रॉय का युद्ध', 'The Trojan War'], [-800, 'होमर, और पहले ओलंपिक', 'Homer, and the first Olympics'], [-450, 'एथेंस का लोकतंत्र और सुकरात', 'The democracy of Athens, and Socrates'], [-320, 'अरस्तू, सिकंदर के गुरु', 'Aristotle, teacher of Alexander'], [-257, 'रोम और कार्थेज का युद्ध', 'Rome fights Carthage'], [-57, 'जूलियस सीज़र', 'Julius Caesar'], [78, 'रोम का कोलोसियम बन रहा है', 'The Colosseum is being built'], [150, 'टॉलेमी का भूगोल, जिसमें भारत है', 'Ptolemy’s Geography, with India in it'], [350, 'रोम ईसाई बना', 'Rome has turned Christian'], [499, 'पश्चिमी रोम गिर चुका है', 'The western Roman empire has fallen'], [788, 'शार्लमेन', 'Charlemagne'], [1010, 'वाइकिंग नाविक', 'Viking seafarers'], [1150, 'पेरिस में नोत्र दाम बनने को है', 'Notre-Dame is about to rise in Paris'], [1206, 'इंग्लैंड में मैग्ना कार्टा आने को है', 'Magna Carta is about to come in England'], [1336, 'काली महामारी आने को है', 'The Black Death is near'], [1443, 'गुटेनबर्ग का मुद्रण यंत्र', 'Gutenberg’s printing press'], [1498, 'लियोनार्दो दा विंची', 'Leonardo da Vinci'], [1576, 'एलिज़ाबेथ का इंग्लैंड', 'The England of Elizabeth'], [1600, 'शेक्सपियर और गैलीलियो', 'Shakespeare and Galileo'], [1674, 'न्यूटन', 'Newton'], [1757, 'भाप के यंत्र और मिलें', 'Steam engines and mills'], [1800, 'नेपोलियन', 'Napoleon'], [1857, 'विक्टोरिया का साम्राज्य', 'The empire of Victoria'], [1893, 'आइफ़ल टावर नया है', 'The Eiffel Tower is new'], [1930, 'संसार में महामंदी', 'The Great Depression'], [1947, 'युद्ध के पश्चात उजड़ा यूरोप', 'A Europe in ruins after the war'], [1971, 'शीत युद्ध और दो जर्मनी', 'The Cold War and two Germanys'], [1991, 'सोवियत संघ टूटा', 'The Soviet Union breaks up'], [2023, 'यूक्रेन का युद्ध', 'The war in Ukraine']]),
  lane('scroll-text', 'चीन और पूर्व एशिया', 'China and East Asia', [[-3300, 'पीत नदी के किसान', 'Farmers of the Yellow River'], [-2350, 'दंतकथाओं के पहले राजा', 'The first kings of legend'], [-1500, 'शांग वंश और पहली चीनी लिपि', 'The Shang dynasty and the first Chinese writing'], [-800, 'झोऊ वंश', 'The Zhou dynasty'], [-450, 'कन्फ़्यूशियस की शिक्षा', 'The teaching of Confucius'], [-257, 'चिन वंश चीन को एक करने को है', 'The Qin are about to unite China'], [-57, 'सिल्क रोड पर हान वंश', 'The Han on the Silk Road'], [150, 'लिखने का पत्र यहीं बनना आरंभ हुआ', 'Paper has been invented'], [350, 'भारत के ग्रंथों का अनुवाद', 'Books from India are being translated'], [628, 'तांग वंश, और ह्वेनसांग भारत की ओर चल पड़े', 'The Tang; Xuanzang sets out for India'], [1010, 'सोंग वंश: छपी पुस्तकें', 'The Song: printed books'], [1206, 'चंगेज़ ख़ान', 'Genghis Khan'], [1336, 'मंगोल युआन वंश', 'The Mongol Yuan dynasty'], [1443, 'मिंग वंश, निषिद्ध नगर', 'The Ming and the Forbidden City'], [1600, 'जापान एक हुआ', 'Japan is united'], [1674, 'छिंग वंश', 'The Qing dynasty'], [1857, 'अफ़ीम युद्ध, भारत में उगी अफ़ीम से', 'The Opium War, over opium grown in India'], [1893, 'मेइजी जापान', 'Meiji Japan'], [1930, 'चीन में गृहयुद्ध', 'Civil war in China'], [1950, 'साम्यवादी चीन', 'Communist China'], [1991, 'चीन का उद्योग बढ़ने लगा', 'China’s industry takes off'], [2023, 'चीन, संसार की दूसरी बड़ी अर्थव्यवस्था', 'China, the world’s second largest economy']]),
  lane('mountain', 'अमेरिका', 'The Americas', [[-3300, 'आखेट और पहली मकई', 'Hunters, and the first maize'], [-2600, 'पेरू में कराल नगर', 'The city of Caral in Peru'], [-1200, 'ओल्मेक के विशाल शिला-मुख', 'The giant stone heads of the Olmecs'], [-320, 'माया नगरों का आरंभ', 'The Maya cities begin'], [150, 'तेओतिहुआकान के पिरामिड', 'The pyramids of Teotihuacan'], [628, 'माया: शून्य और पंचांग', 'The Maya, with zero and a calendar'], [1010, 'माया नगर उजड़ रहे हैं', 'Maya cities are being deserted'], [1206, 'इंका का उदय निकट', 'The Inca are about to rise'], [1443, 'माचू पिच्चू और अज़टेक', 'Machu Picchu and the Aztecs'], [1498, 'कोलंबस भारत ढूँढने निकला था, अमेरिका पहुँच गया', 'Columbus had set out to find India and reached America'], [1576, 'स्पेन का राज', 'Under Spain'], [1674, 'अंग्रेज़ उपनिवेश', 'English colonies'], [1800, 'संयुक्त राज्य अमेरिका, 24 वर्ष का', 'The United States, 24 years old'], [1857, 'दास-प्रथा पर गृहयुद्ध निकट', 'Civil war over slavery is near'], [1893, 'एडिसन की बिजली', 'Edison’s electric light'], [1930, 'न्यूयॉर्क के गगनचुंबी भवन', 'The skyscrapers of New York'], [1947, 'संसार की सबसे बड़ी शक्ति', 'The strongest power in the world'], [1971, 'मनुष्य चंद्रमा पर जा चुका है', 'People have walked on the Moon'], [1991, 'इंटरनेट', 'The internet'], [2023, 'कृत्रिम मेधा की दौड़', 'The race for AI']]),
];
/** Spans of states and traditions; `on` is still alive. */
const t = (hi: string, en: string, from: number, to: number, wh: string, we: string, on = false) => ({ name: b(hi, en), from, to, what: b(wh, we), on });
export const SPANS = [
  t('भारत', 'Bharat', -3300, 2026, 'सरस्वती के नगर, वेद, और वही नमस्कार, वही पीपल, वही मंत्र। अनेक राज्य आए और गए, पर धारा चलती रही।', 'The cities of the Sarasvati, the Veda, and still the same namaste, the same peepal, the same mantra. Kingdoms came and went; the stream flowed on.', true),
  t('मिस्र के फ़राओ', 'Egypt of the pharaohs', -3100, -30, 'तीन सहस्र वर्ष का राज्य। क्लियोपेट्रा के साथ समाप्त हुआ, और आगे चलकर लिपि पढ़ने वाला भी कोई न बचा।', 'A state of three thousand years. It ended with Cleopatra, and in time no one was left who could read its script.'),
  t('मेसोपोटामिया', 'Mesopotamia', -3300, -539, 'सुमेर, अक्काद, बेबीलोन। लेखन और पहिए की भूमि।', 'Sumer, Akkad, Babylon: the land of writing and the wheel.'),
  t('चीन', 'China', -1600, 2026, 'शांग से आज तक। लिपि बदली, पर टूटी नहीं।', 'From the Shang to today. The script changed but never broke.', true),
  t('यूनान', 'Ancient Greece', -800, -146, 'साढ़े छह शताब्दियाँ, जिनका प्रभाव आज भी है।', 'Six and a half centuries, whose influence is still with us.'),
  t('ईरान के महान राज्य', 'The great Persian empires', -550, 651, 'साइरस से सासानी तक। वेद की बहन भाषा अवेस्ता की भूमि।', 'From Cyrus to the Sasanians: the land of Avestan, sister of the language of the Veda.'),
  t('रोम', 'Rome', -509, 476, 'नगर से साम्राज्य तक, और फिर अंत।', 'From a city to an empire, and then the end.'),
  t('माया', 'The Maya', -300, 900, 'शून्य को जानने वाली दूसरी सभ्यता। नगर वन में खो गए, पर लोग आज भी हैं।', 'Another civilisation that knew zero. The cities were lost in the forest, though the people are still there.'),
  t('उस्मानी साम्राज्य', 'The Ottoman empire', 1299, 1922, 'छह शताब्दियाँ, तीन महाद्वीप।', 'Six centuries, three continents.'),
  t('ब्रिटिश साम्राज्य', 'The British empire', 1600, 1997, 'जिस पर सूर्य अस्त नहीं होता था। लगभग चार शताब्दियाँ।', 'The one on which the sun never set: about four centuries.'),
  t('संयुक्त राज्य अमेरिका', 'The United States', 1776, 2026, 'ढाई शताब्दियाँ।', 'Two and a half centuries.', true),
];
