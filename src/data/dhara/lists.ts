import type { Both } from '../../lib/i18n';
import { b } from './chapters';
// ---------- 1 काल ----------
/** Vishnu Purana 1.3: each unit holds `n` of the one before; `s` is its length in seconds. */
export const UNITS = [
  { name: b('निमेष', 'Nimesha'), n: 1, s: 16 / 75, like: b('आँख का एक बार झपकना', 'one blink of an eye') },
  { name: b('काष्ठा', 'Kashtha'), n: 15, s: 3.2, like: b('एक साँस', 'one breath') },
  { name: b('कला', 'Kala'), n: 30, s: 96, like: b('एक छोटा गीत', 'a short song') },
  { name: b('मुहूर्त', 'Muhurta'), n: 30, s: 2880, like: b('विद्यालय की एक कक्षा', 'one class at school') },
  { name: b('अहोरात्र', 'Ahoratra'), n: 30, s: 86400, like: b('एक दिन और एक रात', 'one day and one night') },
  { name: b('पक्ष', 'Paksha'), n: 15, s: 86400 * 15, like: b('चंद्र का बढ़ना अथवा घटना', 'the moon’s waxing or waning') },
  { name: b('मास', 'Masa'), n: 2, s: 86400 * 30, like: b('पूर्णिमा से पूर्णिमा तक', 'full moon to full moon') },
  { name: b('अयन', 'Ayana'), n: 6, s: 86400 * 182.62, like: b('सूर्य की उत्तर अथवा दक्षिण यात्रा', 'the sun’s journey north or south') },
  { name: b('वर्ष', 'Varsha'), n: 2, s: 86400 * 365.25, like: b('देवों का एक दिन और रात', 'a day and night of the gods') },
  { name: b('दिव्य वर्ष', 'Divine year'), n: 360, s: 86400 * 365.25 * 360, like: b('360 मानव वर्ष', '360 human years') },
  { name: b('चतुर्युग', 'Chaturyuga'), n: 12000, s: 86400 * 365.25 * 4320000, like: b('सत्य, त्रेता, द्वापर और कलि', 'Satya, Treta, Dvapara and Kali') },
  { name: b('मन्वंतर', 'Manvantara'), n: 71, s: 86400 * 365.25 * 306720000, like: b('एक मनु का समय', 'the time of one Manu') },
  { name: b('कल्प', 'Kalpa'), n: 14, s: 86400 * 365.25 * 4320000000, like: b('ब्रह्मा का एक दिन। आज के विज्ञान में पृथ्वी की आयु 454 करोड़ वर्ष है', 'one day of Brahma. Today’s science puts the age of the Earth at 4,540 million years') },
];
export const DAY = {
  weekday: [b('रविवार', 'Sunday'), b('सोमवार', 'Monday'), b('मंगलवार', 'Tuesday'), b('बुधवार', 'Wednesday'), b('गुरुवार', 'Thursday'), b('शुक्रवार', 'Friday'), b('शनिवार', 'Saturday')],
  tithi: [b('प्रतिपदा', 'Pratipada'), b('द्वितीया', 'Dvitiya'), b('तृतीया', 'Tritiya'), b('चतुर्थी', 'Chaturthi'), b('पंचमी', 'Panchami'), b('षष्ठी', 'Shashthi'), b('सप्तमी', 'Saptami'), b('अष्टमी', 'Ashtami'), b('नवमी', 'Navami'), b('दशमी', 'Dashami'), b('एकादशी', 'Ekadashi'), b('द्वादशी', 'Dvadashi'), b('त्रयोदशी', 'Trayodashi'), b('चतुर्दशी', 'Chaturdashi'), b('पूर्णिमा', 'Purnima'), b('अमावस्या', 'Amavasya')],
  month: [b('चैत्र', 'Chaitra'), b('वैशाख', 'Vaishakha'), b('ज्येष्ठ', 'Jyeshtha'), b('आषाढ़', 'Ashadha'), b('श्रावण', 'Shravana'), b('भाद्रपद', 'Bhadrapada'), b('आश्विन', 'Ashvina'), b('कार्तिक', 'Kartika'), b('मार्गशीर्ष', 'Margashirsha'), b('पौष', 'Pausha'), b('माघ', 'Magha'), b('फाल्गुन', 'Phalguna')],
  season: [b('वसंत', 'Vasanta, spring'), b('ग्रीष्म', 'Grishma, summer'), b('वर्षा', 'Varsha, the rains'), b('शरद', 'Sharad, autumn'), b('हेमंत', 'Hemanta, early winter'), b('शिशिर', 'Shishira, late winter')],
  nakshatra: [b('अश्विनी', 'Ashvini'), b('भरणी', 'Bharani'), b('कृत्तिका', 'Krittika'), b('रोहिणी', 'Rohini'), b('मृगशिरा', 'Mrigashira'), b('आर्द्रा', 'Ardra'), b('पुनर्वसु', 'Punarvasu'), b('पुष्य', 'Pushya'), b('आश्लेषा', 'Ashlesha'), b('मघा', 'Magha'), b('पूर्वा फाल्गुनी', 'Purva Phalguni'), b('उत्तरा फाल्गुनी', 'Uttara Phalguni'), b('हस्त', 'Hasta'), b('चित्रा', 'Chitra'), b('स्वाति', 'Svati'), b('विशाखा', 'Vishakha'), b('अनुराधा', 'Anuradha'), b('ज्येष्ठा', 'Jyeshtha'), b('मूल', 'Mula'), b('पूर्वाषाढ़ा', 'Purva Ashadha'), b('उत्तराषाढ़ा', 'Uttara Ashadha'), b('श्रवण', 'Shravana'), b('धनिष्ठा', 'Dhanishtha'), b('शतभिषा', 'Shatabhisha'), b('पूर्वा भाद्रपद', 'Purva Bhadrapada'), b('उत्तरा भाद्रपद', 'Uttara Bhadrapada'), b('रेवती', 'Revati')],
  yoga: [b('विष्कंभ', 'Vishkambha'), b('प्रीति', 'Priti'), b('आयुष्मान', 'Ayushman'), b('सौभाग्य', 'Saubhagya'), b('शोभन', 'Shobhana'), b('अतिगंड', 'Atiganda'), b('सुकर्मा', 'Sukarma'), b('धृति', 'Dhriti'), b('शूल', 'Shula'), b('गंड', 'Ganda'), b('वृद्धि', 'Vriddhi'), b('ध्रुव', 'Dhruva'), b('व्याघात', 'Vyaghata'), b('हर्षण', 'Harshana'), b('वज्र', 'Vajra'), b('सिद्धि', 'Siddhi'), b('व्यतीपात', 'Vyatipata'), b('वरीयान', 'Variyan'), b('परिघ', 'Parigha'), b('शिव', 'Shiva'), b('सिद्ध', 'Siddha'), b('साध्य', 'Sadhya'), b('शुभ', 'Shubha'), b('शुक्ल', 'Shukla'), b('ब्रह्म', 'Brahma'), b('इंद्र', 'Indra'), b('वैधृति', 'Vaidhriti')],
  karana: [b('बव', 'Bava'), b('बालव', 'Balava'), b('कौलव', 'Kaulava'), b('तैतिल', 'Taitila'), b('गर', 'Gara'), b('वणिज', 'Vanija'), b('विष्टि', 'Vishti'), b('शकुनि', 'Shakuni'), b('चतुष्पद', 'Chatushpada'), b('नाग', 'Naga'), b('किंस्तुघ्न', 'Kimstughna')],
  samvatsara: 'प्रभव|Prabhava;विभव|Vibhava;शुक्ल|Shukla;प्रमोद|Pramoda;प्रजापति|Prajapati;आंगिरस|Angirasa;श्रीमुख|Shrimukha;भाव|Bhava;युवा|Yuva;धाता|Dhata;ईश्वर|Ishvara;बहुधान्य|Bahudhanya;प्रमाथी|Pramathi;विक्रम|Vikrama;वृष|Vrisha;चित्रभानु|Chitrabhanu;सुभानु|Subhanu;तारण|Tarana;पार्थिव|Parthiva;व्यय|Vyaya;सर्वजित्|Sarvajit;सर्वधारी|Sarvadhari;विरोधी|Virodhi;विकृति|Vikriti;खर|Khara;नंदन|Nandana;विजय|Vijaya;जय|Jaya;मन्मथ|Manmatha;दुर्मुख|Durmukha;हेमलंब|Hemalamba;विलंब|Vilamba;विकारी|Vikari;शार्वरी|Sharvari;प्लव|Plava;शुभकृत्|Shubhakrit;शोभकृत्|Shobhakrit;क्रोधी|Krodhi;विश्वावसु|Vishvavasu;पराभव|Parabhava;प्लवंग|Plavanga;कीलक|Kilaka;सौम्य|Saumya;साधारण|Sadharana;विरोधकृत्|Virodhakrit;परिधावी|Paridhavi;प्रमादी|Pramadi;आनंद|Ananda;राक्षस|Rakshasa;नल|Nala;पिंगल|Pingala;कालयुक्त|Kalayukta;सिद्धार्थी|Siddharthi;रौद्र|Raudra;दुर्मति|Durmati;दुंदुभि|Dundubhi;रुधिरोद्गारी|Rudhirodgari;रक्ताक्षी|Raktakshi;क्रोधन|Krodhana;क्षय|Kshaya'.split(';').map((x) => { const [hi, en] = x.split('|'); return b(hi!, en!); }),
};
// ---------- 2 ऋग्वेद ----------
export const GODS = { agni: b('अग्नि', 'Agni'), indra: b('इंद्र', 'Indra'), soma: b('सोम', 'Soma'), ushas: b('उषा', 'Ushas, dawn'), ashvin: b('अश्विनी', 'Ashvins'), marut: b('मरुत और रुद्र', 'Maruts and Rudra'), varuna: b('वरुण और मित्र', 'Varuna and Mitra'), vishve: b('विश्वेदेव', 'All the gods'), other: b('अन्य', 'Others') };
export const FAMOUS = [
  { m: 10, h: 129, name: b('नासदीय: सृष्टि से पहले क्या था?', 'Nasadiya: what was there before creation?') },
  { m: 3, h: 62, name: b('गायत्री मंत्र, दसवीं ऋचा', 'The Gayatri mantra, verse ten') },
  { m: 10, h: 90, name: b('पुरुष सूक्त', 'The Purusha hymn') },
  { m: 10, h: 125, name: b('वाणी स्वयं बोलती है', 'Speech speaks of herself') },
  { m: 10, h: 34, name: b('जुआरी का पछतावा', 'The gambler’s regret') },
  { m: 7, h: 103, name: b('वर्षा और मेंढक', 'Rain and the frogs') },
  { m: 10, h: 127, name: b('रात्रि', 'Night') },
  { m: 10, h: 191, name: b('साथ चलो, साथ बोलो', 'Walk together, speak together') },
];
// ---------- 3 श्रुति ----------
/** Four words of a mantra as the पदपाठ gives them, each with its syllables: vowel, long, tone. */
/** Who recites. `from` is said under the recording. */
const vedamu = b('श्री सत्य साई वेद प्रतिष्ठान, हैदराबाद', 'Sri Sathya Sai Veda Pratishtan, Hyderabad');
const first = b('पूरे अध्याय का पाठ है, जो इसी मंत्र से आरंभ होता है।', 'The whole chapter is recited here, and it begins with this mantra.');
const second = b('यह पाठ ऋग्वेद 1.20 के मंत्र “अयं देवाय जन्मने” से आरंभ होता है।', 'This recitation begins with the mantra “ayam devaya janmane” of Rigveda 1.20.');
/** A recording of pandits, played by YouTube's own player from the channel of those who made it. */
export interface Recital { id: string; by: Both; from: Both }
const recital = (id: string, by: Both, from: Both): Recital => ({ id, by, from });
const gayatri = recital('bd8d_tmQoW0', b('श्री के. सुरेश, द घनपाठी', 'Sri K. Suresh, The Ghanapati'), b('पाठ की विधियाँ समझाकर गायत्री मंत्र इन्हीं विधियों में सुनाया गया है।', 'He explains the ways of reciting and chants the Gayatri in them.'));
const tryambaka = recital('5dJAD5gnbp4', b('वेदधारा', 'Vedadhara'), b('संहिता, पद, क्रम, जटा और घन, पाँचों पाठ क्रम से।', 'Samhita, Pada, Krama, Jata and Ghana, one after another.'));
const all = (r: Recital) => ({ samhita: r, pada: r, krama: r, jata: r, ghana: r });
export const MANTRAS: { from: Both; name: Both; words: string[]; hear: Record<string, Recital> }[] = [
  { from: b('ऋग्वेद 1.1.1', 'Rigveda 1.1.1'), name: b('अग्नि', 'Agni'), words: ['अ॒ग्निम्', 'ई॒ळे॒', 'पु॒रःऽहि॑तम्', 'य॒ज्ञस्य॑'],
    hear: { samhita: recital('565pu8q1lJk', vedamu, first), pada: recital('Ktf7qFxgd_A', vedamu, second), krama: recital('zl6sqVF81_I', vedamu, first), jata: recital('oJVuk8LD5YQ', vedamu, second), ghana: recital('wKv7aygpbmc', vedamu, first) } },
  { from: b('ऋग्वेद 3.62.10', 'Rigveda 3.62.10'), name: b('गायत्री', 'Gayatri'), words: ['तत्', 'स॒वि॒तुः', 'वरे॑ण्यम्', 'भर्गः॑'], hear: all(gayatri) },
  { from: b('ऋग्वेद 7.59.12', 'Rigveda 7.59.12'), name: b('महामृत्युंजय', 'Mahamrityunjaya'), words: ['त्र्य॑म्बकम्', 'य॒जा॒म॒हे॒', 'सु॒ऽगन्धि॑म्', 'पु॒ष्टि॒ऽवर्ध॑नम्'], hear: all(tryambaka) },
];
export const WAYS = [
  { id: 'samhita', name: b('संहिता', 'Samhita'), what: b('मंत्र जैसा है वैसा, एक ही प्रवाह में', 'the mantra as it is, in one flow') },
  { id: 'pada', name: b('पद', 'Pada'), what: b('प्रत्येक शब्द अकेला', 'each word alone') },
  { id: 'krama', name: b('क्रम', 'Krama'), what: b('दो-दो शब्द, सीढ़ी की भाँति', 'two by two, like stairs') },
  { id: 'jata', name: b('जटा', 'Jata'), what: b('आगे, पीछे, फिर आगे: जटा की गूँथ', 'forward, back, forward: a braid') },
  { id: 'ghana', name: b('घन', 'Ghana'), what: b('सबसे सघन: एक शब्द बदले तो सारी लड़ी टूट जाए', 'the densest: change one word and the whole chain breaks') },
];
/** The other six of the eight woven ways, all from the second chapter of the Rigveda. */
export const WOVEN: { name: Both; hear: Recital }[] = ([['माला', 'Mala', 'fb_Snlgr1Gg'], ['शिखा', 'Shikha', 'P4bUxHNcM14'], ['रेखा', 'Rekha', 'bEKehTHQlus'], ['ध्वज', 'Dhvaja', '5cN7nYWhj74'], ['दण्ड', 'Danda', 'YKlKHOlsOA4'], ['रथ', 'Ratha', '_CY4v1xJhr0']] as const).map(([hi, en, id]) => ({ name: b(hi, en), hear: recital(id, vedamu, second) }));
export const BRANCHES = [{ name: b('ऋग्वेद', 'Rigveda'), n: 21 }, { name: b('यजुर्वेद', 'Yajurveda'), n: 101 }, { name: b('सामवेद', 'Samaveda'), n: 1000 }, { name: b('अथर्ववेद', 'Atharvaveda'), n: 9 }];
// ---------- 4 ज्ञान-वृक्ष ----------
type Leaf = { id: string; name: ReturnType<typeof b>; what: ReturnType<typeof b> };
const leaf = (id: string, hi: string, en: string, whatHi: string, whatEn: string): Leaf => ({ id, name: b(hi, en), what: b(whatHi, whatEn) });
export const TREE: Record<'veda' | 'layer' | 'anga' | 'upa' | 'darshan', Leaf[]> = {
  veda: [leaf('rk', 'ऋग्वेद', 'Rigveda', 'स्तुति के मंत्र: 10,552 ऋचाएँ।', 'Mantras of praise: 10,552 verses.'), leaf('yajus', 'यजुर्वेद', 'Yajurveda', 'यज्ञ की विधि और उसके वाक्य।', 'The words and steps of the ritual.'), leaf('sama', 'सामवेद', 'Samaveda', 'गाए जाने वाले मंत्र। भारतीय संगीत का मूल यहीं माना जाता है।', 'Mantras to be sung. Indian music traces its root here.'), leaf('atharva', 'अथर्ववेद', 'Atharvaveda', 'गृह, स्वास्थ्य, भूमि और समाज के मंत्र।', 'Mantras for home, health, land and society.')],
  layer: [leaf('brahmana', 'ब्राह्मण', 'Brahmanas', 'यज्ञ क्यों और कैसे: गद्य में व्याख्या।', 'Why and how of the ritual, explained in prose.'), leaf('aranyaka', 'आरण्यक', 'Aranyakas', 'वन में पढ़े जाने वाले ग्रंथ, कर्म से चिंतन की ओर।', 'Books for the forest, from ritual toward reflection.'), leaf('upanishad', 'उपनिषद', 'Upanishads', 'मैं कौन हूँ? ब्रह्म क्या है? मुक्तिकोपनिषद में श्रीराम हनुमान को 108 उपनिषद गिनाते हैं।', 'Who am I? What is Brahman? In the Muktikopanishad, Rama names 108 of them to Hanuman.')],
  anga: [leaf('shiksha', 'शिक्षा', 'Shiksha', 'उच्चारण। वेद की नासिका।', 'Pronunciation. The nose of the Veda.'), leaf('kalpa', 'कल्प', 'Kalpa', 'विधि और वेदी की नाप। वेद के हाथ।', 'Ritual and the measuring of altars. The hands of the Veda.'), leaf('vyakarana', 'व्याकरण', 'Vyakarana', 'पाणिनि की अष्टाध्यायी। वेद का मुख।', 'Panini’s Ashtadhyayi. The mouth of the Veda.'), leaf('nirukta', 'निरुक्त', 'Nirukta', 'शब्दों का मूल: यास्क। वेद के कान।', 'Where words come from: Yaska. The ears of the Veda.'), leaf('chhanda', 'छंद', 'Chhanda', 'मात्रा और लय: पिंगल। वेद के चरण।', 'Metre and rhythm: Pingala. The feet of the Veda.'), leaf('jyotisha', 'ज्योतिष', 'Jyotisha', 'यज्ञ का समय: लगध। वेद के नेत्र।', 'The timing of rites: Lagadha. The eyes of the Veda.')],
  upa: [leaf('ayur', 'आयुर्वेद', 'Ayurveda', 'जीवन का विज्ञान: चरक और सुश्रुत।', 'The science of life: Charaka and Sushruta.'), leaf('dhanur', 'धनुर्वेद', 'Dhanurveda', 'शस्त्र और युद्ध की विद्या।', 'The art of arms and war.'), leaf('gandharva', 'गांधर्ववेद', 'Gandharvaveda', 'संगीत, नृत्य और नाट्य: भरत मुनि।', 'Music, dance and drama: Bharata Muni.'), leaf('sthapatya', 'स्थापत्यवेद', 'Sthapatyaveda', 'भवन, मंदिर और नगर। कुछ सूचियों में यहाँ अर्थशास्त्र है।', 'Buildings, temples and towns. Some lists have Arthashastra here.')],
  darshan: [leaf('nyaya', 'न्याय', 'Nyaya', 'तर्क और प्रमाण: गौतम।', 'Logic and proof: Gautama.'), leaf('vaisheshika', 'वैशेषिक', 'Vaisheshika', 'पदार्थ और परमाणु: कणाद।', 'Matter and atoms: Kanada.'), leaf('sankhya', 'सांख्य', 'Sankhya', 'पुरुष और प्रकृति: कपिल।', 'Spirit and nature: Kapila.'), leaf('yoga', 'योग', 'Yoga', 'चित्त की वृत्तियों का निरोध: पतंजलि।', 'Stilling the movements of the mind: Patanjali.'), leaf('mimamsa', 'मीमांसा', 'Mimamsa', 'वैदिक वाक्य का अर्थ और धर्म: जैमिनि।', 'What Vedic sentences mean, and duty: Jaimini.'), leaf('vedanta', 'वेदांत', 'Vedanta', 'ब्रह्म की जिज्ञासा: बादरायण।', 'The inquiry into Brahman: Badarayana.')],
};
// ---------- 6 संस्कार ----------
// The sixteen as they are kept today, from Garbhadhana to Antyeshti. (The verse of Vyasa Smriti 1.13-15 closes with the
// wedding fire and the three fires instead.) The times are those of the Paraskara Grihyasutra where it gives them.
const rite = (hi: string, en: string, whenHi: string, whenEn: string, whatHi: string, whatEn: string, age: number) => ({ name: b(hi, en), when: b(whenHi, whenEn), what: b(whatHi, whatEn), age });
export const RITES = [
  rite('गर्भाधान', 'Garbhadhana', 'जन्म से पहले', 'before birth', 'माता-पिता संतान का संकल्प लेते हैं।', 'The parents resolve to have a child.', 0),
  rite('पुंसवन', 'Pumsavana', 'गर्भ का तीसरा मास', 'third month of pregnancy', 'गर्भस्थ शिशु के बल की प्रार्थना।', 'A prayer for the strength of the unborn child.', 0),
  rite('सीमंतोन्नयन', 'Simantonnayana', 'गर्भ का छठा अथवा आठवाँ मास', 'sixth or eighth month of pregnancy', 'पति पत्नी के केश सँवारता है, वीणा बजती है।', 'The husband parts his wife’s hair while the veena plays.', 0),
  rite('जातकर्म', 'Jatakarma', 'जन्म', 'birth', 'पिता शिशु को मधु और घी चखाता है।', 'The father gives the child a first taste of honey and ghee.', 0),
  rite('नामकरण', 'Namakarana', 'दसवाँ अथवा ग्यारहवाँ दिन', 'tenth or eleventh day', 'शिशु को उसका नाम मिलता है।', 'The child is given a name.', 0),
  rite('निष्क्रमण', 'Nishkramana', 'चौथा मास', 'fourth month', 'पहली बार घर से बाहर, सूर्य का दर्शन।', 'First steps outside, to see the sun.', 0),
  rite('अन्नप्राशन', 'Annaprashana', 'छठा मास', 'sixth month', 'पहली बार अन्न का स्वाद।', 'The first solid food.', 0),
  rite('चूड़ाकर्म', 'Chudakarma', 'पहला अथवा तीसरा वर्ष', 'first or third year', 'पहला मुंडन।', 'The first haircut.', 1),
  rite('कर्णवेध', 'Karnavedha', 'तीसरा अथवा पाँचवाँ वर्ष', 'third or fifth year', 'कान छेदे जाते हैं।', 'The ears are pierced.', 3),
  rite('विद्यारंभ', 'Vidyarambha', 'पाँचवाँ वर्ष', 'fifth year', 'सरस्वती की वंदना और पहला अक्षर।', 'A prayer to Saraswati, and the first letter.', 5),
  rite('उपनयन', 'Upanayana', 'लगभग आठवाँ वर्ष', 'around the eighth year', 'गुरु के पास जाना: यज्ञोपवीत और गायत्री।', 'Going to the teacher: the sacred thread and the Gayatri.', 8),
  rite('वेदारंभ', 'Vedarambha', 'उपनयन के साथ अथवा पश्चात', 'with or after Upanayana', 'गुरु के पास वेद का अध्ययन आरंभ होता है।', 'The study of the Veda begins with the teacher.', 9),
  rite('केशांत', 'Keshanta', 'सोलहवाँ वर्ष', 'sixteenth year', 'दाढ़ी का पहला क्षौर, और गुरु को गौ का दान।', 'The first shave, and the gift of a cow to the teacher.', 16),
  rite('समावर्तन', 'Samavartana', 'लगभग 24 वर्ष', 'about 24', 'विद्या पूरी, स्नान और घर की ओर।', 'Studies done, a bath, and the road home.', 24),
  rite('विवाह', 'Vivaha', 'लगभग 25 वर्ष', 'about 25', 'अग्नि के सामने सात पग साथ।', 'Seven steps together before the fire.', 25),
  rite('अंत्येष्टि', 'Antyeshti', 'जीवन के अंत पर', 'at the end of life', 'देह अग्नि को सौंपी जाती है: अंतिम आहुति स्वयं देह है।', 'The body is given to the fire: the last offering is the body itself.', 100),
];
/** The four ashramas, on a path where each of the first fifteen rites is one step and the last is three steps further. */
export const ASHRAMS = [{ name: b('ब्रह्मचर्य', 'Student'), from: 9.62, to: 13.4 }, { name: b('गृहस्थ', 'Householder'), from: 13.6, to: 15 }, { name: b('वानप्रस्थ', 'Forest'), from: 15.12, to: 16 }, { name: b('संन्यास', 'Renouncer'), from: 16.12, to: 17 }];
// ---------- 7 ऋतु ----------
const feast = (hi: string, en: string, dayHi: string, dayEn: string, also: [string, string, string, string][] = []) => ({ name: b(hi, en), day: b(dayHi, dayEn), also: also.map(([a, c, d, e]) => ({ name: b(a, c), where: b(d, e) })) });
export const VEDIC = [b('मधु', 'Madhu'), b('माधव', 'Madhava'), b('शुक्र', 'Shukra'), b('शुचि', 'Shuchi'), b('नभस्', 'Nabhas'), b('नभस्य', 'Nabhasya'), b('इष', 'Isha'), b('ऊर्ज', 'Urja'), b('सहस्', 'Sahas'), b('सहस्य', 'Sahasya'), b('तपस्', 'Tapas'), b('तपस्य', 'Tapasya')];
export const FEASTS = [
  [feast('नव संवत्सर', 'New Year', 'शुक्ल प्रतिपदा', 'first day of the bright half', [['गुड़ी पड़वा', 'Gudi Padwa', 'महाराष्ट्र', 'Maharashtra'], ['उगादी', 'Ugadi', 'कर्नाटक, आंध्र, तेलंगाना', 'Karnataka, Andhra, Telangana'], ['नवरेह', 'Navreh', 'कश्मीर', 'Kashmir'], ['चेटी चंड', 'Cheti Chand', 'सिंधी समाज', 'Sindhis']]), feast('राम नवमी', 'Rama Navami', 'शुक्ल नवमी', 'ninth day, bright half')],
  [feast('मेष संक्रांति', 'Mesha Sankranti', 'लगभग 14 अप्रैल, सूर्य से', 'about 14 April, by the sun', [['बैसाखी', 'Vaisakhi', 'पंजाब', 'Punjab'], ['बोहाग बिहू', 'Bohag Bihu', 'असम', 'Assam'], ['पुत्तांडु', 'Puthandu', 'तमिलनाडु', 'Tamil Nadu'], ['विषु', 'Vishu', 'केरल', 'Kerala'], ['पोइला बोइशाख', 'Poila Boishakh', 'बंगाल', 'Bengal'], ['पणा संक्रांति', 'Pana Sankranti', 'ओडिशा', 'Odisha']]), feast('अक्षय तृतीया', 'Akshaya Tritiya', 'शुक्ल तृतीया, परशुराम का जन्मदिन भी', 'third day, bright half, also the birth of Parashurama'), feast('नृसिंह जयंती', 'Narasimha Jayanti', 'शुक्ल चतुर्दशी', 'fourteenth day, bright half')],
  [feast('गंगा दशहरा', 'Ganga Dussehra', 'शुक्ल दशमी', 'tenth day, bright half'), feast('वट सावित्री', 'Vat Savitri', 'अमावस्या अथवा पूर्णिमा', 'new or full moon')],
  [feast('रथयात्रा', 'Rath Yatra', 'शुक्ल द्वितीया, पुरी', 'second day, bright half, at Puri'), feast('गुरु पूर्णिमा', 'Guru Purnima', 'पूर्णिमा', 'full moon')],
  [feast('श्रावणी पूर्णिमा', 'Shravana full moon', 'पूर्णिमा', 'full moon', [['रक्षाबंधन', 'Raksha Bandhan', 'उत्तर और पश्चिम', 'north and west'], ['नारळी पौर्णिमा', 'Narali Purnima', 'कोंकण', 'Konkan'], ['आवणि अविट्टम', 'Avani Avittam', 'तमिलनाडु, केरल', 'Tamil Nadu, Kerala'], ['झूलन पूर्णिमा', 'Jhulan Purnima', 'बंगाल, ओडिशा', 'Bengal, Odisha']]), feast('नाग पंचमी', 'Naga Panchami', 'शुक्ल पंचमी', 'fifth day, bright half')],
  [feast('जन्माष्टमी', 'Janmashtami', 'कृष्ण अष्टमी', 'eighth day, dark half', [['दही हांडी', 'Dahi Handi', 'महाराष्ट्र', 'Maharashtra'], ['श्रीकृष्ण जयंती', 'Sri Krishna Jayanti', 'दक्षिण भारत', 'southern India']]), feast('गणेश चतुर्थी', 'Ganesha Chaturthi', 'शुक्ल चतुर्थी', 'fourth day, bright half'), feast('ओणम', 'Onam', 'श्रवण नक्षत्र, केरल', 'Shravana nakshatra, Kerala')],
  [feast('नवरात्र और विजयादशमी', 'Navaratri and Vijayadashami', 'शुक्ल पक्ष के दस दिन', 'ten days of the bright half', [['दुर्गा पूजा', 'Durga Puja', 'बंगाल', 'Bengal'], ['गरबा', 'Garba', 'गुजरात', 'Gujarat'], ['रामलीला', 'Ramlila', 'उत्तर भारत', 'northern India'], ['बतुकम्मा', 'Bathukamma', 'तेलंगाना', 'Telangana'], ['गोलु', 'Golu', 'तमिलनाडु', 'Tamil Nadu'], ['मैसूरु दसरा', 'Mysuru Dasara', 'कर्नाटक', 'Karnataka']])],
  [feast('दीपावली', 'Deepavali', 'अमावस्या', 'new moon', [['काली पूजा', 'Kali Puja', 'बंगाल', 'Bengal'], ['नरक चतुर्दशी', 'Naraka Chaturdashi', 'दक्षिण भारत, एक दिन पहले', 'southern India, a day earlier'], ['गोवर्धन पूजा', 'Govardhan Puja', 'ब्रज, अगले दिन', 'Braj, the next day']]), feast('छठ', 'Chhath', 'शुक्ल षष्ठी, बिहार और पूर्वांचल', 'sixth day, bright half, Bihar and Purvanchal'), feast('देव दीपावली', 'Dev Deepavali', 'पूर्णिमा, काशी', 'full moon, Kashi')],
  [feast('गीता जयंती', 'Gita Jayanti', 'शुक्ल एकादशी', 'eleventh day, bright half')],
  [feast('मकर संक्रांति', 'Makara Sankranti', 'लगभग 14 जनवरी, सूर्य से', 'about 14 January, by the sun', [['पोंगल', 'Pongal', 'तमिलनाडु', 'Tamil Nadu'], ['माघ बिहू', 'Magh Bihu', 'असम', 'Assam'], ['लोहड़ी', 'Lohri', 'पंजाब, एक दिन पहले', 'Punjab, a day earlier'], ['उत्तरायण', 'Uttarayan', 'गुजरात', 'Gujarat'], ['खिचड़ी', 'Khichdi', 'उत्तर प्रदेश, बिहार', 'Uttar Pradesh, Bihar'], ['सुग्गी', 'Suggi', 'कर्नाटक', 'Karnataka'], ['पौष पार्बण', 'Poush Parbon', 'बंगाल', 'Bengal']])],
  [feast('वसंत पंचमी', 'Vasant Panchami', 'शुक्ल पंचमी', 'fifth day, bright half', [['सरस्वती पूजा', 'Saraswati Puja', 'बंगाल, बिहार, ओडिशा', 'Bengal, Bihar, Odisha']]), feast('माघ मेला', 'Magh Mela', 'पूरा मास, प्रयागराज', 'the whole month, Prayagraj')],
  [feast('महाशिवरात्रि', 'Mahashivaratri', 'कृष्ण चतुर्दशी', 'fourteenth day, dark half'), feast('होली', 'Holi', 'पूर्णिमा', 'full moon', [['दोल यात्रा', 'Dol Jatra', 'बंगाल, ओडिशा', 'Bengal, Odisha'], ['याओशांग', 'Yaoshang', 'मणिपुर', 'Manipur'], ['शिगमो', 'Shigmo', 'गोवा', 'Goa'], ['लठमार होली', 'Lathmar Holi', 'बरसाना, ब्रज', 'Barsana, Braj']])],
];
// ---------- 8 मंदिर ----------
export const PARTS = [
  { id: 'kalasha', name: b('कलश', 'Kalasha'), body: b('शिखा के ऊपर अमृत का घट', 'the pot of nectar above the crown') },
  { id: 'shikhara', name: b('शिखर', 'Shikhara'), body: b('मस्तक', 'the head') },
  { id: 'griva', name: b('ग्रीवा', 'Griva'), body: b('कंठ', 'the neck') },
  { id: 'skandha', name: b('स्कंध', 'Skandha'), body: b('कंधे', 'the shoulders') },
  { id: 'nasa', name: b('शुकनासा', 'Shukanasa'), body: b('नासिका', 'the nose') },
  { id: 'jangha', name: b('जंघा', 'Jangha'), body: b('जाँघ: मूर्तियों से भरी भित्ति', 'the thigh: the wall of carved figures') },
  { id: 'garbha', name: b('गर्भगृह', 'Garbhagriha'), body: b('गर्भ: अँधेरा, छोटा और एक दीप', 'the womb: dark, small, one lamp') },
  { id: 'pada', name: b('अधिष्ठान', 'Adhishthana'), body: b('चरण', 'the feet') },
];
export const STYLES = [
  { id: 'nagara', name: b('नागर', 'Nagara'), where: b('उत्तर: ऊपर को मुड़ता शिखर। कंदरिया महादेव, खजुराहो, लगभग 1030', 'The north: a curving tower. Kandariya Mahadeva, Khajuraho, about 1030') },
  { id: 'dravida', name: b('द्रविड़', 'Dravida'), where: b('दक्षिण: तल पर तल, पिरामिड सा। बृहदीश्वर, तंजावुर, 1010', 'The south: storey on storey, like a pyramid. Brihadishvara, Thanjavur, 1010') },
  { id: 'vesara', name: b('वेसर', 'Vesara'), where: b('दक्कन: दोनों का मेल, तारे जैसा आधार। केशव, सोमनाथपुर, 1268', 'The Deccan: both together, on a star-shaped base. Keshava, Somanathapura, 1268') },
];
export const ROOMS = [b('द्वार', 'The door'), b('मंडप', 'Mandapa, the hall'), b('अंतराल', 'Antarala, the passage'), b('गर्भगृह', 'Garbhagriha, the womb')];
