// The twelve chapters of "सनातन धारा" in their order through one day. Each has two clocks:
// `held` is what the tradition says, `proof` what its own texts, the sky or a count show. The page keeps the view of the
// tradition: no dates for the Vedas from outside it, and nothing from the reform movements of the nineteenth century.
import type { Both } from '../../lib/i18n';
export const b = (hi: string, en: string): Both => ({ hi, en });
export interface Source { name: Both; url: string }
export interface Chapter { id: string; name: Both; line: Both; hour: 'night' | 'morning' | 'day' | 'gold' | 'dusk' | 'late'; verse: { text: string; from: Both; means: Both }; held: Both; proof: Both; sources: Source[] }
const RV = (n: string) => b(`ऋग्वेद ${n}`, `Rigveda ${n}`);
const vedaweb: Source = { name: b('VedaWeb, कोलोन विश्वविद्यालय', 'VedaWeb, University of Cologne'), url: 'https://vedaweb.uni-koeln.de/' };
const heritage: Source = { name: b('वैदिक हेरिटेज पोर्टल, IGNCA', 'Vedic Heritage Portal, IGNCA'), url: 'https://vedicheritage.gov.in/' };
const unesco = (n: number, hi: string, en: string): Source => ({ name: b(`UNESCO, ${hi}`, `UNESCO, ${en}`), url: `https://whc.unesco.org/en/list/${n}/` });
const wiki = (page: string, hi: string, en: string): Source => ({ name: b(`Wikipedia, ${hi}`, `Wikipedia, ${en}`), url: `https://en.wikipedia.org/wiki/${page}` });

export const CHAPTERS: Chapter[] = [
  {
    id: 'kaal', hour: 'night', name: b('कालचक्र', 'The Wheel of Time'), line: b('समय यहाँ रेखा नहीं, चक्र है', 'Here time is a wheel, not a line'),
    verse: { text: 'द्वाद॑शारं न॒हि तज्जरा॑य॒ वर्व॑र्ति च॒क्रं परि॒ द्यामृ॒तस्य॑', from: RV('1.164.11'), means: b('बारह अरों वाला ऋत का चक्र आकाश में घूमता रहता है और कभी जीर्ण नहीं होता।', 'The wheel of cosmic order, with its twelve spokes, turns round the sky and never wears out.') },
    held: b('यह श्वेतवाराह कल्प का सातवाँ मन्वंतर और उसका अट्ठाईसवाँ कलियुग है, जो 3102 ईसा पूर्व में आरंभ हुआ।', 'This is the seventh Manvantara of the Shvetavaraha Kalpa, and its twenty-eighth Kali Yuga, which began in 3102 BCE.'),
    proof: b('शतपथ ब्राह्मण (2.1.2.3) की कृत्तिकाएँ ठीक पूर्व में उगती हैं। शंकर बालकृष्ण दीक्षित की गणना में वह आकाश लगभग 3000 ईसा पूर्व का है।', 'In the Shatapatha Brahmana (2.1.2.3) the Krittikas rise due east. By Shankar Balakrishna Dikshit’s reckoning, that is the sky of about 3000 BCE.'),
    sources: [{ name: b('विष्णु पुराण 1.3, काल की इकाइयाँ', 'Vishnu Purana 1.3, the units of time'), url: 'http://www.sanskrit-linguistics.org/dcs/' }, { name: b('भारतीय विज्ञान इतिहास पत्रिका, 2011: कृत्तिका और दीक्षित की गणना', 'Indian Journal of History of Science, 2011: the Krittikas and Dikshit’s reckoning'), url: 'https://cahc.jainuniversity.ac.in/assets/ijhs/Vol46_4_1_TRSPrasanna.pdf' }],
  },
  {
    id: 'rig', hour: 'night', name: b('ऋग्वेद का संसार', 'The World of the Rigveda'), line: b('प्रत्येक ईंट एक सूक्त है, जितनी ऋचाएँ उतनी लंबी', 'Every brick is a hymn, as long as its count of verses'),
    verse: { text: 'इ॒दं श्रेष्ठं॒ ज्योति॑षां॒ ज्योति॒रागा॑त्', from: RV('1.113.1'), means: b('सब ज्योतियों में श्रेष्ठ यह ज्योति आ गई। (उषा के लिए)', 'This light, the best of all lights, has come. (To the Dawn)') },
    held: b('वेद अनादि और अपौरुषेय हैं: ऋषियों ने मंत्र रचे नहीं, देखे। द्वापर के अंत में वेदव्यास ने एक वेद को चार किया।', 'The Vedas have no beginning and no author: the seers did not compose the mantras, they saw them. At the end of the Dvapara, Vedavyasa made the one Veda four.'),
    proof: b('ऋग्वेद 7.95.2 में सरस्वती पर्वतों से समुद्र तक बहती है। ऋषियों ने यह मंत्र तब देखा जब वह नदी बहती थी; उसे सूखे सहस्रों वर्ष हो गए।', 'In Rigveda 7.95.2 the Sarasvati flows from the mountains to the sea. The seers saw this mantra while that river ran; it has been dry for thousands of years.'),
    sources: [{ name: b('अनुक्रमणी: Mahesh और Bhattacharya, 2023', 'Anukramani: Mahesh and Bhattacharya, 2023'), url: 'https://aclanthology.org/2023.wsc-csdh.6/' }, vedaweb, { name: b('विष्णु पुराण 3.4, वेदव्यास', 'Vishnu Purana 3.4, Vedavyasa'), url: 'http://www.sanskrit-linguistics.org/dcs/' }],
  },
  {
    id: 'shruti', hour: 'morning', name: b('श्रुति', 'What Was Heard'), line: b('बिना लिखे, केवल कंठ से कंठ तक', 'Never written, only passed from voice to voice'),
    verse: { text: 'सक्तु॑मिव॒ तित॑उना पु॒नन्तो॒ यत्र॒ धीरा॒ मन॑सा॒ वाच॒मक्र॑त', from: RV('10.71.2'), means: b('जैसे छलनी से सत्तू छाना जाता है, वैसे ही धीर जनों ने मन से छानकर वाणी बनाई।', 'Where the wise shaped speech in their minds, sifting it as flour is sifted through a sieve.') },
    held: b('पतंजलि ने 1,131 शाखाएँ गिनीं: ऋग्वेद की 21, यजुर्वेद की 101, सामवेद की 1,000, अथर्ववेद की 9।', 'Patanjali counted 1,131 branches: 21 of the Rigveda, 101 of the Yajurveda, 1,000 of the Samaveda, 9 of the Atharvaveda.'),
    proof: b('UNESCO के अनुसार आज 13 शाखाओं का पाठ जीवित है।', 'By UNESCO’s count, 13 branches are still recited today.'),
    sources: [{ name: b('UNESCO, वैदिक पाठ की परंपरा', 'UNESCO, Tradition of Vedic chanting'), url: 'https://ich.unesco.org/en/RL/tradition-of-vedic-chanting-00062' }, { name: b('पतंजलि, महाभाष्य, पस्पशाह्निक', 'Patanjali, Mahabhashya, Paspashahnika'), url: 'https://vishvasa.github.io/vedAH/meta/shAkhA' }, heritage, { name: b('पाठ: श्री सत्य साई वेद प्रतिष्ठान', 'Recitations: Sri Sathya Sai Veda Pratishtan'), url: 'https://www.youtube.com/playlist?list=PLaoZF6skAe1L9MWlrI7hoVY-8wLAiRZAD' }, { name: b('पाठ: द घनपाठी', 'Recitation: The Ghanapati'), url: 'https://www.youtube.com/@TheGhanapati' }, { name: b('पाठ: वेदधारा', 'Recitation: Vedadhara'), url: 'https://www.youtube.com/@VedadharaDevotional' }, { name: b('तानपूरा: sankalp, Freesound', 'Tanpura: sankalp, Freesound'), url: 'https://freesound.org/s/153262/' }],
  },
  {
    id: 'vriksha', hour: 'morning', name: b('ज्ञान-वृक्ष', 'The Tree of Knowledge'), line: b('मूल ऊपर, शाखाएँ नीचे', 'Roots above, branches below'),
    verse: { text: 'ऊर्ध्वमूलोऽवाक्शाख एषोऽश्वत्थः सनातनः', from: b('कठोपनिषद् 2.3.1', 'Katha Upanishad 2.3.1'), means: b('यह सनातन अश्वत्थ है, जिसका मूल ऊपर है और शाखाएँ नीचे।', 'This is the eternal fig tree, its root above and its branches below.') },
    held: b('सारा ज्ञान वेद से निकला और उसी में लौटता है।', 'All knowledge grew out of the Veda and returns to it.'),
    proof: b('आपस्तम्ब का सूत्र है: मंत्र और ब्राह्मण, दोनों का नाम वेद है। इसलिए ब्राह्मण, आरण्यक और उपनिषद इसी वृक्ष का तना हैं।', 'Apastamba’s rule: mantra and Brahmana together bear the name Veda. So the Brahmanas, Aranyakas and Upanishads are the trunk of this same tree.'),
    sources: [{ name: b('वैदिक हेरिटेज पोर्टल: उपनिषद', 'Vedic Heritage Portal: Upanishads'), url: 'https://vedicheritage.gov.in/upanishads/' }, { name: b('वेदांग', 'Vedangas'), url: 'https://vedicheritage.gov.in/vedangas/' }, { name: b('उपवेद', 'Upavedas'), url: 'https://vedicheritage.gov.in/upaveda/' }],
  },
  {
    id: 'ganit', hour: 'day', name: b('शून्य से अनंत', 'From Zero to Infinity'), line: b('छह विचार जिनसे संसार आज भी गिनता है', 'Six ideas the world still counts with'),
    verse: { text: 'इमा मे अग्न इष्टका धेनवः सन्त्वेका च दश च दश च शतं च शतं च सहस्रं च', from: b('यजुर्वेद 17.2', 'Yajurveda 17.2'), means: b('हे अग्नि, ये ईंटें मेरे लिए दुधारू गायें हों: एक और दस, दस और सौ, सौ और सहस्र… यह गिनती परार्ध तक जाती है, जिसमें 1 के आगे 12 शून्य हैं।', 'O Agni, may these bricks be my milk-giving cows: one and ten, ten and a hundred, a hundred and a thousand… The count goes on to a parardha, 1 with twelve zeros.') },
    held: b('वेदांग ज्योतिष का कथन है: जैसे मोर की शिखा, वैसे ही सब वेदांगों के शीर्ष पर गणित।', 'The Vedanga Jyotisha says: as the crest sits on the peacock, so mathematics sits at the head of all the Vedangas.'),
    proof: b('आर्यभट ने स्वयं लिखा: कलि के 3,600 वर्ष बीतने पर वे 23 वर्ष के थे, अर्थात 499 ईस्वी में। शुल्बसूत्र उनसे बहुत पहले के हैं।', 'Aryabhata wrote it himself: when 3,600 years of the Kali had gone he was 23, that is, in 499 CE. The Shulba Sutras are far older than he.'),
    sources: [wiki('Baudhayana_sutras', 'बौधायन सूत्र', 'Baudhayana sutras'), wiki('Vedanga_Jyotisha', 'वेदांग ज्योतिष', 'Vedanga Jyotisha'), wiki('Pingala', 'पिंगल', 'Pingala'), wiki('Shiva_Sutras', 'माहेश्वर सूत्र', 'Shiva Sutras'), wiki('Aryabhatiya', 'आर्यभटीय', 'Aryabhatiya'), wiki('Brahmagupta', 'ब्रह्मगुप्त', 'Brahmagupta'), wiki('Madhava_of_Sangamagrama', 'संगमग्राम के माधव', 'Madhava of Sangamagrama')],
  },
  {
    id: 'sanskar', hour: 'day', name: b('सोलह संस्कार', 'Sixteen Rites of a Life'), line: b('एक मनुष्य का पथ, गर्भ से अग्नि तक', 'One human path, from the womb to the fire'),
    verse: { text: 'मातृदेवो भव । पितृदेवो भव । आचार्यदेवो भव । अतिथिदेवो भव', from: b('तैत्तिरीय उपनिषद् 1.11.2', 'Taittiriya Upanishad 1.11.2'), means: b('माता, पिता, आचार्य और अतिथि को देवता मानो। (विद्या पूरी होने पर गुरु की विदाई)', 'Let your mother, your father, your teacher and your guest be gods to you. (The teacher’s farewell when studies end)') },
    held: b('संस्कार मनुष्य को गढ़ते हैं। गौतम धर्मसूत्र (1.8) चालीस गिनता है, व्यास स्मृति (1.13-15) सोलह।', 'The rites shape a person. The Gautama Dharmasutra (1.8) counts forty, the Vyasa Smriti (1.13–15) sixteen.'),
    proof: b('यहाँ लोक में प्रचलित सोलह संस्कार हैं, गर्भाधान से अंत्येष्टि तक, और समय पारस्कर गृह्यसूत्र से। व्यास स्मृति का श्लोक विद्यारंभ और अंत्येष्टि के स्थान पर विवाह की अग्नि और त्रेताग्नि गिनता है।', 'These are the sixteen kept in custom, from Garbhadhana to Antyeshti, with timings from the Paraskara Grihyasutra. The verse of the Vyasa Smriti counts the wedding fire and the three fires in place of Vidyarambha and Antyeshti.'),
    sources: [{ name: b('पारस्कर गृह्यसूत्र, Digital Corpus of Sanskrit', 'Paraskara Grihyasutra, Digital Corpus of Sanskrit'), url: 'http://www.sanskrit-linguistics.org/dcs/' }, { name: b('व्यास स्मृति का श्लोक', 'The verse of the Vyasa Smriti'), url: 'https://resanskrit.com/blogs/blog-post/shodash-sanskar-article' }, { name: b('सनातन परंपरा के सोलह संस्कार', 'The sixteen rites of the Sanatana tradition'), url: 'https://hinduscriptures.in/vedic-lifestyle/rituals/sixteen-samskaras/sanatan-parampara-in-hindi' }, { name: b('षोडश संस्कार, संस्कृति मंत्रालय', 'Shodasha Samskaras, Ministry of Culture'), url: 'https://ncf.nic.in/annual_reports/Shodasha_Samskaras_Full_Book.pdf' }],
  },
  {
    id: 'ritu', hour: 'gold', name: b('ऋतु और पर्व', 'Seasons and Festivals'), line: b('सूर्य एक, उत्सव के नाम अनेक', 'One sun, and many names for its feasts'),
    verse: { text: 'मधुश्च माधवश्च वासन्तिकावृतू', from: b('यजुर्वेद 13.25', 'Yajurveda 13.25'), means: b('मधु और माधव, ये वसंत ऋतु के दो मास हैं।', 'Madhu and Madhava are the two months of spring.') },
    held: b('वेद में मासों के नाम ऋतु से हैं: मधु, माधव, शुक्र, शुचि…', 'The Veda names the months after the seasons: Madhu, Madhava, Shukra, Shuchi…'),
    proof: b('चैत्र, वैशाख आदि नाम उन नक्षत्रों से हैं जिनके पास पूर्णिमा का चंद्र दिखता है।', 'Chaitra, Vaishakha and the rest are named after the stars near which the full moon stands.'),
    sources: [wiki('Hindu_calendar', 'पंचांग', 'Hindu calendar'), wiki('Makar_Sankranti', 'मकर संक्रांति', 'Makar Sankranti'), wiki('List_of_Hindu_festivals', 'पर्वों की सूची', 'List of Hindu festivals')],
  },
  {
    id: 'mandir', hour: 'gold', name: b('मंदिर की देह', 'The Body of the Temple'), line: b('चरण से कलश तक, एक ही शरीर', 'From foot to finial, a single body'),
    verse: { text: 'देहो देवालयः प्रोक्तः स जीवः केवलः शिवः', from: b('स्कंद उपनिषद् 10', 'Skanda Upanishad 10'), means: b('देह को ही देवालय कहा गया है, और उसमें बसा जीव शिव ही है।', 'The body itself is called the temple, and the life within it is Shiva alone.') },
    held: b('मंदिर वास्तुपुरुष है: भवन नहीं, लेटा और फिर खड़ा हुआ एक पुरुष।', 'The temple is the Vastu Purusha: not a building but a being, first laid down and then standing.'),
    proof: b('वराहमिहिर की बृहत्संहिता (अध्याय 56) बीस प्रकार के मंदिर और उनकी नाप बताती है।', 'Varahamihira’s Brihatsamhita (chapter 56) names twenty kinds of temple and gives their measures.'),
    sources: [unesco(240, 'खजुराहो', 'Khajuraho'), unesco(250, 'चोल मंदिर', 'Great Living Chola Temples'), unesco(1670, 'होयसल मंदिर', 'Hoysala temples'), wiki('Hindu_temple_architecture', 'मंदिर वास्तुकला', 'Hindu temple architecture')],
  },
  {
    id: 'tirth', hour: 'dusk', name: b('तीर्थों का मानचित्र', 'The Map of Crossings'), line: b('तीर्थ का मूल अर्थ है घाट, पार उतरने का स्थान', 'Tirtha first meant a ford, a place to cross over'),
    verse: { text: 'इ॒मं मे॑ गङ्गे यमुने सरस्वति॒ शुतु॑द्रि॒ स्तोमं॑ सचता॒ परु॒ष्ण्या', from: RV('10.75.5'), means: b('हे गंगा, यमुना, सरस्वती, शुतुद्रि और परुष्णी, मेरी यह स्तुति सुनो।', 'Ganga, Yamuna, Sarasvati, Shutudri and Parushni, attend to this praise of mine.') },
    held: b('चार कोनों के चार धाम सारे देश को एक तीर्थ बनाते हैं।', 'Four abodes at the four corners make the whole land one place of pilgrimage.'),
    proof: b('नदी सूक्त नदियों को पूर्व से पश्चिम के क्रम में गिनता है। बिंदुओं की रेखा सरस्वती का सूखा पाट है, आज की घग्गर-हकरा।', 'The hymn lists the rivers in order from east to west. The dotted line is the dry bed of the Sarasvati, today’s Ghaggar-Hakra.'),
    sources: [vedaweb, wiki('Jyotirlinga', 'ज्योतिर्लिंग', 'Jyotirlinga'), wiki('Kumbh_Mela', 'कुंभ मेला', 'Kumbh Mela'), { name: b('ThePrint, सिंहस्थ 2027', 'ThePrint, Simhastha 2027'), url: 'https://theprint.in/india/simhastha-kumbh-mela-to-begin-in-nashik-trimbakeshwar-on-oct-31-next-year/2643959' }, { name: b('Natural Earth, मानचित्र', 'Natural Earth, maps'), url: 'https://www.naturalearthdata.com/' }],
  },
  {
    id: 'bhakti', hour: 'dusk', name: b('भक्ति और परंपरा', 'Bhakti and Parampara'), line: b('एक सनातन धारा, अनेक संप्रदाय', 'One eternal stream, many sampradayas'),
    verse: { text: 'असतो मा सद्गमय । तमसो मा ज्योतिर्गमय', from: b('बृहदारण्यक उपनिषद् 1.3.28', 'Brihadaranyaka Upanishad 1.3.28'), means: b('मुझे असत्य से सत्य की ओर, अंधकार से प्रकाश की ओर ले चलो।', 'Lead me from the unreal to the real, from darkness to light.') },
    held: b('कहा गया है: भक्ति द्रविड़ देश में जन्मी, कर्नाटक में बढ़ी और वृंदावन में फिर युवा हुई। (भागवत माहात्म्य)', 'It is said that devotion was born in the Dravida country, grew up in Karnataka and became young again in Vrindavan. (Bhagavata Mahatmya)'),
    proof: b('वैष्णवों के चार संप्रदाय हैं: श्री, ब्रह्म, रुद्र और सनक। शक्ति की स्तुति ऋग्वेद के देवी सूक्त (10.125) में है। प्राचीन तिथियाँ प्रत्येक परंपरा की अपनी हैं।', 'The Vaishnavas have four sampradayas: Shri, Brahma, Rudra and Sanaka. Shakti is praised in the Devi Sukta of the Rigveda (10.125). The early dates are each tradition’s own.'),
    sources: [{ name: b('गोवर्धन मठ, पुरी: आदि शंकराचार्य', 'Govardhan Math, Puri: Adi Shankaracharya'), url: 'https://govardhanpeeth.org/en/about-us-en/adi-shankaracharya' }, { name: b('निम्बार्क संप्रदाय, भारतकोश', 'The Nimbarka Sampradaya, Bharatkosh'), url: 'https://bharatdiscovery.org/india/निम्बार्क_संप्रदाय' }, { name: b('निम्बार्काचार्य की तिथि', 'The date of Nimbarkacharya'), url: 'https://www.newworldencyclopedia.org/entry/Nimbarka' }, { name: b('स्वामी रामानंद, भारतकोश', 'Swami Ramananda, Bharatkosh'), url: 'https://bharatdiscovery.org/india/स्वामी_रामानंद' }, { name: b('हित चौरासी, भारतकोश', 'Hit Chaurasi, Bharatkosh'), url: 'https://bharatdiscovery.org/india/हित_चौरासी' }, { name: b('मध्वाचार्य का द्वादश स्तोत्र', 'Madhvacharya’s Dvadasha Stotra'), url: 'https://sanskritdocuments.org/doc_vishhnu/dvAdasha_stotra.html' }, { name: b('गोरखनाथ की सबदी, हिन्दवी', 'Gorakhnath’s sabad, Hindwi'), url: 'https://www.hindwi.org/sabad/hansiba-kheliba-dhariba-dhyan-gorakhnath-sabad' }, { name: b('अक्का महादेवी, shaivam.org', 'Akka Mahadevi, shaivam.org'), url: 'https://shaivam.org/devotees/akka-mahadevi' }, { name: b('नम्माळ्वार', 'Nammalvar'), url: 'https://en.wikipedia.org/wiki/Nammalvar' }, { name: b('शिव सूत्र, पाशुपत सूत्र, गीतगोविंद, सूर्यशतक, लिंग पुराण: Digital Corpus of Sanskrit', 'Shiva Sutra, Pashupata Sutra, Gita Govinda, Surya Shataka, Linga Purana: Digital Corpus of Sanskrit'), url: 'http://www.sanskrit-linguistics.org/dcs/' }],
  },
  {
    id: 'paar', hour: 'late', name: b('भारत के पार भारत', 'Bharat Beyond Bharat'), line: b('समुद्र के उस पार वही कथाएँ, वही देवता', 'Across the sea, the same stories and the same gods'),
    verse: { text: 'यद॑श्विना ऊ॒हथु॑र्भु॒ज्युमस्तं॑ श॒तारि॑त्रां॒ नाव॑मातस्थि॒वांस॑म्', from: RV('1.116.5'), means: b('हे अश्विनी, तुम भुज्यु को सौ डाँड़ों वाली नाव में बिठाकर घर ले आए।', 'Ashvins, you brought Bhujyu home, seated in a ship of a hundred oars.') },
    held: b('रामायण और महाभारत नाविकों, व्यापारियों और ब्राह्मणों के साथ गए और वहीं के हो गए।', 'The Ramayana and Mahabharata travelled with sailors, traders and Brahmins, and made new homes.'),
    proof: b('लगभग 3,400 वर्ष पहले तुर्की की एक संधि में मित्र, वरुण, इंद्र और नासत्य साक्षी बने: वेद के देवता तब तक इतनी दूर पहुँच चुके थे।', 'About 3,400 years ago Mitra, Varuna, Indra and the Nasatyas were called to witness a treaty in Turkey: by then the gods of the Veda had already travelled that far.'),
    sources: [unesco(668, 'अंगकोर', 'Angkor'), unesco(642, 'प्रम्बानन', 'Prambanan'), unesco(949, 'मी सन', 'My Son'), unesco(576, 'अयुत्थया', 'Ayutthaya'), unesco(121, 'काठमांडू घाटी', 'Kathmandu Valley'), wiki('Indo-Aryan_superstrate_in_Mitanni', 'मितन्नी', 'Mitanni'), wiki('Sanskrit_inscriptions_in_the_Malay_world', 'कुताई के यूप', 'Kutai yupas'), wiki('Benzaiten', 'बेंज़ाइतेन', 'Benzaiten')],
  },
  {
    id: 'lipi', hour: 'late', name: b('पांडुलिपि', 'The Waiting Leaves'), line: b('करोड़ों पोथियाँ, पढ़े जाने की प्रतीक्षा में', 'Crores of manuscripts, waiting to be read'),
    verse: { text: 'तैलाद्रक्षेज्जलाद्रक्षेद्रक्षेच्छिथिलबन्धनात् । मूर्खहस्ते न दातव्यमेवं वदति पुस्तकम्', from: b('पोथियों के अंत में लिखा जाने वाला श्लोक', 'A verse scribes wrote at the end of manuscripts'), means: b('पुस्तक कहती है: मुझे तेल से, जल से और ढीले बंधन से बचाना, और मूर्ख के हाथ में मत देना।', 'So says the book: keep me from oil, from water and from loose binding, and never put me in a fool’s hands.') },
    held: b('लिखना तप था, और पोथी सरस्वती का रूप।', 'Copying was an austerity, and the book a form of Saraswati.'),
    proof: b('सर्वेक्षण के अंक 22 नवंबर 2026 के हैं, संग्रह के 18 दिसंबर 2026 के।', 'The survey figure is of 22 November 2026, the repository figures of 18 December 2026.'),
    sources: [{ name: b('पत्र सूचना कार्यालय, 2026 की समीक्षा', 'Press Information Bureau, review of 2026'), url: 'https://www.pib.gov.in/PressNoteDetails.aspx?NoteId=161175&ModuleId=3&reg=3&lang=1' }, { name: b('स्वराज्य, राज्यसभा में उत्तर, 24 दिसंबर 2026', 'Swarajya, reply in the Rajya Sabha, 24 December 2026'), url: 'https://swarajyamag.com/culture/gyan-bharatam-mission-over-1374-lakh-manuscripts-digitised-270-converted-into-machine-readable-text' }],
  },
];
/** Manuscripts: reported by the survey, scanned, and scanned with text that can be searched. Kept current by hand or by the weekly update. */
export const LEAVES = { found: 12600000, scanned: 1374000, readable: 270 };
