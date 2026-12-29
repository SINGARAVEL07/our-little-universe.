/**
 * ============================================================================
 *  OUR LITTLE UNIVERSE — CENTRAL PERSONALISATION FILE
 * ============================================================================
 *
 *  Everything you might want to customise lives right here!
 *  You do NOT need to understand React to update names, dates, messages,
 *  timeline milestones, jokes, love letters, quiz questions, secret eggs,
 *  bucket list items, or music tracks.
 *
 *  Search for "[Replace" or "[DD" to quickly spot every editable placeholder.
 * ============================================================================
 */

import type {
  BucketListItem,
  ChapterMeta,
  ComplaintCard,
  LikelyToQuestion,
  LoveLetter,
  MusicTrack,
  PretendHateItem,
  QuizQuestion,
  RapidFireItem,
  ReportStat,
  SecretEgg,
  StoryMilestone,
  ThisOrThatItem,
  VisionBoardItem,
  WhoSaidItItem,
} from '../types';

export const COUPLE_CONFIG = {
  siteTitle: 'Our Little Universe',
  yourName: 'Tutu',
  herName: 'Bona',
  herNickname: 'Chota',
  anniversaryDate: '18 January 2026',
  estimatedDuration: '30–45 minutes',
  entranceQuote:
    'Somewhere between all the ordinary days, we created something extraordinary.',
  entranceWelcome: 'Welcome to our little universe.',
  entranceWarning:
    'Warning: This website contains excessive affection, questionable humour and one very annoying person who happens to adore you.',
  entranceButton: "Let's begin our adventure.",
  footerTagline: 'Made with patience, questionable jokes, and a whole lot of love.',
};

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'entrance',
    number: '01',
    title: 'The Entrance',
    subtitle: 'Where the door to our world opens',
    estimatedMinutes: '3–4 min',
    accent: '#e08aa3',
    mapPosition: { x: 10, y: 74 },
    iconName: 'door',
  },
  {
    id: 'story',
    number: '02',
    title: 'Our Story',
    subtitle: 'The pages that brought us here',
    estimatedMinutes: '4–5 min',
    accent: '#c96885',
    mapPosition: { x: 24, y: 42 },
    iconName: 'book',
  },
  {
    id: 'garden',
    number: '03',
    title: 'The Memory Garden',
    subtitle: 'Snapshots, polaroids & little worlds',
    estimatedMinutes: '5–7 min',
    accent: '#769682',
    mapPosition: { x: 40, y: 70 },
    iconName: 'camera',
  },
  {
    id: 'roasting',
    number: '04',
    title: 'The Roasting Dept.',
    subtitle: 'An official investigation (purely factual)',
    estimatedMinutes: '4–5 min',
    accent: '#d9aa38',
    mapPosition: { x: 52, y: 30 },
    iconName: 'flame',
  },
  {
    id: 'letters',
    number: '05',
    title: 'The Little Things',
    subtitle: 'Handwritten envelopes just for you',
    estimatedMinutes: '4–5 min',
    accent: '#8267b2',
    mapPosition: { x: 66, y: 64 },
    iconName: 'mail',
  },
  {
    id: 'games',
    number: '06',
    title: 'The Us Challenge',
    subtitle: 'Playful mini-games about us',
    estimatedMinutes: '4–5 min',
    accent: '#e08aa3',
    mapPosition: { x: 78, y: 34 },
    iconName: 'gamepad',
  },
  {
    id: 'secret',
    number: '07',
    title: 'The Secret Room',
    subtitle: 'Hidden whispers & Easter eggs',
    estimatedMinutes: '3–5 min',
    accent: '#a48dcd',
    mapPosition: { x: 60, y: 84 },
    iconName: 'sparkles',
    isSecret: true,
  },
  {
    id: 'finale',
    number: '08',
    title: 'To Be Continued',
    subtitle: 'Sunset skies & everything ahead',
    estimatedMinutes: '4–5 min',
    accent: '#b85d76',
    mapPosition: { x: 90, y: 54 },
    iconName: 'sunset',
  },
];

// ---------------------------------------------------------------------------
// CHAPTER 02 — OUR STORY (Timeline Milestones)
// ---------------------------------------------------------------------------
export const STORY_MILESTONES: StoryMilestone[] = [
  {
    id: 'milestone-01',
    chapterLabel: 'Page I',
    title: 'How We Met (Lunch & Braveness)',
    date: '8 Jan 2026',
    location: 'Office Lunch',
    shortPreview: 'First lunch, first impression, and how brave you were.',
    story:
      'We first met over lunch. Out of everything about that moment, what stayed with me right away was how genuinely brave you were — I was honestly impressed.',
    handwrittenNote: 'First impression: wow, she is brave.',
    surpriseMessage: 'And somehow that single lunch quietly started my favourite story.',
    photoId: 'story-01',
    illustrationTone: 'blush',
    symbol: 'star',
  },
  {
    id: 'milestone-02',
    chapterLabel: 'Page II',
    title: '“Sohini… But You Can Call Me Soni”',
    date: '8 Jan 2026',
    location: 'Lunch Table',
    shortPreview: 'Our very first conversation — and an unforgettable introduction.',
    story:
      'Our first conversation started at lunch. I introduced myself, and you told me: “My name is Sohini, but you can call me Soni.” Still makes me laugh every single time.',
    handwrittenNote: 'Sohini → Soni → Bona → Chota.',
    photoId: 'story-02',
    illustrationTone: 'lavender',
    symbol: 'coffee',
  },
  {
    id: 'milestone-03',
    chapterLabel: 'Page III',
    title: 'My First Office Favourite Moment',
    date: 'Jan 2026',
    location: 'Office',
    shortPreview: 'She said I was her favourite — then came the eye contact.',
    story:
      'You told me I was your favourite in the office. And the very next day, I made eye contact with you for the first time inside the office.',
    handwrittenNote: 'That eye contact definitely rewound in my head all day.',
    photoId: 'story-03',
    illustrationTone: 'butter',
    symbol: 'sparkle',
  },
  {
    id: 'milestone-04',
    chapterLabel: 'Page IV',
    title: '“What Are We?” — We Became One',
    date: '18 Jan 2026',
    location: 'Our Beginning',
    shortPreview: 'Temple, beach, cooking food, and the sweetest yes.',
    story:
      'I fell for you hard and finally asked you, “What are we?” And you looked at me with the cutest checklist in history: “Will you take care of me? Will you cook me food? Will you take me to the temple and the beach?” On 18 January 2026, we became one.',
    handwrittenNote: 'Spoiler: yes, yes, yes, and always yes.',
    surpriseMessage: '18/01/2026 — the day Bona & Tutu officially began.',
    photoId: 'story-04',
    illustrationTone: 'blush',
    symbol: 'heart',
  },
  {
    id: 'milestone-05',
    chapterLabel: 'Page V',
    title: 'My Birthday Boating Date',
    date: 'My Birthday',
    location: 'On the Water',
    shortPreview: 'One of our absolute best dates together.',
    story:
      'We spent my birthday going boating together — easily one of the best dates we have ever had.',
    handwrittenNote: 'Best birthday gift? Just getting to be there with you.',
    photoId: 'story-05',
    illustrationTone: 'butter',
    symbol: 'music',
  },
  {
    id: 'milestone-06',
    chapterLabel: 'Page VI',
    title: 'Our Best Trip — Pondicherry',
    date: 'Best Trip',
    location: 'Pondicherry',
    shortPreview: 'The trip that still feels like pure magic.',
    story:
      'Pondicherry! Hands down our best trip together — memories I never want to fade.',
    handwrittenNote: 'Take us back to Pondicherry anytime.',
    photoId: 'pondicherry-01',
    illustrationTone: 'sage',
    symbol: 'map',
  },
  {
    id: 'milestone-07',
    chapterLabel: 'Page VII',
    title: 'The Iconic Brinjal Curry Lunch',
    date: 'One Special Lunch',
    location: 'Lunch Table',
    shortPreview: 'Her friends said disaster. I ate every single bite.',
    story:
      'She made me brinjal curry for lunch! Her friends said it was a total disaster 😂😂😂 — but I ate it fully and was honestly so happy. Seeing the effort she put into cooking for me made it taste like the best meal ever.',
    handwrittenNote: 'Review: 100/10 effort, 1000/10 heart. Would finish the whole box again.',
    surpriseMessage: 'Official notice: I will happily eat anything you cook for me, Bona.',
    photoId: 'story-07',
    illustrationTone: 'lavender',
    symbol: 'flower',
  },
  {
    id: 'milestone-08',
    chapterLabel: 'Page VIII',
    title: 'Right Here, Right Now',
    date: 'Today',
    location: 'Our Little Universe',
    shortPreview: 'Still collecting moments, still laughing, still us.',
    story:
      'From lunch on 8 January to becoming one on 18 January, to boating and Pondicherry — I built this little universe just to keep our story safe in one place.',
    handwrittenNote: 'And the best pages haven’t even been written yet.',
    photoId: 'story-08',
    illustrationTone: 'blush',
    symbol: 'moon',
  },
];

// ---------------------------------------------------------------------------
// CHAPTER 04 — THE ROASTING DEPARTMENT
// ---------------------------------------------------------------------------
export const TEASING_MESSAGES: string[] = [
  'Your drama deserves its own streaming platform.',
  'I would argue with you, but I already know you’ll somehow win.',
  'Being this adorable should require a licence.',
  'You are my favourite headache.',
  'I was a peaceful person before you entered my life.',
  'Scientific research confirms you take at least 42% longer to get ready than you claim.',
  'If overthinking were an Olympic sport, I’d be polishing your gold medal.',
  'You somehow turn “I’m not hungry” into eating half of my food.',
  'Congratulations: you have successfully occupied my brain rent-free.',
  'Sometimes I look at you and think: wow, how did I end up with this much chaos in one tiny human?',
  'I’m still officially defending that brinjal curry against your friends — I ate every single bite happily.',
  'I still laugh about the way you introduced yourself as “Sohini, but you can call me Soni” at lunch.',
  'Kiki officially signs every complaint about Bona… and then immediately buys her snacks.',
  'If princess treatment were a full-time job, Tutu still wouldn’t take a single day off.',
  'You say “don’t irritate me” — I hear “please do it slightly cuter next time”.',
  'Your brinjal curry gave your friends trauma and gave me pure happiness. Balance.',
  'Reminder: 2027 has a strict “no scolding Bona” policy (violators owe extra shopping).',
];

export const COMPLAINT_CARDS: ComplaintCard[] = [
  {
    id: 'comp-01',
    caseNumber: 'CASE #042',
    title: 'Unauthorized Distraction',
    evidence:
      'I try to stay productive and focused. Then you exist, send one message, or smile once. Productivity drops to 0%.',
    verdict: 'Guilty of being far too charming.',
    severity: 'Critical',
  },
  {
    id: 'comp-02',
    caseNumber: 'CASE #089',
    title: 'Suspicious “I’m Five Minutes Away” Claims',
    evidence:
      'Forensic investigation indicates “five minutes” can range anywhere from 11 minutes to a small geological era.',
    verdict: 'Worth the wait anyway (annoyingly).',
    severity: 'Extreme',
  },
  {
    id: 'comp-03',
    caseNumber: 'CASE #104',
    title: 'Winning Arguments With Unfair Tactics',
    evidence:
      'Making a cute face mid-argument should be illegal under international debate rules.',
    verdict: 'Case dismissed. You win again.',
    severity: 'Unforgivable',
  },
  {
    id: 'comp-04',
    caseNumber: 'CASE #217',
    title: 'Excessive Cuteness After Acting Annoyed',
    evidence:
      'Subject tries to look intimidating when annoyed. Result: looks approximately like a grumpy kitten.',
    verdict: 'Surprisingly Cute',
    severity: 'Surprisingly Cute',
  },
  {
    id: 'comp-05',
    caseNumber: 'CASE #305',
    title: 'The Brinjal Curry Incident',
    evidence:
      'Her friends officially declared the brinjal curry a “total disaster” 😂😂😂. Meanwhile, Tutu happily finished every last bite.',
    verdict: 'Effort = priceless. Meal = finished completely.',
    severity: 'Surprisingly Cute',
  },
  {
    id: 'comp-06',
    caseNumber: 'CASE #411',
    title: 'Permanent Rental of My Attention',
    evidence:
      'Even when we are doing completely normal things, I still end up looking over at you.',
    verdict: 'Sentenced to infinite affection.',
    severity: 'Surprisingly Cute',
  },
  {
    id: 'comp-07',
    caseNumber: 'CASE #509',
    title: 'Suspiciously Effective Eye Contact',
    evidence:
      'One single eye contact across the office completely disrupted Tutu’s entire nervous system.',
    verdict: 'Guilty of instant butterflies.',
    severity: 'Critical',
  },
  {
    id: 'comp-08',
    caseNumber: 'CASE #612',
    title: 'Demanding Maximum Princess Treatment',
    evidence:
      'Subject expects Kiki to buy everything, give zero rules, zero scolding, and keep her healthy.',
    verdict: 'Approved for all of 2027 and beyond.',
    severity: 'Surprisingly Cute',
  },
  {
    id: 'comp-09',
    caseNumber: 'CASE #704',
    title: 'Turning Every Trip Into a Core Memory',
    evidence:
      'From boating on my birthday to Pondicherry nights, Bona makes ordinary places feel unforgettable.',
    verdict: 'Sentenced to many more trips together.',
    severity: 'Extreme',
  },
];

export const PRETEND_HATE_ITEMS: PretendHateItem[] = [
  {
    id: 'ph-01',
    whatYouDo: 'When you ask me twenty questions during a movie.',
    whatISay: '“Shhh, we’re literally watching the same scene!”',
    whatIActuallyThink: 'I love hearing your commentary way more than the actual movie.',
  },
  {
    id: 'ph-02',
    whatYouDo: 'When you steal my spot / hoodie / blanket.',
    whatISay: '“Hey! That was mine!”',
    whatIActuallyThink: 'It looks ten times better on you anyway.',
  },
  {
    id: 'ph-03',
    whatYouDo: 'When you take forever deciding what to eat.',
    whatISay: '“Please just pick literally anything.”',
    whatIActuallyThink: 'I’d happily debate dinner options with you for an hour.',
  },
  {
    id: 'ph-04',
    whatYouDo: 'When you ask me the cutest checklist questions before saying yes.',
    whatISay: '“Okay okay, let me think about it…”',
    whatIActuallyThink: 'I already knew it was yes to taking care of you, cooking for you, temples, and beaches.',
  },
  {
    id: 'ph-05',
    whatYouDo: 'When you pretend to be super serious and brave for 2 seconds before laughing.',
    whatISay: '“Okay okay, boss madam!”',
    whatIActuallyThink: 'That exact combination of brave and cute is my favourite thing about you.',
  },
  {
    id: 'ph-06',
    whatYouDo: 'When you act surprised that Kiki remembers tiny details about you.',
    whatISay: '“It’s just a good memory.”',
    whatIActuallyThink: 'Actually, I just love paying attention to everything about Bona.',
  },
];

export const LIKELY_TO_QUESTIONS: LikelyToQuestion[] = [
  {
    id: 'lt-01',
    prompt: 'Who is more likely to fall asleep first during a movie?',
    likelyAnswer: 'her',
    explanation: 'You know it’s true — Tutu stays awake guarding the remote every time!',
  },
  {
    id: 'lt-02',
    prompt: 'Who is more likely to laugh at a completely inappropriate moment?',
    likelyAnswer: 'both',
    explanation: 'Honestly, if we make eye contact, it’s completely over for both of us.',
  },
  {
    id: 'lt-03',
    prompt: 'Who is more likely to say “I’m fine” when something is definitely funny or dramatic?',
    likelyAnswer: 'her',
    explanation: 'With full investigative intuition, the verdict stands.',
  },
  {
    id: 'lt-04',
    prompt: 'Who is more likely to take 47 photos just to pick the first one?',
    likelyAnswer: 'her',
    explanation: 'And I will happily be the unpaid photographer every single time.',
  },
  {
    id: 'lt-05',
    prompt: 'Who is more likely to over-plan a tiny trip or surprise?',
    likelyAnswer: 'me',
    explanation: 'Exhibit A: this entire website.',
  },
  {
    id: 'lt-06',
    prompt: 'Who is more likely to break the “no irritating Bona” rule first?',
    likelyAnswer: 'me',
    explanation: 'Guilty — but only because annoying you is way too adorable.',
  },
  {
    id: 'lt-07',
    prompt: 'Who is more likely to make a legendary food memory (like brinjal curry)?',
    likelyAnswer: 'her',
    explanation: 'Unbeatable effort. 100/10 heart every single time.',
  },
  {
    id: 'lt-08',
    prompt: 'Who is more likely to say “let’s plan our next trip to Tirupati or Pondicherry”?',
    likelyAnswer: 'both',
    explanation: 'Bags are basically half-packed already!',
  },
];

export const GIRLFRIEND_REPORT_STATS: ReportStat[] = [
  {
    id: 'stat-drama',
    label: 'Drama Level (Fictional)',
    score: 92,
    displayValue: '92 / 100',
    note: 'Oscar-nominated performances available daily.',
    color: '#e08aa3',
  },
  {
    id: 'stat-cute',
    label: 'Cuteness Level',
    score: 100,
    displayValue: '1,000% (Chart Broken)',
    note: 'Scientists attempted to measure it and simply gave up.',
    color: '#c96885',
  },
  {
    id: 'stat-stubborn',
    label: 'Stubbornness',
    score: 88,
    displayValue: '88 / 100',
    note: 'Occasionally rivals a very determined brick wall.',
    color: '#8267b2',
  },
  {
    id: 'stat-distract',
    label: 'Ability to Distract Me',
    score: 99,
    displayValue: '99.9%',
    note: 'Single smile instantly voids all existing schedules.',
    color: '#d9aa38',
  },
  {
    id: 'stat-attention',
    label: 'Ability to Steal My Attention',
    score: 97,
    displayValue: 'Effortless',
    note: 'Still hasn’t returned it. Honestly not asking for it back.',
    color: '#769682',
  },
];

// ---------------------------------------------------------------------------
// CHAPTER 05 — THE LITTLE THINGS I LOVE (Handwritten Envelopes)
// ---------------------------------------------------------------------------
export const LOVE_LETTERS: LoveLetter[] = [
  {
    id: 'letter-01',
    title: 'Things I adore about you',
    sealColor: 'rose',
    subtitle: 'Open when you want to know the obvious',
    salutation: 'My dearest Bona,',
    paragraphs: [
      'From the very first lunch on 8 January 2026, I adored how brave you are. You didn’t put on a mask or try to be someone else — you just sat there being completely, fearlessly yourself, and it impressed me more than I knew how to say.',
      'I adore the way you went from “My name is Sohini, but you can call me Soni” to Bona, Chota, and somehow the single person my heart looks for first every single day.',
      'I adore your warmth, your laughter, the way you turn ordinary office hours into memories I secretly replay on my way home, and the way you make even simple lunches feel like celebrations.',
      'I could honestly spend years trying to list the big reasons I love you, yet somehow it’s always the tiny, effortless things about you that undo me the fastest and stay with me the longest.',
    ],
    postscript: 'P.S. You are really, unfairly easy to adore.',
    handwrittenLine: 'Always my favourite person in the room.',
  },
  {
    id: 'letter-02',
    title: 'Things you don’t realise about yourself',
    sealColor: 'lavender',
    subtitle: 'A mirror of how I see you',
    salutation: 'Hey Chota,',
    paragraphs: [
      'You might not always realise how much warmth, courage, and light you quietly carry into a room. Even when you think you’re just having a normal day, your presence changes the entire atmosphere for me.',
      'Even on stressful or tiring office days, one glance across the room or one quick laugh with you completely resets my mood. You have this rare gift of making people feel seen and alive just by being nearby.',
      'You are stronger than you give yourself credit for, kinder than you notice, and more lovable than you could ever measure.',
      'I wish you could borrow my eyes for just five minutes. You’d finally understand why I look at you the way I do — and why I built an entire little universe just to try to hold a fraction of what you mean to me.',
    ],
    postscript: 'P.S. You make every space feel lighter just by walking into it.',
    handwrittenLine: 'Truly, you have no idea.',
  },
  {
    id: 'letter-03',
    title: 'Little things I notice',
    sealColor: 'sage',
    subtitle: 'Yes, I actually pay attention',
    salutation: 'Just so you know,',
    paragraphs: [
      'I notice way more than I ever say out loud. I notice the way your eyes light up when you’re excited to tell me something. I notice when you pretend to be super serious and brave for two seconds before breaking into a smile.',
      'I noticed how hard you tried the day you cooked brinjal curry for my lunch — even when your friends teased you and called it a disaster. What they didn’t understand is that I finished every single bite with a full heart, because knowing you spent your time and effort to cook for me made it taste like the best meal in the world.',
      'I notice the little way you ask questions, the way you care deeply, the quiet comfort of sitting beside you on a boat on my birthday, and the peace of standing next to you by the waves in Pondicherry.',
      'People think love is only grand gestures. I think love is quietly collecting every single small detail about someone and keeping it safe forever.',
    ],
    postscript: 'P.S. I will happily finish every single meal you ever cook for me.',
    handwrittenLine: 'Collected carefully in my memory.',
  },
  {
    id: 'letter-04',
    title: 'Why you’re special',
    sealColor: 'butter',
    subtitle: 'In case you ever forget',
    salutation: 'Dear Soni,',
    paragraphs: [
      'What makes you special isn’t just one dramatic moment — it’s how naturally you make life feel brighter, funnier, softer, and more meaningful all at once.',
      'Whether we’re boating on my birthday, wandering through Pondicherry at night, laughing about old jokes, or just making eye contact across the office, everything genuinely feels better simply because you are there.',
      'When I asked you “What are we?” before 18 January 2026, you didn’t ask for anything flashy. You asked the purest, sweetest questions: “Will you take care of me? Will you cook me food? Will you take me to the temple and the beach?” That moment alone showed me what kind of heart you have.',
      'Out of all the chaos and timing in the world, finding someone who feels like both my favourite adventure and my safest home is rare. I never take that for granted.',
    ],
    postscript: 'P.S. Thank you for being unmistakably, unapologetically you.',
    handwrittenLine: 'One in a universe.',
  },
  {
    id: 'letter-05',
    title: 'Things I never want you to forget',
    sealColor: 'plum',
    subtitle: 'Keep this one close',
    salutation: 'On good days and hard days alike,',
    paragraphs: [
      'Never forget that you are deeply loved, cherished, respected, and cared for — not just on celebrations and trips, but on the quietest, messiest, hardest days too.',
      'You never have to carry heavy worries alone. Whenever your mind feels noisy or your heart feels tired, remember that Tutu (aka Kiki) is right here on your team, ready to listen, hold space, make you laugh, and remind you how capable you are.',
      'No rules, no restrictions, no unnecessary scolding — just a safe space where you are free to breathe, grow, chase your dreams, learn new things, and be completely yourself.',
      'Come back and open this envelope whenever you need a reminder of how much you matter to me.',
    ],
    postscript: 'P.S. I am always, endlessly in your corner.',
    handwrittenLine: 'Always your safe place.',
  },
  {
    id: 'letter-06',
    title: 'What makes me smile',
    sealColor: 'rose',
    subtitle: 'Spoiler: most of it is you',
    salutation: 'Little confession:',
    paragraphs: [
      'Remember when I asked “What are we?” and you answered with the cutest checklist in history — taking care of you, cooking food, temple visits, and beach trips? Still makes me smile like an idiot every single time.',
      'I smile remembering “My name is Sohini, but you can call me Soni.” I smile remembering the day you said I was your favourite in the office, and the exact second we made eye contact the next day.',
      'I smile thinking about your friends roasting that brinjal curry while I quietly enjoyed every bite. I smile looking through our Pondicherry photos, our birthday photos, and every silly clip in our Memory Garden.',
      'Honestly, if anyone ever catches me smiling at my phone for no visible reason, there is a 100% chance it is because of you, Bona.',
    ],
    postscript: 'P.S. Thank you for being my favourite notification and my favourite laugh.',
    handwrittenLine: 'Instant sunshine.',
  },
  {
    id: 'letter-07',
    title: 'Things I wish I could tell you every day',
    sealColor: 'lavender',
    subtitle: 'Even when words run short',
    salutation: 'If I could pause time for a second,',
    paragraphs: [
      'I wish I could tell you every single morning how proud I am of you — of the courage you show, the kindness you give, and the person you are becoming.',
      'I am grateful for every laugh since 8 January 2026. I am grateful for your “yes” on 18 January 2026. I am grateful for every ordinary day that you quietly turned extraordinary.',
      'Life gets busy and clocks move way too fast, so I tucked these words right here to make sure you never go a day wondering whether you are appreciated, valued, or deeply loved.',
      'You are my favourite chapter so far, and I cannot wait to keep writing the rest of this story with you.',
    ],
    postscript: 'P.S. I love you more than any website could ever hold.',
    handwrittenLine: 'Every single day.',
  },
  {
    id: 'letter-08',
    title: 'For the days you doubt yourself',
    sealColor: 'sage',
    subtitle: 'Open whenever life feels heavy',
    salutation: 'My brave little Bona,',
    paragraphs: [
      'I know there will be days when everything feels like too much — days when you feel tired, overwhelmed, or unsure of yourself. On those days, I want you to pause and remember the brave girl who impressed me at our very first lunch.',
      'You do not have to be perfect every second. You are allowed to rest, to laugh through mistakes, to learn at your own pace, and to lean on me whenever your shoulders feel heavy.',
      'Look how far we’ve already come — and look at everything waiting ahead of us in 2027. Take one gentle step at a time. I’ll be right beside you for every single one.',
    ],
    postscript: 'P.S. Take a deep breath, drink some water, and let Tutu take care of you today.',
    handwrittenLine: 'You are stronger than you know.',
  },
  {
    id: 'letter-09',
    title: 'Everything I felt from 8 Jan to 18 Jan',
    sealColor: 'butter',
    subtitle: 'Ten days that changed my whole life',
    salutation: 'Funny how fast magic happens,',
    paragraphs: [
      'On 8 January 2026, it was supposed to be just another ordinary lunch. Then you introduced yourself — “Sohini, call me Soni” — and somehow, quietly, my whole year tilted toward you.',
      'Over the next ten days, hearing that I was your favourite in the office and catching your eye across the room felt like something straight out of a movie I didn’t want to pause.',
      'By 18 January 2026, I knew I didn’t want to keep guessing anymore. Asking “What are we?” and hearing your sweet checklist made my heart feel lighter and fuller than it ever had before.',
      'Ten days is all it took for a stranger at lunch to become my favourite person in the universe.',
    ],
    postscript: 'P.S. Thank goodness I sat down for lunch on 8 January.',
    handwrittenLine: 'Best ten days of my life.',
  },
  {
    id: 'letter-10',
    title: 'Our 2027 promise to you, Bona',
    sealColor: 'rose',
    subtitle: 'My heart on paper for the year ahead',
    salutation: 'Dear future us,',
    paragraphs: [
      'Looking at our 2027 Vision Board makes my eyes genuinely happy. I want to walk with you up to Thirumala Tirupati, seek blessings together, and travel to places we haven’t even dreamed up yet.',
      'I want us to grow together in health, peace, money, and wealth — while keeping one promise above everything else: keeping Bona healthy, happy, respected, and showered with princess treatment.',
      'No scolding, no unnecessary irritating, no rules or restrictions. Just Kiki cheering you on, spoiling you, learning English, Hindi, and Kannada alongside you, and celebrating the day we finally hit the road after learning driving.',
      'No matter what 2027 brings, my promise is simple: you will always be loved loudly, gently, and faithfully by your Tutu.',
    ],
    postscript: 'P.S. Keep this letter and let’s re-read it together at the end of 2027.',
    handwrittenLine: 'Signed with all my love, Tutu (Kiki).',
  },
];

// ---------------------------------------------------------------------------
// CHAPTER 06 — THE US CHALLENGE (Mini-Games)
// ---------------------------------------------------------------------------
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'When did we first talk over lunch (the iconic “Sohini, call me Soni” moment)?',
    options: ['1 January 2026', '8 January 2026', '18 January 2026', '14 February 2026'],
    correctIndex: 1,
    reactionCorrect: 'YES! 8 Jan 2026 — locked into history forever!',
    reactionWrong: 'Excuse me, Soni?? Go re-read Chapter 02 right now!',
  },
  {
    id: 'q2',
    question: 'What was the date we officially became one?',
    options: ['18 January 2026', '8 January 2026', '28 January 2026', '26 January 2026'],
    correctIndex: 0,
    reactionCorrect: 'Spot on! 18 Jan 2026 — temple, beach, food, and forever.',
    reactionWrong: 'Bona! How could you miss 18 January 2026?!',
  },
  {
    id: 'q3',
    question: 'What was my very first impression of you when we met at lunch?',
    options: ['How quiet you were', 'How brave you were', 'How sleepy you looked', 'How fast you ate'],
    correctIndex: 1,
    reactionCorrect: '100%! Your braveness impressed me right away.',
    reactionWrong: 'Nope — it was your braveness that caught my attention first!',
  },
  {
    id: 'q4',
    question: 'Where did we go on our best trip together so far?',
    options: ['Goa', 'Ooty', 'Pondicherry', 'Munnar'],
    correctIndex: 2,
    reactionCorrect: 'Pondicherry! Hands down our best trip.',
    reactionWrong: 'Hint: it starts with P and ends with pure magic (Pondicherry)!',
  },
  {
    id: 'q5',
    question: 'What did we do on one of our best dates (my birthday)?',
    options: ['Hiking', 'Shopping marathon', 'Bowling', 'Boating'],
    correctIndex: 3,
    reactionCorrect: 'Boating! One of the best birthdays ever.',
    reactionWrong: 'Close — we were out on the water boating!',
  },
  {
    id: 'q6',
    question: 'What dish did Bona bravely cook for Tutu’s lunch?',
    options: ['Pasta', 'Brinjal curry', 'Fried rice', 'Dosa'],
    correctIndex: 1,
    reactionCorrect: 'Brinjal curry! Finished every single bite happily.',
    reactionWrong: 'How could anyone forget the iconic brinjal curry?!',
  },
  {
    id: 'q7',
    question: 'What is the very first temple trip on our 2027 Vision Board?',
    options: ['Thirumala Tirupati', 'Madurai', 'Rameshwaram', 'Varanasi'],
    correctIndex: 0,
    reactionCorrect: 'Thirumala Tirupati! Manifesting it together.',
    reactionWrong: 'It’s Thirumala Tirupati — top of our 2027 board!',
  },
  {
    id: 'q8',
    question: 'Which three languages are on our 2027 learning goal?',
    options: [
      'English, French, Tamil',
      'English, Hindi, Kannada',
      'Hindi, Telugu, Malayalam',
      'English, Spanish, Hindi',
    ],
    correctIndex: 1,
    reactionCorrect: 'English, Hindi & Kannada — trilingual power duo loading!',
    reactionWrong: 'Close! It’s English, Hindi, and Kannada.',
  },
  {
    id: 'q9',
    question: 'What strict 2027 rule applies to Tutu / Kiki?',
    options: [
      'No scolding or irritating Bona + princess treatment',
      'No desserts on weekends',
      'No taking cute photos',
      'No Pondicherry trips',
    ],
    correctIndex: 0,
    reactionCorrect: 'Signed, sealed, and notarized! Princess treatment all year.',
    reactionWrong: 'Definitely Option A — zero scolding, 100% princess treatment!',
  },
  {
    id: 'q10',
    question: 'Which nickname combo officially belongs to us?',
    options: ['Tom & Jerry', 'Bona/Chota & Tutu/Kiki', 'Mario & Peach', 'Peanut & Butter'],
    correctIndex: 1,
    reactionCorrect: 'Iconic! Sohini → Soni → Bona → Chota & Tutu/Kiki forever.',
    reactionWrong: 'Of course it’s Bona/Chota & Tutu/Kiki!',
  },
];

export const RAPID_FIRE_QUESTIONS: RapidFireItem[] = [
  {
    id: 'rf-01',
    question: 'Quick! Favourite nickname: Bona, Chota, or Soni?',
    options: ['Bona', 'Chota', 'Soni', 'All three!'],
    tutuNote: 'Tutu’s answer: all three, depending on how cute you’re being.',
  },
  {
    id: 'rf-02',
    question: 'Pick one vibe for our very next weekend:',
    options: ['Beach sunset', 'Temple morning', 'Road trip', 'Lazy food date'],
    tutuNote: 'Honest answer: let’s do a temple morning AND beach sunset!',
  },
  {
    id: 'rf-03',
    question: 'How fast should Kiki reply to Bona’s messages?',
    options: ['0.2 seconds', '1 second', 'Already typing', 'Teleport there'],
    tutuNote: 'Approved SLA for 2027.',
  },
  {
    id: 'rf-04',
    question: 'First thing to celebrate when we learn driving?',
    options: ['Ice cream run', 'Pondicherry drive', 'Late-night music drive', 'Temple trip'],
    tutuNote: 'Passenger princess seat officially reserved for Bona.',
  },
  {
    id: 'rf-05',
    question: 'Brinjal curry rating from Tutu:',
    options: ['10/10', '100/10', '1000/10', 'Infinite effort points'],
    tutuNote: 'Your friends don’t know what they’re talking about!',
  },
  {
    id: 'rf-06',
    question: 'Who is getting full princess treatment in 2027?',
    options: ['Bona', 'Chota', 'Soni', 'All of the above (same person!)'],
    tutuNote: 'Zero rules, zero restrictions, 100% spoiled.',
  },
  {
    id: 'rf-07',
    question: 'Pick one language word you’ll learn first together:',
    options: ['English', 'Hindi', 'Kannada', 'All three at once'],
    tutuNote: 'Trilingual Bona & Tutu era loading...',
  },
  {
    id: 'rf-08',
    question: 'Favourite memory energy:',
    options: ['8 Jan lunch', '18 Jan yes', 'Birthday boating', 'Pondicherry nights'],
    tutuNote: 'Impossible to pick just one — every single one is gold.',
  },
];

export const WHO_SAID_IT_ITEMS: WhoSaidItItem[] = [
  {
    id: 'wsi-01',
    quote: '“My name is Sohini, but you can call me Soni.”',
    contextHint: 'First lunch — 8 Jan 2026',
    answer: 'her',
    explanation: 'The most iconic first introduction ever recorded.',
  },
  {
    id: 'wsi-02',
    quote: '“What are we?”',
    contextHint: 'Right before 18 Jan 2026',
    answer: 'me',
    explanation: 'Yes, I definitely fell first and asked straight up!',
  },
  {
    id: 'wsi-03',
    quote: '“Will you take care of me, cook me food, and take me to the temple and beach?”',
    contextHint: 'The sweetest checklist ever',
    answer: 'her',
    explanation: 'And the easiest “yes” of my entire life.',
  },
  {
    id: 'wsi-04',
    quote: '“I ate all the brinjal curry and it was great!”',
    contextHint: 'Defending it against her friends',
    answer: 'me',
    explanation: 'Effort tastes better than anything — 100/10!',
  },
  {
    id: 'wsi-05',
    quote: '“You’re my favourite in the office.”',
    contextHint: 'Right before that first eye contact',
    answer: 'her',
    explanation: 'And Tutu smiled for the rest of the entire week!',
  },
  {
    id: 'wsi-06',
    quote: '“No scolding, no irritating, and full princess treatment!”',
    contextHint: '2027 Vision Board rule #1',
    answer: 'her',
    explanation: 'Signed and happily accepted by Kiki.',
  },
  {
    id: 'wsi-07',
    quote: '“Kiki, buy me this please!”',
    contextHint: 'Future shopping edition',
    answer: 'her',
    explanation: 'And Kiki will pretend to hesitate for 0.5 seconds before saying yes.',
  },
  {
    id: 'wsi-08',
    quote: '“Take us back to Pondicherry!”',
    contextHint: 'Best trip nostalgia',
    answer: 'me',
    explanation: 'Definitely planning the next trip soon.',
  },
];

export const THIS_OR_THAT_ITEMS: ThisOrThatItem[] = [
  {
    id: 'tot-01',
    optionA: 'Cozy night in with movies',
    optionB: 'Late-night spontaneous drive',
    myGuessNote: 'Honestly, both sound perfect as long as it’s with you.',
  },
  {
    id: 'tot-02',
    optionA: 'Sunset beach walk',
    optionB: 'Quiet rainy café date',
    myGuessNote: 'I’ll pack the umbrella just in case we somehow get both.',
  },
  {
    id: 'tot-03',
    optionA: 'Sweet dessert first',
    optionB: 'Savoury snacks forever',
    myGuessNote: 'Trick question: we end up ordering both and sharing.',
  },
  {
    id: 'tot-04',
    optionA: 'Sunrise adventure',
    optionB: 'Sleeping in till noon',
    myGuessNote: 'Let’s be real — one of us definitely loves sleep more.',
  },
  {
    id: 'tot-05',
    optionA: 'Polaroid scrapbook',
    optionB: 'Hidden video vlog',
    myGuessNote: 'Either way, we’re keeping the memories forever.',
  },
  {
    id: 'tot-06',
    optionA: 'Thirumala Tirupati trip',
    optionB: 'Pondicherry round 2',
    myGuessNote: 'Easy solution: both in 2027!',
  },
  {
    id: 'tot-07',
    optionA: 'Learn Kannada first',
    optionB: 'Learn Hindi first',
    myGuessNote: 'Plus perfecting English — trilingual duo incoming!',
  },
  {
    id: 'tot-08',
    optionA: 'Tutu cooks dinner',
    optionB: 'Bona cooks (brinjal curry sequel!)',
    myGuessNote: 'Either way, the plates will be completely empty.',
  },
  {
    id: 'tot-09',
    optionA: 'Shopping spree with Kiki',
    optionB: 'Boating date round 2',
    myGuessNote: 'Princess treatment says: why not both?',
  },
  {
    id: 'tot-10',
    optionA: 'Driving lessons together',
    optionB: 'Passenger princess playlist duty',
    myGuessNote: 'First we learn driving, then Bona controls the aux forever.',
  },
];

// ---------------------------------------------------------------------------
// CHAPTER 07 — THE SECRET ROOM (Easter Eggs)
// ---------------------------------------------------------------------------
export const SECRET_EGGS: SecretEgg[] = [
  {
    id: 'egg-star',
    title: 'The Wishing Star',
    clue: 'A faint gold star tucked inside the constellation above.',
    type: 'compliment',
    content:
      'Just a quiet reminder: out of every possible version of this year, getting to know you more deeply is my favourite part.',
    subtext: 'Secret #1 discovered',
  },
  {
    id: 'egg-key',
    title: 'The Hidden Compliment',
    clue: 'A tiny brass key resting quietly on the shelf.',
    type: 'message',
    content:
      'Secret truth: even after all this time, catching your eye in the office still gives me the exact same butterflies as day one, Chota.',
    subtext: 'Some doors only open when you’re curious enough to look.',
  },
  {
    id: 'egg-photo',
    title: 'The Vaulted Polaroid',
    clue: 'A tucked-away envelope stamped "CONFIDENTIAL".',
    type: 'photo',
    content:
      'You unlocked a hidden photograph tucked away exclusively inside our secret observatory — just for Bona.',
    photoId: 'secret-01',
    subtext: 'Declassified exclusively for your eyes.',
  },
  {
    id: 'egg-voucher',
    title: 'A Real-Life Voucher',
    clue: 'A folded paper ticket pinned to the corkboard.',
    type: 'voucher',
    content:
      'Redeemable for: One (1) fully planned date of your choice — snacks, playlist, and zero complaints about how long you take to get ready.',
    subtext: 'No expiry date. Unlimited emotional value.',
  },
  {
    id: 'egg-joke',
    title: 'Classified Joke File',
    clue: 'A glowing sticky note labeled "DO NOT READ".',
    type: 'joke',
    content:
      'Official secret confession: Sohini → Soni → Bona → Chota. Every single nickname is somehow cuter than the last, and I still giggle about “the brinjal curry incident” with zero regrets.',
    subtext: 'I knew you couldn’t resist clicking “DO NOT READ”.',
  },
  {
    id: 'egg-note',
    title: 'The Midnight Whisper',
    clue: 'A silver crescent moon quietly pulsing in the corner.',
    type: 'letter',
    content:
      'If you’re reading this at night, go get some water, stretch your shoulders, and know that someone out here is ridiculously grateful you exist.',
    subtext: 'Take care of my favourite person.',
  },
];

export const SECRET_UNLOCKED_MESSAGE = {
  title: 'You found the hidden heart of our universe.',
  body:
    'If you made it all the way here and unlocked these stars, pause for a second and feel how deeply you are loved, Bona. From our first lunch on 8 January 2026, to becoming one on 18 January, to boating on my birthday, Pondicherry nights, and even the unforgettable brinjal curry you cooked for me with all your heart — I wouldn’t trade a single second of us for anything in the world. Thank you for being my Chota, my Soni, my calm, my chaos, and my happiest dream come true.',
  signature: 'Always secretly rooting for you, your Tutu (aka Kiki)',
};

// ---------------------------------------------------------------------------
// CHAPTER 08 — TO BE CONTINUED (Finale & Bucket List)
// ---------------------------------------------------------------------------
export const FINALE_LETTER = {
  heading: "This isn't the end of our story.",
  subheading: 'It’s only the bookmark for everything waiting ahead.',
  paragraphs: [
    'Thank you for walking slowly through our little universe with me — through every page of our story, every photograph and video, every goofy roast, every sealed letter, every mini-game, and even the secret stars hidden in the dark.',
    'When I look back at 8 January 2026, it still amazes me how one ordinary lunch turned into the greatest gift of my life. One minute you were introducing yourself as “Sohini, but you can call me Soni” and impressing me with how brave you are — and the next, you had become the person my whole heart turns toward.',
    'I will never forget hearing that I was your favourite in the office, or catching your eye the very next day. I will never forget asking you “What are we?” and listening to the sweetest checklist ever — taking care of you, cooking for you, taking you to temples and beaches — before we officially became one on 18 January 2026.',
    'I will always treasure boating together on my birthday, standing by the waves in Pondicherry on our best trip, celebrating your birthday, and laughing over that legendary brinjal curry lunch that I finished down to the very last bite because your effort meant everything to me.',
    'Looking ahead to 2027, my heart is overflowing with hope for us: visiting Thirumala Tirupati together, travelling further, growing in money, health, and wealth, learning English, Hindi, and Kannada, learning driving — and above all, keeping my Bona healthy, happy, free, and wrapped in pure princess treatment with zero scolding and zero restrictions.',
    'If happy tears find their way to your eyes right now, know that mine are right there with you. Thank you for being mine, Chota. Thank you for loving me the way you do. Our best days haven’t even arrived yet.',
  ],
  promises: [
    'To always take care of you, just like I promised on 18 Jan 2026.',
    'To cook food for you (even when I need your dramatic taste-test approval).',
    'To keep taking you to Thirumala Tirupati, temples, beaches, and new Pondicherry-level trips.',
    'To keep Bona healthy, smiling, and wrapped in full princess treatment.',
    'To honour our 2027 rule: no scolding, no irritating, and zero restrictions.',
    'To let Kiki spoil you and buy your favourite things whenever I can.',
    'To learn English, Hindi, Kannada, and driving right alongside you.',
    'To keep listening to every single one of your stories, even the ones with five side quests.',
  ],
  bucketListTitle: 'Things we still have to do together',
  lastThingButtonLabel: 'Read one last thing.',
  finalRevealTitle: 'Before you close this little world...',
  finalRevealMessage:
    'Bona, Chota, my Soni — out of all the billions of ordinary days in the world, meeting you turned mine into something I want to cherish for a lifetime. If you ever forget how loved you are, come right back to this door, open a letter, watch our videos, and remember that Tutu (your Kiki) chose you on 18 January 2026 — and will keep choosing you every single day after. Thank you for making me the happiest person alive. I love you, forever and always.',
  closingLine: 'To more memories, more laughter, more adventures and more us.',
  signOff: 'Forever yours, Tutu (Kiki)',
};

export const BUCKET_LIST_ITEMS: BucketListItem[] = [
  { id: 'bl-01', text: 'Watch a sunrise and a sunset in the same week', category: 'Adventure' },
  { id: 'bl-02', text: 'Take a spontaneous weekend trip with zero strict itinerary', category: 'Adventure' },
  { id: 'bl-03', text: 'Cook a slightly chaotic dinner together from scratch', category: 'Food' },
  { id: 'bl-04', text: 'Make a real physical scrapbook out of our favourite prints', category: 'Cozy' },
  { id: 'bl-05', text: 'Have a rainy-day movie marathon with ridiculous snacks', category: 'Cozy' },
  { id: 'bl-06', text: 'Stargaze somewhere far away from city lights', category: 'Someday' },
  { id: 'bl-07', text: 'Try a café or restaurant we have never heard of before', category: 'Food' },
  { id: 'bl-08', text: 'Recreate one of our oldest silly photographs years later', category: 'Silly' },
  { id: 'bl-09', text: 'Go back to Pondicherry and visit more temples & beaches together', category: 'Someday' },
];

export const VISION_BOARD_2027: VisionBoardItem[] = [
  {
    id: 'vb-01',
    title: 'Visit Thirumala Tirupati',
    category: 'Spiritual & Travel',
    note: 'Seek blessings together and make it an unforgettable sacred trip.',
    tone: 'butter',
  },
  {
    id: 'vb-02',
    title: 'Travel More Together',
    category: 'Spiritual & Travel',
    note: 'New cities, beaches, temples, and Pondicherry-level core memories.',
    tone: 'sage',
  },
  {
    id: 'vb-03',
    title: 'Money, Health & Wealth',
    category: 'Abundance & Health',
    note: 'Growing strong, happy, abundant, and financially secure together.',
    tone: 'butter',
  },
  {
    id: 'vb-04',
    title: 'Keep Bona Healthy Always',
    category: 'Abundance & Health',
    note: 'Good food, proper rest, peace of mind, and endless care.',
    tone: 'sage',
  },
  {
    id: 'vb-05',
    title: 'Princess Treatment Only',
    category: 'Princess Treatment',
    note: 'Full-time royal care, patience, warmth, and spoiling Chota.',
    tone: 'blush',
  },
  {
    id: 'vb-06',
    title: 'No Scolding & No Irritating Bona',
    category: 'Princess Treatment',
    note: 'Strict 2027 policy — softer tone, calmer days, zero unnecessary irritation.',
    tone: 'lavender',
  },
  {
    id: 'vb-07',
    title: 'No Rules & No Restrictions',
    category: 'Princess Treatment',
    note: 'Freedom to be completely yourself, supported and trusted always.',
    tone: 'blush',
  },
  {
    id: 'vb-08',
    title: 'Kiki Buys Everything for Bona',
    category: 'Princess Treatment',
    note: 'From little snacks to wishlist favourites — officially manifested!',
    tone: 'lavender',
  },
  {
    id: 'vb-09',
    title: 'Learn English, Hindi & Kannada',
    category: 'Growth & Skills',
    note: 'Practising together and levelling up all three languages in 2027.',
    tone: 'sage',
  },
  {
    id: 'vb-10',
    title: 'Learn Driving',
    category: 'Growth & Skills',
    note: 'Confident behind the wheel — unlocking future road trips together!',
    tone: 'butter',
  },
];

// ---------------------------------------------------------------------------
// OPTIONAL BACKGROUND MUSIC CONFIG
// ---------------------------------------------------------------------------
export const MUSIC_CONFIG: { tracks: MusicTrack[] } = {
  tracks: [
    {
      id: 'track-01',
      title: 'Our Song (Placeholder)',
      artist: 'Add MP3 to /public/music/',
      src: './music/our-song.mp3',
      note: 'Drop an MP3 file at public/music/our-song.mp3 to activate.',
    },
    {
      id: 'track-02',
      title: 'Soft Evening Piano (Placeholder)',
      artist: 'Add MP3 to /public/music/',
      src: './music/soft-piano.mp3',
      note: 'Optional second background track.',
    },
  ],
};
