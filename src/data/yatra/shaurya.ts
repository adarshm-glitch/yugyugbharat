// "शौर्य और पुनर्निर्माण", 738 to 1850: those who stood up, and what was built again.
import { b, src, WHY, wiki, type Chapter } from '../prachin/chapter';
import type { Event, Spot } from '../../lib/yatra/kit';
const forts = src('यूनेस्को: मराठा सैन्य भूदृश्य', 'UNESCO: Maratha Military Landscapes of India', 'https://whc.unesco.org/en/list/1739');
export const CHAPTERS: Chapter[] = [
  { id: 'veer-bhumi', ground: 'kumkum', name: b('वीरों की भूमि', 'A land of the brave'), line: b('ग्यारह सौ वर्ष, और प्रत्येक दिशा में कोई खड़ा था', 'Eleven hundred years, and in every quarter someone stood'), marks: WHY,
    verse: { text: 'सुखदुःखे समे कृत्वा लाभालाभौ जयाजयौ । ततो युद्धाय युज्यस्व', means: b('सुख-दुख, लाभ-हानि और जय-पराजय को समान मानकर युद्ध के लिए खड़े हो जाओ।', 'Hold joy and sorrow, gain and loss, victory and defeat to be the same, and stand up to fight.'), from: b('गीता 2.38', 'Gita 2.38') },
    held: b('किसी ने राज्य खोया, किसी ने प्राण, पर भूमि कभी बिना रक्षक के नहीं रही। घास की रोटी खाने वाले प्रताप आज भी घर-घर की कथा हैं।', 'Some lost their kingdoms and some their lives, but the land was never without a defender. Pratap, who by tradition lived on bread of grass, is still a story in every home.'),
    proof: b('तिथियाँ अभिलेखों, इतिवृत्तों और ताम्रपत्रों से हैं। सुहेलदेव की कथा लोक-परंपरा और आगे चलकर लिखे गए ग्रंथ से है; ऐसे स्थानों पर हमने वैसा ही लिखा है।', 'The dates come from inscriptions, chronicles and copper plates. The story of Suheldev rests on folk tradition and a later text; where that is so, we say it.'),
    sources: [wiki('राणा प्रताप', 'Maharana Pratap', 'Maharana_Pratap'), wiki('लाचित बोरफुकन', 'Lachit Borphukan', 'Lachit_Borphukan'), wiki('कुलचल का युद्ध', 'Battle of Colachel', 'Battle_of_Colachel'), wiki('सिख साम्राज्य', 'Sikh Empire', 'Sikh_Empire'), src('भारतीय संस्कृति पोर्टल', 'Indian Culture portal', 'https://indianculture.gov.in/')] },
  { id: 'durg-mala', ground: 'patta', name: b('शिवाजी के दुर्ग', 'The forts of Shivaji'), line: b('सह्याद्रि के शिखर से सागर के बीच तक: एक-एक दुर्ग छुइए', 'From the peaks of the Sahyadri into the sea: touch each fort'), marks: WHY,
    verse: { text: 'प्रतिपच्चन्द्रलेखेव वर्धिष्णुर्विश्ववन्दिता । शाहसूनोः शिवस्यैषा मुद्रा भद्राय राजते', means: b('प्रतिपदा के चंद्र की भाँति बढ़ने वाली, विश्व से वंदित, शाहजी के पुत्र शिवाजी की यह मुद्रा कल्याण के लिए शोभित है।', 'Growing like the new moon and honoured by the world, this seal of Shiva, son of Shaha, shines for the good of all.'), from: b('छत्रपति शिवाजी की राजमुद्रा', 'The royal seal of Chhatrapati Shivaji') },
    held: b('राजमुद्रा फ़ारसी में नहीं, संस्कृत में। 1674 में रायगढ़ पर राज्याभिषेक हुआ और हिंदवी स्वराज्य एक सत्य बना।', 'His seal was in Sanskrit, not Persian. In 1674 he was crowned at Raigad, and Hindavi Swarajya became real.'),
    proof: b('यूनेस्को ने जुलाई 2025 में बारह दुर्गों को विश्व धरोहर माना: ग्यारह महाराष्ट्र में, एक तमिलनाडु में। वे पर्वत, पठार, वन, तट और द्वीप, सब पर हैं।', 'In July 2025 UNESCO made twelve of these forts a World Heritage site: eleven in Maharashtra and one in Tamil Nadu. They stand on hills, plateaus, in forest, on the coast and on islands.'),
    sources: [forts, wiki('शिवाजी', 'Shivaji', 'Shivaji')] },
  { id: 'punar', ground: 'shila', name: b('गिरा और फिर उठा', 'It fell, and it rose'), line: b('समय चलाइए और पत्थरों को देखिए', 'Move time, and watch the stones'), marks: WHY,
    verse: { text: 'यदा यदा हि धर्मस्य ग्लानिर्भवति भारत । अभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम्', means: b('जब-जब धर्म की हानि और अधर्म की वृद्धि होती है, तब-तब मैं स्वयं को प्रकट करता हूँ।', 'Whenever dharma declines and adharma rises, I bring myself forth.'), from: b('गीता 4.7', 'Gita 4.7') },
    held: b('मंदिर केवल पत्थर नहीं था। जिस स्थान पर पूजा का संकल्प था, वह उजड़ने पर भी तीर्थ बना रहा, और किसी न किसी ने उसे फिर खड़ा किया।', 'A temple was never only stone. Where there was the will to worship, the ruined place stayed a tirtha, and someone always raised it again.'),
    proof: b('सोमनाथ का पहला मंदिर कब बना, इस पर विद्वान एकमत नहीं हैं। काशी के 1194 और 1490 के आस-पास के विवरण भी स्रोतों में थोड़े भिन्न हैं। 1169, 1669, 1780 और 1951 की तिथियाँ अभिलेखों में हैं।', 'Scholars do not agree when the first temple of Somnath was built, and accounts of Kashi around 1194 and 1490 differ a little. The dates 1169, 1669, 1780 and 1951 are on record.'),
    sources: [wiki('सोमनाथ', 'Somnath temple', 'Somnath_temple'), wiki('काशी विश्वनाथ', 'Kashi Vishwanath Temple', 'Kashi_Vishwanath_Temple')] },
  { id: 'ahilya', ground: 'haldi', name: b('अहिल्याबाई का भारत', 'The India of Ahilyabai'), line: b('राज्य मालवा का, सेवा सारे देश की', 'She ruled Malwa and served the whole country'), marks: WHY,
    verse: { text: 'वापीकूपतडागादि देवतायतनानि च । अन्नप्रदानमारामः पूर्तमित्यभिधीयते', means: b('बावड़ी, कुएँ, सरोवर, देवालय, अन्नदान और उपवन: इन्हें पूर्त धर्म कहते हैं।', 'Stepwells, wells, tanks, temples, the gift of food, and groves: these are called purta, the dharma of public works.'), from: b('स्मृतियों में बार-बार आने वाला श्लोक', 'A verse found in many of the Smritis') },
    held: b('विधवा रानी ने 28 वर्ष राज्य किया। अपने राज्य के बाहर भी, दूसरे राजाओं की भूमि पर, मंदिर, घाट और विश्राम-गृह बनवाए।', 'A widowed queen, she reigned for 28 years. Even outside her kingdom, on the lands of other kings, she built temples, ghats and rest houses.'),
    proof: b('जन्म 31 मई 1725, राज्यारंभ 1767, देहांत 13 अगस्त 1795। राजधानी महेश्वर, जहाँ उन्होंने साड़ी बुनने वालों को बसाया।', 'Born 31 May 1725, on the throne from 1767, died 13 August 1795. Her capital was Maheshwar, where she settled the weavers of its saris.'),
    sources: [wiki('अहिल्याबाई होलकर', 'Ahilyabai Holkar', 'Ahilyabai_Holkar')] },
];
export const KINDS = { a: b('वीर', 'Heroes'), b: b('वीरांगनाएँ', 'Heroines') };
const e = (at: Spot, from: number, kind: string, hi: string, en: string, wh: string, we: string, whenHi?: string, whenEn?: string): Event => ({ at, from, kind, name: b(hi, en), what: b(wh, we), ...(whenHi && { when: b(whenHi, whenEn!) }) });
export const HEROES: Event[] = [
  e([73.72, 24.6], 738, 'a', 'बप्पा रावल और नागभट', 'Bappa Rawal and Nagabhata', 'सिंध से आगे बढ़ती अरब सेनाओं को राजस्थान और गुजरात के राजाओं ने मिलकर रोका। अगले लगभग तीन सौ वर्ष वे आगे नहीं आ सकीं।', 'The kings of Rajasthan and Gujarat together stopped the Arab armies advancing from Sindh, and they came no further for some three centuries.', 'लगभग 738', 'About 738'),
  e([81.6, 27.57], 1034, 'a', 'राजा सुहेलदेव', 'Raja Suheldev', 'बहराइच में सालार मसूद को हराया। यह कथा लोक-परंपरा में जीवित है।', 'He defeated Salar Masud at Bahraich. The story lives in folk tradition.', 'परंपरा से 1034', '1034 by tradition'),
  e([76.9, 29.78], 1191, 'a', 'पृथ्वीराज चौहान', 'Prithviraj Chauhan', 'तराइन के पहले युद्ध में मुहम्मद गोरी को घायल करके लौटाया। अगले वर्ष पराजय मिली।', 'At the first battle of Tarain he sent Muhammad of Ghor back wounded. The next year brought defeat.'),
  e([76.46, 15.33], 1336, 'a', 'हरिहर और बुक्का', 'Harihara and Bukka', 'विद्यारण्य स्वामी के आशीर्वाद से विजयनगर बसाया, जो दो सौ वर्ष से अधिक दक्षिण की भित्ति बना रहा।', 'With the blessing of Vidyaranya they founded Vijayanagara, which stood as the wall of the south for over two hundred years.'),
  e([73.58, 25.15], 1443, 'a', 'महाराणा कुंभा', 'Maharana Kumbha', 'कुंभलगढ़ बनवाया और चित्तौड़ का विजय स्तंभ। मेवाड़ के अनेक दुर्ग उन्हीं के हैं।', 'He built Kumbhalgarh and the Tower of Victory at Chittor. Many of the forts of Mewar are his.', '1433–68', '1433–68'),
  e([74.86, 12.8], 1555, 'b', 'अब्बक्का चौटा', 'Abbakka Chowta', 'उल्लाल की रानी ने दशकों तक पुर्तगालियों को समुद्र-तट से दूर रखा।', 'The queen of Ullal kept the Portuguese off her coast for years.'),
  e([79.95, 23.15], 1564, 'b', 'रानी दुर्गावती', 'Rani Durgavati', 'गढ़ा की रानी अकबर की सेना से लड़ीं, और घिर जाने पर अपनी कटार से प्राण दिए।', 'The queen of Garha fought Akbar’s army, and when surrounded died by her own dagger.', '24 जून 1564', '24 June 1564'),
  e([73.98, 24.9], 1576, 'a', 'महाराणा प्रताप', 'Maharana Pratap', 'हल्दीघाटी में चेतक ने उन्हें बचाया। वनों से लड़ते रहे और 1582 के दिवेर युद्ध के पश्चात लगभग सारा मेवाड़ लौटा लिया।', 'At Haldighati Chetak carried him to safety. He fought on from the forests, and after the battle of Dewair in 1582 won back almost all of Mewar.', '18 जून 1576', '18 June 1576'),
  e([91.68, 26.2], 1671, 'a', 'लाचित बोरफुकन', 'Lachit Borphukan', 'ज्वर में भी नाव पर चढ़े और सराईघाट में ब्रह्मपुत्र पर मुग़ल बेड़े को हराया। कहा: मेरे मामा मेरे देश से बड़े नहीं।', 'Sick with fever he boarded his boat and beat the Mughal fleet on the Brahmaputra at Saraighat. He said: my uncle is not greater than my country.'),
  e([80.19, 24.72], 1671, 'a', 'महाराजा छत्रसाल', 'Maharaja Chhatrasal', 'पाँच घुड़सवारों से आरंभ किया और बुंदेलखंड को स्वतंत्र राज्य बना दिया।', 'He began with five horsemen and made Bundelkhand a free kingdom.'),
  e([73.44, 18.23], 1674, 'a', 'छत्रपति शिवाजी', 'Chhatrapati Shivaji', 'रायगढ़ पर राज्याभिषेक। अपने दुर्ग, अपना बेड़ा, अपनी राजभाषा।', 'Crowned at Raigad, with his own forts, his own fleet and his own language of state.', '6 जून 1674', '6 June 1674'),
  e([75.0, 14.2], 1689, 'b', 'केलदि चेन्नम्मा', 'Keladi Chennamma', 'औरंगज़ेब के भय से सब द्वार बंद थे, तब छत्रपति राजाराम को शरण दी और उसकी सेना को रोका।', 'When every other door was shut for fear of Aurangzeb, she sheltered Chhatrapati Rajaram and held off the emperor’s army.'),
  e([73.99, 17.68], 1700, 'b', 'महारानी ताराबाई', 'Maharani Tarabai', 'पच्चीस वर्ष की आयु में विधवा हुईं और सात वर्ष तक औरंगज़ेब से युद्ध का नेतृत्व किया।', 'Widowed at twenty-five, she led the war against Aurangzeb for seven years.', '1700–07', '1700–07'),
  e([73.86, 18.52], 1728, 'a', 'पेशवा बाजीराव', 'Peshwa Bajirao', 'पालखेड़ में बिना बड़ा युद्ध लड़े निज़ाम को घेर लिया। लगभग चालीस युद्ध लड़े, और हारे एक भी नहीं।', 'At Palkhed he trapped the Nizam without a great battle. He fought some forty battles and lost none.'),
  e([77.25, 8.17], 1741, 'a', 'मार्तंड वर्मा', 'Marthanda Varma', 'त्रावणकोर ने कुलचल में डचों को हराया। उनके सेनापति डि लनॉय ने आगे चलकर इसी राज्य की सेना सँवारी।', 'Travancore defeated the Dutch at Colachel. Their captain De Lannoy went on to train the army of this very kingdom.', '10 अगस्त 1741', '10 August 1741'),
  e([74.35, 31.55], 1799, 'a', 'महाराजा रणजीत सिंह', 'Maharaja Ranjit Singh', 'लाहौर लेकर बिखरे पंजाब को एक किया। उनके सेनापति हरि सिंह नलवा ख़ैबर गिरिपथ तक पहुँचे, और काशी विश्वनाथ के शिखर पर उन्हीं का सोना चढ़ा।', 'He took Lahore and made a scattered Punjab one. His general Hari Singh Nalwa reached the mouth of the Khyber, and the gold on the spire of Kashi Vishwanath is his gift.', '1799–1839', '1799–1839'),
];
/** Where each fort stands in the drawing: a field 360 by 260, the sea on the left. */
const f = (x: number, y: number, hi: string, en: string, kh: string, ke: string, wh: string, we: string) => ({ x, y, name: b(hi, en), kind: b(kh, ke), what: b(wh, we) });
export const FORTS = [
  f(22, 205, 'सिंधुदुर्ग', 'Sindhudurg', 'द्वीप', 'Island', 'खारे समुद्र के बीच, पर भीतर मीठे जल के कुएँ। नींव में पिघला सीसा डाला गया।', 'In the salt sea, yet with wells of sweet water inside. Molten lead was poured into its foundations.'),
  f(56, 188, 'सुवर्णदुर्ग', 'Suvarnadurg', 'द्वीप', 'Island', 'कान्होजी आंग्रे के बेड़े का घर।', 'Home of the fleet of Kanhoji Angre.'),
  f(84, 210, 'खांदेरी', 'Khanderi', 'द्वीप', 'Island', 'मुंबई के सामने। अंग्रेज़ और सिद्दी, दोनों इसे बनने से नहीं रोक सके।', 'Facing Bombay. Neither the English nor the Siddis could stop it from being built.'),
  f(118, 186, 'विजयदुर्ग', 'Vijaydurg', 'तट', 'Coast', 'जल के भीतर बनी भित्ति से टकराकर शत्रु के पोत डूब जाते थे।', 'A wall under the water sank the ships of its enemies.'),
  f(150, 92, 'रायगढ़', 'Raigad', 'पर्वत', 'Hill', 'राजधानी। यहीं राज्याभिषेक हुआ और यहीं समाधि है।', 'The capital. He was crowned here, and here is his samadhi.'),
  f(176, 60, 'प्रतापगढ़', 'Pratapgad', 'वन और पर्वत', 'Forested hill', '1659 में इसी की तलहटी में अफ़ज़ल ख़ाँ का अंत हुआ।', 'At its foot Afzal Khan met his end in 1659.'),
  f(204, 34, 'राजगढ़', 'Rajgad', 'पर्वत', 'Hill', 'पहली राजधानी, पच्चीस वर्ष से अधिक।', 'The first capital, for more than twenty-five years.'),
  f(234, 62, 'लोहगढ़', 'Lohagad', 'पर्वत', 'Hill', 'बिच्छू के डंक जैसी लंबी भित्ति वाला।', 'Known for its long wall, curved like a scorpion’s tail.'),
  f(262, 40, 'शिवनेरी', 'Shivneri', 'पर्वत', 'Hill', '1630 में यहीं शिवाजी का जन्म हुआ।', 'Shivaji was born here in 1630.'),
  f(292, 20, 'साल्हेर', 'Salher', 'पर्वत', 'Hill', 'महाराष्ट्र का सबसे ऊँचा दुर्ग। 1672 में मुग़लों से खुले मैदान में पहली बड़ी जीत।', 'The highest fort in Maharashtra. In 1672 it saw the first great victory over the Mughals in open battle.'),
  f(316, 104, 'पन्हाला', 'Panhala', 'पठार', 'Plateau', '1660 की वर्षा भरी रात यहीं से निकले; बाजीप्रभु ने पावनखिंड में मार्ग रोके रखा।', 'He slipped out on a night of rain in 1660, while Baji Prabhu held the pass at Pavankhind.'),
  f(342, 148, 'जिंजी', 'Gingee', 'पर्वत, तमिलनाडु', 'Hill, Tamil Nadu', 'दक्षिण का आश्रय। राजाराम ने यहीं से आठ वर्ष युद्ध चलाया।', 'The refuge in the south. Rajaram kept the war going from here for eight years.'),
];
const s = (y: number, up: boolean, hi: string, en: string, wh: string, we: string) => ({ y, up, name: b(hi, en), what: b(wh, we) });
export const SHRINES = [
  { name: b('सोमनाथ', 'Somnath'), steps: [
    s(970, true, 'सागर-तट का मंदिर', 'The temple by the sea', 'दसवीं शताब्दी का मंदिर, जिसकी नींव खुदाई में मिली है। माना जाता है कि चालुक्य राजा मूलराज ने बनवाया।', 'A temple of the tenth century, whose foundations have been dug up. King Mularaja is believed to have built it.'),
    s(1026, false, 'महमूद ग़ज़नवी', 'Mahmud of Ghazni', 'जनवरी 1026 में लूटा गया।', 'Plundered in January 1026.'),
    s(1169, true, 'राजा कुमारपाल', 'King Kumarapala', 'पत्थर का भव्य मंदिर, जैसा अभिलेख बताता है।', 'A great temple of stone, as an inscription records.'),
    s(1299, false, 'अलाउद्दीन की सेना', 'The army of Alauddin', 'उलुग़ ख़ाँ ने इसे ध्वस्त किया।', 'Ulugh Khan sacked it.'),
    s(1308, true, 'राजा महीपाल', 'King Mahipala', 'चूड़ासमा राजा ने नौ वर्ष में फिर बनवाया। पुत्र खेंगार ने लिंग स्थापित किया।', 'The Chudasama king rebuilt it within ten years. His son Khengara installed the linga.'),
    s(1395, false, 'फिर आघात', 'Struck again', '1395 में मुज़फ़्फ़र शाह, 1451 में महमूद बेगड़ा, और 1706 में औरंगज़ेब की आज्ञा।', 'Muzaffar Shah in 1395, Mahmud Begada in 1451, and Aurangzeb’s order in 1706.'),
    s(1783, true, 'अहिल्याबाई', 'Ahilyabai', 'खंडहर के पास छोटा मंदिर, जिससे पूजा फिर चल पड़ी।', 'A smaller temple beside the ruins, so that worship could go on.'),
    s(1951, true, 'सरदार पटेल का संकल्प', 'The resolve of Sardar Patel', '11 मई 1951 को राष्ट्रपति राजेंद्र प्रसाद ने प्राण-प्रतिष्ठा की।', 'On 11 May 1951 President Rajendra Prasad consecrated the new temple.')] },
  { name: b('काशी विश्वनाथ', 'Kashi Vishwanath'), steps: [
    s(1150, true, 'आदि विश्वेश्वर', 'Adi Vishveshwara', 'गाहड़वाल राजाओं की काशी का मंदिर।', 'The temple in the Kashi of the Gahadavala kings.'),
    s(1194, false, 'गोरी की सेना', 'The army of Ghor', 'चंदावर के युद्ध के पश्चात काशी के मंदिर तोड़े गए।', 'After the battle of Chandawar the temples of Kashi were broken.'),
    s(1230, true, 'फिर पूजा', 'Worship again', 'तेरहवीं शताब्दी में अविमुक्तेश्वर के पास फिर बना।', 'In the thirteenth century it was rebuilt near Avimukteshwara.'),
    s(1490, false, 'सिकंदर लोदी', 'Sikandar Lodi', 'फिर तोड़ा गया। स्रोतों में वर्ष भिन्न हैं।', 'Demolished once more. Sources differ on the year.'),
    s(1585, true, 'टोडरमल', 'Todar Mal', 'पंडित नारायण भट्ट की प्रेरणा से भव्य मंदिर उठा।', 'Inspired by the pandit Narayana Bhatta, a great temple rose.'),
    s(1669, false, 'औरंगज़ेब की आज्ञा', 'Aurangzeb’s order', 'मंदिर तोड़ा गया। उसकी पश्चिमी भित्ति आज भी खड़ी है।', 'The temple was demolished. Its western wall still stands.'),
    s(1780, true, 'अहिल्याबाई', 'Ahilyabai', 'आज का मंदिर, 111 वर्ष पश्चात।', 'The temple of today, 111 years later.'),
    s(1835, true, 'रणजीत सिंह का सोना', 'The gold of Ranjit Singh', 'शिखर स्वर्ण से मढ़ा गया। कुछ स्रोत 1839 बताते हैं।', 'Its spires were covered with gold. Some sources say 1839.'),
    s(2021, true, 'गंगा तक खुला द्वार', 'Open to the Ganga', '13 दिसंबर 2021 को नया प्रांगण खुला, और मंदिर फिर गंगा से जुड़ गया।', 'On 13 December 2021 the new precinct opened, and the temple met the Ganga again.')] },
];
const g = (at: Spot, hi: string, en: string, wh: string, we: string) => ({ at, name: b(hi, en), what: b(wh, we) });
export const WORKS = [
  g([75.59, 22.18], 'महेश्वर', 'Maheshwar', 'राजधानी। नर्मदा के घाट, दुर्ग और साड़ी का शिल्प।', 'Her capital: ghats on the Narmada, the fort, and the craft of its saris.'),
  g([83.01, 25.31], 'काशी', 'Kashi', 'विश्वनाथ का वर्तमान मंदिर (1780) और दशाश्वमेध घाट।', 'The present temple of Vishwanath (1780), and Dashashwamedh Ghat.'),
  g([70.4, 20.89], 'सोमनाथ', 'Somnath', 'खंडहर के पास नया मंदिर, जिससे पूजा फिर चली।', 'A new temple beside the ruins, so that worship began again.'),
  g([85.0, 24.78], 'गया', 'Gaya', 'विष्णुपद मंदिर का वर्तमान रूप, 1787।', 'The Vishnupad temple as it stands today, 1787.'),
  g([79.49, 30.74], 'बदरीनाथ', 'Badrinath', 'यात्रियों के लिए पाँच धर्मशालाएँ।', 'Five rest houses for pilgrims.'),
  g([78.16, 29.95], 'हरिद्वार', 'Haridwar', 'घाट और धर्मशाला।', 'A ghat and a rest house.'),
  g([82.2, 26.8], 'अयोध्या', 'Ayodhya', 'श्रीराम के चार मंदिर।', 'Four temples of Rama.'),
  g([77.67, 27.49], 'मथुरा', 'Mathura', 'मंदिर और दो घाट।', 'A temple and two ghats.'),
  g([85.83, 19.81], 'पुरी', 'Puri', 'मंदिर, अन्नसत्र और उपवन।', 'A temple, a free kitchen and a garden.'),
  g([79.31, 9.29], 'रामेश्वरम', 'Rameswaram', 'अन्नसत्र, कुएँ और राधा-कृष्ण मंदिर।', 'A free kitchen, wells, and a temple of Radha and Krishna.'),
  g([79.7, 12.84], 'कांचीपुरम', 'Kanchipuram', 'प्रतिवर्ष यहाँ गंगाजल भेजा जाता था।', 'Every year Ganga water was sent here.'),
  g([78.87, 16.07], 'श्रीशैलम', 'Srisailam', 'मल्लिकार्जुन के पास मंदिर।', 'A temple near Mallikarjuna.'),
  g([74.32, 14.55], 'गोकर्ण', 'Gokarna', 'यात्रियों का अन्नसत्र।', 'A free kitchen for pilgrims.'),
  g([73.53, 19.93], 'त्र्यंबकेश्वर', 'Trimbakeshwar', 'कुशावर्त का सेतु।', 'A bridge at Kushavarta.'),
  g([75.17, 20.02], 'घृष्णेश्वर', 'Grishneshwar', 'शिवालय तीर्थ का जीर्णोद्धार।', 'The Shivalaya tirtha, restored.'),
  g([76.15, 22.25], 'ओंकारेश्वर', 'Omkareshwar', 'नगाड़ाघर, पुष्प-वाटिका और रजत-प्रतिमा।', 'A drum house, a flower garden and a silver image.'),
  g([75.77, 23.18], 'उज्जैन', 'Ujjain', 'चार मंदिर, और शिवरात्रि पर अन्नदान।', 'Four temples, and food for all on Shivaratri.'),
  g([86.7, 24.49], 'वैद्यनाथ', 'Vaidyanath', 'मंदिर का पुनर्निर्माण, 1784।', 'The temple rebuilt, 1784.'),
];
