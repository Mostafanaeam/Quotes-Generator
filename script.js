const quotes = {
    english: [
        // Islamic Quotes (90)
        "Indeed, with hardship [will be] ease. - Quran 94:6",
        "Allah does not burden a soul beyond that it can bear. - Quran 2:286",
        "So remember Me; I will remember you. - Quran 2:152",
        "And He found you lost and guided [you]. - Quran 93:7",
        "Indeed, Allah is with the patient. - Quran 2:153",
        "Call upon Me; I will respond to you. - Quran 40:60",
        "And whoever relies upon Allah - then He is sufficient for him. - Quran 65:3",
        "My mercy encompasses all things. - Quran 7:156",
        "Do not despair of the mercy of Allah. - Quran 39:53",
        "And We have certainly created man and We know what his soul whispers to him, and We are closer to him than [his] jugular vein. - Quran 50:16",
        "The best of you are those who are best to their families. - Prophet Muhammad (PBUH)",
        "None of you [truly] believes until he loves for his brother that which he loves for himself. - Prophet Muhammad (PBUH)",
        "A good word is charity. - Prophet Muhammad (PBUH)",
        "The strong man is not the one who can overpower others. Rather, the strong man is the one who controls himself when he gets angry. - Prophet Muhammad (PBUH)",
        "Be in this world as if you were a stranger or a traveler. - Prophet Muhammad (PBUH)",
        "Richness is not having many belongings, but richness is contentment of the soul. - Prophet Muhammad (PBUH)",
        "Kindness is a mark of faith, and whoever has not kindness has not faith. - Prophet Muhammad (PBUH)",
        "The best among you is the one who doesn’t harm others with his tongue and hands. - Prophet Muhammad (PBUH)",
        "Seek knowledge from the cradle to the grave. - Prophet Muhammad (PBUH)",
        "Cleanliness is half of faith. - Prophet Muhammad (PBUH)",
        "When you see a person who has been given more than you in money and beauty, look to those who have been given less. - Prophet Muhammad (PBUH)",
        "Do not wish to be like anyone except in two cases: The first is a person, whom Allah has given wealth & he spends it righteously; (the second is) the one whom Allah has given wisdom and he acts according to it and teaches it to others. - Prophet Muhammad (PBUH)",
        "He who does not show mercy to our young ones and acknowledge the honor due to our elders is not one of us. - Prophet Muhammad (PBUH)",
        "It is also charity to utter a good word. - Prophet Muhammad (PBUH)",
        "The most perfect believer in faith is the one whose character is finest and who is kindest to his wife. - Prophet Muhammad (PBUH)",
        "Allah is Beautiful and He loves beauty. - Prophet Muhammad (PBUH)",
        "Trust in Allah, but tie your camel. - Prophet Muhammad (PBUH)",
        "Modesty brings nothing except good. - Prophet Muhammad (PBUH)",
        "Exchange gifts, you will love one another. - Prophet Muhammad (PBUH)",
        "Save yourself from Hell-fire even by giving half a date-fruit in charity. - Prophet Muhammad (PBUH)",
        "Make things easy for people and not difficult. Give people good news and bring them joy, and do not turn them away. - Prophet Muhammad (PBUH)",
        "A person will be with those whom he loves. - Prophet Muhammad (PBUH)",
        "Do not be people without minds of your own, saying that if others treat you well you will treat them well, and that if they do wrong you will do wrong. Instead, accustom yourselves to do good if people do good and not to do wrong if they do evil. - Prophet Muhammad (PBUH)",
        "The greatest of wealth is the richness of the soul. - Prophet Muhammad (PBUH)",
        "Strive always to excel in virtue and truth. - Prophet Muhammad (PBUH)",
        "You will not enter Paradise until you have faith. And you will not complete your faith until you love one another. - Prophet Muhammad (PBUH)",
        "He who has in his heart the weight of a mustard seed of pride shall not enter Paradise. - Prophet Muhammad (PBUH)",
        "Fear Allah wherever you are, follow a bad deed with a good deed and it will wipe it out, and behave well towards the people. - Prophet Muhammad (PBUH)",
        "The best of people are those that bring most benefit to the rest of mankind. - Prophet Muhammad (PBUH)",
        "Take advantage of five before five: your youth before your old age, your health before your illness, your riches before your poverty, your free time before your work, and your life before your death. - Prophet Muhammad (PBUH)",
        "If you want to focus more on Allah in your prayers, focus more on Him outside your prayers. - Yasmin Mogahed",
        "Suffering is a gift. In it is hidden mercy. - Rumi",
        "What you seek is seeking you. - Rumi",
        "Yesterday I was clever, so I wanted to change the world. Today I am wise, so I am changing myself. - Rumi",
        "Don't grieve. Anything you lose comes round in another form. - Rumi",
        "Sell your cleverness and buy bewilderment. - Rumi",
        "Patience is the key to contentment. - Prophet Muhammad (PBUH)",
        "Worldly life is short, so turn to Allah before you return to Allah.",
        "When you don't understand what's happening in your life, just close your eyes, take a deep breath and say: 'O Allah, I know this is your plan, just help me through it.'",
        "Allah makes the impossible possible.",
        "Pray, not only because you need something, but because you have a lot to be thankful for.",
        "No matter what your physical appearance, when you have kindness in your heart, you're the most beautiful person in the world. - Mufti Menk",
        "Don't worry about what people think or say about you. They don't know your story, but Allah does.",
        "When you feel low or sad, look around you. Who are you friends with? Surround yourself with those who remind you of Allah and become happy.",
        "Forgive others as quickly as you expect Allah to forgive you.",
        "The heart that beats for Allah is always a stranger among the hearts that beat for the Dunya.",
        "When love of this world enters the heart, the fear of the Hereafter exits.",
        "Sometimes Allah allows you to hit rock bottom so that you will discover that He is the rock at the bottom.",
        "If you want to talk to Allah, pray. If you want Allah to talk to you, read the Quran.",
        "Tawakkul is having full faith that Allah will take care of you even when things look impossible.",
        "Sabr is not remaining quiet and letting anger build up inside you. Sabr is to talk about what's bothering you without losing control of your emotions.",
        "Allah knows what is in every heart. - Quran 67:13",
        "And whoever fears Allah - He will make for him a way out. - Quran 65:2",
        "Indeed, prayer prohibits immorality and wrongdoing. - Quran 29:45",
        "And speak to people good [words]. - Quran 2:83",
        "And do good; indeed, Allah loves the doers of good. - Quran 2:195",
        "So be patient. Indeed, the promise of Allah is truth. - Quran 30:60",
        "And put your trust in Allah, and sufficient is Allah as a Disposer of affairs. - Quran 33:3",
        "If Allah helps you, none can overcome you. - Quran 3:160",
        "And He is with you wherever you are. - Quran 57:4",
        "Indeed, my Lord is near and responsive. - Quran 11:61",
        "Our Lord, forgive us our sins and the excess [committed] in our affairs. - Quran 3:147",
        "My success is not but through Allah. - Quran 11:88",
        "Has the time not come for those who have believed that their hearts should become humbly submissive at the remembrance of Allah? - Quran 57:16",
        "And seek help through patience and prayer. - Quran 2:45",
        "Indeed, the patient will be given their reward without account. - Quran 39:10",
        "And We have not sent you, [O Muhammad], except as a mercy to the worlds. - Quran 21:107",
        "Say, 'He is Allah, [who is] One.' - Quran 112:1",
        "The life of this world is only the enjoyment of deception. - Quran 3:185",
        "Every soul will taste death. - Quran 3:185",
        "And hold firmly to the rope of Allah all together and do not become divided. - Quran 3:103",
        "O you who have believed, seek help through patience and prayer. Indeed, Allah is with the patient. - Quran 2:153",
        "Allah does not change the condition of a people until they change what is in themselves. - Quran 13:11",
        "And establish prayer and give zakah and bow with those who bow [in worship and obedience]. - Quran 2:43",
        "Indeed, those who believe and do righteous deeds - for them is a reward uninterrupted. - Quran 41:8",
        "And ask forgiveness of your Lord and turn unto Him in repentance. - Quran 11:3",
        "He is the First and the Last, the Ascendant and the Intimate, and He is, of all things, Knowing. - Quran 57:3",
        "So which of the favors of your Lord would you deny? - Quran 55:13",
        "Indeed, to your Lord is the return. - Quran 96:8",
        "Read! In the Name of your Lord, Who has created (all that exists). - Quran 96:1",
        
        // General Motivational (10)
        "The only way to do great work is to love what you do. - Steve Jobs",
        "Innovation distinguishes between a leader and a follower. - Steve Jobs",
        "Stay hungry, stay foolish. - Steve Jobs",
        "Your time is limited, so don't waste it living someone else's life. - Steve Jobs",
        "Code is like humor. When you have to explain it, it’s bad. - Cory House",
        "First, solve the problem. Then, write the code. - John Johnson",
        "Experience is the name everyone gives to their mistakes. - Oscar Wilde",
        "Knowledge is power. - Francis Bacon",
        "Simplicity is the soul of efficiency. - Austin Freeman",
        "Make it work, make it right, make it fast. - Kent Beck"
    ],
    arabic: [
        // Islamic Quotes (90)
        "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا - القرآن 94:6",
        "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا - القرآن 2:286",
        "فَاذْكُرُونِي أَذْكُرْكُمْ - القرآن 2:152",
        "وَوَجَدَكَ ضَالًّا فَهَدَىٰ - القرآن 93:7",
        "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ - القرآن 2:153",
        "ادْعُونِي أَسْتَجِبْ لَكُمْ - القرآن 40:60",
        "وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ - القرآن 65:3",
        "وَرَحْمَتِي وَسِعَتْ كُلَّ شَيْءٍ - القرآن 7:156",
        "لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ - القرآن 39:53",
        "وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ الْوَرِيدِ - القرآن 50:16",
        "خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ - النبي محمد (صلى الله عليه وسلم)",
        "لا يؤمن أحدكم حتى يحب لأخيه ما يحب لنفسه - النبي محمد (صلى الله عليه وسلم)",
        "الكلمة الطيبة صدقة - النبي محمد (صلى الله عليه وسلم)",
        "ليس الشديد بالصرعة، إنما الشديد الذي يملك نفسه عند الغضب - النبي محمد (صلى الله عليه وسلم)",
        "كن في الدنيا كأنك غريب أو عابر سبيل - النبي محمد (صلى الله عليه وسلم)",
        "ليس الغنى عن كثرة العرض، ولكن الغنى غنى النفس - النبي محمد (صلى الله عليه وسلم)",
        "إن الرفق لا يكون في شيء إلا زانه - النبي محمد (صلى الله عليه وسلم)",
        "المسلم من سلم المسلمون من لسانه ويده - النبي محمد (صلى الله عليه وسلم)",
        "اطلبوا العلم من المهد إلى اللحد - النبي محمد (صلى الله عليه وسلم)",
        "الطهور شطر الإيمان - النبي محمد (صلى الله عليه وسلم)",
        "انظروا إلى من هو أسفل منكم ولا تنظروا إلى من هو فوقكم - النبي محمد (صلى الله عليه وسلم)",
        "لا حسد إلا في اثنتين: رجل آتاه الله مالاً فسلطه على هلكته في الحق، ورجل آتاه الله حكمة فهو يقضي بها ويعلمها - النبي محمد (صلى الله عليه وسلم)",
        "ليس منا من لم يرحم صغيرنا ويوقر كبيرنا - النبي محمد (صلى الله عليه وسلم)",
        "والكلمة الطيبة صدقة - النبي محمد (صلى الله عليه وسلم)",
        "أكمل المؤمنين إيماناً أحسنهم خلقاً - النبي محمد (صلى الله عليه وسلم)",
        "إن الله جميل يحب الجمال - النبي محمد (صلى الله عليه وسلم)",
        "اعقلها وتوكل - النبي محمد (صلى الله عليه وسلم)",
        "الحياء لا يأتي إلا بخير - النبي محمد (صلى الله عليه وسلم)",
        "تهادوا تحابوا - النبي محمد (صلى الله عليه وسلم)",
        "اتقوا النار ولو بشق تمرة - النبي محمد (صلى الله عليه وسلم)",
        "يسروا ولا تعسروا، وبشروا ولا تنفروا - النبي محمد (صلى الله عليه وسلم)",
        "المرء مع من أحب - النبي محمد (صلى الله عليه وسلم)",
        "لا تكونوا إمعة - النبي محمد (صلى الله عليه وسلم)",
        "الغنى غنى النفس - النبي محمد (صلى الله عليه وسلم)",
        "إن الله يحب إذا عمل أحدكم عملاً أن يتقنه - النبي محمد (صلى الله عليه وسلم)",
        "لا تدخلون الجنة حتى تؤمنوا، ولا تؤمنوا حتى تحابوا - النبي محمد (صلى الله عليه وسلم)",
        "لا يدخل الجنة من كان في قلبه مثقال ذرة من كبر - النبي محمد (صلى الله عليه وسلم)",
        "اتق الله حيثما كنت، وأتبع السيئة الحسنة تمحها، وخالق الناس بخلق حسن - النبي محمد (صلى الله عليه وسلم)",
        "خير الناس أنفعهم للناس - النبي محمد (صلى الله عليه وسلم)",
        "اغتنم خمساً قبل خمس: شبابك قبل هرمك، وصحتك قبل سقمك، وغناك قبل فقرك، وفراغك قبل شغلك، وحياتك قبل موتك - النبي محمد (صلى الله عليه وسلم)",
        "إذا أردت أن تركز أكثر على الله في صلاتك، ركز عليه أكثر خارج صلاتك. - ياسمين مجاهد",
        "الألم هدية، ففي طياته رحمة خفية. - جلال الدين الرومي",
        "ما تبحث عنه يبحث عنك. - جلال الدين الرومي",
        "بالأمس كنت ذكياً فأردت أن أغير العالم. اليوم أنا حكيم ولذلك سأغير نفسي. - جلال الدين الرومي",
        "لا تحزن، فكل ما تفقده سيعود إليك في هيئة أخرى. - جلال الدين الرومي",
        "بع ذكاءك واشتر الحيرة. - جلال الدين الرومي",
        "الصبر مفتاح الفرج.",
        "الحياة الدنيا قصيرة، فارجع إلى الله قبل أن ترجع إليه.",
        "عندما لا تفهم ما يحدث في حياتك، أغمض عينيك وتنفس بعمق وقل: يا الله، أعلم أن هذه خطتك، فقط أعني عليها.",
        "الله يجعل المستحيل ممكناً.",
        "صل، ليس فقط لأنك تحتاج شيئاً، بل لأن لديك الكثير لتشكر الله عليه.",
        "مهما كان مظهرك، عندما يكون لديك لطف في قلبك، فأنت أجمل شخص في العالم.",
        "لا تقلق بشأن ما يظنه الناس أو يقولونه عنك. هم لا يعرفون قصتك، لكن الله يعرف.",
        "عندما تشعر بالحزن، انظر حولك. من هم أصدقاؤك؟ أحط نفسك بمن يذكرك بالله.",
        "سامح الآخرين بسرعة كما تتوقع أن يسامحك الله.",
        "القلب الذي ينبض لله دائماً غريب بين القلوب التي تنبض للدنيا.",
        "عندما يدخل حب الدنيا القلب، يخرج منه الخوف من الآخرة.",
        "أحياناً يسمح الله لك أن تصل إلى القاع لتكتشف أنه هو الصخرة التي تستند عليها.",
        "إذا أردت أن تتحدث إلى الله، صل. وإذا أردت أن يتحدث الله إليك، اقرأ القرآن.",
        "التوكل هو اليقين التام بأن الله سيعتني بك حتى عندما تبدو الأمور مستحيلة.",
        "الصبر ليس السكوت وترك الغضب يتراكم داخلك. الصبر هو أن تتحدث عما يضايقك دون أن تفقد السيطرة على مشاعرك.",
        "إِنَّ اللَّهَ عَلِيمٌ بِذَاتِ الصُّدُورِ - القرآن 67:13",
        "وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا - القرآن 65:2",
        "إِنَّ الصَّلَاةَ تَنْهَىٰ عَنِ الْفَحْشَاءِ وَالْمُنكَرِ - القرآن 29:45",
        "وَقُولُوا لِلنَّاسِ حُسْنًا - القرآن 2:83",
        "وَأَحْسِنُوا ۛ إِنَّ اللَّهَ يُحِبُّ الْمُحْسِنِينَ - القرآن 2:195",
        "فَاصْبِرْ إِنَّ وَعْدَ اللَّهِ حَقٌّ - القرآن 30:60",
        "وَتَوَكَّلْ عَلَى اللَّهِ ۚ وَكَفَىٰ بِاللَّهِ وَكِيلًا - القرآن 33:3",
        "إِن يَنصُرْكُمُ اللَّهُ فَلَا غَالِبَ لَكُمْ - القرآن 3:160",
        "وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ - القرآن 57:4",
        "إِنَّ رَبِّي قَرِيبٌ مُّجِيبٌ - القرآن 11:61",
        "رَبَّنَا اغْفِرْ لَنَا ذُنُوبَنَا وَإِسْرَافَنَا فِي أَمْرِنَا - القرآن 3:147",
        "وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ - القرآن 11:88",
        "أَلَمْ يَأْنِ لِلَّذِينَ آمَنُوا أَن تَخْشَعَ قُلُوبُهُمْ لِذِكْرِ اللَّهِ - القرآن 57:16",
        "وَاسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ - القرآن 2:45",
        "إِنَّمَا يُوَفَّى الصَّابِرُونَ أَجْرَهُم بِغَيْرِ حِسَابٍ - القرآن 39:10",
        "وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ - القرآن 21:107",
        "قُلْ هُوَ اللَّهُ أَحَدٌ - القرآن 112:1",
        "وَمَا الْحَيَاةُ الدُّنْيَا إِلَّا مَتَاعُ الْغُرُورِ - القرآن 3:185",
        "كُلُّ نَفْسٍ ذَائِقَةُ الْمَوْتِ - القرآن 3:185",
        "وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا - القرآن 3:103",
        "يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللَّهَ مَعَ الصَّابِرِينَ - القرآن 2:153",
        "إِنَّ اللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ يُغَيِّرُوا مَا بِأَنفُسِهِمْ - القرآن 13:11",
        "وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ وَارْكَعُوا مَعَ الرَّاكِعِينَ - القرآن 2:43",
        "إِنَّ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ لَهُمْ أَجْرٌ غَيْرُ مَمْنُونٍ - القرآن 41:8",
        "وَاسْتَغْفِرُوا رَبَّكُمْ ثُمَّ تُوبُوا إِلَيْهِ - القرآن 11:3",
        "هُوَ الْأَوَّلُ وَالْآخِرُ وَالظَّاهِرُ وَالْبَاطِنُ ۖ وَهُوَ بِكُلِّ شَيْءٍ عَلِيمٌ - القرآن 57:3",
        "فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ - القرآن 55:13",
        "إِنَّ إِلَىٰ رَبِّكَ الرُّجْعَىٰ - القرآن 96:8",
        "اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ - القرآن 96:1",

        // General Motivational (10)
        "الطريقة الوحيدة للقيام بعمل عظيم هي أن تحب ما تفعله. - ستيف جوبز",
        "الابتكار هو ما يميز القائد عن التابع. - ستيف جوبز",
        "ابق جائعاً، ابق أحمقاً. - ستيف جوبز",
        "وقتك محدود، فلا تضيعه في عيش حياة شخص آخر. - ستيف جوبز",
        "الكود مثل النكتة. إذا اضطررت لشرحه، فهو سيء. - كوري هاوس",
        "أولاً، حل المشكلة. ثم، اكتب الكود. - جون جونسون",
        "الخبرة هي الاسم الذي يطلقه الجميع على أخطائهم. - أوسكار وايلد",
        "المعرفة قوة. - فرانسيس بيكون",
        "البساطة هي روح الكفاءة. - أوستن فريمان",
        "اجعلها تعمل، اجعلها صحيحة، اجعلها سريعة. - كينت بيك"
    ]
};

const quoteText = document.getElementById('quote-text');
const btnArabic = document.getElementById('btn-arabic');
const btnEnglish = document.getElementById('btn-english');
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('i');
const quoteCard = document.getElementById('quote-card');

// Theme Management
function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    updateThemeIcon(theme);
}

function updateThemeIcon(theme) {
    if (theme === 'light') {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    } else {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
}

// Initialize Theme
const savedTheme = localStorage.getItem('theme');
const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme) {
    setTheme(savedTheme);
} else {
    setTheme(systemPrefersDark ? 'dark' : 'light');
}

themeToggle.addEventListener('click', toggleTheme);

// Quote Generation
function generateQuote(language) {
    // Fade out
    quoteText.style.opacity = 0;
    quoteText.style.transform = 'translateY(10px)';
    
    setTimeout(() => {
        const quoteList = quotes[language];
        const randomIndex = Math.floor(Math.random() * quoteList.length);
        const newQuote = quoteList[randomIndex];
        
        quoteText.textContent = newQuote;
        
        // Set direction and font based on language
        if (language === 'arabic') {
            quoteText.classList.add('arabic');
            quoteText.style.fontFamily = "'Cairo', sans-serif";
            quoteText.style.direction = "rtl";
        } else {
            quoteText.classList.remove('arabic');
            quoteText.style.fontFamily = "'Inter', sans-serif";
            quoteText.style.direction = "ltr";
        }
        
        // Fade in
        quoteText.style.opacity = 1;
        quoteText.style.transform = 'translateY(0)';
    }, 300); // Wait for fade out transition
}

btnArabic.addEventListener('click', () => generateQuote('arabic'));
btnEnglish.addEventListener('click', () => generateQuote('english'));

// Add transition style dynamically to avoid initial flash
setTimeout(() => {
    quoteText.style.transition = 'all 0.5s ease';
}, 100);
