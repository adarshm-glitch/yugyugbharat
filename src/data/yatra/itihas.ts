// "रामायण और महाभारत". The route and the armies follow the texts; the places are those that tradition shows today.
import { b, dcs, src, type Chapter } from '../prachin/chapter';
import type { Event, Stop } from '../../lib/yatra/kit';
const iitk = src('आईआईटी कानपुर: वाल्मीकि रामायण', 'IIT Kanpur: Valmiki Ramayana', 'https://www.valmiki.iitk.ac.in/');
const gita = src('आईआईटी कानपुर: गीता', 'IIT Kanpur: Gita Supersite', 'https://www.gitasupersite.iitk.ac.in/');
const bori = src('भांडारकर संस्थान: महाभारत का आलोचनात्मक पाठ', 'Bhandarkar Institute: the critical edition of the Mahabharata', 'https://bori.ac.in/');
export const CHAPTERS: Chapter[] = [
  { id: 'van-path', ground: 'patta', name: b('राम का पथ', 'The path of Rama'), line: b('अयोध्या से लंका और फिर घर: साथ-साथ चलिए', 'From Ayodhya to Lanka and home again: walk along'),
    verse: { text: 'रामो विग्रहवान् धर्मः साधुः सत्यपराक्रमः', means: b('राम देह धारण किया हुआ धर्म हैं: साधु, और सत्य ही जिनका पराक्रम है।', 'Rama is dharma in bodily form: good, and brave in truth.'), from: b('रामायण, अरण्यकांड 35 (मारीच के वचन)', 'Ramayana, Aranya Kanda 35 (the words of Maricha)') },
    held: b('चौदह वर्ष का वनवास। उसमें से दस वर्ष दंडकारण्य के आश्रमों में बीते (अरण्यकांड 10)। रामायण इतिहास है: "ऐसा ही हुआ था"।', 'Fourteen years of exile, ten of them among the ashrams of the Dandaka forest (Aranya Kanda 10). The Ramayana is Itihasa: "so indeed it was".'),
    proof: b('रामायण प्रयाग को गंगा और यमुना के संगम पर और चित्रकूट को वहाँ से दस कोस दूर बताती है (अयोध्याकांड 48)। दंडकारण्य और लंका के ठीक स्थान पर परंपराएँ भिन्न हैं।', 'The Ramayana places Prayag where the Ganga and Yamuna meet, and Chitrakoot ten kos beyond (Ayodhya Kanda 48). Traditions differ on the exact sites of Dandaka and Lanka.'),
    sources: [dcs('रामायण का पाठ', 'Text of the Ramayana'), iitk] },
  { id: 'kand', ground: 'haldi', name: b('सात कांड', 'Seven books'), line: b('चक्र का जो भाग जितना बड़ा, वह कांड उतना लंबा', 'The larger the part of the ring, the longer the book'),
    verse: { text: 'यावत् स्थास्यन्ति गिरयः सरितश्च महीतले । तावद्रामायणकथा लोकेषु प्रचरिष्यति', means: b('जब तक धरती पर पर्वत और नदियाँ रहेंगी, तब तक रामायण की कथा लोकों में चलती रहेगी।', 'As long as mountains and rivers stand on the earth, the story of the Ramayana will travel among the peoples.'), from: b('रामायण, बालकांड 2', 'Ramayana, Bala Kanda 2') },
    held: b('महर्षि वाल्मीकि आदिकवि हैं और रामायण आदिकाव्य। परंपरा इसमें 24,000 श्लोक गिनती है।', 'Maharshi Valmiki is the first poet, and the Ramayana the first poem. Tradition counts 24,000 verses in it.'),
    proof: b('सर्गों की गिनती बड़ौदा के आलोचनात्मक संस्करण से है: कुल 606। प्रचलित संस्करणों में लगभग 645 सर्ग हैं।', 'The count of sargas follows the critical edition of Baroda: 606 in all. The popular editions have about 645.'),
    sources: [dcs('रामायण का पाठ और सर्ग', 'Text and sargas of the Ramayana'), iitk] },
  { id: 'kurukshetra', ground: 'kumkum', name: b('कुरुक्षेत्र में कौन', 'Who came to Kurukshetra'), line: b('गांधार से कामरूप तक सारा भारत वहाँ खड़ा था', 'From Gandhara to Kamarupa, all of Bharat stood there'),
    verse: { text: 'यतो धर्मस्ततो जयः', means: b('जिधर धर्म है, उधर ही जय है।', 'Where dharma is, there is victory.'), from: b('महाभारत, उद्योग पर्व 39', 'Mahabharata, Udyoga Parva 39') },
    held: b('अठारह अक्षौहिणी सेनाएँ, अठारह दिन। पांडवों की ओर सात, कौरवों की ओर ग्यारह।', 'Eighteen akshauhinis, eighteen days. Seven stood with the Pandavas, eleven with the Kauravas.'),
    proof: b('कौन राजा किस ओर गया, इसकी सूची उद्योग पर्व के 19वें अध्याय में है। परंपरा युद्ध को 3102 ईसा पूर्व के कलियुग-आरंभ से ठीक पहले रखती है।', 'The list of who went to which side is in chapter 19 of the Udyoga Parva. Tradition places the war just before the Kali age began in 3102 BCE.'),
    sources: [dcs('महाभारत का पाठ', 'Text of the Mahabharata'), bori] },
  { id: 'gita', ground: 'neel', name: b('गीता: अठारह अध्याय', 'The Gita: eighteen chapters'), line: b('दो सेनाओं के बीच कहे गए सात सौ श्लोक', 'Seven hundred verses, spoken between two armies'),
    verse: { text: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन', means: b('तुम्हारा अधिकार कर्म में है, उसके फलों में कभी नहीं।', 'Your right is to the work alone, never to its fruits.'), from: b('गीता 2.47', 'Gita 2.47') },
    held: b('गीता उपनिषदों का सार है। शंकर, रामानुज और मध्व, तीनों आचार्यों ने इस पर भाष्य लिखा।', 'The Gita is the essence of the Upanishads. Shankara, Ramanuja and Madhva each wrote a commentary on it.'),
    proof: b('चक्र के भाग श्लोकों की संख्या के अनुसार हैं: सबसे लंबा अठारहवाँ अध्याय, 78 श्लोक। कुछ प्रतियों में तेरहवें का एक श्लोक अधिक है, तब योग 701 होता है।', 'The parts of the ring follow the number of verses: the eighteenth is longest, with 78. Some copies have one more verse in the thirteenth, which makes 701.'),
    sources: [gita, dcs('गीता का पाठ', 'Text of the Gita')] },
  { id: 'jaya', ground: 'shila', name: b('कथा जो बढ़ती गई', 'The story that grew'), line: b('24,000 श्लोकों की संहिता से शतसाहस्री तक', 'From a book of 24,000 verses to one of a hundred thousand'),
    verse: { text: 'यदिहास्ति तदन्यत्र यन्नेहास्ति न तत्क्वचित्', means: b('जो यहाँ है वह कहीं और भी मिल सकता है; जो यहाँ नहीं है, वह कहीं नहीं है।', 'What is here may be found elsewhere; what is not here is nowhere.'), from: b('महाभारत, आदि पर्व 56', 'Mahabharata, Adi Parva 56') },
    held: b('वेदव्यास ने कहा और गणेश जी ने लिखा। व्यास के शिष्य वैशंपायन ने इसे जनमेजय को सुनाया, और उग्रश्रवा सूत ने नैमिषारण्य के ऋषियों को।', 'Vedavyasa spoke and Ganesha wrote. His disciple Vaishampayana told it to Janamejaya, and Ugrashrava the Suta to the sages of Naimisha forest.'),
    proof: b('आदि पर्व स्वयं बताता है कि उपाख्यानों के बिना भारत-संहिता 24,000 श्लोकों की थी, और उनके साथ एक लाख की। पुणे के विद्वानों ने 1,259 हस्तलिपियाँ मिलाकर 1919 से 1966 तक इसका पाठ निश्चित किया।', 'The Adi Parva itself says that the Bharata had 24,000 verses without its side stories, and a hundred thousand with them. Scholars in Pune compared 1,259 manuscripts between 1919 and 1966 to settle its text.'),
    sources: [dcs('महाभारत, आदि पर्व 1', 'Mahabharata, Adi Parva 1'), bori] },
];
export const PATH: Stop[] = [
  { at: [82.2, 26.8], name: b('अयोध्या', 'Ayodhya'), when: b('आरंभ', 'The start'), what: b('पिता का वचन रखने के लिए राम वल्कल पहनकर निकले। सीता और लक्ष्मण साथ चले।', 'To keep his father’s word Rama leaves in clothes of bark. Sita and Lakshmana go with him.') },
  { at: [81.65, 25.59], name: b('शृंगवेरपुर', 'Shringaverapura'), what: b('निषादराज गुह ने मित्र का स्वागत किया और गंगा पार कराई।', 'Guha, king of the Nishadas, welcomed his friend and took them across the Ganga.') },
  { at: [81.88, 25.43], name: b('प्रयाग', 'Prayag'), what: b('गंगा-यमुना के संगम पर भरद्वाज मुनि का आश्रम। उन्होंने चित्रकूट का मार्ग बताया।', 'The ashram of the sage Bharadvaja where the Ganga meets the Yamuna. He showed the way to Chitrakoot.') },
  { at: [80.87, 25.18], name: b('चित्रकूट', 'Chitrakoot'), what: b('यहीं भरत लौटने की विनती लेकर आए, और राम की पादुकाएँ सिर पर रखकर लौटे।', 'Here Bharata came to beg him to return, and went back carrying Rama’s sandals on his head.') },
  { at: [81.7, 19.4], name: b('दंडकारण्य', 'Dandaka forest'), when: b('दस वर्ष', 'Ten years'), what: b('मुनियों के आश्रमों में वास। शरभंग, सुतीक्ष्ण और अगस्त्य से भेंट।', 'Life among the ashrams, and meetings with Sharabhanga, Sutikshna and Agastya.') },
  { at: [73.79, 20.01], name: b('पंचवटी', 'Panchavati'), what: b('गोदावरी के तट पर कुटी। यहीं से रावण सीता को हर ले गया, और जटायु ने प्राण दिए।', 'A hut on the Godavari. From here Ravana carried Sita away, and Jatayu gave his life.') },
  { at: [76.46, 15.33], name: b('पंपा और किष्किंधा', 'Pampa and Kishkindha'), what: b('शबरी के आश्रम के पश्चात हनुमान और सुग्रीव मिले। परंपरा इसे तुंगभद्रा के तट पर हंपी के पास मानती है।', 'After Shabari’s ashram Rama met Hanuman and Sugriva. Tradition places it by the Tungabhadra, near Hampi.') },
  { at: [79.31, 9.28], name: b('सेतु', 'The bridge'), what: b('समुद्र पर नल और वानर सेना ने सेतु बाँधा। रामेश्वरम में शिव की पूजा की परंपरा है।', 'Nala and the army of vanaras bridged the sea. Tradition holds that Rama worshipped Shiva at Rameswaram.') },
  { at: [80.7, 7.2], name: b('लंका', 'Lanka'), what: b('रावण का अंत। राज्य विभीषण को सौंपा: जीती हुई भूमि अपने पास नहीं रखी।', 'The end of Ravana. The kingdom was given to Vibhishana: Rama did not keep the land he had won.') },
  { at: [82.2, 26.8], name: b('फिर अयोध्या', 'Ayodhya again'), when: b('चौदह वर्ष पश्चात', 'Fourteen years later'), what: b('पुष्पक से अयोध्या आगमन और राज्याभिषेक। वही लौटना आज की दीपावली है।', 'Home on the Pushpaka, and the crown. That homecoming is our Deepavali.') },
];
/** Sargas of each book in the critical edition. */
export const BOOKS = [
  { n: 76, name: b('बालकांड', 'Bala'), what: b('जन्म, विश्वामित्र का यज्ञ, और जनकपुर में शिव-धनुष।', 'Birth, the sacrifice of Vishvamitra, and the bow of Shiva at Janakpur.') },
  { n: 111, name: b('अयोध्याकांड', 'Ayodhya'), what: b('वनवास, दशरथ का शोक और भरत का त्याग।', 'Exile, the grief of Dasharatha, and what Bharata gave up.') },
  { n: 71, name: b('अरण्यकांड', 'Aranya'), what: b('वन के ऋषि, शूर्पणखा, स्वर्णमृग और सीता-हरण।', 'The sages of the forest, Shurpanakha, the golden deer, and Sita taken away.') },
  { n: 66, name: b('किष्किंधाकांड', 'Kishkindha'), what: b('सुग्रीव से मित्रता, बालि का अंत और सीता की खोज।', 'Friendship with Sugriva, the end of Vali, and the search for Sita.') },
  { n: 66, name: b('सुंदरकांड', 'Sundara'), what: b('हनुमान समुद्र लाँघकर लंका पहुँचे और सीता को राम की मुद्रिका दी।', 'Hanuman leaps across the sea to Lanka and gives Sita the ring of Rama.') },
  { n: 116, name: b('युद्धकांड', 'Yuddha'), what: b('सेतु, महायुद्ध और राज्याभिषेक। सबसे लंबा कांड।', 'The bridge, the great war and the coronation. The longest book.') },
  { n: 100, name: b('उत्तरकांड', 'Uttara'), what: b('रामराज्य, और वाल्मीकि के आश्रम में लव-कुश, जो यही कथा गाते हैं।', 'The reign of Rama, and Lava and Kusha at Valmiki’s ashram, who sing this very story.') },
];
export const SIDES = { a: b('पांडवों की ओर', 'With the Pandavas'), b: b('कौरवों की ओर', 'With the Kauravas'), c: b('दोनों ओर', 'On both sides') };
/** `from` is only the order in which they are shown. */
export const REALMS: Event[] = [
  { at: [77.95, 29.17], from: 1, kind: 'b', name: b('हस्तिनापुर', 'Hastinapura'), what: b('कुरु वंश की राजधानी। भीष्म पहले दस दिन कौरव सेना के सेनापति रहे।', 'Capital of the Kurus. Bhishma led the Kaurava army for the first ten days.') },
  { at: [77.24, 28.61], from: 2, kind: 'a', name: b('इंद्रप्रस्थ', 'Indraprastha'), what: b('युधिष्ठिर की राजधानी। परंपरा इसे आज की दिल्ली में मानती है।', 'The capital of Yudhishthira. Tradition places it in today’s Delhi.') },
  { at: [79.28, 27.62], from: 3, kind: 'a', name: b('पांचाल', 'Panchala'), what: b('राजा द्रुपद की भूमि। उनका पुत्र धृष्टद्युम्न पांडवों का सेनापति था।', 'The land of King Drupada. His son Dhrishtadyumna commanded the Pandavas.') },
  { at: [76.18, 27.42], from: 4, kind: 'a', name: b('मत्स्य', 'Matsya'), what: b('राजा विराट का देश, जहाँ पांडव एक वर्ष छिपकर रहे।', 'The country of King Virata, where the Pandavas hid for a year.') },
  { at: [80.36, 24.5], from: 5, kind: 'a', name: b('चेदि', 'Chedi'), what: b('शिशुपाल का पुत्र धृष्टकेतु एक अक्षौहिणी लेकर पांडवों की ओर आया।', 'Dhrishtaketu, son of Shishupala, brought one akshauhini to the Pandavas.') },
  { at: [85.42, 25.03], from: 6, kind: 'a', name: b('मगध', 'Magadha'), what: b('जरासंध के पुत्र ने पांडवों का साथ दिया।', 'The son of Jarasandha stood with the Pandavas.') },
  { at: [78.12, 9.92], from: 7, kind: 'a', name: b('पांड्य', 'Pandya'), what: b('दक्षिण सागर के तट से पांड्य राजा अनेक योद्धाओं के साथ आए।', 'From the shore of the southern sea the Pandya king came with many warriors.') },
  { at: [68.97, 22.24], from: 8, kind: 'c', name: b('द्वारका', 'Dwarka'), what: b('कृष्ण और सात्यकि पांडवों की ओर; कृतवर्मा और कृष्ण की नारायणी सेना कौरवों की ओर।', 'Krishna and Satyaki with the Pandavas; Kritavarma and Krishna’s own army with the Kauravas.') },
  { at: [74.4, 32.5], from: 9, kind: 'b', name: b('मद्र', 'Madra'), what: b('शल्य, नकुल-सहदेव के मामा, छल से कौरवों की ओर हो गए।', 'Shalya, uncle of Nakula and Sahadeva, was tricked into joining the Kauravas.') },
  { at: [71.6, 34.1], from: 10, kind: 'b', name: b('गांधार', 'Gandhara'), what: b('शकुनि और गांधारी का देश।', 'The country of Shakuni and Gandhari.') },
  { at: [68.4, 26.3], from: 11, kind: 'b', name: b('सिंधु-सौवीर', 'Sindhu-Sauvira'), what: b('राजा जयद्रथ, जिसने अभिमन्यु के पीछे चक्रव्यूह का मार्ग रोक दिया।', 'King Jayadratha, who closed the way into the wheel of battle behind Abhimanyu.') },
  { at: [75.78, 23.18], from: 12, kind: 'b', name: b('अवंति', 'Avanti'), what: b('विंद और अनुविंद, दो भाई, दो अक्षौहिणी के साथ।', 'Two brothers, Vinda and Anuvinda, with two akshauhinis.') },
  { at: [75.59, 22.18], from: 13, kind: 'b', name: b('माहिष्मती', 'Mahishmati'), what: b('नर्मदा के तट से राजा नील दक्षिण के योद्धा लेकर आए।', 'From the Narmada came King Nila with warriors of the south.') },
  { at: [86.95, 25.25], from: 14, kind: 'b', name: b('अंग', 'Anga'), what: b('कर्ण का राज्य, जो मित्रता में दुर्योधन ने दिया था।', 'The kingdom of Karna, given to him in friendship by Duryodhana.') },
  { at: [91.75, 26.18], from: 15, kind: 'b', name: b('प्राग्ज्योतिष', 'Pragjyotisha'), what: b('आज का असम। राजा भगदत्त अपने महान हाथी सुप्रतीक पर आए।', 'Today’s Assam. King Bhagadatta came on his great elephant Supratika.') },
  { at: [73.6, 30.9], from: 16, kind: 'c', name: b('केकय', 'Kekaya'), what: b('पाँच भाई कौरवों की ओर, और उन्हीं के कुल के राजकुमार पांडवों की ओर।', 'Five brothers with the Kauravas, and princes of the same house with the Pandavas.') },
];
export const TALKS = ([
  [47, 'अर्जुन विषाद', 'Arjuna’s grief', 'अपने ही लोगों को सामने देखकर अर्जुन धनुष रख देते हैं।', 'Seeing his own people before him, Arjuna lays down his bow.'],
  [72, 'सांख्य', 'Knowledge', 'आत्मा न जन्म लेती है, न मरती है। इसलिए कर्तव्य करो।', 'The self is never born and never dies. So do your duty.'],
  [43, 'कर्म', 'Action', 'कर्म के बिना कोई क्षण भर नहीं रह सकता। उसे यज्ञ बना दो।', 'No one can be without action for even a moment. Make it a sacrifice.'],
  [42, 'ज्ञान और संन्यास', 'Wisdom', 'जब-जब धर्म की हानि होती है, मैं आता हूँ।', 'Whenever dharma declines, I come.'],
  [29, 'कर्म-संन्यास', 'Renunciation', 'त्याग और कर्मयोग, दोनों एक ही स्थान पर ले जाते हैं।', 'Renunciation and selfless work lead to the same place.'],
  [47, 'ध्यान', 'Meditation', 'मन चंचल है, पर अभ्यास और वैराग्य से वश में आता है।', 'The mind is restless, but practice and detachment tame it.'],
  [30, 'ज्ञान-विज्ञान', 'Knowing', 'सब कुछ मुझमें पिरोया है, जैसे सूत्र में मणियाँ।', 'All is strung on me, like jewels on a thread.'],
  [28, 'अक्षर ब्रह्म', 'The imperishable', 'अंत समय में जो स्मरण होता है, जीव वही पाता है।', 'What one remembers at the end, that one reaches.'],
  [34, 'राजविद्या', 'The royal secret', 'पत्र, पुष्प, फल, जल: जो प्रेम से दे, मैं लेता हूँ।', 'A leaf, a flower, a fruit, water: what is given with love I accept.'],
  [42, 'विभूति', 'Glories', 'वृक्षों में पीपल, पर्वतों में हिमालय, नदियों में गंगा मैं हूँ।', 'Among trees I am the peepal, among mountains the Himalaya, among rivers the Ganga.'],
  [55, 'विश्वरूप', 'The cosmic form', 'अर्जुन एक ही देह में सारा जगत देखते हैं।', 'Arjuna sees the whole universe in one body.'],
  [20, 'भक्ति', 'Devotion', 'जो किसी से द्वेष नहीं करता और सबका मित्र है, वह मुझे प्रिय है।', 'One who hates no being and is a friend to all is dear to me.'],
  [34, 'क्षेत्र-क्षेत्रज्ञ', 'The field and its knower', 'यह शरीर क्षेत्र है, और इसे जानने वाला क्षेत्रज्ञ।', 'This body is the field, and the one who knows it is its knower.'],
  [27, 'तीन गुण', 'Three strands', 'सत्त्व, रज और तम: प्रकृति के तीन सूत्र हमें बाँधते हैं।', 'Sattva, rajas and tamas: three strands of nature bind us.'],
  [20, 'पुरुषोत्तम', 'The highest person', 'संसार उल्टा अश्वत्थ है: मूल ऊपर, शाखाएँ नीचे।', 'The world is an upturned ashvattha: root above, branches below.'],
  [24, 'दैवी और आसुरी', 'Divine and demonic', 'निर्भयता, सत्य, दया, क्षमा: ये दैवी संपदा हैं।', 'Fearlessness, truth, compassion, forgiveness: these are the divine wealth.'],
  [28, 'तीन श्रद्धाएँ', 'Three kinds of faith', 'मनुष्य वैसा ही है जैसी उसकी श्रद्धा है।', 'As a person’s faith is, so is the person.'],
  [78, 'मोक्ष', 'Freedom', 'सब समझाकर कृष्ण कहते हैं: अब जैसी इच्छा हो, वैसा करो।', 'Having explained it all, Krishna says: now do as you wish.'],
] as const).map(([n, hi, en, h, e]) => ({ n, name: b(hi, en), what: b(h, e) }));
export const GROWTH = [
  { r: 57, n: '24,000', name: b('भारत-संहिता', 'The Bharata'), what: b('व्यास की मूल रचना: कुरुवंश की कथा, बिना उपाख्यानों के (आदि पर्व 1)।', 'What Vyasa first composed: the story of the Kurus, without side stories (Adi Parva 1).') },
  { r: 116, n: '1,00,000', name: b('महाभारत', 'The Mahabharata'), what: b('नल-दमयंती, सावित्री, शकुंतला जैसे उपाख्यानों के साथ एक लाख श्लोक। भार में सब वेदों से भारी, इसलिए महाभारत।', 'With side stories such as Nala and Damayanti, Savitri and Shakuntala, a hundred thousand verses. It outweighed the Vedas, and so it is called the great Bharata.') },
  { r: 142, n: b('सारा एशिया', 'All of Asia'), name: b('देश-देश की भाषा में', 'In every tongue'), what: b('जावा में ग्यारहवीं शताब्दी का अर्जुनविवाह, तमिल में विल्लिपुत्तूर, कन्नड़ में पंप और हिंदी में सबल सिंह: प्रत्येक भाषा ने इसे अपना बनाया।', 'The Arjunawiwaha of Java in the eleventh century, Villiputhur in Tamil, Pampa in Kannada, Sabal Singh in Hindi: every language made it its own.') },
];
