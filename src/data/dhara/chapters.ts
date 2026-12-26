// The twelve chapters of "सनातन धारा" in their order through one day. Each has two clocks:
// `held` is what the tradition says, `dated` what scholars have worked out. The two are never mixed.
import type { Both } from '../../lib/i18n';
import type { Air } from '../../lib/dhara/sound';
export const b = (hi: string, en: string): Both => ({ hi, en });
export interface Source { name: Both; url: string }
export interface Chapter { id: string; name: Both; line: Both; hour: 'night' | 'morning' | 'day' | 'gold' | 'dusk' | 'late'; air: Air; verse: { text: string; from: Both; means: Both }; held: Both; dated: Both; sources: Source[] }
const RV = (n: string) => b(`ऋग्वेद ${n}`, `Rigveda ${n}`);
const vedaweb: Source = { name: b('VedaWeb, कोलोन विश्वविद्यालय', 'VedaWeb, University of Cologne'), url: 'https://vedaweb.uni-koeln.de/' };
const heritage: Source = { name: b('वैदिक हेरिटेज पोर्टल, IGNCA', 'Vedic Heritage Portal, IGNCA'), url: 'https://vedicheritage.gov.in/' };
const unesco = (n: number, hi: string, en: string): Source => ({ name: b(`UNESCO, ${hi}`, `UNESCO, ${en}`), url: `https://whc.unesco.org/en/list/${n}/` });
const wiki = (page: string, hi: string, en: string): Source => ({ name: b(`Wikipedia, ${hi}`, `Wikipedia, ${en}`), url: `https://en.wikipedia.org/wiki/${page}` });

export const CHAPTERS: Chapter[] = [
  {
    id: 'kaal', hour: 'night', air: 'night', name: b('कालचक्र', 'The Wheel of Time'), line: b('समय यहाँ रेखा नहीं, चक्र है', 'Here time is a wheel, not a line'),
    verse: { text: 'द्वाद॑शारं न॒हि तज्जरा॑य॒ वर्व॑र्ति च॒क्रं परि॒ द्यामृ॒तस्य॑', from: RV('1.164.11'), means: b('बारह अरों वाला ऋत का चक्र आकाश में घूमता रहता है और कभी जीर्ण नहीं होता।', 'The wheel of cosmic order, with its twelve spokes, turns round the sky and never wears out.') },
    held: b('यह श्वेतवाराह कल्प का सातवाँ मन्वंतर और उसका अट्ठाईसवाँ कलियुग है।', 'This is the seventh Manvantara of the Shvetavaraha Kalpa, and its twenty-eighth Kali Yuga.'),
    dated: b('काल की ये इकाइयाँ विष्णु पुराण 1.3 से हैं, जो पहली सहस्राब्दी ईस्वी में इस रूप में आया।', 'These units are from Vishnu Purana 1.3, which took this form in the first millennium CE.'),
    sources: [{ name: b('विष्णु पुराण, Digital Corpus of Sanskrit', 'Vishnu Purana, Digital Corpus of Sanskrit'), url: 'http://www.sanskrit-linguistics.org/dcs/' }, wiki('Hindu_units_of_time', 'काल की इकाइयाँ', 'Hindu units of time'), { name: b('Jean Meeus, Astronomical Algorithms', 'Jean Meeus, Astronomical Algorithms'), url: 'https://en.wikipedia.org/wiki/Astronomical_Algorithms' }],
  },
  {
    id: 'rig', hour: 'night', air: 'birds', name: b('ऋग्वेद का संसार', 'The World of the Rigveda'), line: b('प्रत्येक ईंट एक सूक्त है, जितनी ऋचाएँ उतनी लंबी', 'Every brick is a hymn, as long as its count of verses'),
    verse: { text: 'इ॒दं श्रेष्ठं॒ ज्योति॑षां॒ ज्योति॒रागा॑त्', from: RV('1.113.1'), means: b('सब ज्योतियों में श्रेष्ठ यह ज्योति आ गई। (उषा के लिए)', 'This light, the best of all lights, has come. (To the Dawn)') },
    held: b('वेद अपौरुषेय हैं: ऋषियों ने मंत्र रचे नहीं, देखे।', 'The Vedas have no author: the seers did not compose the mantras, they saw them.'),
    dated: b('अधिकतर विद्वान इसे 1500 से 1000 ईसा पूर्व के बीच रखते हैं।', 'Most scholars place it between about 1500 and 1000 BCE.'),
    sources: [{ name: b('अनुक्रमणी: Mahesh और Bhattacharya, 2023', 'Anukramani: Mahesh and Bhattacharya, 2023'), url: 'https://aclanthology.org/2023.wsc-csdh.6/' }, vedaweb],
  },
  {
    id: 'shruti', hour: 'morning', air: 'fire', name: b('श्रुति', 'What Was Heard'), line: b('बिना लिखे, केवल कंठ से कंठ तक', 'Never written, only passed from voice to voice'),
    verse: { text: 'सक्तु॑मिव॒ तित॑उना पु॒नन्तो॒ यत्र॒ धीरा॒ मन॑सा॒ वाच॒मक्र॑त', from: RV('10.71.2'), means: b('जैसे छलनी से सत्तू छाना जाता है, वैसे ही धीर जनों ने मन से छानकर वाणी बनाई।', 'Where the wise shaped speech in their minds, sifting it as flour is sifted through a sieve.') },
    held: b('पतंजलि ने 1,131 शाखाएँ गिनीं: ऋग्वेद की 21, यजुर्वेद की 101, सामवेद की 1,000, अथर्ववेद की 9।', 'Patanjali counted 1,131 branches: 21 of the Rigveda, 101 of the Yajurveda, 1,000 of the Samaveda, 9 of the Atharvaveda.'),
    dated: b('UNESCO के अनुसार आज 13 शाखाओं का पाठ जीवित है।', 'By UNESCO’s count, 13 branches are still recited today.'),
    sources: [{ name: b('UNESCO, वैदिक पाठ की परंपरा', 'UNESCO, Tradition of Vedic chanting'), url: 'https://ich.unesco.org/en/RL/tradition-of-vedic-chanting-00062' }, { name: b('पतंजलि, महाभाष्य, पस्पशाह्निक', 'Patanjali, Mahabhashya, Paspashahnika'), url: 'https://vishvasa.github.io/vedAH/meta/shAkhA' }, heritage],
  },
  {
    id: 'vriksha', hour: 'morning', air: 'wind', name: b('ज्ञान-वृक्ष', 'The Tree of Knowledge'), line: b('मूल ऊपर, शाखाएँ नीचे', 'Roots above, branches below'),
    verse: { text: 'ऊर्ध्वमूलोऽवाक्शाख एषोऽश्वत्थः सनातनः', from: b('कठोपनिषद् 2.3.1', 'Katha Upanishad 2.3.1'), means: b('यह सनातन अश्वत्थ है, जिसका मूल ऊपर है और शाखाएँ नीचे।', 'This is the eternal fig tree, its root above and its branches below.') },
    held: b('सारा ज्ञान वेद से निकला और उसी में लौटता है।', 'All knowledge grew out of the Veda and returns to it.'),
    dated: b('प्राचीन उपनिषद 700 से 300 ईसा पूर्व के माने जाते हैं, दर्शनों के सूत्र उनके पश्चात के।', 'The older Upanishads are dated to about 700–300 BCE, the sutras of the philosophies after them.'),
    sources: [wiki('Vedanga', 'वेदांग', 'Vedanga'), wiki('Upanishads', 'उपनिषद', 'Upanishads'), wiki('Hindu_philosophy', 'दर्शन', 'Hindu philosophy'), heritage],
  },
  {
    id: 'ganit', hour: 'day', air: 'still', name: b('शून्य से अनंत', 'From Zero to Infinity'), line: b('छह विचार जिनसे संसार आज भी गिनता है', 'Six ideas the world still counts with'),
    verse: { text: 'इमा मे अग्न इष्टका धेनवः सन्त्वेका च दश च दश च शतं च शतं च सहस्रं च', from: b('यजुर्वेद 17.2', 'Yajurveda 17.2'), means: b('हे अग्नि, ये ईंटें मेरे लिए दुधारू गायें हों: एक और दस, दस और सौ, सौ और सहस्र… यह गिनती परार्ध तक जाती है, जिसमें 1 के आगे 12 शून्य हैं।', 'O Agni, may these bricks be my milk-giving cows: one and ten, ten and a hundred, a hundred and a thousand… The count goes on to a parardha, 1 with twelve zeros.') },
    held: b('वेदांग ज्योतिष का कथन है: जैसे मोर की शिखा, वैसे ही सब वेदांगों के शीर्ष पर गणित।', 'The Vedanga Jyotisha says: as the crest sits on the peacock, so mathematics sits at the head of all the Vedangas.'),
    dated: b('वेदी की ईंटें नापने के नियम, शुल्बसूत्र, लगभग 800 से 200 ईसा पूर्व के हैं। माधव चौदहवीं शताब्दी के हैं।', 'The Shulba Sutras, rules for measuring the bricks of an altar, date from about 800–200 BCE; Madhava lived in the fourteenth century.'),
    sources: [wiki('Baudhayana_sutras', 'बौधायन सूत्र', 'Baudhayana sutras'), wiki('Vedanga_Jyotisha', 'वेदांग ज्योतिष', 'Vedanga Jyotisha'), wiki('Pingala', 'पिंगल', 'Pingala'), wiki('Shiva_Sutras', 'माहेश्वर सूत्र', 'Shiva Sutras'), wiki('Aryabhatiya', 'आर्यभटीय', 'Aryabhatiya'), wiki('Brahmagupta', 'ब्रह्मगुप्त', 'Brahmagupta'), wiki('Madhava_of_Sangamagrama', 'संगमग्राम के माधव', 'Madhava of Sangamagrama')],
  },
  {
    id: 'sanskar', hour: 'day', air: 'wind', name: b('सोलह संस्कार', 'Sixteen Rites of a Life'), line: b('एक मनुष्य का पथ, गर्भ से अग्नि तक', 'One human path, from the womb to the fire'),
    verse: { text: 'मातृदेवो भव । पितृदेवो भव । आचार्यदेवो भव । अतिथिदेवो भव', from: b('तैत्तिरीय उपनिषद् 1.11.2', 'Taittiriya Upanishad 1.11.2'), means: b('माता, पिता, आचार्य और अतिथि को देवता मानो। (विद्या पूरी होने पर गुरु की विदाई)', 'Let your mother, your father, your teacher and your guest be gods to you. (The teacher’s farewell when studies end)') },
    held: b('संस्कार मनुष्य को गढ़ते हैं। गौतम धर्मसूत्र (1.8) चालीस गिनता है, लोक में सोलह चलते हैं।', 'The rites shape a person. The Gautama Dharmasutra (1.8) counts forty; custom keeps sixteen.'),
    dated: b('यह सूची दयानंद सरस्वती की संस्कारविधि (1877) की है, समय पारस्कर गृह्यसूत्र के।', 'This list is from Dayananda Saraswati’s Sanskar Vidhi (1877), the timings from the Paraskara Grihyasutra.'),
    sources: [{ name: b('पारस्कर गृह्यसूत्र, Digital Corpus of Sanskrit', 'Paraskara Grihyasutra, Digital Corpus of Sanskrit'), url: 'http://www.sanskrit-linguistics.org/dcs/' }, wiki('Samskara_(rite_of_passage)', 'संस्कार', 'Samskara')],
  },
  {
    id: 'ritu', hour: 'gold', air: 'wind', name: b('ऋतु और पर्व', 'Seasons and Festivals'), line: b('सूर्य एक, उत्सव के नाम अनेक', 'One sun, and many names for its feasts'),
    verse: { text: 'मधुश्च माधवश्च वासन्तिकावृतू', from: b('यजुर्वेद 13.25', 'Yajurveda 13.25'), means: b('मधु और माधव, ये वसंत ऋतु के दो मास हैं।', 'Madhu and Madhava are the two months of spring.') },
    held: b('वेद में मासों के नाम ऋतु से हैं: मधु, माधव, शुक्र, शुचि…', 'The Veda names the months after the seasons: Madhu, Madhava, Shukra, Shuchi…'),
    dated: b('चैत्र, वैशाख आदि नाम उन नक्षत्रों से हैं जिनके पास पूर्णिमा का चंद्र दिखता है।', 'Chaitra, Vaishakha and the rest are named after the stars near which the full moon stands.'),
    sources: [wiki('Hindu_calendar', 'पंचांग', 'Hindu calendar'), wiki('Makar_Sankranti', 'मकर संक्रांति', 'Makar Sankranti'), wiki('List_of_Hindu_festivals', 'पर्वों की सूची', 'List of Hindu festivals')],
  },
  {
    id: 'mandir', hour: 'gold', air: 'temple', name: b('मंदिर की देह', 'The Body of the Temple'), line: b('चरण से कलश तक, एक ही शरीर', 'From foot to finial, a single body'),
    verse: { text: 'देहो देवालयः प्रोक्तः स जीवः केवलः शिवः', from: b('स्कंद उपनिषद् 10', 'Skanda Upanishad 10'), means: b('देह को ही देवालय कहा गया है, और उसमें बसा जीव शिव ही है।', 'The body itself is called the temple, and the life within it is Shiva alone.') },
    held: b('मंदिर वास्तुपुरुष है: भवन नहीं, लेटा और फिर खड़ा हुआ एक पुरुष।', 'The temple is the Vastu Purusha: not a building but a being, first laid down and then standing.'),
    dated: b('पत्थर के मंदिर गुप्तकाल, पाँचवीं शताब्दी, से मिलते हैं।', 'Temples of stone are known from the Gupta age, the fifth century, onward.'),
    sources: [unesco(240, 'खजुराहो', 'Khajuraho'), unesco(250, 'चोल मंदिर', 'Great Living Chola Temples'), unesco(1670, 'होयसल मंदिर', 'Hoysala temples'), wiki('Hindu_temple_architecture', 'मंदिर वास्तुकला', 'Hindu temple architecture')],
  },
  {
    id: 'tirth', hour: 'dusk', air: 'river', name: b('तीर्थों का मानचित्र', 'The Map of Crossings'), line: b('तीर्थ का मूल अर्थ है घाट, पार उतरने का स्थान', 'Tirtha first meant a ford, a place to cross over'),
    verse: { text: 'इ॒मं मे॑ गङ्गे यमुने सरस्वति॒ शुतु॑द्रि॒ स्तोमं॑ सचता॒ परु॒ष्ण्या', from: RV('10.75.5'), means: b('हे गंगा, यमुना, सरस्वती, शुतुद्रि और परुष्णी, मेरी यह स्तुति सुनो।', 'Ganga, Yamuna, Sarasvati, Shutudri and Parushni, attend to this praise of mine.') },
    held: b('चार कोनों के चार धाम सारे देश को एक तीर्थ बनाते हैं।', 'Four abodes at the four corners make the whole land one place of pilgrimage.'),
    dated: b('नदी सूक्त नदियों को पूर्व से पश्चिम के क्रम में गिनता है। बिंदुओं की रेखा घग्गर-हकरा का सूखा पाट है, जिसे अनेक विद्वान सरस्वती मानते हैं।', 'The hymn lists the rivers in order from east to west. The dotted line is the dry bed of the Ghaggar-Hakra, which many scholars take to be the Sarasvati.'),
    sources: [vedaweb, wiki('Jyotirlinga', 'ज्योतिर्लिंग', 'Jyotirlinga'), wiki('Kumbh_Mela', 'कुंभ मेला', 'Kumbh Mela'), { name: b('ThePrint, सिंहस्थ 2027', 'ThePrint, Simhastha 2027'), url: 'https://theprint.in/india/simhastha-kumbh-mela-to-begin-in-nashik-trimbakeshwar-on-oct-31-next-year/2643959' }, { name: b('Natural Earth, मानचित्र', 'Natural Earth, maps'), url: 'https://www.naturalearthdata.com/' }],
  },
  {
    id: 'bhakti', hour: 'dusk', air: 'evening', name: b('भक्ति की यात्रा', 'The Journey of Devotion'), line: b('एक ही धारा, प्रत्येक भाषा में', 'One stream, in every tongue'),
    verse: { text: 'असतो मा सद्गमय । तमसो मा ज्योतिर्गमय', from: b('बृहदारण्यक उपनिषद् 1.3.28', 'Brihadaranyaka Upanishad 1.3.28'), means: b('मुझे असत्य से सत्य की ओर, अंधकार से प्रकाश की ओर ले चलो।', 'Lead me from the unreal to the real, from darkness to light.') },
    held: b('कहा गया है: भक्ति द्रविड़ देश में जन्मी, कर्नाटक में बढ़ी और वृंदावन में फिर युवा हुई। (भागवत माहात्म्य)', 'It is said that devotion was born in the Dravida country, grew up in Karnataka and became young again in Vrindavan. (Bhagavata Mahatmya)'),
    dated: b('बुद्ध, महावीर, संगम और सिख धाराएँ अपनी हैं, इसलिए उनके रंग अलग हैं। प्राचीन तिथियाँ अनुमानित हैं।', 'The Buddhist, Jain, Sangam and Sikh streams are their own, so each has its own colour. The early dates are approximate.'),
    sources: [wiki('Bhakti_movement', 'भक्ति आंदोलन', 'Bhakti movement'), wiki('Purananuru', 'पुरनानूरु', 'Purananuru'), wiki('Lalleshwari', 'लल्लेश्वरी', 'Lalleshwari')],
  },
  {
    id: 'paar', hour: 'late', air: 'sea', name: b('भारत के पार भारत', 'Bharat Beyond Bharat'), line: b('समुद्र के उस पार वही कथाएँ, वही देवता', 'Across the sea, the same stories and the same gods'),
    verse: { text: 'यद॑श्विना ऊ॒हथु॑र्भु॒ज्युमस्तं॑ श॒तारि॑त्रां॒ नाव॑मातस्थि॒वांस॑म्', from: RV('1.116.5'), means: b('हे अश्विनी, तुम भुज्यु को सौ डाँड़ों वाली नाव में बिठाकर घर ले आए।', 'Ashvins, you brought Bhujyu home, seated in a ship of a hundred oars.') },
    held: b('रामायण और महाभारत नाविकों, व्यापारियों और भिक्षुओं के साथ गए और वहीं के हो गए।', 'The Ramayana and Mahabharata travelled with sailors, traders and monks, and made new homes.'),
    dated: b('वैदिक देवताओं के नामों का सबसे पुराना लिखित साक्ष्य तुर्की से है: लगभग 1380 ईसा पूर्व की एक संधि।', 'The oldest written record of the Vedic gods’ names is from Turkey: a treaty of about 1380 BCE.'),
    sources: [unesco(668, 'अंगकोर', 'Angkor'), unesco(642, 'प्रम्बानन', 'Prambanan'), unesco(592, 'बोरोबुदुर', 'Borobudur'), unesco(949, 'मी सन', 'My Son'), unesco(576, 'अयुत्थया', 'Ayutthaya'), unesco(121, 'काठमांडू घाटी', 'Kathmandu Valley'), wiki('Indo-Aryan_superstrate_in_Mitanni', 'मितन्नी', 'Mitanni'), wiki('Sanskrit_inscriptions_in_the_Malay_world', 'कुताई के यूप', 'Kutai yupas'), wiki('Benzaiten', 'बेंज़ाइतेन', 'Benzaiten')],
  },
  {
    id: 'lipi', hour: 'late', air: 'night', name: b('पांडुलिपि', 'The Waiting Leaves'), line: b('करोड़ों पोथियाँ, पढ़े जाने की प्रतीक्षा में', 'Crores of manuscripts, waiting to be read'),
    verse: { text: 'तैलाद्रक्षेज्जलाद्रक्षेद्रक्षेच्छिथिलबन्धनात् । मूर्खहस्ते न दातव्यमेवं वदति पुस्तकम्', from: b('पोथियों के अंत में लिखा जाने वाला श्लोक', 'A verse scribes wrote at the end of manuscripts'), means: b('पुस्तक कहती है: मुझे तेल से, जल से और ढीले बंधन से बचाना, और मूर्ख के हाथ में मत देना।', 'So says the book: keep me from oil, from water and from loose binding, and never put me in a fool’s hands.') },
    held: b('लिखना तप था, और पोथी सरस्वती का रूप।', 'Copying was an austerity, and the book a form of Saraswati.'),
    dated: b('सर्वेक्षण के अंक 22 नवंबर 2026 के हैं, संग्रह के 18 दिसंबर 2026 के।', 'The survey figure is of 22 November 2026, the repository figures of 18 December 2026.'),
    sources: [{ name: b('पत्र सूचना कार्यालय, 2026 की समीक्षा', 'Press Information Bureau, review of 2026'), url: 'https://www.pib.gov.in/PressNoteDetails.aspx?NoteId=161175&ModuleId=3&reg=3&lang=1' }, { name: b('स्वराज्य, राज्यसभा में उत्तर, 24 दिसंबर 2026', 'Swarajya, reply in the Rajya Sabha, 24 December 2026'), url: 'https://swarajyamag.com/culture/gyan-bharatam-mission-over-1374-lakh-manuscripts-digitised-270-converted-into-machine-readable-text' }],
  },
];
/** Manuscripts: reported by the survey, scanned, and scanned with text that can be searched. Kept current by hand or by the weekly update. */
export const LEAVES = { found: 12600000, scanned: 1374000, readable: 270 };
