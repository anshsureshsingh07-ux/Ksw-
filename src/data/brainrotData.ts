import { RoastMessage, BrainrotSettings } from '../types';

export const DEFAULT_BRAINROT_SETTINGS: BrainrotSettings = {
  enabledGlobally: true,
  fullBrainrotAllowed: true,
  defaultMode: 'normal',
  activationAnimation: true,
  disabledCategories: [],
  customRoasts: [],
};

export const PRESET_ROASTS: RoastMessage[] = [
  // Study
  { id: 'st-1', category: 'study', text: 'Padhai toh karni padegi bhai. Theme badalne se marks nahi badhenge. 💀', intensity: 'spicy' },
  { id: 'st-2', category: 'study', text: 'Kitab khol ke dekh, syllabus abhi bhi wahi hai jo kal tha. 📖', intensity: 'light' },
  { id: 'st-3', category: 'study', text: 'NCERT ne kuch bigaada tha kya tera jo usse itna door bhagta hai? 😭', intensity: 'spicy' },
  { id: 'st-4', category: 'study', text: 'Bro is solving 1 question in 45 minutes and taking a 2-hour celebration break. 🗿', intensity: 'spicy' },
  { id: 'st-5', category: 'study', text: 'Formula yaad nahi ho rahe toh deewar pe chipka de, phone ke wallpaper pe nahi. 📐', intensity: 'light' },
  { id: 'st-6', category: 'study', text: 'Physics ke numericals dekh ke surrender mat kar bhai. 🧪', intensity: 'light' },

  // Exams
  { id: 'ex-1', category: 'exams', text: 'Boards ke admit card aane wale hain, preparation kahan hai? 💀', intensity: 'spicy' },
  { id: 'ex-2', category: 'exams', text: 'Examiner ko copy mein gana likh ke aayega kya? 😭', intensity: 'spicy' },
  { id: 'ex-3', category: 'exams', text: 'Abhi bhi time hai, revision kar le, baad mein "paper out of syllabus tha" mat bolna. ⚠️', intensity: 'light' },
  { id: 'ex-4', category: 'exams', text: 'Sample papers dekh ke dar lag raha hai na? Padhai karoge toh easy lagega. 📝', intensity: 'light' },

  // Quiz
  { id: 'qz-1', category: 'quiz', text: 'Bhai... ye kya kar diya 💀', intensity: 'spicy' },
  { id: 'qz-2', category: 'quiz', text: 'Question ne kuch aur poocha tha 😭', intensity: 'spicy' },
  { id: 'qz-3', category: 'quiz', text: 'Tukke lagane ki bhi ek limit hoti hai bhai. 🗿', intensity: 'spicy' },
  { id: 'qz-4', category: 'quiz', text: 'Option C har baar sahi nahi hota. 😭', intensity: 'light' },
  { id: 'qz-5', category: 'quiz', text: 'Bhai syllabus padha tha ya sirf thumbnail dekha tha? 💀', intensity: 'spicy' },
  { id: 'qz-6', category: 'quiz', text: 'W STUDENT 🔥', intensity: 'light' },
  { id: 'qz-7', category: 'quiz', text: 'BRO IS COOKING 🔥🗿', intensity: 'light' },
  { id: 'qz-8', category: 'quiz', text: '20/20?! OKAY TOPPER, HUMBLE DOWN 😭🏆', intensity: 'spicy' },

  // Downloads
  { id: 'dl-1', category: 'downloads', text: 'Ab padhna bhi hai. Sirf download karke collection mat bana. 💀', intensity: 'spicy' },
  { id: 'dl-2', category: 'downloads', text: 'Bhai PDF collector ban gaya hai kya? 😭', intensity: 'spicy' },
  { id: 'dl-3', category: 'downloads', text: 'Storage bhar gaya hoga par dimag mein kuch gaya kya? 🧠', intensity: 'spicy' },
  { id: 'dl-4', category: 'downloads', text: 'Download successful! Ab 5 minute baad delete mat karna. 📥', intensity: 'light' },

  // Procrastination
  { id: 'pr-1', category: 'procrastination', text: 'YouTube pe 3 ghante scroll karke ab website pe padhne aaye ho? Respect. 😭', intensity: 'spicy' },
  { id: 'pr-2', category: 'procrastination', text: 'Bhai timer chalu karke phone chala raha hai na? 💀', intensity: 'spicy' },
  { id: 'pr-3', category: 'procrastination', text: '"Kal se padhunga" wale kal kabhi nahi aate bhai. ⏰', intensity: 'spicy' },
  { id: 'pr-4', category: 'procrastination', text: 'Reels band karo, real syllabus kholo. 📵', intensity: 'light' },

  // YouTube
  { id: 'yt-1', category: 'youtube', text: 'Video 2X pe dekh ke lagta hai sab samajh aa gaya, fir test mein 0 aata hai. 🗿', intensity: 'spicy' },
  { id: 'yt-2', category: 'youtube', text: 'Comment mein "Sir you are god" likhne se pehle notes download kar le bhai. 😭', intensity: 'spicy' },
  { id: 'yt-3', category: 'youtube', text: 'One-shot lecture dekh ke scientist mat ban. Question practice bhi kar. 🧪', intensity: 'light' },

  // Chai & Break
  { id: 'ch-1', category: 'chai', text: '5 minute bola tha bhai. Netflix subscription nahi. 😭', intensity: 'spicy' },
  { id: 'ch-2', category: 'chai', text: 'Chai piyo, energy lao, wapas kitabon par aao. ☕', intensity: 'light' },
  { id: 'ch-3', category: 'chai', text: 'Mane chai pasand hai. ☕😭', intensity: 'light' },
  { id: 'ch-4', category: 'chai', text: 'Correct answer. Gujarat approved. 🗿☕', intensity: 'light' },

  // Motivation
  { id: 'mo-1', category: 'motivation', text: 'Topper koi alag grah se nahi aate, bas roz padhte hain. 🚀', intensity: 'light' },
  { id: 'mo-2', category: 'motivation', text: 'Abhi mehnat kar le, result wale din sweets khane ka maza aayega. 🍬', intensity: 'light' },
  { id: 'mo-3', category: 'motivation', text: 'Distraction ko bolo "baad mein aana", abhi mission 95%+ hai. 🎯', intensity: 'light' },

  // Membership
  { id: 'mb-1', category: 'membership', text: 'Payment kar de bhai, screenshot sambhal ke rakhna. 😭', intensity: 'light' },
  { id: 'mb-2', category: 'membership', text: 'Paise check ho rahe hain bhai. Thoda sabr. 😭', intensity: 'light' },
  { id: 'mb-3', category: 'membership', text: 'PAYMENT VERIFIED 🔥 Welcome to KSW PRO. Ab padhna bhi padega. 💀', intensity: 'spicy' },

  // General
  { id: 'gn-1', category: 'general', text: 'Krishna sir is watching your focus meter... 👁️', intensity: 'light' },
  { id: 'gn-2', category: 'general', text: 'Brain cells assemble ho rahe hain... 🧠', intensity: 'light' },
  { id: 'gn-3', category: 'general', text: 'Krishna sir ke imaginary server ko jaga rahe hain... 💀', intensity: 'spicy' },
];

export const BRAINROT_DICTIONARY = {
  nav: {
    home: { normal: 'Home', brainrot: 'Aaja Bhai 🏠', light: 'Home 🏠' },
    studyHub: { normal: 'Study Hub', brainrot: 'Padhai Ka Adda™ 📚', light: 'Study Hub 📚' },
    quizzes: { normal: 'Mastery Tests', brainrot: 'Aukaat Check Tests 🗿', light: 'Quick Quizzes 📝' },
    youtube: { normal: 'Video Vault', brainrot: 'Pehle Video Dekh Le 📺', light: 'YouTube Videos 📺' },
    membership: { normal: 'Membership Plans', brainrot: 'Kitna Padhna Hai Bhai? 💀', light: 'Join Pro / Elite 👑' },
    englishZone: { normal: 'English Zone', brainrot: 'English Bolna Seekh 🗣️', light: 'English Skills 🗣️' },
    knowledgeHub: { normal: 'Knowledge Hub', brainrot: 'Gyaan Hub 🧠', light: 'Extra Knowledge 💡' },
    careerZone: { normal: 'Career Guidance', brainrot: 'Future Planning 🚀', light: 'Career Path 🎯' },
    paymentVerification: { normal: 'Submit Payment', brainrot: 'Paise Check Kar 💳', light: 'Verify Payment 💳' },
    qrStudio: { normal: 'QR Photo Studio', brainrot: 'Poster Studio 🎨', light: 'QR Studio 🎨' },
  },
  home: {
    heroTitle: {
      normal: 'Welcome to Krishna Study Wallah',
      brainrot: 'AA GAYA PADHNE? 👀',
      light: 'Welcome back, Scholar! 🚀',
      exam: 'MISSION BOARDS: 100% FOCUS 🔥',
    },
    heroSubtitle: {
      normal: 'Your ultimate platform for Class 10 Board exam preparation with premium handwritten notes, chapter revision packages, and automated mock tests.',
      brainrot: 'YouTube pe 3 ghante scroll karke ab website pe padhne aaye ho? Respect. 😭 Chalo ab sach mein shuru karte hain.',
      light: 'Crisp notes, formula cheatsheets and rapid quizzes to boost your board scores.',
      exam: 'Exam najdeek hai. Har ek minute keemti hai. Read high-yield notes and master mock questions now.',
    },
    btnStart: {
      normal: 'Explore Study Hub',
      brainrot: 'CHAL PADH BHAI 📚',
      light: 'Start Learning 📚',
      exam: 'START REVISION 🔥',
    },
    btnVideo: {
      normal: 'Watch Video Lectures',
      brainrot: 'PEHLE VIDEO DEKH LE 📺',
      light: 'Watch Lectures 📺',
      exam: 'HIGH YIELD LECTURES ⚡',
    },
  },
  studyHub: {
    title: {
      normal: 'Study Hub',
      brainrot: 'Padhai Ka Adda™',
      light: 'KSW Study Hub',
      exam: 'Board Exam Revision Hub ⚡',
    },
    subtitle: {
      normal: 'Access Chapter Notes, Formula Sheets, Question Banks and NCERT solutions curated by topper mentors.',
      brainrot: 'Syllabus tera hai, tension bhi teri hai. 💀 Lekin notes hum de rahe hain mast wale.',
      light: 'All Class 10 chapter notes, sample papers and quick revision summaries in one place.',
      exam: 'Zero distraction syllabus coverage. High-yield formulas, short notes & expected questions.',
    },
    categories: {
      Science: { normal: 'Science', brainrot: 'Science ka dard 🧪', light: 'Science 🧪' },
      Mathematics: { normal: 'Mathematics', brainrot: 'Numbers se dosti kar le 📐', light: 'Mathematics 📐' },
      'Social Science': { normal: 'Social Science', brainrot: 'History tujhe bhoolne wali nahi 📜', light: 'Social Science 📜' },
      English: { normal: 'English', brainrot: 'English bolna seekh le bhai 🗣️', light: 'English 🗣️' },
      Revision: { normal: 'Revision', brainrot: 'Ab yaad bhi kar le 😭', light: 'Quick Revision ⚡' },
      'Important Questions': { normal: 'Important Questions', brainrot: 'YEH DEKH LE PEHLE ⚠️', light: 'Must-Do Questions ⚠️' },
    },
  },
  membership: {
    title: {
      normal: 'Choose Your Membership Plan',
      brainrot: 'KITNA PADHNA HAI BHAI? 💀',
      light: 'Upgrade Your Learning Journey',
      exam: 'EXAM PASS: UNLOCK ALL NOTES & TESTS 🏆',
    },
    basicTitle: {
      normal: 'Basic Learner',
      brainrot: 'THODA EXTRA PADH LE',
      light: 'Basic Pass',
      exam: 'Basic Revision Pass',
    },
    proTitle: {
      normal: 'Pro Scholar',
      brainrot: 'AB SERIOUS HO JA 🔥',
      light: 'Pro Scholar',
      exam: 'Pro Board Mastery',
    },
    eliteTitle: {
      normal: 'Elite Ranker',
      brainrot: 'BHAI FULL GRIND MODE 🗿',
      light: 'Elite Ranker',
      exam: 'Elite Topper Pass',
    },
  },
};
