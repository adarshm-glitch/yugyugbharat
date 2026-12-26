// "राष्ट्र का जन्म", 1947 to 1956 and a little beyond.
import { b, src, WHY, wiki, type Chapter } from '../prachin/chapter';
import type { Event } from '../../lib/yatra/kit';
const ncert = src('एनसीईआरटी, कक्षा 12: राष्ट्र-निर्माण की चुनौतियाँ', 'NCERT, class 12: Challenges of nation building', 'https://ncert.nic.in/textbook/pdf/leps201.pdf');
const making = src('एनसीईआरटी, कक्षा 12: संविधान का निर्माण', 'NCERT, class 12: Framing the Constitution', 'https://ncert.nic.in/textbook/pdf/lehs304.pdf');
export const CHAPTERS: Chapter[] = [
  { id: 'vibhajan', ground: 'raat', name: b('विभाजन', 'Partition'), line: b('एक रेखा, और अस्सी लाख लोगों का घर छूटा', 'One line, and eighty lakh people lost their homes'), marks: [b('स्मरण', 'To remember'), b('प्रमाण', 'The record')],
    verse: { text: 'सर्वे भद्राणि पश्यन्तु मा कश्चिद्दुःखभाग्भवेत्', means: b('सब कल्याण देखें, किसी को दुख का भाग न मिले।', 'May all see what is good; may no one have a share of sorrow.'), from: b('परंपरा से चली आ रही प्रार्थना', 'A prayer handed down by tradition') },
    held: b('स्वतंत्रता के साथ ही यह घाव मिला। जो आए, उन्होंने शिविरों से उठकर नए नगर बसाए और देश को फिर से खड़ा किया।', 'This wound came with freedom itself. Those who arrived rose from the camps, built new towns, and helped the country to its feet.'),
    proof: b('एनसीईआरटी के अनुसार लगभग 80 लाख लोगों ने सीमा पार की और 5 से 10 लाख मारे गए। अन्य अनुमानों में सीमा पार करने वाले 1.2 से 1.5 करोड़ तक हैं।', 'By NCERT’s account about 80 lakh people crossed the border and 5 to 10 lakh were killed. Other estimates put those who crossed at 1.2 to 1.5 crore.'),
    sources: [ncert, wiki('भारत का विभाजन', 'Partition of India', 'Partition_of_India')] },
  { id: 'ekikaran', ground: 'bhor', name: b('565 राज्य, एक देश', '565 states, one country'), line: b('वर्ष आगे बढ़ाइए, देश जुड़ता जाएगा', 'Move the year, and the country joins up'), marks: WHY,
    verse: { text: 'सं गच्छध्वं सं वदध्वं सं वो मनांसि जानताम्', means: b('साथ चलो, साथ बोलो, तुम्हारे मन एक हों।', 'Walk together, speak together, let your minds be one.'), from: b('ऋग्वेद 10.191.2', 'Rigveda 10.191.2') },
    held: b('सरदार पटेल और वी. पी. मेनन ने इसे दो वर्ष में कर दिखाया, अधिकतर बिना रक्त बहाए। संसार में ऐसा दूसरा उदाहरण कठिनाई से मिलेगा।', 'Sardar Patel and V. P. Menon did it in two years, mostly without bloodshed. The world has hardly another such example.'),
    proof: b('565 देशी राज्यों में एक तिहाई भूमि थी और प्रत्येक चार में से एक भारतीय वहीं रहता था। 1956 के पुनर्गठन से 14 राज्य और 6 केंद्र शासित प्रदेश बने।', 'The 565 princely states held a third of the land, and one Indian in four lived there. The reorganisation of 1956 made 14 states and 6 union territories.'),
    sources: [ncert, wiki('भारत का राजनीतिक एकीकरण', 'Political integration of India', 'Political_integration_of_India')] },
  { id: 'samvidhan', ground: 'haldi', name: b('चित्रों वाला संविधान', 'The Constitution in pictures'), line: b('22 भाग, 22 चित्र: पाँच सहस्र वर्ष की कथा', '22 parts, 22 pictures: the story of five thousand years'), marks: WHY,
    verse: { text: 'सत्यमेव जयते नानृतम्', means: b('सत्य ही जीतता है, असत्य नहीं।', 'Truth alone wins, not untruth.'), from: b('मुण्डक उपनिषद् 3.1.6, भारत का आदर्श वाक्य', 'Mundaka Upanishad 3.1.6, the motto of India') },
    held: b('संविधान की मूल प्रति हाथ से लिखी गई है। नंदलाल बोस और शांतिनिकेतन के कलाकारों ने उसमें सिंधु के वृषभ से नेताजी तक, देश की पूरी यात्रा बना दी।', 'The original Constitution was written by hand. Nandalal Bose and the artists of Santiniketan painted the whole journey of the country into it, from the bull of the Sindhu to Netaji.'),
    proof: b('प्रेम बिहारी नारायण रायज़ादा ने इसे लिखा। संविधान सभा ने 2 वर्ष, 11 मास और 17 दिन काम किया, और 26 नवंबर 1949 को 395 अनुच्छेदों का संविधान अंगीकृत हुआ।', 'Prem Behari Narain Raizada wrote it out. The Constituent Assembly worked for 2 years, 11 months and 17 days, and on 26 November 1949 adopted a Constitution of 395 articles.'),
    sources: [src('मूल प्रति के चित्रों की सूची, विकिस्रोत', 'List of the pictures in the original, Wikisource', 'https://en.wikisource.org/wiki/The_Constitution_of_India_(Original_Calligraphed_and_Illuminated_Version)'), making, wiki('संविधान सभा', 'Constituent Assembly', 'Constituent_Assembly_of_India')] },
];
export const NIGHT = [
  { name: b('आधी रात', 'Midnight'), when: b('14–15 अगस्त 1947', '14–15 August 1947'), what: b('देश स्वतंत्र हुआ। पंजाब और बंगाल के लोगों को तब भी पता नहीं था कि उनका गाँव किस ओर है।', 'The country was free. The people of Punjab and Bengal still did not know on which side their villages lay.') },
  { name: b('रेखा', 'The line'), when: b('17 अगस्त 1947', '17 August 1947'), what: b('रैडक्लिफ़ ने पाँच सप्ताह में यह रेखा खींची। इससे पहले वे कभी भारत नहीं आए थे।', 'Radcliffe drew it in five weeks. He had never been to India before.') },
  { name: b('अस्सी लाख लोग', 'Eighty lakh people'), when: b('1947', '1947'), what: b('प्रत्येक बिंदु एक लाख लोग है। पैदल, बैलगाड़ी और रेल से, दोनों ओर।', 'Each point is one lakh people. On foot, by cart and by train, in both directions.') },
  { name: b('जो नहीं पहुँचे', 'Those who never arrived'), when: b('5 से 10 लाख', '5 to 10 lakh'), what: b('इतने लोग मारे गए। सहस्रों स्त्रियाँ उठा ली गईं।', 'So many were killed. Thousands of women were carried off.') },
  { name: b('नए घर', 'New homes'), when: b('1948 से', 'From 1948'), what: b('फ़रीदाबाद, नीलोखेड़ी, उल्हासनगर, गांधीधाम: विस्थापितों ने ही ये नगर खड़े किए।', 'Faridabad, Nilokheri, Ulhasnagar, Gandhidham: the displaced themselves raised these towns.') },
];
const e = (at: readonly [number, number], from: number, hi: string, en: string, dh: string, de: string, wh: string, we: string, kind = 'b'): Event => ({ at, from, kind, name: b(hi, en), when: b(dh, de), what: b(wh, we) });
export const UNION = { b: b('देशी राज्य', 'Princely states'), d: b('फ़्रांस और पुर्तगाल के अधीन', 'Held by France and Portugal'), c: b('नया राज्य', 'A new state') };
export const JOINED: Event[] = [
  e([77.21, 28.61], 1947, 'दिल्ली', 'Delhi', '15 अगस्त 1947', '15 August 1947', 'स्वतंत्रता के दिन तक तीन-चार को छोड़कर भारत की सीमा के सब राज्य मिल चुके थे।', 'By the day of freedom every state within India’s borders had joined, except three or four.'),
  e([74.8, 34.08], 1947, 'जम्मू-कश्मीर', 'Jammu and Kashmir', '26 अक्टूबर 1947', '26 October 1947', 'आक्रमण के बीच महाराजा हरि सिंह ने विलय-पत्र पर हस्ताक्षर किए।', 'As invaders advanced, Maharaja Hari Singh signed the instrument of accession.'),
  e([70.46, 21.52], 1948, 'जूनागढ़', 'Junagadh', 'फ़रवरी 1948', 'February 1948', 'शासक पाकिस्तान चाहता था, जनता भारत। जनमत संग्रह ने निर्णय किया।', 'The ruler chose Pakistan and the people chose India. A plebiscite settled it.'),
  e([70.8, 22.3], 1948, 'सौराष्ट्र', 'Saurashtra', '1948', '1948', '14 बड़े और 119 छोटे राज्य मिलकर एक हुए।', '14 large and 119 small states became one.'),
  e([78.47, 17.36], 1948, 'हैदराबाद', 'Hyderabad', '17 सितंबर 1948', '17 September 1948', 'सबसे बड़ा राज्य। चार-पाँच दिन के अभियान के पश्चात निज़ाम ने आत्मसमर्पण किया।', 'The largest of them. After a campaign of a few days the Nizam surrendered.'),
  e([75.79, 26.91], 1949, 'राजस्थान', 'Rajasthan', '30 मार्च 1949', '30 March 1949', 'जयपुर, जोधपुर, बीकानेर और जैसलमेर भी जुड़े: वीरों की भूमि एक हुई।', 'Jaipur, Jodhpur, Bikaner and Jaisalmer came in too: the land of heroes was one.'),
  e([77.41, 23.26], 1949, 'भोपाल', 'Bhopal', '1 जून 1949', '1 June 1949', 'जन-आंदोलन के पश्चात विलय हुआ।', 'It merged after a movement of its people.'),
  e([76.95, 8.52], 1949, 'त्रावणकोर-कोचीन', 'Travancore-Cochin', '1 जुलाई 1949', '1 July 1949', 'दो प्राचीन राज्य मिले, जो आगे चलकर केरल बने।', 'Two old kingdoms joined, and later became Kerala.'),
  e([93.94, 24.81], 1949, 'मणिपुर', 'Manipur', 'सितंबर 1949', 'September 1949', 'जून 1948 में यहाँ सबको मत का अधिकार देने वाला चुनाव हो चुका था, भारत में सबसे पहले।', 'In June 1948 it had already held an election in which everyone could vote, the first in India.'),
  e([91.28, 23.83], 1949, 'त्रिपुरा', 'Tripura', '15 अक्टूबर 1949', '15 October 1949', 'माणिक्य वंश का राज्य भारत में मिला।', 'The kingdom of the Manikya dynasty joined India.'),
  e([80.62, 16.5], 1953, 'आंध्र', 'Andhra', '1 अक्टूबर 1953', '1 October 1953', 'पोट्टि श्रीरामुलु ने 56 दिन के अनशन में प्राण दिए। भाषा के आधार पर पहला राज्य बना।', 'Potti Sriramulu died after a fast of 56 days. The first state based on language was born.', 'c'),
  e([79.83, 11.93], 1954, 'पुदुच्चेरी', 'Puducherry', '1 नवंबर 1954', '1 November 1954', 'फ़्रांस के साथ बातचीत से, बिना युद्ध के लौटा।', 'It came back from France by talks, without war.', 'd'),
  e([76.27, 10.5], 1956, 'भाषा के राज्य', 'States of language', '1 नवंबर 1956', '1 November 1956', 'केरल, कर्नाटक और आंध्र प्रदेश बने। 14 राज्य और 6 केंद्र शासित प्रदेश।', 'Kerala, Karnataka and Andhra Pradesh were formed. 14 states and 6 union territories.', 'c'),
  e([73.83, 15.49], 1961, 'गोवा', 'Goa', '19 दिसंबर 1961', '19 December 1961', '451 वर्ष का पुर्तगाली राज 36 घंटे में समाप्त हुआ।', '451 years of Portuguese rule ended in 36 hours.', 'd'),
  e([88.61, 27.33], 1975, 'सिक्किम', 'Sikkim', '16 मई 1975', '16 May 1975', 'जनमत संग्रह के पश्चात भारत का 22वाँ राज्य बना।', 'After a referendum it became the 22nd state of India.', 'c'),
];
export const PICTURES = ([
  ['bull', 'संघ और उसका क्षेत्र', 'The Union and its territory', 'मोहनजोदड़ो की मुद्रा का वृषभ', 'The bull of a Mohenjo-daro seal'],
  ['tree-deciduous', 'नागरिकता', 'Citizenship', 'वैदिक आश्रम का गुरुकुल', 'A gurukul in a Vedic ashram'],
  ['target', 'मौलिक अधिकार', 'Fundamental rights', 'लंका-विजय के पश्चात राम, सीता और लक्ष्मण', 'Rama, Sita and Lakshmana after the victory in Lanka'],
  ['ship-wheel', 'नीति निदेशक तत्त्व', 'Directive principles', 'अर्जुन को गीता सुनाते कृष्ण', 'Krishna teaching the Gita to Arjuna'],
  ['flower-2', 'संघ', 'The Union', 'गौतम बुद्ध के जीवन का दृश्य', 'A scene from the life of the Buddha'],
  ['leaf', 'राज्य', 'The states', 'महावीर स्वामी के जीवन का दृश्य', 'A scene from the life of Mahavira'],
  ['landmark', 'दूसरी श्रेणी के राज्य', 'States of the second kind', 'सम्राट अशोक, देश और विदेश में धर्म का संदेश', 'Emperor Ashoka spreading dhamma at home and abroad'],
  ['palette', 'तीसरी श्रेणी के राज्य', 'States of the third kind', 'गुप्त काल की कला', 'The art of the Gupta age'],
  ['crown', 'अन्य क्षेत्र', 'Other territories', 'विक्रमादित्य की राजसभा', 'The court of Vikramaditya'],
  ['book-open', 'अनुसूचित क्षेत्र', 'Scheduled areas', 'नालंदा विश्वविद्यालय', 'The university of Nalanda'],
  ['gem', 'संघ और राज्यों के संबंध', 'The Union and the states', 'ओडिशा की मूर्तिकला', 'The sculpture of Odisha'],
  ['orbit', 'वित्त और संपत्ति', 'Finance and property', 'नटराज', 'Nataraja'],
  ['waves', 'व्यापार और वाणिज्य', 'Trade and commerce', 'महाबलीपुरम: भगीरथ का तप और गंगा का उतरना', 'Mahabalipuram: the penance of Bhagiratha and the descent of the Ganga'],
  ['castle', 'शासकीय सेवाएँ', 'The services', 'सम्राट अकबर और मुग़ल वास्तु', 'Emperor Akbar and Mughal architecture'],
  ['swords', 'निर्वाचन', 'Elections', 'छत्रपति शिवाजी और गुरु गोविंद सिंह', 'Chhatrapati Shivaji and Guru Gobind Singh'],
  ['sword', 'कुछ वर्गों के लिए विशेष प्रावधान', 'Special provisions', 'रानी लक्ष्मीबाई और टीपू सुल्तान', 'Rani Lakshmibai and Tipu Sultan'],
  ['footprints', 'राजभाषा', 'Official language', 'गांधीजी की दांडी यात्रा', 'Gandhiji’s march to Dandi'],
  ['heart-handshake', 'आपातकाल', 'Emergency', 'नोआखाली में शांति की यात्रा पर गांधीजी', 'Gandhiji walking for peace in Noakhali'],
  ['flag', 'विविध', 'Miscellaneous', 'नेताजी सुभाष चंद्र बोस', 'Netaji Subhas Chandra Bose'],
  ['mountain-snow', 'संशोधन', 'Amendment', 'हिमालय', 'The Himalaya'],
  ['sun', 'अस्थायी प्रावधान', 'Temporary provisions', 'मरुभूमि', 'The desert'],
  ['ship', 'संक्षिप्त नाम और आरंभ', 'Short title and commencement', 'महासागर', 'The ocean'],
] as const).map(([sign, hi, en, h, e]) => ({ sign, part: b(hi, en), name: b(h, e) }));
