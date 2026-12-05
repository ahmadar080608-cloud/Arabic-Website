// Listening talks: someone speaks, you answer questions in Arabic or English.
// {id, lv:1|2|3, who:[ar,en], ctx:English context, ti:[ar,en], p:[[ar,en]...],
//  q:[ ['m',part,qAr,qEn,[ansAr,ansEn],[wrongAr,wrongEn]...] | ['t',part,statementAr,statementEn,true|false] ]}
window.TALKS = [
{id:'t01',lv:1,who:['طَالِبٌ','A student'],ctx:'A new student introduces himself to the class.',ti:['أُقَدِّمُ نَفْسِي','Introducing myself'],
p:[['السَّلَامُ عَلَيْكُمْ. اِسْمِي يُوسُفُ، وَأَنَا مِنْ لَنْدَنَ. عُمُرِي تِسْعَ عَشْرَةَ سَنَةً.','Peace be upon you. My name is Yusuf, and I am from London. I am nineteen years old.'],
['أَنَا طَالِبٌ فِي كُلِّيَّةِ الطِّبِّ، وَأَدْرُسُ الْعَرَبِيَّةَ فِي الْمَسَاءِ. أُحِبُّ الْعَرَبِيَّةَ لِأَنَّهَا لُغَةُ الْقُرْآنِ.','I am a student at the faculty of medicine, and I study Arabic in the evening. I love Arabic because it is the language of the Qur’an.'],
['عِنْدِي أَخٌ وَاحِدٌ وَأُخْتَانِ. أَخِي مُهَنْدِسٌ، وَأُخْتَايَ فِي الْمَدْرَسَةِ.','I have one brother and two sisters. My brother is an engineer, and my two sisters are at school.']],
q:[['m',0,'مِنْ أَيْنَ يُوسُفُ؟','Where is Yusuf from?',['مِنْ لَنْدَنَ','London'],['مِنْ مِصْرَ','Egypt'],['مِنْ مَكَّةَ','Makkah'],['مِنْ بِرْمِنْغْهَامَ','Birmingham']],
['m',0,'كَمْ عُمُرُ يُوسُفَ؟','How old is Yusuf?',['تِسْعَ عَشْرَةَ سَنَةً','Nineteen'],['سَبْعَ عَشْرَةَ سَنَةً','Seventeen'],['تِسْعُ سَنَوَاتٍ','Nine'],['عِشْرُونَ سَنَةً','Twenty']],
['m',1,'مَاذَا يَدْرُسُ يُوسُفُ فِي الْكُلِّيَّةِ؟','What does Yusuf study at university?',['الطِّبَّ','Medicine'],['الْهَنْدَسَةَ','Engineering'],['التِّجَارَةَ','Business'],['التَّارِيخَ','History']],
['m',1,'لِمَاذَا يُحِبُّ الْعَرَبِيَّةَ؟','Why does he love Arabic?',['لِأَنَّهَا لُغَةُ الْقُرْآنِ','It is the language of the Qur’an'],['لِأَنَّهَا سَهْلَةٌ','It is easy'],['لِأَنَّ أَبَاهُ عَرَبِيٌّ','His father is Arab'],['لِأَنَّهُ يُرِيدُ السَّفَرَ','He wants to travel']],
['t',1,'يَدْرُسُ يُوسُفُ الْعَرَبِيَّةَ فِي الصَّبَاحِ.','Yusuf studies Arabic in the morning.',false],
['m',2,'مَنْ يَعْمَلُ مُهَنْدِسًا؟','Who works as an engineer?',['أَخُوهُ','His brother'],['أُخْتُهُ','His sister'],['أَبُوهُ','His father'],['يُوسُفُ نَفْسُهُ','Yusuf himself']]]},

{id:'t18',lv:1,who:['وَلَدٌ','A boy'],ctx:'A boy describes his family.',ti:['عَائِلَتِي','My family'],
p:[['هَذِهِ عَائِلَتِي. أَبِي اسْمُهُ إِبْرَاهِيمُ، وَهُوَ مُدَرِّسٌ فِي مَدْرَسَةٍ إِسْلَامِيَّةٍ. وَأُمِّي اسْمُهَا مَرْيَمُ، وَهِيَ طَبِيبَةٌ.','This is my family. My father’s name is Ibrahim, and he is a teacher at an Islamic school. My mother’s name is Maryam, and she is a doctor.'],
['عِنْدِي أُخْتٌ كَبِيرَةٌ اسْمُهَا فَاطِمَةُ، هِيَ مُتَزَوِّجَةٌ وَتَسْكُنُ فِي مَانْشِسْتَرَ. وَعِنْدِي أَخٌ صَغِيرٌ اسْمُهُ زَيْدٌ، عُمُرُهُ سِتُّ سَنَوَاتٍ.','I have an older sister called Fatimah; she is married and lives in Manchester. And I have a little brother called Zayd; he is six.'],
['جَدِّي يَسْكُنُ مَعَنَا فِي الْبَيْتِ، وَهُوَ يُحِبُّ أَنْ يَحْكِيَ لَنَا قِصَصَ الْأَنْبِيَاءِ بَعْدَ الْعِشَاءِ.','My grandfather lives with us at home, and he loves to tell us the stories of the prophets after ʿIshāʾ.']],
q:[['m',0,'مَاذَا يَعْمَلُ الْأَبُ؟','What does the father do?',['مُدَرِّسٌ','He is a teacher'],['طَبِيبٌ','He is a doctor'],['مُهَنْدِسٌ','He is an engineer'],['تَاجِرٌ','He is a trader']],
['m',0,'مَا اسْمُ الْأُمِّ؟','What is the mother’s name?',['مَرْيَمُ','Maryam'],['فَاطِمَةُ','Fatimah'],['عَائِشَةُ','Aishah'],['خَدِيجَةُ','Khadijah']],
['m',1,'أَيْنَ تَسْكُنُ الْأُخْتُ؟','Where does the sister live?',['فِي مَانْشِسْتَرَ','In Manchester'],['فِي لَنْدَنَ','In London'],['مَعَهُمْ فِي الْبَيْتِ','With them at home'],['فِي بِرْمِنْغْهَامَ','In Birmingham']],
['m',1,'كَمْ عُمُرُ زَيْدٍ؟','How old is Zayd?',['سِتُّ سَنَوَاتٍ','Six'],['سَبْعُ سَنَوَاتٍ','Seven'],['ثَلَاثُ سَنَوَاتٍ','Three'],['عَشْرُ سَنَوَاتٍ','Ten']],
['t',2,'الْجَدُّ يَسْكُنُ فِي بَيْتٍ آخَرَ.','The grandfather lives in another house.',false],
['m',2,'مَاذَا يَحْكِي الْجَدُّ؟','What stories does the grandfather tell?',['قِصَصَ الْأَنْبِيَاءِ','Stories of the prophets'],['قِصَصًا عَنْ بَلَدِهِ','Stories about his country'],['قِصَصًا مُضْحِكَةً','Funny stories'],['قِصَصَ الْحَيَوَانَاتِ','Animal stories']]]},

{id:'t03',lv:1,who:['شَابٌّ','A young man'],ctx:'A young man describes his day.',ti:['يَوْمِي','My day'],
p:[['أَسْتَيْقِظُ كُلَّ يَوْمٍ قَبْلَ الْفَجْرِ، وَأُصَلِّي فِي الْمَسْجِدِ مَعَ أَبِي. بَعْدَ الصَّلَاةِ أَقْرَأُ الْقُرْآنَ نِصْفَ سَاعَةٍ.','Every day I wake up before Fajr and pray in the masjid with my father. After the prayer I read the Qur’an for half an hour.'],
['فِي السَّاعَةِ الثَّامِنَةِ أَرْكَبُ الْحَافِلَةَ إِلَى الْجَامِعَةِ. الرِّحْلَةُ طَوِيلَةٌ، سَاعَةٌ تَقْرِيبًا، فَأُرَاجِعُ كَلِمَاتٍ عَرَبِيَّةً فِي الطَّرِيقِ.','At eight o’clock I take the bus to university. The journey is long, about an hour, so I revise Arabic words on the way.'],
['أَرْجِعُ إِلَى الْبَيْتِ فِي الْمَسَاءِ تَعْبَانَ، فَآكُلُ الْعَشَاءَ مَعَ أُسْرَتِي، ثُمَّ أَنَامُ مُبَكِّرًا.','I come home in the evening tired, so I eat dinner with my family and then sleep early.']],
q:[['m',0,'أَيْنَ يُصَلِّي الْفَجْرَ؟','Where does he pray Fajr?',['فِي الْمَسْجِدِ','In the masjid'],['فِي الْبَيْتِ','At home'],['فِي الْجَامِعَةِ','At university'],['فِي الْحَافِلَةِ','On the bus']],
['m',0,'مَاذَا يَفْعَلُ بَعْدَ صَلَاةِ الْفَجْرِ؟','What does he do after Fajr?',['يَقْرَأُ الْقُرْآنَ','He reads the Qur’an'],['يَنَامُ','He sleeps'],['يَأْكُلُ الْفُطُورَ','He eats breakfast'],['يُرَاجِعُ دُرُوسَهُ','He revises his lessons']],
['m',1,'كَيْفَ يَذْهَبُ إِلَى الْجَامِعَةِ؟','How does he get to university?',['بِالْحَافِلَةِ','By bus'],['بِالْقِطَارِ','By train'],['بِالسَّيَّارَةِ','By car'],['مَاشِيًا','On foot']],
['m',1,'كَمْ تَأْخُذُ الرِّحْلَةُ؟','How long does the journey take?',['سَاعَةً تَقْرِيبًا','About an hour'],['نِصْفَ سَاعَةٍ','Half an hour'],['سَاعَتَيْنِ','Two hours'],['عَشْرَ دَقَائِقَ','Ten minutes']],
['t',1,'يُرَاجِعُ الْكَلِمَاتِ الْعَرَبِيَّةَ فِي الطَّرِيقِ.','He revises Arabic words on the way.',true],
['t',2,'يَنَامُ مُتَأَخِّرًا كُلَّ لَيْلَةٍ.','He goes to sleep late every night.',false]]},

{id:'t04',lv:1,who:['صَدِيقٌ','A friend'],ctx:'Khalid leaves a voicemail for his friend Ahmad.',ti:['رِسَالَةٌ صَوْتِيَّةٌ','A voicemail'],
p:[['أَهْلًا يَا أَحْمَدُ، أَنَا خَالِدٌ. اِتَّصَلْتُ بِكَ مَرَّتَيْنِ وَلَمْ تُجِبْ، فَلَا بَأْسَ، أَتْرُكُ لَكَ رِسَالَةً.','Hello Ahmad, it’s Khalid. I called you twice and you didn’t answer — no problem, I’ll leave you a message.'],
['غَدًا يَوْمُ الْأَحَدِ، وَسَنَذْهَبُ إِلَى الْحَدِيقَةِ لِنَلْعَبَ كُرَةَ الْقَدَمِ فِي السَّاعَةِ الْعَاشِرَةِ صَبَاحًا. هَلْ تَأْتِي مَعَنَا؟','Tomorrow is Sunday, and we’re going to the park to play football at ten in the morning. Will you come with us?'],
['أَحْضِرْ مَعَكَ مَاءً، لِأَنَّ الْجَوَّ سَيَكُونُ حَارًّا. وَأَرْسِلْ لِي رِسَالَةً قَبْلَ اللَّيْلِ إِنْ شَاءَ اللهُ.','Bring water with you, because it will be hot. And send me a message before tonight, in shāʾ Allāh.']],
q:[['m',0,'كَمْ مَرَّةً اِتَّصَلَ خَالِدٌ؟','How many times did Khalid call?',['مَرَّتَيْنِ','Twice'],['مَرَّةً وَاحِدَةً','Once'],['ثَلَاثَ مَرَّاتٍ','Three times'],['أَرْبَعَ مَرَّاتٍ','Four times']],
['m',1,'مَاذَا سَيَفْعَلُونَ غَدًا؟','What will they do tomorrow?',['يَلْعَبُونَ كُرَةَ الْقَدَمِ','Play football'],['يَذْهَبُونَ إِلَى السُّوقِ','Go to the market'],['يَزُورُونَ صَدِيقًا','Visit a friend'],['يَدْرُسُونَ فِي الْمَكْتَبَةِ','Study in the library']],
['m',1,'فِي أَيِّ سَاعَةٍ؟','At what time?',['الْعَاشِرَةِ صَبَاحًا','10 a.m.'],['الثَّامِنَةِ صَبَاحًا','8 a.m.'],['الْعَاشِرَةِ مَسَاءً','10 p.m.'],['الثَّانِيَةِ ظُهْرًا','2 p.m.']],
['m',2,'لِمَاذَا يُحْضِرُ أَحْمَدُ مَاءً؟','Why should Ahmad bring water?',['لِأَنَّ الْجَوَّ سَيَكُونُ حَارًّا','It will be hot'],['لِأَنَّ الْحَدِيقَةَ بَعِيدَةٌ','The park is far away'],['لِأَنَّ خَالِدًا عَطْشَانُ','Khalid is thirsty'],['لِأَنَّ الْمَاءَ غَالٍ هُنَاكَ','Water is expensive there']],
['t',2,'يُرِيدُ خَالِدٌ رَدًّا قَبْلَ اللَّيْلِ.','Khalid wants a reply before tonight.',true]]},

{id:'t02',lv:1,who:['إِمَامُ الْمَسْجِدِ','The imam'],ctx:'An announcement after the prayer in the masjid.',ti:['إِعْلَانٌ فِي الْمَسْجِدِ','An announcement in the masjid'],
p:[['أَيُّهَا الْإِخْوَةُ، السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللهِ. عِنْدَنَا دَرْسٌ جَدِيدٌ فِي الْمَسْجِدِ يَوْمَ السَّبْتِ بَعْدَ صَلَاةِ الْمَغْرِبِ.','Brothers, peace be upon you and the mercy of Allah. We have a new lesson in the masjid on Saturday after Maghrib.'],
['الدَّرْسُ فِي تَفْسِيرِ سُورَةِ يس، وَالشَّيْخُ مِنَ الْمَدِينَةِ الْمُنَوَّرَةِ. الدَّرْسُ بِاللُّغَةِ الْعَرَبِيَّةِ، وَمَعَهُ تَرْجَمَةٌ إِنْجِلِيزِيَّةٌ.','The lesson is on the tafsīr of Sūrat Yā-Sīn, and the shaykh is from Madinah. The lesson is in Arabic, with an English translation.'],
['الدَّرْسُ مَجَّانِيٌّ، وَبَعْدَهُ عَشَاءٌ لِلْجَمِيعِ. مَنْ يُرِيدُ أَنْ يُسَاعِدَ فَلْيَتَكَلَّمْ مَعَ الْأَخِ عَلِيٍّ بَعْدَ الصَّلَاةِ.','The lesson is free, and afterwards there is dinner for everyone. Whoever wants to help should speak to brother Ali after the prayer.']],
q:[['m',0,'مَتَى الدَّرْسُ؟','When is the lesson?',['يَوْمَ السَّبْتِ بَعْدَ الْمَغْرِبِ','Saturday after Maghrib'],['يَوْمَ الْجُمُعَةِ بَعْدَ الْعِشَاءِ','Friday after ʿIshāʾ'],['يَوْمَ السَّبْتِ بَعْدَ الْفَجْرِ','Saturday after Fajr'],['يَوْمَ الْأَحَدِ بَعْدَ الْعَصْرِ','Sunday after ʿAṣr']],
['m',1,'مَا مَوْضُوعُ الدَّرْسِ؟','What is the lesson about?',['تَفْسِيرُ سُورَةِ يس','Tafsīr of Sūrat Yā-Sīn'],['تَفْسِيرُ سُورَةِ الْكَهْفِ','Tafsīr of Sūrat al-Kahf'],['أَحْكَامُ الصِّيَامِ','The rulings of fasting'],['السِّيرَةُ النَّبَوِيَّةُ','The Prophet’s biography']],
['m',1,'مِنْ أَيْنَ الشَّيْخُ؟','Where is the shaykh from?',['مِنَ الْمَدِينَةِ','Madinah'],['مِنْ مَكَّةَ','Makkah'],['مِنْ لَنْدَنَ','London'],['مِنَ الْقَاهِرَةِ','Cairo']],
['t',1,'الدَّرْسُ بِاللُّغَةِ الْإِنْجِلِيزِيَّةِ فَقَطْ.','The lesson is only in English.',false],
['m',2,'كَمْ ثَمَنُ الدَّرْسِ؟','How much does the lesson cost?',['هُوَ مَجَّانِيٌّ','It is free'],['خَمْسَةُ جُنَيْهَاتٍ','£5'],['عَشَرَةُ جُنَيْهَاتٍ','£10'],['لَمْ يَذْكُرْ ذَلِكَ','He didn’t say']],
['m',2,'مَعَ مَنْ يَتَكَلَّمُ مَنْ يُرِيدُ أَنْ يُسَاعِدَ؟','Who should helpers speak to?',['مَعَ الْأَخِ عَلِيٍّ','Brother Ali'],['مَعَ الْإِمَامِ','The imam'],['مَعَ الشَّيْخِ','The shaykh'],['مَعَ الْأَخِ عُمَرَ','Brother Umar']]]},

{id:'t05',lv:1,who:['طَبِيبَةُ الْأَسْنَانِ','The dentist'],ctx:'A dentist talks to a patient after a check-up.',ti:['عِنْدَ طَبِيبَةِ الْأَسْنَانِ','At the dentist'],
p:[['فَحَصْتُ أَسْنَانَكَ الْآنَ، وَالْحَمْدُ لِلّٰهِ، أَكْثَرُهَا سَلِيمَةٌ. لَكِنْ فِي ضِرْسِكَ الْأَيْسَرِ تَسَوُّسٌ صَغِيرٌ.','I’ve examined your teeth now and, praise be to Allah, most of them are healthy. But there is a small cavity in your left molar.'],
['سَأُعَالِجُهُ الْيَوْمَ، وَلَنْ يَأْخُذَ الْعِلَاجُ أَكْثَرَ مِنْ عِشْرِينَ دَقِيقَةً. لَا تَأْكُلْ شَيْئًا لِمُدَّةِ سَاعَتَيْنِ بَعْدَ الْعِلَاجِ.','I’ll treat it today, and the treatment won’t take more than twenty minutes. Don’t eat anything for two hours afterwards.'],
['وَنَصِيحَتِي لَكَ: نَظِّفْ أَسْنَانَكَ مَرَّتَيْنِ فِي الْيَوْمِ، وَاسْتَعْمِلِ السِّوَاكَ، وَقَلِّلْ مِنَ الْحَلْوَى وَالْمَشْرُوبَاتِ الْغَازِيَّةِ. وَارْجِعْ إِلَيَّ بَعْدَ سِتَّةِ أَشْهُرٍ.','My advice to you: clean your teeth twice a day, use the siwāk, and cut down on sweets and fizzy drinks. And come back to me in six months.']],
q:[['m',0,'كَيْفَ حَالُ أَكْثَرِ الْأَسْنَانِ؟','What state are most of the teeth in?',['سَلِيمَةٌ','Healthy'],['مَكْسُورَةٌ','Broken'],['ضَعِيفَةٌ جِدًّا','Very weak'],['تَحْتَاجُ إِلَى خَلْعٍ','They need extracting']],
['m',0,'أَيْنَ الْمُشْكِلَةُ؟','Where is the problem?',['فِي الضِّرْسِ الْأَيْسَرِ','The left molar'],['فِي الضِّرْسِ الْأَيْمَنِ','The right molar'],['فِي سِنٍّ أَمَامِيَّةٍ','A front tooth'],['فِي اللِّثَةِ','The gums']],
['m',1,'كَمْ يَأْخُذُ الْعِلَاجُ؟','How long will the treatment take?',['عِشْرِينَ دَقِيقَةً أَوْ أَقَلَّ','20 minutes or less'],['سَاعَتَيْنِ','Two hours'],['سَاعَةً','An hour'],['يَوْمًا كَامِلًا','A whole day']],
['t',1,'يَسْتَطِيعُ الْمَرِيضُ أَنْ يَأْكُلَ بَعْدَ الْعِلَاجِ مُبَاشَرَةً.','The patient can eat straight after the treatment.',false],
['m',2,'مِمَّ يَجِبُ أَنْ يُقَلِّلَ؟','What should he cut down on?',['مِنَ الْحَلْوَى وَالْمَشْرُوبَاتِ الْغَازِيَّةِ','Sweets and fizzy drinks'],['مِنَ الْخُبْزِ وَالْأَرُزِّ','Bread and rice'],['مِنَ الْمَاءِ','Water'],['مِنَ الْفَوَاكِهِ','Fruit']],
['m',2,'مَتَى يَرْجِعُ الْمَرِيضُ؟','When should the patient come back?',['بَعْدَ سِتَّةِ أَشْهُرٍ','In six months'],['بَعْدَ أُسْبُوعٍ','In a week'],['بَعْدَ شَهْرٍ','In a month'],['بَعْدَ سَنَةٍ','In a year']]]},

{id:'t06',lv:2,who:['مُذِيعُ النَّشْرَةِ','A weather presenter'],ctx:'Tomorrow’s weather forecast on the radio.',ti:['نَشْرَةُ الطَّقْسِ','The weather forecast'],
p:[['إِلَيْكُمْ نَشْرَةَ الطَّقْسِ لِيَوْمِ غَدٍ. فِي الصَّبَاحِ يَكُونُ الْجَوُّ بَارِدًا وَغَائِمًا فِي لَنْدَنَ، وَدَرَجَةُ الْحَرَارَةِ خَمْسُ دَرَجَاتٍ.','Here is the weather forecast for tomorrow. In the morning it will be cold and cloudy in London, and the temperature will be five degrees.'],
['وَبَعْدَ الظُّهْرِ يَنْزِلُ الْمَطَرُ بِغَزَارَةٍ، وَتَهُبُّ رِيَاحٌ قَوِيَّةٌ، لِذَلِكَ نَنْصَحُ السَّائِقِينَ بِالْحَذَرِ عَلَى الطُّرُقِ.','In the afternoon there will be heavy rain and strong winds, so we advise drivers to take care on the roads.'],
['أَمَّا فِي الشَّمَالِ، فَيَنْزِلُ الثَّلْجُ عَلَى الْجِبَالِ لَيْلًا. وَيَتَحَسَّنُ الْجَوُّ يَوْمَ الْجُمُعَةِ، وَتَظْهَرُ الشَّمْسُ فِي أَكْثَرِ الْمَنَاطِقِ.','In the north, snow will fall on the mountains at night. The weather will improve on Friday, and the sun will come out in most areas.']],
q:[['m',0,'كَيْفَ الْجَوُّ فِي لَنْدَنَ صَبَاحًا؟','What will London be like in the morning?',['بَارِدٌ وَغَائِمٌ','Cold and cloudy'],['حَارٌّ وَمُشْمِسٌ','Hot and sunny'],['مُمْطِرٌ وَعَاصِفٌ','Rainy and stormy'],['فِيهِ ثَلْجٌ','Snowy']],
['m',0,'كَمْ دَرَجَةُ الْحَرَارَةِ؟','What will the temperature be?',['خَمْسُ دَرَجَاتٍ','5°'],['خَمْسَ عَشْرَةَ دَرَجَةً','15°'],['صِفْرٌ','0°'],['ثَلَاثُ دَرَجَاتٍ','3°']],
['m',1,'مَاذَا يَحْدُثُ بَعْدَ الظُّهْرِ؟','What happens in the afternoon?',['مَطَرٌ غَزِيرٌ وَرِيَاحٌ قَوِيَّةٌ','Heavy rain and strong winds'],['تَظْهَرُ الشَّمْسُ','The sun comes out'],['يَنْزِلُ الثَّلْجُ','It snows'],['ضَبَابٌ كَثِيفٌ','Thick fog']],
['m',1,'مَنْ يَنْصَحُهُمْ بِالْحَذَرِ؟','Who is advised to be careful?',['السَّائِقُونَ','Drivers'],['الطُّلَّابُ','Students'],['الْمُسَافِرُونَ بِالطَّائِرَةِ','People flying'],['الصَّيَّادُونَ','Fishermen']],
['t',2,'يَنْزِلُ الثَّلْجُ فِي لَنْدَنَ.','It will snow in London.',false],
['m',2,'مَتَى يَتَحَسَّنُ الْجَوُّ؟','When will the weather improve?',['يَوْمَ الْجُمُعَةِ','On Friday'],['يَوْمَ الْخَمِيسِ','On Thursday'],['غَدًا مَسَاءً','Tomorrow evening'],['بَعْدَ أُسْبُوعٍ','In a week']]]},

{id:'t10',lv:2,who:['صَاحِبُ الدُّكَّانِ','A shopkeeper'],ctx:'A greengrocer talks to a customer.',ti:['فِي دُكَّانِ الْفَوَاكِهِ','At the fruit shop'],
p:[['تَفَضَّلْ يَا أَخِي، عِنْدَنَا الْيَوْمَ فَوَاكِهُ طَازَجَةٌ. التُّفَّاحُ بِجُنَيْهَيْنِ لِلْكِيلُو، وَالْبُرْتُقَالُ بِثَلَاثَةِ جُنَيْهَاتٍ.','Come in, brother, we have fresh fruit today. Apples are £2 a kilo, and oranges are £3.'],
['أَمَّا الْعِنَبُ فَقَدِ انْتَهَى، وَيَصِلُ غَدًا صَبَاحًا. وَإِذَا اشْتَرَيْتَ ثَلَاثَةَ كِيلُوَاتٍ مِنَ التُّفَّاحِ فَالْكِيلُو الرَّابِعُ هَدِيَّةٌ مِنِّي.','The grapes have run out; more arrive tomorrow morning. And if you buy three kilos of apples, the fourth kilo is a gift from me.'],
['الدُّكَّانُ مَفْتُوحٌ كُلَّ يَوْمٍ مِنَ السَّابِعَةِ صَبَاحًا إِلَى التَّاسِعَةِ لَيْلًا، إِلَّا يَوْمَ الْجُمُعَةِ، فَنُغْلِقُ سَاعَةً لِلصَّلَاةِ.','The shop is open every day from 7 a.m. to 9 p.m., except on Friday, when we close for an hour for the prayer.']],
q:[['m',0,'كَمْ ثَمَنُ كِيلُو الْبُرْتُقَالِ؟','How much is a kilo of oranges?',['ثَلَاثَةُ جُنَيْهَاتٍ','£3'],['جُنَيْهَانِ','£2'],['أَرْبَعَةُ جُنَيْهَاتٍ','£4'],['جُنَيْهٌ وَاحِدٌ','£1']],
['m',1,'مَاذَا انْتَهَى؟','What has run out?',['الْعِنَبُ','Grapes'],['التُّفَّاحُ','Apples'],['الْمَوْزُ','Bananas'],['الْبُرْتُقَالُ','Oranges']],
['m',1,'مَا الْعَرْضُ الْخَاصُّ؟','What is the special offer?',['تَشْتَرِي ثَلَاثَةَ كِيلُوَاتٍ مِنَ التُّفَّاحِ وَالرَّابِعُ مَجَّانًا','Buy 3 kg of apples, get the 4th free'],['الْبُرْتُقَالُ بِنِصْفِ الثَّمَنِ','Half-price oranges'],['الْعِنَبُ مَجَّانًا غَدًا','Free grapes tomorrow'],['خَصْمٌ لِلطُّلَّابِ','A student discount']],
['t',1,'يَصِلُ الْعِنَبُ غَدًا مَسَاءً.','The grapes arrive tomorrow evening.',false],
['m',2,'مَتَى يُغْلَقُ الدُّكَّانُ كُلَّ يَوْمٍ؟','When does the shop close each day?',['فِي التَّاسِعَةِ لَيْلًا','At 9 p.m.'],['فِي السَّابِعَةِ مَسَاءً','At 7 p.m.'],['فِي الْعَاشِرَةِ لَيْلًا','At 10 p.m.'],['فِي مُنْتَصَفِ اللَّيْلِ','At midnight']],
['m',2,'مَاذَا يَحْدُثُ يَوْمَ الْجُمُعَةِ؟','What happens on Friday?',['يُغْلَقُ سَاعَةً لِلصَّلَاةِ','It closes for an hour for the prayer'],['يُغْلَقُ طُولَ الْيَوْمِ','It is closed all day'],['يُفْتَحُ مُتَأَخِّرًا','It opens late'],['الْأَسْعَارُ أَرْخَصُ','Prices are lower']]]},

{id:'t08',lv:2,who:['الْأُسْتَاذُ','The teacher'],ctx:'A teacher tells the class about the final exam.',ti:['الِاخْتِبَارُ النِّهَائِيُّ','The final exam'],
p:[['يَا طُلَّابُ، انْتَبِهُوا مِنْ فَضْلِكُمْ. الِاخْتِبَارُ النِّهَائِيُّ سَيَكُونُ يَوْمَ الْخَمِيسِ الْقَادِمِ، فِي الْقَاعَةِ رَقْمِ سَبْعَةٍ، لَا فِي هَذَا الْفَصْلِ.','Students, please pay attention. The final exam will be next Thursday, in hall number seven, not in this classroom.'],
['يَبْدَأُ الِاخْتِبَارُ فِي السَّاعَةِ التَّاسِعَةِ تَمَامًا، وَمُدَّتُهُ سَاعَتَانِ. مَنْ يَتَأَخَّرُ أَكْثَرَ مِنْ رُبْعِ سَاعَةٍ لَا يَدْخُلُ.','The exam starts at exactly nine o’clock and lasts two hours. Anyone more than a quarter of an hour late will not be let in.'],
['فِي الِاخْتِبَارِ ثَلَاثَةُ أَقْسَامٍ: النَّحْوُ وَالصَّرْفُ وَالْقِرَاءَةُ. لَا تُحْضِرُوا الْقَامُوسَ وَلَا الْهَاتِفَ، وَأَحْضِرُوا قَلَمَيْنِ. أَسْأَلُ اللهَ لَكُمُ التَّوْفِيقَ.','The exam has three sections: grammar, morphology and reading. Don’t bring a dictionary or a phone, and bring two pens. I ask Allah to grant you success.']],
q:[['m',0,'مَتَى الِاخْتِبَارُ؟','When is the exam?',['يَوْمَ الْخَمِيسِ الْقَادِمِ','Next Thursday'],['يَوْمَ الثُّلَاثَاءِ الْقَادِمِ','Next Tuesday'],['غَدًا','Tomorrow'],['يَوْمَ الْخَمِيسِ الْمَاضِي','Last Thursday']],
['m',0,'أَيْنَ الِاخْتِبَارُ؟','Where is the exam?',['فِي الْقَاعَةِ رَقْمِ سَبْعَةٍ','In hall 7'],['فِي هَذَا الْفَصْلِ','In this classroom'],['فِي الْمَكْتَبَةِ','In the library'],['فِي الْقَاعَةِ رَقْمِ تِسْعَةٍ','In hall 9']],
['m',1,'كَمْ مُدَّةُ الِاخْتِبَارِ؟','How long is the exam?',['سَاعَتَانِ','Two hours'],['سَاعَةٌ','One hour'],['ثَلَاثُ سَاعَاتٍ','Three hours'],['رُبْعُ سَاعَةٍ','A quarter of an hour']],
['t',1,'يَسْتَطِيعُ الطَّالِبُ أَنْ يَدْخُلَ إِذَا تَأَخَّرَ نِصْفَ سَاعَةٍ.','A student may go in if he is half an hour late.',false],
['m',2,'أَيُّ قِسْمٍ لَيْسَ فِي الِاخْتِبَارِ؟','Which section is NOT in the exam?',['الْكِتَابَةُ','Writing'],['النَّحْوُ','Grammar'],['الصَّرْفُ','Morphology'],['الْقِرَاءَةُ','Reading']],
['m',2,'مَاذَا يُحْضِرُ الطُّلَّابُ؟','What should students bring?',['قَلَمَيْنِ','Two pens'],['قَامُوسًا','A dictionary'],['هَاتِفًا','A phone'],['كِتَابَ النَّحْوِ','The grammar book']]]},

{id:'t09',lv:2,who:['أَخٌ','A brother'],ctx:'A man describes Ramadan in his home.',ti:['رَمَضَانُ فِي بَيْتِنَا','Ramadan in our home'],
p:[['رَمَضَانُ عِنْدَنَا شَهْرٌ مُخْتَلِفٌ. نَسْتَيْقِظُ قَبْلَ الْفَجْرِ بِسَاعَةٍ لِنَتَسَحَّرَ، وَأُمِّي تُعِدُّ لَنَا التَّمْرَ وَاللَّبَنَ وَالْخُبْزَ.','Ramadan is a different month for us. We wake up an hour before Fajr to eat suḥūr, and my mother prepares dates, yoghurt and bread for us.'],
['فِي النَّهَارِ أَذْهَبُ إِلَى الْعَمَلِ كَالْعَادَةِ، لَكِنِّي أُحَاوِلُ أَنْ أَقْرَأَ جُزْءًا مِنَ الْقُرْآنِ كُلَّ يَوْمٍ، لِأَخْتِمَهُ فِي الشَّهْرِ.','During the day I go to work as usual, but I try to read one juzʾ of the Qur’an every day, so as to finish it in the month.'],
['عِنْدَ الْمَغْرِبِ نُفْطِرُ عَلَى تَمَرَاتٍ وَمَاءٍ، ثُمَّ نُصَلِّي، ثُمَّ نَأْكُلُ الْعَشَاءَ. وَفِي اللَّيْلِ نَذْهَبُ إِلَى الْمَسْجِدِ لِصَلَاةِ التَّرَاوِيحِ، وَفِي الْعَشْرِ الْأَوَاخِرِ نَجْتَهِدُ أَكْثَرَ.','At Maghrib we break our fast with a few dates and water, then pray, then eat dinner. At night we go to the masjid for Tarāwīḥ, and in the last ten nights we strive harder.']],
q:[['m',0,'مَتَى يَسْتَيْقِظُونَ لِلسَّحُورِ؟','When do they wake up for suḥūr?',['قَبْلَ الْفَجْرِ بِسَاعَةٍ','An hour before Fajr'],['بَعْدَ الْفَجْرِ','After Fajr'],['فِي مُنْتَصَفِ اللَّيْلِ','At midnight'],['قَبْلَ الْفَجْرِ بِرُبْعِ سَاعَةٍ','15 minutes before Fajr']],
['m',0,'مَنْ يُعِدُّ السَّحُورَ؟','Who prepares suḥūr?',['أُمُّهُ','His mother'],['أَبُوهُ','His father'],['هُوَ نَفْسُهُ','He does'],['أُخْتُهُ','His sister']],
['m',1,'كَمْ يَقْرَأُ مِنَ الْقُرْآنِ كُلَّ يَوْمٍ؟','How much Qur’an does he read each day?',['جُزْءًا','One juzʾ'],['سُورَةً وَاحِدَةً','One sūrah'],['صَفْحَةً','One page'],['جُزْأَيْنِ','Two juzʾ']],
['t',1,'لَا يَذْهَبُ إِلَى الْعَمَلِ فِي رَمَضَانَ.','He doesn’t go to work in Ramadan.',false],
['m',2,'عَلَى مَاذَا يُفْطِرُونَ؟','What do they break their fast with?',['عَلَى تَمَرَاتٍ وَمَاءٍ','A few dates and water'],['عَلَى الشُّورْبَةِ','Soup'],['عَلَى اللَّبَنِ وَالْخُبْزِ','Yoghurt and bread'],['عَلَى الْعَصِيرِ','Juice']],
['m',2,'مَتَى يَجْتَهِدُونَ أَكْثَرَ؟','When do they strive harder?',['فِي الْعَشْرِ الْأَوَاخِرِ','In the last ten nights'],['فِي أَوَّلِ يَوْمٍ','On the first day'],['فِي يَوْمِ الْعِيدِ','On the day of Eid'],['فِي الْأُسْبُوعِ الْأَوَّلِ','In the first week']]]},

{id:'t07',lv:2,who:['شَابٌّ','A young man'],ctx:'A young man talks about his ʿUmrah trip.',ti:['رِحْلَةُ الْعُمْرَةِ','The ʿUmrah trip'],
p:[['سَافَرْتُ مَعَ وَالِدَيَّ إِلَى مَكَّةَ فِي الْعُطْلَةِ الصَّيْفِيَّةِ لِأَدَاءِ الْعُمْرَةِ. كَانَتِ الرِّحْلَةُ بِالطَّائِرَةِ سِتَّ سَاعَاتٍ.','I travelled with my parents to Makkah in the summer holiday to perform ʿUmrah. The flight was six hours.'],
['لَمَّا رَأَيْتُ الْكَعْبَةَ أَوَّلَ مَرَّةٍ بَكَيْتُ مِنَ الْفَرَحِ. طُفْنَا سَبْعَةَ أَشْوَاطٍ، ثُمَّ سَعَيْنَا بَيْنَ الصَّفَا وَالْمَرْوَةِ، وَكَانَ الْمَسْجِدُ مُزْدَحِمًا جِدًّا.','When I saw the Kaʿbah for the first time I wept with joy. We did seven circuits of ṭawāf, then the saʿy between Ṣafā and Marwah, and the masjid was very crowded.'],
['بَعْدَ ذَلِكَ ذَهَبْنَا إِلَى الْمَدِينَةِ بِالْقِطَارِ، وَصَلَّيْنَا فِي الْمَسْجِدِ النَّبَوِيِّ. وَأَكْثَرُ شَيْءٍ أَعْجَبَنِي هُوَ هُدُوءُ الْمَدِينَةِ وَأَخْلَاقُ أَهْلِهَا.','After that we went to Madinah by train and prayed in the Prophet’s Masjid. What I liked most was the calm of Madinah and the manners of its people.']],
q:[['m',0,'مَعَ مَنْ سَافَرَ؟','Who did he travel with?',['مَعَ وَالِدَيْهِ','His parents'],['مَعَ أَصْدِقَائِهِ','His friends'],['مَعَ أَخِيهِ','His brother'],['وَحْدَهُ','Nobody — alone']],
['m',0,'كَمْ كَانَتْ مُدَّةُ الرِّحْلَةِ بِالطَّائِرَةِ؟','How long was the flight?',['سِتَّ سَاعَاتٍ','Six hours'],['ثَلَاثَ سَاعَاتٍ','Three hours'],['تِسْعَ سَاعَاتٍ','Nine hours'],['سَاعَتَيْنِ','Two hours']],
['m',1,'لِمَاذَا بَكَى؟','Why did he cry?',['مِنَ الْفَرَحِ','Out of joy'],['مِنَ التَّعَبِ','From tiredness'],['مِنَ الْحَرِّ','From the heat'],['لِأَنَّهُ ضَاعَ','He got lost']],
['t',1,'كَانَ الْمَسْجِدُ الْحَرَامُ فَارِغًا تَقْرِيبًا.','The Sacred Masjid was almost empty.',false],
['m',2,'كَيْفَ ذَهَبُوا إِلَى الْمَدِينَةِ؟','How did they get to Madinah?',['بِالْقِطَارِ','By train'],['بِالطَّائِرَةِ','By plane'],['بِالْحَافِلَةِ','By coach'],['بِالسَّيَّارَةِ','By car']],
['m',2,'مَا الَّذِي أَعْجَبَهُ أَكْثَرَ شَيْءٍ؟','What did he like most?',['هُدُوءُ الْمَدِينَةِ وَأَخْلَاقُ أَهْلِهَا','The calm of Madinah and its people’s manners'],['الْأَسْوَاقُ وَالطَّعَامُ','The markets and the food'],['الْفُنْدُقُ الْكَبِيرُ','The big hotel'],['الطَّقْسُ الْحَارُّ','The hot weather']]]},

{id:'t16',lv:2,who:['شَابٌّ','A young man'],ctx:'A young man tells what happened to his elderly neighbour.',ti:['جَارُنَا الْمَرِيضُ','Our sick neighbour'],
p:[['جَارُنَا أَبُو مُحَمَّدٍ رَجُلٌ كَبِيرٌ فِي السِّنِّ، يَعِيشُ وَحْدَهُ فِي الْبَيْتِ الْمُجَاوِرِ. فِي الْأُسْبُوعِ الْمَاضِي لَمْ نَرَهُ فِي الْمَسْجِدِ ثَلَاثَةَ أَيَّامٍ.','Our neighbour Abu Muhammad is an elderly man who lives alone in the house next door. Last week we didn’t see him in the masjid for three days.'],
['فَطَرَقْتُ بَابَهُ أَنَا وَأَبِي، فَوَجَدْنَاهُ مَرِيضًا فِي فِرَاشِهِ لَا يَسْتَطِيعُ الْقِيَامَ. فَاتَّصَلَ أَبِي بِالطَّبِيبِ، وَذَهَبْتُ أَنَا إِلَى الصَّيْدَلِيَّةِ لِأَشْتَرِيَ لَهُ الدَّوَاءَ.','So my father and I knocked on his door, and found him ill in bed, unable to get up. My father phoned the doctor, and I went to the pharmacy to buy his medicine.'],
['وَطَبَخَتْ أُمِّي لَهُ شُورْبَةً، وَبَقِينَا نَزُورُهُ كُلَّ يَوْمٍ حَتَّى شُفِيَ. وَيَوْمَ الْجُمُعَةِ رَجَعَ إِلَى الْمَسْجِدِ وَدَعَا لَنَا كَثِيرًا.','My mother cooked him soup, and we kept visiting him every day until he recovered. On Friday he came back to the masjid and made lots of duʿāʾ for us.']],
q:[['m',0,'مَعَ مَنْ يَعِيشُ أَبُو مُحَمَّدٍ؟','Who does Abu Muhammad live with?',['يَعِيشُ وَحْدَهُ','Nobody — he lives alone'],['مَعَ ابْنِهِ','His son'],['مَعَ زَوْجَتِهِ','His wife'],['مَعَ أَخِيهِ','His brother']],
['m',0,'لِمَاذَا قَلِقُوا عَلَيْهِ؟','Why were they worried about him?',['لَمْ يَرَوْهُ فِي الْمَسْجِدِ ثَلَاثَةَ أَيَّامٍ','He hadn’t been in the masjid for three days'],['سَمِعُوا صَوْتًا مِنْ بَيْتِهِ','They heard a noise from his house'],['اتَّصَلَ بِهِمُ ابْنُهُ','His son phoned them'],['رَأَوُا الطَّبِيبَ عِنْدَهُ','They saw the doctor at his house']],
['m',1,'مَاذَا فَعَلَ الْمُتَكَلِّمُ؟','What did the speaker do?',['ذَهَبَ إِلَى الصَّيْدَلِيَّةِ','Went to the pharmacy'],['اتَّصَلَ بِالطَّبِيبِ','Phoned the doctor'],['طَبَخَ شُورْبَةً','Cooked soup'],['نَظَّفَ الْبَيْتَ','Cleaned the house']],
['t',1,'اتَّصَلَتِ الْأُمُّ بِالطَّبِيبِ.','The mother phoned the doctor.',false],
['m',2,'كَمْ مَرَّةً زَارُوهُ؟','How often did they visit him?',['كُلَّ يَوْمٍ','Every day'],['مَرَّةً وَاحِدَةً','Once'],['كُلَّ أُسْبُوعٍ','Every week'],['يَوْمَ الْجُمُعَةِ فَقَطْ','Only on Friday']],
['m',2,'مَاذَا فَعَلَ أَبُو مُحَمَّدٍ يَوْمَ الْجُمُعَةِ؟','What did Abu Muhammad do on Friday?',['رَجَعَ إِلَى الْمَسْجِدِ وَدَعَا لَهُمْ','Came back to the masjid and made duʿāʾ for them'],['سَافَرَ إِلَى ابْنِهِ','Travelled to his son'],['ذَهَبَ إِلَى الْمُسْتَشْفَى','Went to hospital'],['زَارَهُمْ فِي بَيْتِهِمْ','Visited them at home']]]},

{id:'t14',lv:2,who:['الشَّيْخُ','The shaykh'],ctx:'A shaykh advises new students of knowledge.',ti:['آدَابُ طَالِبِ الْعِلْمِ','Manners of the student'],
p:[['يَا طُلَّابَ الْعِلْمِ، أَوَّلُ شَيْءٍ يَحْتَاجُهُ الطَّالِبُ هُوَ الْإِخْلَاصُ، أَيْ أَنْ يَطْلُبَ الْعِلْمَ لِوَجْهِ اللهِ، لَا لِيَمْدَحَهُ النَّاسُ.','Students of knowledge, the first thing a student needs is sincerity — to seek knowledge for Allah’s sake, not so that people praise him.'],
['وَالثَّانِي الصَّبْرُ، فَالْعِلْمُ لَا يَأْتِي فِي يَوْمٍ وَلَا فِي شَهْرٍ. وَالثَّالِثُ الْعَمَلُ بِالْعِلْمِ، فَمَنْ تَعَلَّمَ وَلَمْ يَعْمَلْ فَكَأَنَّهُ لَمْ يَتَعَلَّمْ.','The second is patience, for knowledge doesn’t come in a day or a month. The third is acting on knowledge: whoever learns and doesn’t act is as if he never learnt.'],
['وَالرَّابِعُ احْتِرَامُ الْمُعَلِّمِ: لَا تُقَاطِعْهُ إِذَا تَكَلَّمَ، وَاسْأَلْ بِأَدَبٍ. وَاكْتُبْ مَا تَسْمَعُ، فَالْعِلْمُ صَيْدٌ وَالْكِتَابَةُ قَيْدُهُ.','The fourth is respecting the teacher: don’t interrupt him when he speaks, and ask politely. And write down what you hear, for knowledge is game and writing is its tether.']],
q:[['m',0,'مَا أَوَّلُ شَيْءٍ يَحْتَاجُهُ الطَّالِبُ؟','What does a student need first?',['الْإِخْلَاصُ','Sincerity'],['الْمَالُ','Money'],['الذَّكَاءُ','Intelligence'],['الْكُتُبُ','Books']],
['m',0,'مَا مَعْنَى الْإِخْلَاصِ هُنَا؟','What does sincerity mean here?',['أَنْ يَطْلُبَ الْعِلْمَ لِوَجْهِ اللهِ','Seeking knowledge for Allah’s sake'],['أَنْ يَدْرُسَ كُلَّ يَوْمٍ','Studying every day'],['أَنْ يَمْدَحَهُ النَّاسُ','Being praised by people'],['أَنْ يَحْفَظَ كَثِيرًا','Memorising a lot']],
['t',1,'يَقُولُ الشَّيْخُ إِنَّ الْعِلْمَ يَأْتِي فِي شَهْرٍ وَاحِدٍ.','The shaykh says knowledge comes in one month.',false],
['m',1,'مَا الشَّيْءُ الثَّالِثُ؟','What is the third thing?',['الْعَمَلُ بِالْعِلْمِ','Acting on knowledge'],['الصَّبْرُ','Patience'],['السَّفَرُ','Travelling'],['احْتِرَامُ الْمُعَلِّمِ','Respecting the teacher']],
['m',2,'مَاذَا يَفْعَلُ الطَّالِبُ إِذَا تَكَلَّمَ الْمُعَلِّمُ؟','What should a student do when the teacher speaks?',['لَا يُقَاطِعُهُ','Not interrupt him'],['يَسْأَلُهُ فَوْرًا','Ask him straight away'],['يَخْرُجُ مِنَ الدَّرْسِ','Leave the lesson'],['يُكَرِّرُ كَلَامَهُ','Repeat his words']],
['m',2,'الْعِلْمُ صَيْدٌ، فَمَا قَيْدُهُ؟','Knowledge is game — what is its tether?',['الْكِتَابَةُ','Writing'],['الْحِفْظُ','Memorising'],['السُّؤَالُ','Asking'],['الْقِرَاءَةُ','Reading']]]},

{id:'t15',lv:3,who:['أُسْتَاذُ النَّحْوِ','A grammar teacher'],ctx:'The first lesson of a grammar course.',ti:['أَقْسَامُ الْكَلَامِ','The parts of speech'],
p:[['الْكَلَامُ فِي اللُّغَةِ الْعَرَبِيَّةِ ثَلَاثَةُ أَقْسَامٍ: اسْمٌ وَفِعْلٌ وَحَرْفٌ. فَالِاسْمُ مَا دَلَّ عَلَى مَعْنًى فِي نَفْسِهِ وَلَمْ يَقْتَرِنْ بِزَمَانٍ، مِثْلُ: كِتَابٍ وَمَسْجِدٍ وَمُحَمَّدٍ.','Speech in Arabic is of three kinds: noun, verb and particle. A noun shows a meaning by itself and is not tied to a time, like book, masjid and Muhammad.'],
['وَالْفِعْلُ مَا دَلَّ عَلَى مَعْنًى فِي نَفْسِهِ وَاقْتَرَنَ بِزَمَانٍ، وَهُوَ ثَلَاثَةُ أَنْوَاعٍ: مَاضٍ مِثْلُ كَتَبَ، وَمُضَارِعٌ مِثْلُ يَكْتُبُ، وَأَمْرٌ مِثْلُ اُكْتُبْ.','A verb shows a meaning by itself and is tied to a time. It has three types: past like kataba, present like yaktubu, and command like uktub.'],
['وَالْحَرْفُ مَا لَا يَظْهَرُ مَعْنَاهُ إِلَّا مَعَ غَيْرِهِ، مِثْلُ: فِي وَمِنْ وَعَلَى. وَمِنْ عَلَامَاتِ الِاسْمِ أَنَّهُ يَقْبَلُ الْأَلِفَ وَاللَّامَ وَالتَّنْوِينَ، وَمِنْ عَلَامَاتِ الْفِعْلِ أَنَّهُ يَقْبَلُ قَدْ.','A particle only shows its meaning together with something else, like fī, min and ʿalā. Signs of a noun include taking al- and tanwīn; a sign of a verb is that it takes qad.']],
q:[['m',0,'كَمْ قِسْمًا لِلْكَلَامِ؟','How many kinds of word are there?',['ثَلَاثَةٌ','Three'],['اثْنَانِ','Two'],['أَرْبَعَةٌ','Four'],['خَمْسَةٌ','Five']],
['m',0,'مَا الَّذِي يُمَيِّزُ الِاسْمَ عَنِ الْفِعْلِ؟','What separates a noun from a verb?',['الِاسْمُ لَا يَقْتَرِنُ بِزَمَانٍ','A noun isn’t tied to a time'],['الِاسْمُ أَطْوَلُ','A noun is longer'],['الِاسْمُ لَا مَعْنَى لَهُ','A noun has no meaning'],['الِاسْمُ يَقْبَلُ قَدْ','A noun takes qad']],
['m',1,'«يَكْتُبُ» فِعْلٌ…','“yaktubu” is which kind of verb?',['مُضَارِعٌ','Present'],['مَاضٍ','Past'],['أَمْرٌ','Command'],['لَيْسَ فِعْلًا','It isn’t a verb']],
['m',2,'أَيُّ هَذِهِ حَرْفٌ؟','Which of these is a particle?',['عَلَى','ʿalā'],['مَسْجِدٌ','masjid'],['كَتَبَ','kataba'],['مُحَمَّدٌ','Muhammad']],
['t',2,'مِنْ عَلَامَاتِ الْفِعْلِ أَنَّهُ يَقْبَلُ التَّنْوِينَ.','One sign of a verb is that it takes tanwīn.',false],
['m',2,'مَا الْعَلَامَةُ الَّتِي ذُكِرَتْ لِلْفِعْلِ؟','Which sign of the verb was mentioned?',['يَقْبَلُ قَدْ','It takes qad'],['يَقْبَلُ الْأَلِفَ وَاللَّامَ','It takes al-'],['يَقْبَلُ التَّنْوِينَ','It takes tanwīn'],['يَقْبَلُ حَرْفَ الْجَرِّ','It takes a preposition']]]},

{id:'t13',lv:3,who:['خَطِيبٌ','A speaker'],ctx:'A short talk on the advice of Luqmān in Sūrat Luqmān.',ti:['وَصَايَا لُقْمَانَ','The advice of Luqmān'],
p:[['فِي سُورَةِ لُقْمَانَ وَصَايَا عَظِيمَةٌ قَالَهَا لُقْمَانُ الْحَكِيمُ لِابْنِهِ. وَأَوَّلُ وَصِيَّةٍ: أَلَّا يُشْرِكَ بِاللهِ، لِأَنَّ الشِّرْكَ ظُلْمٌ عَظِيمٌ.','In Sūrat Luqmān there is great advice which Luqmān the wise gave his son. The first piece of advice: not to associate partners with Allah, because shirk is a tremendous injustice.'],
['ثُمَّ أَمَرَهُ بِإِقَامَةِ الصَّلَاةِ، وَبِالْأَمْرِ بِالْمَعْرُوفِ وَالنَّهْيِ عَنِ الْمُنْكَرِ، وَبِالصَّبْرِ عَلَى مَا يُصِيبُهُ.','Then he told him to establish the prayer, to command good and forbid evil, and to be patient with whatever befalls him.'],
['وَنَهَاهُ عَنِ الْكِبْرِ، فَلَا يُعْرِضُ بِوَجْهِهِ عَنِ النَّاسِ، وَلَا يَمْشِي فِي الْأَرْضِ مَرَحًا، وَأَمَرَهُ أَنْ يَقْصِدَ فِي مَشْيِهِ وَيَخْفِضَ صَوْتَهُ.','And he forbade him from arrogance: not to turn his face away from people, nor walk proudly on the earth; and he told him to walk moderately and lower his voice.']],
q:[['m',0,'لِمَنْ قَالَ لُقْمَانُ هَذِهِ الْوَصَايَا؟','Who did Luqmān give this advice to?',['لِابْنِهِ','His son'],['لِأَصْحَابِهِ','His companions'],['لِقَوْمِهِ','His people'],['لِأَخِيهِ','His brother']],
['m',0,'لِمَاذَا نَهَاهُ عَنِ الشِّرْكِ؟','Why did he forbid shirk?',['لِأَنَّهُ ظُلْمٌ عَظِيمٌ','It is a tremendous injustice'],['لِأَنَّهُ صَعْبٌ','It is difficult'],['لِأَنَّ النَّاسَ يَكْرَهُونَهُ','People dislike it'],['لِأَنَّهُ يُضَيِّعُ الْوَقْتَ','It wastes time']],
['t',1,'أَمَرَهُ بِالصَّبْرِ عَلَى مَا يُصِيبُهُ.','He told him to be patient with what befalls him.',true],
['m',1,'أَيُّ هَذِهِ لَمْ يُذْكَرْ فِي الْجُزْءِ الثَّانِي؟','Which of these was NOT mentioned in the second part?',['الصِّيَامُ','Fasting'],['إِقَامَةُ الصَّلَاةِ','Establishing prayer'],['الْأَمْرُ بِالْمَعْرُوفِ','Commanding good'],['الصَّبْرُ','Patience']],
['m',2,'مَاذَا قَالَ عَنِ الصَّوْتِ؟','What did he say about the voice?',['أَنْ يَخْفِضَهُ','Lower it'],['أَنْ يَرْفَعَهُ','Raise it'],['أَنْ يُحَسِّنَهُ','Beautify it'],['أَلَّا يَتَكَلَّمَ','Don’t speak at all']],
['m',2,'عَنْ أَيِّ خُلُقٍ نَهَاهُ فِي آخِرِ الْكَلَامِ؟','Which trait did he forbid at the end?',['الْكِبْرُ','Arrogance'],['الْكَذِبُ','Lying'],['الْبُخْلُ','Miserliness'],['الْكَسَلُ','Laziness']]]},

{id:'t17',lv:3,who:['خَطِيبٌ','A speaker'],ctx:'A talk on why Muslims should learn Arabic.',ti:['أَهَمِّيَّةُ اللُّغَةِ الْعَرَبِيَّةِ','Why Arabic matters'],
p:[['إِنَّ اللُّغَةَ الْعَرَبِيَّةَ مِفْتَاحُ فَهْمِ الْكِتَابِ وَالسُّنَّةِ، فَقَدْ أَنْزَلَ اللهُ الْقُرْآنَ بِلِسَانٍ عَرَبِيٍّ مُبِينٍ، وَكَانَ النَّبِيُّ ﷺ عَرَبِيًّا.','The Arabic language is the key to understanding the Book and the Sunnah: Allah sent down the Qur’an in a clear Arabic tongue, and the Prophet ﷺ was an Arab.'],
['وَكَانَ السَّلَفُ يَحُثُّونَ عَلَى تَعَلُّمِهَا، وَيَرَوْنَ أَنَّ مَنْ لَا يَعْرِفُ الْعَرَبِيَّةَ يَقَعُ فِي الْخَطَإِ فِي فَهْمِ النُّصُوصِ. فَكَمْ مِنْ مَعْنًى يَتَغَيَّرُ بِتَغَيُّرِ حَرَكَةٍ وَاحِدَةٍ!','The Salaf urged people to learn it, and held that whoever doesn’t know Arabic falls into mistakes in understanding the texts. How many meanings change with the change of a single vowel!'],
['فَابْدَأْ بِالنَّحْوِ وَالصَّرْفِ، وَاحْفَظْ كُلَّ يَوْمٍ كَلِمَاتٍ قَلِيلَةً، وَاقْرَأْ فِي التَّفْسِيرِ، وَتَكَلَّمْ بِالْعَرَبِيَّةِ مَعَ إِخْوَانِكَ وَلَوْ أَخْطَأْتَ، فَالْخَطَأُ طَرِيقُ التَّعَلُّمِ.','So start with grammar and morphology, memorise a few words every day, read tafsīr, and speak Arabic with your brothers even if you make mistakes — mistakes are the road to learning.']],
q:[['m',0,'بِمَاذَا وَصَفَ الْمُتَكَلِّمُ اللُّغَةَ الْعَرَبِيَّةَ؟','How did the speaker describe Arabic?',['مِفْتَاحُ فَهْمِ الْكِتَابِ وَالسُّنَّةِ','The key to understanding the Book and Sunnah'],['أَصْعَبُ لُغَةٍ فِي الْعَالَمِ','The hardest language in the world'],['لُغَةُ التِّجَارَةِ','The language of trade'],['لُغَةٌ قَدِيمَةٌ لَا يَتَكَلَّمُ بِهَا أَحَدٌ','An old language nobody speaks']],
['t',1,'كَانَ السَّلَفُ يَحُثُّونَ عَلَى تَعَلُّمِ الْعَرَبِيَّةِ.','The Salaf urged people to learn Arabic.',true],
['m',1,'مَا الَّذِي قَدْ يُغَيِّرُ الْمَعْنَى؟','What can change the meaning?',['حَرَكَةٌ وَاحِدَةٌ','A single vowel'],['صَوْتُ الْقَارِئِ','The reciter’s voice'],['طُولُ الْجُمْلَةِ','The length of the sentence'],['الْخَطُّ','The handwriting']],
['m',2,'بِمَاذَا يَبْدَأُ الطَّالِبُ؟','What should a student start with?',['بِالنَّحْوِ وَالصَّرْفِ','Grammar and morphology'],['بِالشِّعْرِ','Poetry'],['بِالْبَلَاغَةِ','Rhetoric'],['بِالسَّفَرِ','Travel']],
['m',2,'مَاذَا قَالَ عَنِ الْخَطَإِ؟','What did he say about mistakes?',['هُوَ طَرِيقُ التَّعَلُّمِ','They are the road to learning'],['يَجِبُ أَنْ تَتْرُكَ الْكَلَامَ','You should stop speaking'],['هُوَ عَيْبٌ كَبِيرٌ','They are shameful'],['لَا يَقَعُ فِيهِ الْمُجْتَهِدُ','Hard workers never make them']]]},

{id:'t11',lv:3,who:['مُحَاضِرٌ','A lecturer'],ctx:'A lecture about the life of Imam al-Shāfiʿī.',ti:['الْإِمَامُ الشَّافِعِيُّ','Imam al-Shāfiʿī'],
p:[['وُلِدَ الْإِمَامُ مُحَمَّدُ بْنُ إِدْرِيسَ الشَّافِعِيُّ فِي غَزَّةَ سَنَةَ خَمْسِينَ وَمِائَةٍ لِلْهِجْرَةِ، وَهِيَ السَّنَةُ الَّتِي تُوُفِّيَ فِيهَا الْإِمَامُ أَبُو حَنِيفَةَ. مَاتَ أَبُوهُ وَهُوَ صَغِيرٌ، فَحَمَلَتْهُ أُمُّهُ إِلَى مَكَّةَ.','Imam Muhammad ibn Idrīs al-Shāfiʿī was born in Gaza in 150 AH, the year in which Imam Abū Ḥanīfah died. His father died when he was small, so his mother took him to Makkah.'],
['حَفِظَ الْقُرْآنَ وَهُوَ ابْنُ سَبْعِ سِنِينَ، وَحَفِظَ الْمُوَطَّأَ وَهُوَ ابْنُ عَشْرٍ. وَكَانَ فَقِيرًا، فَكَانَ يَكْتُبُ الْعِلْمَ عَلَى الْعِظَامِ وَالْجُلُودِ، لِأَنَّهُ لَا يَمْلِكُ ثَمَنَ الْوَرَقِ.','He memorised the Qur’an at seven and the Muwaṭṭaʾ at ten. He was poor, so he wrote down knowledge on bones and skins because he couldn’t afford paper.'],
['ثُمَّ رَحَلَ إِلَى الْمَدِينَةِ وَتَعَلَّمَ عَلَى الْإِمَامِ مَالِكٍ، وَبَعْدَ ذَلِكَ رَحَلَ إِلَى الْعِرَاقِ ثُمَّ إِلَى مِصْرَ. وَأَلَّفَ كِتَابَ الرِّسَالَةِ فِي أُصُولِ الْفِقْهِ، وَتُوُفِّيَ فِي مِصْرَ سَنَةَ أَرْبَعٍ وَمِائَتَيْنِ.','Then he travelled to Madinah and studied under Imam Mālik, and after that to Iraq and then Egypt. He wrote al-Risālah on uṣūl al-fiqh, and died in Egypt in 204 AH.']],
q:[['m',0,'أَيْنَ وُلِدَ الشَّافِعِيُّ؟','Where was al-Shāfiʿī born?',['فِي غَزَّةَ','Gaza'],['فِي مَكَّةَ','Makkah'],['فِي الْمَدِينَةِ','Madinah'],['فِي بَغْدَادَ','Baghdad']],
['m',0,'مَنْ تُوُفِّيَ فِي السَّنَةِ الَّتِي وُلِدَ فِيهَا؟','Who died in the year he was born?',['أَبُو حَنِيفَةَ','Abū Ḥanīfah'],['مَالِكٌ','Mālik'],['أَحْمَدُ بْنُ حَنْبَلٍ','Aḥmad ibn Ḥanbal'],['الْبُخَارِيُّ','al-Bukhārī']],
['m',1,'كَمْ كَانَ عُمُرُهُ لَمَّا حَفِظَ الْمُوَطَّأَ؟','How old was he when he memorised the Muwaṭṭaʾ?',['عَشْرَ سِنِينَ','Ten'],['سَبْعَ سِنِينَ','Seven'],['خَمْسَ عَشْرَةَ سَنَةً','Fifteen'],['عِشْرِينَ سَنَةً','Twenty']],
['m',1,'لِمَاذَا كَتَبَ عَلَى الْعِظَامِ؟','Why did he write on bones?',['لِأَنَّهُ لَمْ يَكُنْ يَمْلِكُ ثَمَنَ الْوَرَقِ','He couldn’t afford paper'],['لِأَنَّ الْوَرَقَ لَمْ يَكُنْ مَوْجُودًا','Paper didn’t exist'],['لِأَنَّ شَيْخَهُ أَمَرَهُ بِذَلِكَ','His teacher told him to'],['لِأَنَّهَا أَقْوَى','They were stronger']],
['t',2,'تَعَلَّمَ الشَّافِعِيُّ عَلَى الْإِمَامِ مَالِكٍ فِي الْمَدِينَةِ.','al-Shāfiʿī studied under Imam Mālik in Madinah.',true],
['m',2,'فِي أَيِّ عِلْمٍ أَلَّفَ كِتَابَ الرِّسَالَةِ؟','What is al-Risālah about?',['أُصُولُ الْفِقْهِ','Uṣūl al-fiqh'],['التَّفْسِيرُ','Tafsīr'],['النَّحْوُ','Grammar'],['السِّيرَةُ','Sīrah']],
['m',2,'أَيْنَ تُوُفِّيَ؟','Where did he die?',['فِي مِصْرَ','Egypt'],['فِي الْعِرَاقِ','Iraq'],['فِي مَكَّةَ','Makkah'],['فِي غَزَّةَ','Gaza']]]},

{id:'t12',lv:3,who:['مُحَاضِرٌ','A lecturer'],ctx:'A lecture about the life of Imam al-Bukhārī.',ti:['الْإِمَامُ الْبُخَارِيُّ','Imam al-Bukhārī'],
p:[['الْإِمَامُ الْبُخَارِيُّ هُوَ مُحَمَّدُ بْنُ إِسْمَاعِيلَ، وُلِدَ فِي بُخَارَى سَنَةَ أَرْبَعٍ وَتِسْعِينَ وَمِائَةٍ. مَاتَ أَبُوهُ وَهُوَ صَغِيرٌ، فَرَبَّتْهُ أُمُّهُ.','Imam al-Bukhārī is Muhammad ibn Ismāʿīl. He was born in Bukhārā in 194 AH. His father died when he was small, so his mother raised him.'],
['بَدَأَ يَحْفَظُ الْحَدِيثَ وَهُوَ فِي الْكُتَّابِ قَبْلَ أَنْ يَبْلُغَ الْعَاشِرَةَ. ثُمَّ حَجَّ مَعَ أُمِّهِ وَأَخِيهِ، وَبَقِيَ فِي الْحِجَازِ يَطْلُبُ الْعِلْمَ.','He began memorising hadith at the kuttāb before he was ten. Then he performed Hajj with his mother and brother, and stayed in the Ḥijāz seeking knowledge.'],
['رَحَلَ إِلَى بُلْدَانٍ كَثِيرَةٍ، وَجَمَعَ الصَّحِيحَ فِي سِتَّ عَشْرَةَ سَنَةً، وَكَانَ لَا يَضَعُ فِيهِ حَدِيثًا إِلَّا بَعْدَ أَنْ يَغْتَسِلَ وَيُصَلِّيَ رَكْعَتَيْنِ. وَتُوُفِّيَ قُرْبَ سَمَرْقَنْدَ سَنَةَ سِتٍّ وَخَمْسِينَ وَمِائَتَيْنِ.','He travelled to many lands and compiled the Ṣaḥīḥ over sixteen years, and he would not put a hadith in it until he had bathed and prayed two rakʿahs. He died near Samarqand in 256 AH.']],
q:[['m',0,'مَا اسْمُ الْإِمَامِ الْبُخَارِيِّ؟','What is al-Bukhārī’s name?',['مُحَمَّدُ بْنُ إِسْمَاعِيلَ','Muhammad ibn Ismāʿīl'],['أَحْمَدُ بْنُ مُحَمَّدٍ','Aḥmad ibn Muhammad'],['مُسْلِمُ بْنُ الْحَجَّاجِ','Muslim ibn al-Ḥajjāj'],['مُحَمَّدُ بْنُ إِدْرِيسَ','Muhammad ibn Idrīs']],
['m',0,'مَنْ رَبَّاهُ؟','Who raised him?',['أُمُّهُ','His mother'],['أَبُوهُ','His father'],['جَدُّهُ','His grandfather'],['شَيْخُهُ','His teacher']],
['m',1,'مَعَ مَنْ حَجَّ؟','Who did he perform Hajj with?',['مَعَ أُمِّهِ وَأَخِيهِ','His mother and brother'],['مَعَ أَبِيهِ','His father'],['مَعَ شُيُوخِهِ','His teachers'],['وَحْدَهُ','Nobody — alone']],
['m',2,'كَمْ سَنَةً اسْتَغْرَقَ جَمْعُ الصَّحِيحِ؟','How many years did he spend compiling the Ṣaḥīḥ?',['سِتَّ عَشْرَةَ سَنَةً','Sixteen'],['عَشْرَ سِنِينَ','Ten'],['سِتَّ سِنِينَ','Six'],['عِشْرِينَ سَنَةً','Twenty']],
['m',2,'مَاذَا كَانَ يَفْعَلُ قَبْلَ أَنْ يَضَعَ حَدِيثًا؟','What did he do before adding a hadith?',['يَغْتَسِلُ وَيُصَلِّي رَكْعَتَيْنِ','Bathe and pray two rakʿahs'],['يَصُومُ يَوْمًا','Fast for a day'],['يَسْأَلُ شَيْخَهُ','Ask his teacher'],['يَتَصَدَّقُ','Give charity']],
['t',2,'تُوُفِّيَ الْبُخَارِيُّ فِي بُخَارَى.','al-Bukhārī died in Bukhārā.',false]]}
];

// harder talks: every wrong answer is something the speaker actually mentions
window.TALKS.push(
{id:'h01',lv:3,who:['مُذِيعُ الْمَحَطَّةِ','A station announcer'],ctx:'An announcement at a railway station. Listen for what has CHANGED.',ti:['إِعْلَانٌ فِي الْمَحَطَّةِ','A station announcement'],
p:[['سَيِّدَاتِي وَسَادَتِي، نَعْتَذِرُ عَنْ تَأَخُّرِ الْقِطَارِ الْمُتَّجِهِ إِلَى مَانْشِسْتَرَ، الَّذِي كَانَ مِنَ الْمُقَرَّرِ أَنْ يَنْطَلِقَ فِي السَّاعَةِ الثَّالِثَةِ وَالرُّبْعِ. سَيَنْطَلِقُ الْآنَ فِي الثَّالِثَةِ وَخَمْسٍ وَأَرْبَعِينَ دَقِيقَةً.','Ladies and gentlemen, we apologise for the delay to the train to Manchester, which was due to leave at quarter past three. It will now leave at 3:45.'],
['وَسَبَبُ التَّأْخِيرِ عُطْلٌ فِي الْإِشَارَاتِ قُرْبَ مَحَطَّةِ بِرْمِنْغْهَامَ، لَا سُوءُ الْأَحْوَالِ الْجَوِّيَّةِ كَمَا ذُكِرَ فِي الْإِعْلَانِ السَّابِقِ.','The delay is caused by a signal fault near Birmingham station, not bad weather as the previous announcement said.'],
['وَنَرْجُو مِنَ الْمُسَافِرِينَ الِانْتِبَاهَ إِلَى أَنَّ الْقِطَارَ سَيَقِفُ عَلَى الرَّصِيفِ رَقْمِ تِسْعَةٍ بَدَلًا مِنَ الرَّصِيفِ رَقْمِ أَرْبَعَةٍ، وَأَنَّ الْعَرَبَتَيْنِ الْأُولَى وَالثَّانِيَةَ لِلدَّرَجَةِ الْأُولَى فَقَطْ.','Passengers please note that the train will stand at platform 9 instead of platform 4, and that coaches one and two are first class only.'],
['وَمَنْ يُرِيدُ اسْتِرْدَادَ ثَمَنِ تَذْكِرَتِهِ فَلْيَتَوَجَّهْ إِلَى مَكْتَبِ التَّذَاكِرِ بِجَانِبِ الْمَدْخَلِ الرَّئِيسِيِّ، أَوْ لِيَمْلَأِ الِاسْتِمَارَةَ عَلَى مَوْقِعِنَا خِلَالَ ثَمَانِيَةٍ وَعِشْرِينَ يَوْمًا.','Anyone who wants a refund should go to the ticket office beside the main entrance, or fill in the form on our website within 28 days.']],
q:[['m',0,'مَتَى سَيَنْطَلِقُ الْقِطَارُ الْآنَ؟','When will the train now leave?',['فِي الثَّالِثَةِ وَخَمْسٍ وَأَرْبَعِينَ دَقِيقَةً','3:45'],['فِي الثَّالِثَةِ وَالرُّبْعِ','3:15'],['فِي الثَّالِثَةِ وَالنِّصْفِ','3:30'],['فِي الرَّابِعَةِ وَالرُّبْعِ','4:15']],
['m',1,'مَا سَبَبُ التَّأْخِيرِ؟','What caused the delay?',['عُطْلٌ فِي الْإِشَارَاتِ','A signal fault'],['سُوءُ الْأَحْوَالِ الْجَوِّيَّةِ','Bad weather'],['عُطْلٌ فِي الْقِطَارِ نَفْسِهِ','A fault on the train itself'],['ازْدِحَامٌ فِي مَحَطَّةِ بِرْمِنْغْهَامَ','Crowds at Birmingham station']],
['t',1,'كَانَ الْإِعْلَانُ السَّابِقُ صَحِيحًا.','The previous announcement was correct.',false],
['m',2,'مِنْ أَيِّ رَصِيفٍ يَنْطَلِقُ الْقِطَارُ؟','Which platform does the train leave from?',['الرَّصِيفُ رَقْمُ تِسْعَةٍ','Platform 9'],['الرَّصِيفُ رَقْمُ أَرْبَعَةٍ','Platform 4'],['الرَّصِيفُ رَقْمُ ثَمَانِيَةٍ','Platform 8'],['الرَّصِيفُ رَقْمُ اثْنَيْنِ','Platform 2']],
['m',2,'مَنْ يَجْلِسُ فِي الْعَرَبَتَيْنِ الْأُولَى وَالثَّانِيَةِ؟','Who can sit in coaches one and two?',['رُكَّابُ الدَّرَجَةِ الْأُولَى فَقَطْ','First-class passengers only'],['كُلُّ الرُّكَّابِ','Anyone'],['الْمُسَافِرُونَ إِلَى بِرْمِنْغْهَامَ','People going to Birmingham'],['الْعَائِلَاتُ','Families']],
['m',3,'أَيْنَ مَكْتَبُ التَّذَاكِرِ؟','Where is the ticket office?',['بِجَانِبِ الْمَدْخَلِ الرَّئِيسِيِّ','Beside the main entrance'],['عَلَى الرَّصِيفِ رَقْمِ تِسْعَةٍ','On platform 9'],['عِنْدَ الْمَخْرَجِ الْخَلْفِيِّ','By the back exit'],['فِي مَحَطَّةِ بِرْمِنْغْهَامَ','At Birmingham station']],
['m',3,'خِلَالَ كَمْ يَوْمًا تُمْلَأُ الِاسْتِمَارَةُ؟','Within how many days must the form be filled in?',['ثَمَانِيَةٍ وَعِشْرِينَ','28'],['ثَمَانِيَةَ عَشَرَ','18'],['أَرْبَعَةٍ وَعِشْرِينَ','24'],['تِسْعَةٍ وَعِشْرِينَ','29']]]},

{id:'h02',lv:3,who:['مُوَظَّفَةُ الْعِيَادَةِ','A clinic receptionist'],ctx:'A voicemail from a clinic about an appointment. Keep track of who, when and what.',ti:['رِسَالَةٌ مِنَ الْعِيَادَةِ','A message from the clinic'],
p:[['السَّلَامُ عَلَيْكُمْ، هَذِهِ رِسَالَةٌ مِنْ عِيَادَةِ النُّورِ إِلَى الْأَخِ عُمَرَ. كَانَ مَوْعِدُكَ مَعَ الدُّكْتُورِ سَعِيدٍ يَوْمَ الِاثْنَيْنِ فِي الْعَاشِرَةِ صَبَاحًا، لَكِنَّ الدُّكْتُورَ سَعِيدًا مُسَافِرٌ ذَلِكَ الْأُسْبُوعَ.','Peace be upon you, this is a message from al-Nūr Clinic for brother Umar. Your appointment with Dr Saeed was on Monday at 10 a.m., but Dr Saeed is away that week.'],
['فَعِنْدَنَا خِيَارَانِ: إِمَّا أَنْ تَأْتِيَ فِي الْمَوْعِدِ نَفْسِهِ وَتَرَى الدُّكْتُورَةَ هِنْدًا، وَإِمَّا أَنْ تَنْتَظِرَ الدُّكْتُورَ سَعِيدًا إِلَى يَوْمِ الْخَمِيسِ بَعْدَ الْقَادِمِ فِي الثَّانِيَةِ ظُهْرًا.','So there are two options: either you come at the same time and see Dr Hind, or you wait for Dr Saeed until Thursday week at 2 p.m.'],
['وَأَرْجُو أَلَّا تَأْكُلَ شَيْئًا قَبْلَ الْمَوْعِدِ بِثَمَانِي سَاعَاتٍ، لِأَنَّنَا سَنَأْخُذُ عَيِّنَةَ دَمٍ. أَمَّا الْمَاءُ فَلَا بَأْسَ بِهِ.','Please don’t eat anything for eight hours before the appointment, because we will take a blood sample. Water is fine, though.'],
['اتَّصِلْ بِنَا قَبْلَ يَوْمِ الْجُمُعَةِ عَلَى الرَّقْمِ نَفْسِهِ، وَإِذَا لَمْ نَسْمَعْ مِنْكَ فَسَنُبْقِي مَوْعِدَ يَوْمِ الِاثْنَيْنِ مَعَ الدُّكْتُورَةِ هِنْدٍ.','Call us before Friday on the same number; if we don’t hear from you, we will keep the Monday appointment with Dr Hind.']],
q:[['m',0,'لِمَاذَا تَغَيَّرَ الْمَوْعِدُ؟','Why has the appointment changed?',['لِأَنَّ الدُّكْتُورَ سَعِيدًا مُسَافِرٌ','Dr Saeed is away'],['لِأَنَّ الْعِيَادَةَ مُغْلَقَةٌ يَوْمَ الِاثْنَيْنِ','The clinic is shut on Monday'],['لِأَنَّ عُمَرَ طَلَبَ ذَلِكَ','Umar asked for it'],['لِأَنَّ الدُّكْتُورَةَ هِنْدًا مَرِيضَةٌ','Dr Hind is ill']],
['m',1,'إِذَا أَرَادَ عُمَرُ أَنْ يَرَى الدُّكْتُورَ سَعِيدًا، فَمَتَى يَأْتِي؟','If Umar wants to see Dr Saeed, when should he come?',['يَوْمَ الْخَمِيسِ بَعْدَ الْقَادِمِ ظُهْرًا','Thursday week at 2 p.m.'],['يَوْمَ الِاثْنَيْنِ فِي الْعَاشِرَةِ','Monday at 10'],['يَوْمَ الْخَمِيسِ الْقَادِمِ فِي الْعَاشِرَةِ','This Thursday at 10'],['يَوْمَ الْجُمُعَةِ ظُهْرًا','Friday at 2']],
['m',2,'مَاذَا يَجُوزُ لَهُ قَبْلَ الْمَوْعِدِ؟','What is he allowed to have before the appointment?',['الْمَاءُ','Water'],['أَكْلٌ خَفِيفٌ','A light snack'],['الْعَصِيرُ','Juice'],['لَا شَيْءَ أَبَدًا','Nothing at all']],
['m',2,'لِمَاذَا لَا يَأْكُلُ؟','Why mustn’t he eat?',['سَيَأْخُذُونَ عَيِّنَةَ دَمٍ','They will take a blood sample'],['سَتُجْرَى لَهُ عَمَلِيَّةٌ','He is having an operation'],['سَيُصَوِّرُونَ مَعِدَتَهُ','They will scan his stomach'],['لِأَنَّهُ صَائِمٌ','He is fasting']],
['t',3,'إِذَا لَمْ يَتَّصِلْ عُمَرُ، يُلْغَى الْمَوْعِدُ.','If Umar doesn’t call, the appointment is cancelled.',false],
['m',3,'مَنْ سَيَرَى عُمَرُ إِذَا لَمْ يَتَّصِلْ؟','Who will Umar see if he doesn’t call back?',['الدُّكْتُورَةَ هِنْدًا يَوْمَ الِاثْنَيْنِ','Dr Hind on Monday'],['الدُّكْتُورَ سَعِيدًا يَوْمَ الِاثْنَيْنِ','Dr Saeed on Monday'],['الدُّكْتُورَ سَعِيدًا يَوْمَ الْخَمِيسِ','Dr Saeed on Thursday'],['لَا أَحَدَ','Nobody']]]},

{id:'h03',lv:3,who:['مُحَاضِرٌ','A lecturer'],ctx:'A lecture about the life of Imam Aḥmad ibn Ḥanbal.',ti:['الْإِمَامُ أَحْمَدُ بْنُ حَنْبَلٍ','Imam Aḥmad ibn Ḥanbal'],
p:[['وُلِدَ الْإِمَامُ أَحْمَدُ بْنُ حَنْبَلٍ فِي بَغْدَادَ سَنَةَ أَرْبَعٍ وَسِتِّينَ وَمِائَةٍ، وَتُوُفِّيَ أَبُوهُ وَهُوَ صَغِيرٌ، فَرَبَّتْهُ أُمُّهُ وَشَجَّعَتْهُ عَلَى طَلَبِ الْعِلْمِ.','Imam Aḥmad ibn Ḥanbal was born in Baghdad in 164 AH. His father died when he was young, so his mother raised him and encouraged him to seek knowledge.'],
['وَلَمْ يَكْتَفِ بِعُلَمَاءِ بَغْدَادَ، بَلْ رَحَلَ إِلَى الْكُوفَةِ وَالْبَصْرَةِ وَمَكَّةَ وَالْمَدِينَةِ، وَرَحَلَ إِلَى الْيَمَنِ لِيَسْمَعَ مِنْ عَبْدِ الرَّزَّاقِ الصَّنْعَانِيِّ. وَتَعَلَّمَ عَلَى الشَّافِعِيِّ لَمَّا قَدِمَ الشَّافِعِيُّ بَغْدَادَ.','He was not content with the scholars of Baghdad: he travelled to Kufa, Basra, Makkah and Madinah, and to Yemen to hear hadith from ʿAbd al-Razzāq al-Ṣanʿānī. And he studied under al-Shāfiʿī when al-Shāfiʿī came to Baghdad.'],
['ثُمَّ جَاءَتِ الْمِحْنَةُ، فَقَدْ طُلِبَ مِنَ الْعُلَمَاءِ أَنْ يَقُولُوا إِنَّ الْقُرْآنَ مَخْلُوقٌ، فَأَبَى أَحْمَدُ، فَسُجِنَ وَضُرِبَ فِي عَهْدِ الْمُعْتَصِمِ، فَصَبَرَ وَلَمْ يُغَيِّرْ قَوْلَهُ.','Then came the Trial: scholars were required to say that the Qur’an is created. Aḥmad refused, and he was imprisoned and beaten in the reign of al-Muʿtaṣim, but he was patient and did not change his position.'],
['وَمِنْ أَشْهَرِ كُتُبِهِ الْمُسْنَدُ، وَهُوَ مِنْ أَكْبَرِ كُتُبِ الْحَدِيثِ. وَتُوُفِّيَ فِي بَغْدَادَ سَنَةَ إِحْدَى وَأَرْبَعِينَ وَمِائَتَيْنِ، وَشَهِدَ جَنَازَتَهُ خَلْقٌ كَثِيرٌ.','His best-known book is the Musnad, one of the largest books of hadith. He died in Baghdad in 241 AH, and a vast crowd attended his funeral.']],
q:[['m',0,'أَيْنَ وُلِدَ الْإِمَامُ أَحْمَدُ؟','Where was Imam Aḥmad born?',['فِي بَغْدَادَ','Baghdad'],['فِي الْكُوفَةِ','Kufa'],['فِي الْبَصْرَةِ','Basra'],['فِي الْيَمَنِ','Yemen']],
['m',1,'لِمَاذَا رَحَلَ إِلَى الْيَمَنِ؟','Why did he travel to Yemen?',['لِيَسْمَعَ مِنْ عَبْدِ الرَّزَّاقِ','To hear hadith from ʿAbd al-Razzāq'],['لِيَتَعَلَّمَ عَلَى الشَّافِعِيِّ','To study under al-Shāfiʿī'],['لِيَهْرُبَ مِنَ الْمِحْنَةِ','To escape the Trial'],['لِلتِّجَارَةِ','For trade']],
['t',1,'تَعَلَّمَ أَحْمَدُ عَلَى الشَّافِعِيِّ لَمَّا جَاءَ الشَّافِعِيُّ إِلَى بَغْدَادَ.','Aḥmad studied under al-Shāfiʿī when al-Shāfiʿī came to Baghdad.',true],
['m',2,'مَاذَا طُلِبَ مِنَ الْعُلَمَاءِ فِي الْمِحْنَةِ؟','What were scholars required to do in the Trial?',['أَنْ يَقُولُوا إِنَّ الْقُرْآنَ مَخْلُوقٌ','Say the Qur’an is created'],['أَنْ يَخْرُجُوا مِنْ بَغْدَادَ','Leave Baghdad'],['أَنْ يَتْرُكُوا التَّدْرِيسَ','Stop teaching'],['أَنْ يَكْتُبُوا كُتُبَهُمْ مِنْ جَدِيدٍ','Rewrite their books']],
['m',2,'فِي عَهْدِ أَيِّ خَلِيفَةٍ ضُرِبَ؟','Under which caliph was he beaten?',['الْمُعْتَصِمِ','al-Muʿtaṣim'],['الْمَأْمُونِ','al-Maʾmūn'],['هَارُونَ الرَّشِيدِ','Hārūn al-Rashīd'],['الْمُتَوَكِّلِ','al-Mutawakkil']],
['m',3,'مَتَى تُوُفِّيَ؟','When did he die?',['سَنَةَ إِحْدَى وَأَرْبَعِينَ وَمِائَتَيْنِ','241 AH'],['سَنَةَ أَرْبَعٍ وَسِتِّينَ وَمِائَةٍ','164 AH'],['سَنَةَ أَرْبَعٍ وَمِائَتَيْنِ','204 AH'],['سَنَةَ سِتٍّ وَخَمْسِينَ وَمِائَتَيْنِ','256 AH']]]},

{id:'h04',lv:3,who:['خَطِيبٌ','A speaker'],ctx:'A short talk. Some questions ask what the speaker MEANS, not just what he says.',ti:['الشُّكْرُ','Gratitude'],
p:[['أَيُّهَا الْإِخْوَةُ، كَثِيرٌ مِنَّا إِذَا سُئِلَ عَنْ حَالِهِ ذَكَرَ مَا يَنْقُصُهُ، فَيَقُولُ: لَيْسَ عِنْدِي بَيْتٌ كَبِيرٌ، وَرَاتِبِي قَلِيلٌ، وَسَيَّارَتِي قَدِيمَةٌ. وَيَنْسَى مَا أَعْطَاهُ اللهُ.','Brothers, when many of us are asked how we are, we mention what we lack: I don’t have a big house, my salary is small, my car is old. And we forget what Allah has given us.'],
['زُرْتُ قَبْلَ أُسْبُوعَيْنِ صَدِيقًا فِي الْمُسْتَشْفَى، لَا يَسْتَطِيعُ أَنْ يَمْشِيَ مُنْذُ سَنَةٍ. فَسَأَلْتُهُ عَنْ حَالِهِ فَقَالَ: الْحَمْدُ لِلّٰهِ، عَيْنَايَ تُبْصِرَانِ، وَأُذُنَايَ تَسْمَعَانِ، وَلِسَانِي يَذْكُرُ اللهَ.','Two weeks ago I visited a friend in hospital who hasn’t been able to walk for a year. I asked how he was and he said: Praise be to Allah — my eyes see, my ears hear, and my tongue remembers Allah.'],
['فَخَرَجْتُ مِنْ عِنْدِهِ وَأَنَا أَسْتَحِي مِنْ نَفْسِي؛ هُوَ عَلَى فِرَاشِهِ يَشْكُرُ، وَأَنَا أَمْشِي عَلَى قَدَمَيَّ وَأَشْكُو.','I left him ashamed of myself: he lies in his bed giving thanks, while I walk on my own two feet and complain.'],
['فَالشُّكْرُ لَيْسَ كَلِمَةً بِاللِّسَانِ فَقَطْ، بَلْ هُوَ أَنْ تَسْتَعْمِلَ النِّعْمَةَ فِي طَاعَةِ مَنْ أَعْطَاكَهَا، وَاللهُ يَقُولُ: لَئِنْ شَكَرْتُمْ لَأَزِيدَنَّكُمْ.','Gratitude is not only a word on the tongue; it is using a blessing in obedience to the One who gave it. And Allah says: “If you are grateful, I will surely give you more.”']],
q:[['m',0,'مَا الْمُشْكِلَةُ الَّتِي يَذْكُرُهَا الْخَطِيبُ فِي الْبِدَايَةِ؟','What problem does the speaker describe at the start?',['نَذْكُرُ مَا يَنْقُصُنَا وَنَنْسَى النِّعَمَ','We mention what we lack and forget our blessings'],['النَّاسُ لَا يَسْأَلُونَ عَنْ أَحْوَالِ بَعْضِهِمْ','People don’t ask after each other'],['الْبُيُوتُ غَالِيَةٌ','Houses are expensive'],['الرَّوَاتِبُ قَلِيلَةٌ','Salaries are low']],
['m',1,'مَتَى زَارَ صَدِيقَهُ؟','When did he visit his friend?',['قَبْلَ أُسْبُوعَيْنِ','Two weeks ago'],['قَبْلَ سَنَةٍ','A year ago'],['أَمْسِ','Yesterday'],['قَبْلَ شَهْرٍ','A month ago']],
['m',1,'مَا حَالُ الصَّدِيقِ؟','What is wrong with the friend?',['لَا يَسْتَطِيعُ الْمَشْيَ','He can’t walk'],['لَا يَسْتَطِيعُ أَنْ يُبْصِرَ','He can’t see'],['لَا يَسْتَطِيعُ أَنْ يَسْمَعَ','He can’t hear'],['لَا يَسْتَطِيعُ أَنْ يَتَكَلَّمَ','He can’t speak']],
['m',2,'لِمَاذَا اسْتَحْيَا الْخَطِيبُ مِنْ نَفْسِهِ؟','Why was the speaker ashamed of himself?',['لِأَنَّ الْمَرِيضَ يَشْكُرُ وَهُوَ يَشْكُو','The sick man gives thanks while he complains'],['لِأَنَّهُ تَأَخَّرَ فِي زِيَارَتِهِ','He was late visiting'],['لِأَنَّهُ لَمْ يُحْضِرْ هَدِيَّةً','He brought no gift'],['لِأَنَّ صَدِيقَهُ غَضِبَ مِنْهُ','His friend was angry with him']],
['t',3,'يَرَى الْخَطِيبُ أَنَّ الشُّكْرَ بِاللِّسَانِ يَكْفِي.','The speaker thinks thanking with the tongue is enough.',false],
['m',3,'مَا الشُّكْرُ الْحَقِيقِيُّ عِنْدَ الْخَطِيبِ؟','What is real gratitude, according to the speaker?',['أَنْ تَسْتَعْمِلَ النِّعْمَةَ فِي طَاعَةِ اللهِ','Using blessings in obedience to Allah'],['أَنْ تَقُولَ الْحَمْدُ لِلّٰهِ كَثِيرًا','Saying alḥamdulillāh often'],['أَنْ تَزُورَ الْمَرْضَى','Visiting the sick'],['أَنْ تُعْطِيَ الْفُقَرَاءَ','Giving to the poor']]]}
);

// ---------- Listening: someone speaks, you answer questions about it ----------
// Sources: the hand-written talks above (questions in Arabic and English), the 200+ reading passages and the
// endless site-made stories (English questions), and new talks written by AI on any topic.
const LT_TF=[{a:'صَحِيحٌ',e:'True'},{a:'خَطَأٌ',e:'False'}], LT_NM={a:'لَمْ يُذْكَرْ',e:'Not mentioned'};
const ltShuf=a=>{ a=[...a]; for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
let lt={view:'list', lv:S.ltLv||0, lang:S.ltLang||'mix', cur:null, ans:[], part:-1, plays:0, slow:false, showQ:S.ltShowQ!==false, txt:false, busy:false, exam:S.ltExam!==false, pick:[]};
function ltFromTalk(t){
  return {id:t.id, src:'talk', lv:t.lv, who:t.who, ctx:t.ctx, ti:t.ti, p:t.p, ai:t.ai,
    q:t.q.map(x=>{ if(x[0]==='t'){ const opts=LT_TF.map(o=>({...o})); return {pt:x[1], qa:x[2], qe:x[3], tf:1, opts, ans:x[4]?0:1}; }
      const right={a:x[4][0],e:x[4][1]}, opts=ltShuf([right,...x.slice(5).map(w=>({a:w[0],e:w[1]}))]);
      return {pt:x[1], qa:x[2], qe:x[3], opts, ans:opts.indexOf(right)}; })};
}
function ltFromLib(x){
  const p=x.p.filter(r=>!/\n/.test(r[0])||r[0].length>60).map(r=>[r[0].replace(/\n/g,' '),r[1]]);
  const q=[]; (x.q||[]).forEach(r=>{
    if(r[0]==='tf'){ const opts=[...LT_TF,LT_NM].map(o=>({...o})); q.push({qe:r[1], tf:1, opts, ans:{T:0,F:1,NM:2}[r[2]]}); }
    else if(r[0]==='mc'){ const right={e:r[2]}, opts=ltShuf([right,...r.slice(3).map(w=>({e:w}))]); q.push({qe:r[1], opts, ans:opts.indexOf(right)}); }
    else if(r[0]==='ar'){ const right={a:r[2]}, opts=ltShuf([right,...r.slice(3).map(w=>({a:w}))]); q.push({qe:'Which Arabic did you hear for: '+r[1].replace(/^.*?“|”.*$/g,''), arOpt:1, opts, ans:opts.indexOf(right)}); } });
  return {id:x.id, src:'lib', lv:x.lv==='h'?3:2, ctx:'Listen to this '+(x.ty||'passage')+'.', ti:x.ti, p, q};
}
function ltFromGen(c, lv){
  const p=c.paras.map(par=>[par.map(s=>s.ar).join(' '), par.map(s=>s.en).join(' ')]);
  const q=c.qs.map(r=>{ if(r.type==='tf'){ const opts=[...LT_TF,LT_NM].map(o=>({...o})); return {qe:r.q, tf:1, opts, ans:r.opts.indexOf(r.ans)}; }
    const ar=r.type==='ar'; const opts=r.opts.map(o=>ar?{a:o}:{e:o}); return {qe:ar?r.q.replace('Find the Arabic in the text','Which Arabic did you hear'):r.q, arOpt:ar?1:0, opts, ans:r.opts.indexOf(r.ans)}; });
  return {id:'gen'+Date.now(), src:'gen', lv, ctx:'A story made by the site — new every time.', ti:[c.title&&c.title.ar||'قِصَّةٌ', c.title&&c.title.en||'A story'], p, q};
}
// which language this question shows in
function ltQLang(q,i){ if(!q.qa) return 'en'; return lt.lang==='ar'?'ar':lt.lang==='en'?'en':(i%2===0?'ar':'en'); }

// "Sharp ear": which of these near-identical words did you hear? (letters that are easy to mix up, or a changed vowel)
const LT_CONF=[['ح','ه','خ'],['ع','ء','أ'],['ق','ك'],['س','ص','ث','ش'],['د','ض'],['ت','ط'],['ذ','ز','ظ'],['ب','م']];
const LT_V=['َ','ُ','ِ'];
function ltVariants(w){
  const con=new Set(), vow=new Set(), ch=[...w];
  ch.forEach((c,i)=>{ const g=LT_CONF.find(G=>G.includes(c)); if(g&&!(i===0&&'أء'.includes(c))) g.filter(x=>x!==c&&!(i>0&&x==='أ')).forEach(x=>{ const v=[...ch]; v[i]=x; con.add(v.join('')); }); });
  // a changed short vowel — not on a prefix (وَ فَ بِ لِ) or a hamza seat, and not the case ending
  ch.forEach((c,i)=>{ if(LT_V.includes(c)&&i>=2&&i<ch.length-2&&!'أإاء'.includes(ch[i-1])) LT_V.filter(x=>x!==c).forEach(x=>{ const v=[...ch]; v[i]=x; vow.add(v.join('')); }); });
  con.delete(w); vow.delete(w); return [...ltShuf([...con]),...ltShuf([...vow])];
}
const LT_STOP=new Set(['الذي','التي','الذين','هذا','هذه','ذلك','الله','عليكم','السلام','لانه','لان','ولكن','لكن','حتي','كانت','عندنا']);
function ltEar(item){
  const bare=w=>w.replace(/[ً-ْٰ]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي');
  const qs=[], parts=ltShuf(item.p.map((_,k)=>k));
  for(const k of parts){ if(qs.length>=2) break;
    const words=item.p[k][0].split(/\s+/).map(w=>w.replace(/[.،؛؟!:«»"()﴿﴾]/g,'')).filter(w=>bare(w).length>=4&&!LT_STOP.has(bare(w))&&!/ﷺ|\d/.test(w));
    for(const w of ltShuf(words)){ const v=ltVariants(w); if(v.length>=3){ const right={a:w}, opts=ltShuf([right,...v.slice(0,3).map(x=>({a:x}))]);
      qs.push({pt:k, ear:1, qe:`Sharp ear: which exact word did you hear in part ${k+1}?`, qa:`أَيَّ كَلِمَةٍ سَمِعْتَ فِي الْجُزْءِ رَقْمِ ${'٠١٢٣٤٥٦٧٨٩'[k+1]}؟`, arOpt:1, opts, ans:opts.indexOf(right)}); break; } } }
  return qs;
}
function ltOpen(item){ lsStop(); if(!item.earDone){ item.q=item.q.concat(ltEar(item)); item.earDone=1; }
  lt.cur=item; lt.ans=item.q.map(()=>null); lt.pick=item.q.map(()=>null); lt.part=-1; lt.plays=0; lt.txt=false; lt.view='talk'; renderSpeak(); scrollTo(0,0); }
function lsStop(){ lt.part=-1; lt.playAll=false; if(window.TTS) TTS.stop(); }
function ltPlay(k, all){
  const it=lt.cur; if(!it) return;
  if(lt.exam&&!ltDone()){ lt.slow=false; if(!all) return toast('Exam mode: replay single parts after you check your answers'); if(lt.plays>=2) return toast('Exam mode: you’ve heard it twice — answer, then check'); }
  TTS.stop(); lt.playAll=!!all; lt.part=k; if(k===0||!all) lt.plays++;
  ltMark();
  TTS.say(it.p[k][0], lt.slow?.65:undefined, ()=>{
    if(lt.playAll && k+1<it.p.length){ setTimeout(()=>{ if(lt.playAll&&lt.part===k) ltPlay(k+1,true); }, 700); }
    else { lt.part=-1; lt.playAll=false; ltMark(); } });
}
function ltMark(){ document.querySelectorAll('[data-pt]').forEach(b=>b.classList.toggle('on', +b.dataset.pt===lt.part));
  const pb=$('#ltPlay'); if(pb){ pb.textContent=lt.part>=0?'⏹':'▶'; pb.disabled=lt.part<0&&lt.exam&&!ltDone()&&lt.plays>=2; }
  const st=$('#ltStat'); if(st) st.textContent=lt.part>=0?`Playing part ${lt.part+1} of ${lt.cur.p.length}…`:(lt.exam&&!ltDone()?(lt.plays>=2?'You’ve heard it twice. Choose your answers, then tap “Check my answers”.':`Exam mode: you can hear it twice (${2-lt.plays} left). No slowing down.`):(lt.plays?`Listened ${lt.plays}× — play again or a single part as often as you need`:'Tap ▶ to hear the whole thing, or a numbered part on its own')); }
function ltDone(){ return lt.cur && lt.ans.every(a=>a!==null); }
function ltScore(){ return lt.ans.filter((a,i)=>a===lt.cur.q[i].ans).length; }
function ltMyTalks(){ return (S.myTalks||[]).map(ltFromTalk); }

function renderListen(head,tabs){
  if(lt.view==='talk'&&lt.cur) return renderTalk(head,tabs);
  const best=S.ltBest||{};
  const L=(k,l)=>`<button class="pill ${lt.lv===k?'on':''}" data-llv="${k}">${l}</button>`;
  const G=(k,l)=>`<button class="pill ${lt.lang===k?'on':''}" data-lg="${k}">${l}</button>`;
  const card=t=>{ const b=best[t.id]; return `<button class="dl-card lt-card" data-talk="${t.id}"><div class="ar">${esc(t.ti[0])}</div><div>${esc(t.ti[1])}</div>
     <div class="muted small">${'●'.repeat(t.lv)}${'○'.repeat(3-t.lv)} · ${esc(t.who?t.who[1]:'')} · ${t.q.length} questions${b!=null?` · <b>best ${b}%</b>`:''}</div></button>`; };
  const talks=window.TALKS.filter(t=>!lt.lv||t.lv===lt.lv);
  const mine=(S.myTalks||[]).filter(t=>!lt.lv||t.lv===lt.lv);
  $('#app').innerHTML=head+tabs+`
  <section class="panel"><div class="panel-h"><h2>How it works</h2><span class="muted small">like a real listening exam</span></div>
    <ol class="ir-key small"><li>Pick a talk. You hear <b>someone speaking</b> — an imam, a teacher, a shopkeeper, a lecturer…</li>
    <li>Read the questions first, then listen. In <b>Exam</b> mode you hear it twice and answers are marked at the end; in <b>Practice</b> mode replay any part as often as you like.</li>
    <li>Answer in Arabic or English. Afterwards you can see and hear exactly what was said, with every word tappable.</li></ol>
    <label class="small muted" style="display:block;margin-top:10px">Questions in</label><div>${G('ar','العربية')}${G('en','English')}${G('mix','Mixed')}</div>
    <label class="small muted" style="display:block;margin-top:10px">Mode</label><div><button class="pill ${lt.exam?'on':''}" data-ex="1">🎓 Exam — hear it twice, marked at the end</button><button class="pill ${!lt.exam?'on':''}" data-ex="0">Practice — replay freely, marked as you go</button></div>
    <label class="small muted" style="display:block;margin-top:10px">Level</label><div>${L(0,'All')}${L(1,'●○○ Easy')}${L(2,'●●○ Medium')}${L(3,'●●● Harder')}</div></section>
  <section class="panel"><div class="panel-h"><h2>Talks</h2><span class="muted small">questions in Arabic & English</span></div>
    <div class="dl-grid">${talks.map(card).join('')||'<p class="muted">None at this level.</p>'}</div></section>
  <section class="panel"><div class="panel-h"><h2>Make a new talk</h2><span class="muted small">written for you by AI on any topic — endless</span></div>
    <div class="own-row"><input id="ltTopic" placeholder="e.g. a khutbah on patience, a tour of a museum, a news report"><select id="ltLv"><option value="1">Easy</option><option value="2" selected>Medium</option><option value="3">Harder</option></select>
    <button class="cta" id="ltMake">${lt.busy?'Writing…':'Create'}</button><button class="ghost" id="ltSurprise">🎲 Surprise me</button></div>
    <p class="muted small">AI-written talks are checked automatically for shape, not by a teacher — if something looks odd, ask your teacher.</p>
    ${mine.length?`<div class="dl-grid" style="margin-top:12px">${mine.map(t=>card(t).replace('</button>',`<span class="dl-del" data-ltdel="${t.id}" title="Delete">✕</span></button>`)).join('')}</div>`:''}</section>
  <section class="panel"><div class="panel-h"><h2>Endless practice</h2><span class="muted small">questions in English</span></div>
    <div class="sp-btns" style="flex-wrap:wrap;gap:8px"><button class="ghost" id="ltGenF">🎲 New story — easier</button><button class="ghost" id="ltGenH">🎲 New story — harder</button><button class="ghost" id="ltLib">📚 Random passage from the reading library</button></div></section>`;
  spBindTabs();
  document.querySelectorAll('[data-llv]').forEach(b=>b.onclick=()=>{ lt.lv=+b.dataset.llv; S.ltLv=lt.lv; save(); renderSpeak(); });
  document.querySelectorAll('[data-ex]').forEach(b=>b.onclick=()=>{ lt.exam=b.dataset.ex==='1'; S.ltExam=lt.exam; save(); renderSpeak(); });
  document.querySelectorAll('[data-lg]').forEach(b=>b.onclick=()=>{ lt.lang=b.dataset.lg; S.ltLang=lt.lang; save(); renderSpeak(); });
  document.querySelectorAll('[data-talk]').forEach(b=>b.onclick=e=>{
    if(e.target.dataset.ltdel){ e.stopPropagation(); S.myTalks=(S.myTalks||[]).filter(t=>t.id!==e.target.dataset.ltdel); save(); renderSpeak(); return; }
    const t=window.TALKS.find(x=>x.id===b.dataset.talk)||(S.myTalks||[]).find(x=>x.id===b.dataset.talk); if(t) ltOpen(ltFromTalk(t)); });
  $('#ltGenF').onclick=()=>window.makeComprehension?ltOpen(ltFromGen(makeComprehension({level:'f'}),2)):toast('Not loaded yet — try again');
  $('#ltGenH').onclick=()=>window.makeComprehension?ltOpen(ltFromGen(makeComprehension({level:'h'}),3)):toast('Not loaded yet — try again');
  $('#ltLib').onclick=()=>{ const L=(window.LIB||[]).filter(x=>x.p&&x.q&&x.q.length); if(!L.length) return toast('Not loaded yet — try again'); ltOpen(ltFromLib(L[Math.floor(Math.random()*L.length)])); };
  const make=async topic=>{
    if(lt.busy) return; if(!topic) return toast('Type a topic first');
    if(!window.AIPassage||!AIPassage.talk) return toast('The AI part of the site hasn’t loaded — check your connection');
    lt.busy=true; renderSpeak();
    try{ const t=await AIPassage.talk(topic, +$('#ltLv').value||2); S.myTalks=[t,...(S.myTalks||[])].slice(0,40); save(); lt.busy=false; ltOpen(ltFromTalk(t)); }
    catch(e){ lt.busy=false; renderSpeak(); toast(e.message||'Something went wrong'); }
  };
  $('#ltMake').onclick=()=>make($('#ltTopic').value.trim());
  $('#ltSurprise').onclick=()=>{ const I=['a khutbah about honesty','a museum guide in Cairo','a news report about a new masjid','a doctor’s advice about sleep','a father’s advice to his son','a tour of Madinah','a lecture on the life of Imam Aḥmad','a radio programme about reading','a teacher explaining the five pillars','a story about a generous neighbour','a coach before a football match','an airport announcement','a talk about the seasons','a student describing his first day at university','a talk about the benefits of dates','a lecture about Imam Muslim']; make(I[Math.floor(Math.random()*I.length)]); };
}

function renderTalk(head,tabs){
  const it=lt.cur, done=ltDone(), sc=ltScore(), n=it.q.length;
  const parts=it.p.map((_,k)=>`<button class="lt-pt" data-pt="${k}">${k+1}</button>`).join('');
  const qHTML=it.q.map((q,i)=>{
    const L=ltQLang(q,i), a=lt.ans[i], ok=a===q.ans, ans=a!==null;
    const qt=L==='ar'?`<div class="ar lt-qa" dir="rtl">${esc(q.qa)}</div>`:`<div class="lt-qe">${esc(q.qe)}</div>`;
    const ol=q.arOpt?'ar':L;
    const opts=q.opts.map((o,k)=>{ const t=ol==='ar'?(o.a||o.e):(o.e||o.a); const isAr=ol==='ar'&&o.a;
      return `<button class="rc-o ${isAr?'ar':''} ${ans?(k===q.ans?'right':k===a?'wrong':''):(lt.pick[i]===k?'picked':'')}" data-q="${i}" data-o="${k}" ${ans?'disabled':''}>${esc(t)}</button>`; }).join('');
    const fb=ans?`<div class="lt-fb ${ok?'ok':'no'}">${ok?'✓ Correct':'✗ Not quite'}${q.pt!=null?` · <button class="linkish" data-pt="${q.pt}">🔁 hear part ${q.pt+1} again</button>`:''}${L==='ar'&&q.qe?`<div class="muted small">${esc(q.qe)}</div>`:''}</div>`:'';
    return `<div class="lt-q ${!lt.showQ&&!lt.plays?'lt-hide':''}"><div class="lt-qn">${i+1}</div><div class="lt-qb">${qt}<div class="rc-opts ${q.tf?'tf':''}">${opts}</div>${fb}</div></div>`; }).join('');
  const pct=Math.round(sc/n*100);
  const trans=lt.txt?it.p.map((p,k)=>`<div class="lt-tp"><button class="ghost small" data-pt="${k}">▶ ${k+1}</button><div><div class="ar" dir="rtl">${tapAr(p[0])}</div><div class="muted small">${esc(p[1])}</div></div></div>`).join(''):'';
  $('#app').innerHTML=head+tabs+`
  <section class="panel lt-head"><button class="ghost small" id="ltBack">‹ All talks</button>
    <div class="lt-ctx">${it.who?`<span class="lt-who">${esc(it.who[1])}</span>`:''}${esc(it.ctx||'')}</div>
    ${done||lt.txt?`<div class="ar lt-ti">${esc(it.ti[0])}</div><div class="muted small">${esc(it.ti[1])}</div>`:''}
    <div class="lt-player"><button class="sp-mic" id="ltPlay">▶</button>
      ${lt.exam&&!done?'<div class="muted small">🎓 Exam mode</div>':`<div><div class="lt-parts"><span class="muted small">Parts:</span> ${parts}</div>
      <label class="small"><input type="checkbox" id="ltSlow" ${lt.slow?'checked':''}> 🐢 Slower</label></div>`}</div>
    <p class="muted small" id="ltStat"></p></section>
  <section class="panel"><div class="panel-h"><h2>Questions</h2><span class="muted small">${(lt.exam&&!done?lt.pick:lt.ans).filter(a=>a!==null).length} / ${n} answered</span></div>
    ${!lt.plays&&!lt.showQ?`<p class="muted small">The questions appear once you start listening. <button class="linkish" id="ltPeek">Show them now</button></p>`:''}
    ${qHTML}
    ${done?`<div class="vq-fb ${pct>=70?'ok':'no'}"><b class="rc-score">${sc} / ${n}</b> — ${pct>=90?'excellent, mā shāʾ Allāh!':pct>=70?'well done.':pct>=50?'good effort — listen to the parts you missed again.':'listen again with the transcript, then try another.'}</div>`:''}
    ${lt.exam&&!done?`<div class="sp-btns"><span style="flex:1"></span><button class="cta" id="ltCheck" ${lt.pick.some(x=>x===null)?'disabled':''}>Check my answers</button></div>`:''}
    <div class="sp-btns" style="flex-wrap:wrap">${!lt.txt&&!(lt.exam&&!done)?`<button class="ghost" id="ltTxt">${done?'📜 See & hear what was said':'📜 Show transcript (gives the answers away)'}</button>`:''}
      <span style="flex:1"></span>${done?`<button class="ghost" id="ltRetry">↺ Try again</button><button class="cta" id="ltNext">Next talk ›</button>`:''}</div></section>
  ${lt.txt?`<section class="panel"><div class="panel-h"><h2>What was said</h2><span class="muted small">tap any word for its meaning</span></div>${trans}</section>`:''}`;
  spBindTabs(); ltMark();
  $('#ltBack').onclick=()=>{ lsStop(); lt.view='list'; renderSpeak(); };
  $('#ltPlay').onclick=()=>{ if(lt.part>=0){ lsStop(); ltMark(); } else { const first=!lt.plays; ltPlay(0,true); if(first&&!lt.showQ) renderTalkKeep(); } };
  document.querySelectorAll('[data-pt]').forEach(b=>b.onclick=()=>ltPlay(+b.dataset.pt,false));
  if($('#ltSlow')) $('#ltSlow').onchange=e=>{ lt.slow=e.target.checked; };
  if($('#ltPeek')) $('#ltPeek').onclick=()=>{ lt.showQ=true; S.ltShowQ=true; save(); renderTalkKeep(); };
  const finish=()=>{ it.q.forEach((q,i)=>logReview(lt.ans[i]===q.ans)); const p=Math.round(ltScore()/n*100); S.ltBest=S.ltBest||{}; if(it.src==='talk') S.ltBest[it.id]=Math.max(S.ltBest[it.id]||0,p); S.ltScore=S.ltScore||{n:0,ok:0}; S.ltScore.n+=n; S.ltScore.ok+=ltScore(); save(); };
  if($('#ltCheck')) $('#ltCheck').onclick=()=>{ lsStop(); lt.ans=[...lt.pick]; finish(); renderSpeak(); scrollTo(0,0); };
  document.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{ const i=+b.dataset.q, k=+b.dataset.o; if(lt.ans[i]!==null) return;
    if(lt.exam){ lt.pick[i]=k; return renderTalkKeep(); }
    lt.ans[i]=k;
    if(ltDone()) finish();
    renderTalkKeep(); });
  if($('#ltTxt')) $('#ltTxt').onclick=()=>{ lt.txt=true; renderTalkKeep(); };
  if($('#ltRetry')) $('#ltRetry').onclick=()=>{ lsStop(); lt.ans=it.q.map(()=>null); lt.pick=it.q.map(()=>null); lt.txt=false; lt.plays=0; it.q.forEach(q=>{ if(!q.tf){ const r=q.opts[q.ans]; q.opts=ltShuf(q.opts); q.ans=q.opts.indexOf(r); } }); renderSpeak(); scrollTo(0,0); };
  if($('#ltNext')) $('#ltNext').onclick=()=>{
    if(it.src==='gen') return ltOpen(ltFromGen(makeComprehension({level:it.lv===3?'h':'f'}),it.lv));
    if(it.src==='lib'){ const L=(window.LIB||[]).filter(x=>x.p&&x.q&&x.q.length); return ltOpen(ltFromLib(L[Math.floor(Math.random()*L.length)])); }
    const all=[...window.TALKS,...(S.myTalks||[])], best=S.ltBest||{};
    const pool=all.filter(t=>t.id!==it.id&&(!lt.lv||t.lv===lt.lv)), fresh=pool.filter(t=>best[t.id]==null);
    const t=(fresh.length?fresh:pool)[Math.floor(Math.random()*(fresh.length||pool.length))]; if(t) ltOpen(ltFromTalk(t)); else { lt.view='list'; renderSpeak(); } };
}
// re-render without losing the scroll position or stopping the audio
function renderTalkKeep(){ const y=scrollY, part=lt.part, all=lt.playAll; renderSpeak(); lt.part=part; lt.playAll=all; ltMark(); scrollTo(0,y); }
