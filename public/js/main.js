// main.js - shared by every page: navbar, routing, light/dark mode, i18n, voice commands, API helper, utilities.

// ==========================================================================
// Multi-Language Translations (English, Hindi, Kannada, Tamil, Telugu)
// ==========================================================================
const TRANSLATIONS = {
  en: {
    lang_name: 'English',
    speech_lang: 'en-IN',
    nav_home: 'Home',
    nav_track: 'Track Issue',
    nav_report: 'Report Issue',
    nav_my_complaints: 'My Complaints',
    nav_admin: 'Admin Dashboard',
    nav_admin_login: 'Admin Login',
    nav_citizen_login: 'Citizen Portal',
    nav_about: 'About',
    nav_contact: 'Contact',
    nav_login: 'Log in',
    nav_register: 'Register',
    nav_logout: 'Log out',
    theme_light: 'Switch to light mode',
    theme_dark: 'Switch to dark mode',
    voice_assistant: 'Voice Assistant',
    voice_listening: 'Listening... Try saying "Go to Home", "Report Issue", "Track", "Dark Mode", "Switch to Hindi"',
    voice_speak_now: 'Speak now...',
    voice_not_supported: 'Voice recognition is not supported in this browser. Please use Chrome or Edge.',
    voice_mic_title: 'Click to speak and dictate',
    hero_title: 'Your City, Your Voice, Your Responsibility.',
    hero_lead: 'CivicConnect lets you report potholes, broken streetlights, garbage dumps and water problems in your neighbourhood, then follow each complaint until the authorities resolve it.',
    hero_report_btn: 'Report an Issue',
    hero_track_btn: 'Track Complaint',
    quick_tracking: 'Quick Tracking',
    quick_tracking_desc: 'Enter your complaint ID to view its real-time progress.',
    track_placeholder: 'e.g. CC-2026-E36EC3',
    track_btn: 'Track Issue',
    what_can_report: 'What can you report?',
    what_can_report_desc: 'Pick the category that fits. We will pre-fill the form for you.',
    how_it_works: 'How it works',
    how_it_works_desc: 'From your phone to the right municipal desk in four simple steps.',
    stat_reported: 'Complaints reported',
    stat_resolved: 'Resolved',
    stat_working: 'Being worked on',
    stat_citizens: 'Registered citizens',
    status_pending: 'Pending',
    status_progress: 'In Progress',
    status_resolved: 'Resolved',
    demo_citizen_btn: 'Auto-Fill Citizen Demo',
    demo_admin_btn: 'Auto-Fill Admin Demo',
    guest_link: 'Explore as Guest'
  },
  hi: {
    lang_name: 'हिन्दी',
    speech_lang: 'hi-IN',
    nav_home: 'मुख्य पृष्ठ',
    nav_track: 'शिकायत ट्रैक करें',
    nav_report: 'समस्या दर्ज करें',
    nav_my_complaints: 'मेरी शिकायतें',
    nav_admin: 'प्रशासन डैशबोर्ड',
    nav_admin_login: 'व्यवस्थापक लॉगिन',
    nav_citizen_login: 'नागरिक पोर्टल',
    nav_about: 'हमारे बारे में',
    nav_contact: 'संपर्क करें',
    nav_login: 'लॉग इन',
    nav_register: 'पंजीकरण',
    nav_logout: 'लॉग आउट',
    theme_light: 'लाइट मोड में बदलें',
    theme_dark: 'डार्क मोड में बदलें',
    voice_assistant: 'आवाज़ सहायक (Voice Assistant)',
    voice_listening: 'सुन रहे हैं... कहें "होम", "समस्या दर्ज करें", "ट्रैक", "डार्क मोड", "अंग्रेज़ी"',
    voice_speak_now: 'अब बोलिए...',
    voice_not_supported: 'इस ब्राउज़र में ध्वनि पहचान समर्थित नहीं है। कृपया Chrome का उपयोग करें।',
    voice_mic_title: 'बोलकर लिखने के लिए क्लिक करें',
    hero_title: 'आपका शहर, आपकी आवाज़, आपकी ज़िम्मेदारी।',
    hero_lead: 'सिविककनेक्ट आपको गड्ढे, खराब स्ट्रीटलाइट, कचरा और पानी की समस्याओं की शिकायत दर्ज करने और निवारण तक ट्रैक करने की सुविधा देता है।',
    hero_report_btn: 'समस्या दर्ज करें',
    hero_track_btn: 'शिकायत ट्रैक करें',
    quick_tracking: 'त्वरित ट्रैकिंग',
    quick_tracking_desc: 'वास्तविक स्थिति देखने के लिए अपनी शिकायत आईडी दर्ज करें।',
    track_placeholder: 'उदा. CC-2026-E36EC3',
    track_btn: 'ट्रैक करें',
    what_can_report: 'आप क्या रिपोर्ट कर सकते हैं?',
    what_can_report_desc: 'उपयुक्त श्रेणी चुनें, हम फॉर्म में पहले से भर देंगे।',
    how_it_works: 'यह कैसे काम करता है',
    how_it_works_desc: 'आपके मोबाइल से सीधे नगर निगम डेस्क तक केवल 4 चरणों में।',
    stat_reported: 'कुल दर्ज शिकायतें',
    stat_resolved: 'हल की गई',
    stat_working: 'प्रक्रियाधीन',
    stat_citizens: 'पंजीकृत नागरिक',
    status_pending: 'लंबित',
    status_progress: 'प्रक्रियाधीन',
    status_resolved: 'निपटाया गया',
    demo_citizen_btn: 'नागरिक डेमो ऑटो-भरें',
    demo_admin_btn: 'व्यवस्थापक डेमो ऑटो-भरें',
    guest_link: 'अतिथि के रूप में देखें'
  },
  kn: {
    lang_name: 'ಕನ್ನಡ',
    speech_lang: 'kn-IN',
    nav_home: 'ಮುಖ್ಯಪುಟ',
    nav_track: 'ದೂರು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ',
    nav_report: 'ಸಮಸ್ಯೆ ವರದಿ ಮಾಡಿ',
    nav_my_complaints: 'ನನ್ನ ದೂರುಗಳು',
    nav_admin: 'ಅಡ್ಮಿನ್ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    nav_admin_login: 'ಅಧಿಕಾರಿ ಲಾಗಿನ್',
    nav_citizen_login: 'ನಾಗರಿಕ ಪೋರ್ಟಲ್',
    nav_about: 'ನಮ್ಮ ಬಗ್ಗೆ',
    nav_contact: 'ಸಂಪರ್ಕಿಸಿ',
    nav_login: 'ಲಾಗಿನ್',
    nav_register: 'ನೋಂದಣಿ',
    nav_logout: 'ಲಾಗ್‌ಔಟ್',
    theme_light: 'ಬೆಳಕಿನ ಮೋಡ್‌ಗೆ ಬದಲಾಯಿಸಿ',
    theme_dark: 'ಕಪ್ಪು ಮೋಡ್‌ಗೆ ಬದಲಾಯಿಸಿ',
    voice_assistant: 'ಧ್ವನಿ ಸಹಾಯಕ (Voice Assistant)',
    voice_listening: 'ಕೇಳಿಸಿಕೊಳ್ಳುತ್ತಿದ್ದೇವೆ... "ಮುಖ್ಯಪುಟ", "ದೂರು", "ಟ್ರ್ಯಾಕ್", "ಡಾರ್ಕ್ ಮೋಡ್" ಎಂದು ಹೇಳಿ',
    voice_speak_now: 'ಈಗ ಮಾತನಾಡಿ...',
    voice_not_supported: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು Chrome ಬಳಸಿ.',
    voice_mic_title: 'ಮಾತನಾಡಿ ಬರೆಯಲು ಕ್ಲಿಕ್ ಮಾಡಿ',
    hero_title: 'ನಿಮ್ಮ ನಗರ, ನಿಮ್ಮ ಧ್ವನಿ, ನಿಮ್ಮ ಜವಾಬ್ದಾರಿ.',
    hero_lead: 'ಗುಂಡಿಗಳು, ಹಾಳಾದ ದೀಪಗಳು, ಕಸದ ಸಮಸ್ಯೆ ಮತ್ತು ನೀರಿನ ತೊಂದರೆಗಳನ್ನು ಸುಲಭವಾಗಿ ವರದಿ ಮಾಡಿ ಮತ್ತು ಪರಿಹಾರವಾಗುವವರೆಗೆ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ.',
    hero_report_btn: 'ದೂರು ದಾಖಲಿಸಿ',
    hero_track_btn: 'ದೂರು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ',
    quick_tracking: 'ತ್ವರಿತ ಟ್ರ್ಯಾಕಿಂಗ್',
    quick_tracking_desc: 'ಸ್ಥಿತಿ ತಿಳಿಯಲು ದೂರು ಐಡಿಯನ್ನು ನಮೂದಿಸಿ.',
    track_placeholder: 'ಉದಾ: CC-2026-E36EC3',
    track_btn: 'ಪರಿಶೀಲಿಸಿ',
    what_can_report: 'ನೀವು ಏನನ್ನು ವರದಿ ಮಾಡಬಹುದು?',
    what_can_report_desc: 'ಸೂಕ್ತ ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    how_it_works: 'ಇದು ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ',
    how_it_works_desc: 'ನಿಮ್ಮ ಫೋನ್‌ನಿಂದ ಪಾಲಿಕೆ ಡೆಸ್ಕ್‌ವರೆಗೆ 4 ಸರಳ ಹಂತಗಳು.',
    stat_reported: 'ದಾಖಲಾದ ದೂರುಗಳು',
    stat_resolved: 'ಪರಿಹರಿಸಲಾಗಿದೆ',
    stat_working: 'ಪ್ರಗತಿಯಲ್ಲಿದೆ',
    stat_citizens: 'ನೋಂದಾಯಿತ ನಾಗರಿಕರು',
    status_pending: 'ಬಾಕಿ ಉಳಿದಿದೆ',
    status_progress: 'ಪ್ರಗತಿಯಲ್ಲಿದೆ',
    status_resolved: 'ಪರಿಹರಿಸಲಾಗಿದೆ',
    demo_citizen_btn: 'ಡೆಮೊ ನಾಗರಿಕ ವಿವರ ತುಂಬಿ',
    demo_admin_btn: 'ಡೆಮೊ ಅಧಿಕಾರಿ ವಿವರ ತುಂಬಿ',
    guest_link: 'ಅತಿಥಿಯಾಗಿ ಮುಂದುವರಿಯಿರಿ'
  },
  ta: {
    lang_name: 'தமிழ்',
    speech_lang: 'ta-IN',
    nav_home: 'முகப்பு',
    nav_track: 'புகார் நிலை',
    nav_report: 'புகார் செய்க',
    nav_my_complaints: 'என் புகார்கள்',
    nav_admin: 'நிர்வாக பலகை',
    nav_admin_login: 'நிர்வாகி உள்நுழைவு',
    nav_citizen_login: 'குடிமக்கள் தளம்',
    nav_about: 'எங்களை பற்றி',
    nav_contact: 'தொடர்பு கொள்க',
    nav_login: 'உள்நுழைக',
    nav_register: 'பதிவு செய்க',
    nav_logout: 'வெளியேறு',
    theme_light: 'ஒளி பயன்முறைக்கு மாறவும்',
    theme_dark: 'இருண்ட பயன்முறைக்கு மாறவும்',
    voice_assistant: 'குரல் உதவியாளர் (Voice Assistant)',
    voice_listening: 'கேட்கிறது... "முகப்பு", "புகார்", "நிலை", "இருண்ட பயன்முறை" என்று பேசுங்கள்',
    voice_speak_now: 'இப்போது பேசவும்...',
    voice_not_supported: 'இந்த உலாவியில் குரல் ஆதரவு இல்லை. Chrome ஐப் பயன்படுத்தவும்.',
    voice_mic_title: 'பேசி உள்ளிட கிளிக் செய்யவும்',
    hero_title: 'உங்கள் நகரம், உங்கள் குரல், உங்கள் பொறுப்பு.',
    hero_lead: 'குழிகள், பழுதடைந்த விளக்குகள், குப்பைகள் மற்றும் குடிநீர் பிரச்சினைகளைப் பதிவு செய்து தீர்வு வரை கண்காணிக்கவும்.',
    hero_report_btn: 'புகார் செய்க',
    hero_track_btn: 'நிலை கண்காணிக்கவும்',
    quick_tracking: 'விரைவு கண்காணிப்பு',
    quick_tracking_desc: 'நிலையை அறிய உங்கள் புகார் எண்ணை உள்ளிடவும்.',
    track_placeholder: 'எ.கா: CC-2026-E36EC3',
    track_btn: 'கண்காணி',
    what_can_report: 'எதை நீங்கள் புகாரளிக்கலாம்?',
    what_can_report_desc: 'பொருத்தமான வகையைத் தேர்ந்தெடுக்கவும்.',
    how_it_works: 'இது எவ்வாறு செயல்படுகிறது',
    how_it_works_desc: 'உங்கள் தொலைபேசியில் இருந்து நகராட்சி வரை 4 எளிய படிகள்.',
    stat_reported: 'பதிவான புகார்கள்',
    stat_resolved: 'தீர்க்கப்பட்டவை',
    stat_working: 'செயல்பாட்டில் உள்ளது',
    stat_citizens: 'பதிவுசெய்த குடிமக்கள்',
    status_pending: 'நிலுவையில்',
    status_progress: 'செயல்பாட்டில்',
    status_resolved: 'தீர்க்கப்பட்டது',
    demo_citizen_btn: 'டெமோ குடிமகன் விவரம்',
    demo_admin_btn: 'டெமோ நிர்வாகி விவரம்',
    guest_link: 'விருந்தினராக தொடரவும்'
  },
  te: {
    lang_name: 'తెలుగు',
    speech_lang: 'te-IN',
    nav_home: 'హోమ్',
    nav_track: 'ఫిర్యాదు ట్రాకింగ్',
    nav_report: 'సమస్యను నివేదించండి',
    nav_my_complaints: 'నా ఫిర్యాదులు',
    nav_admin: 'అడ్మిన్ డాష్‌బోర్డ్',
    nav_admin_login: 'అధికారి లాగిన్',
    nav_citizen_login: 'పౌర పోర్టల్',
    nav_about: 'మా గురించి',
    nav_contact: 'సంప్రదించండి',
    nav_login: 'లాగిన్',
    nav_register: 'రిజిస్ట్రేషన్',
    nav_logout: 'లాగౌట్',
    theme_light: 'లైట్ మోడ్‌కి మారండి',
    theme_dark: 'డార్క్ మోడ్‌కి మారండి',
    voice_assistant: 'వాయిస్ అసిస్టెంట్ (Voice Assistant)',
    voice_listening: 'వింటున్నాము... "హోమ్", "ఫిర్యాదు", "ట్రాక్", "డార్క్ మోడ్" అని చెప్పండి',
    voice_speak_now: 'ఇప్పుడు మాట్లాడండి...',
    voice_not_supported: 'ఈ బ్రౌజర్‌లో వాయిస్ రికగ్నిషన్ అందుబాటులో లేదు. దయచేసి Chrome ఉపయోగించండి.',
    voice_mic_title: 'మాట్లాడి టైప్ చేయడానికి క్లిక్ చేయండి',
    hero_title: 'మీ నగరం, మీ స్వరం, మీ బాధ్యత.',
    hero_lead: 'రోడ్డు గుంతలు, వీధి దీపాలు, చెత్త మరియు నీటి సమస్యలను నివేదించండి మరియు పరిష్కారం అయ్యేవరకు ట్రాక్ చేయండి.',
    hero_report_btn: 'ఫిర్యాదు చేయండి',
    hero_track_btn: 'ఫిర్యాదు ట్రాక్ చేయండి',
    quick_tracking: 'త్వరిత ట్రాకింగ్',
    quick_tracking_desc: 'స్థితిని తెలుసుకోవడానికి మీ ఫిర్యాదు సంఖ్యను నమోదు చేయండి.',
    track_placeholder: 'ఉదా: CC-2026-E36EC3',
    track_btn: 'ట్రాక్ చేయండి',
    what_can_report: 'మీరు దేనిని నివేదించవచ్చు?',
    what_can_report_desc: 'సరిపోయే విభాగాన్ని ఎంచుకోండి.',
    how_it_works: 'ఇది ఎలా పనిచేస్తుంది',
    how_it_works_desc: 'మీ ఫోన్ నుండి మున్సిపల్ డెస్క్ వరకు 4 సులభమైన దశలు.',
    stat_reported: 'నమోదైన ఫిర్యాదులు',
    stat_resolved: 'పరిష్కరించబడినవి',
    stat_working: 'పురోగతిలో ఉన్నవి',
    stat_citizens: 'నమోదైన పౌరులు',
    status_pending: 'పెండింగ్‌లో ఉంది',
    status_progress: 'పురోగతిలో ఉంది',
    status_resolved: 'పరిష్కరించబడింది',
    demo_citizen_btn: 'డెమో పౌర వివరాలు',
    demo_admin_btn: 'డెమో అధికారి వివరాలు',
    guest_link: 'అతిథిగా కొనసాగండి'
  }
};

function getCurrentLang() {
  const saved = localStorage.getItem('civic_lang');
  return (saved && TRANSLATIONS[saved]) ? saved : 'en';
}

function t(key) {
  const lang = getCurrentLang();
  return (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || (TRANSLATIONS.en && TRANSLATIONS.en[key]) || key;
}

function setLanguage(lang) {
  if (!TRANSLATIONS[lang]) lang = 'en';
  localStorage.setItem('civic_lang', lang);

  // Update select element if present
  const select = document.getElementById('lang-select');
  if (select && select.value !== lang) select.value = lang;

  // Update all elements with data-i18n
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key && TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
      el.textContent = TRANSLATIONS[lang][key];
    }
  });

  // Update placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key && TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
      el.setAttribute('placeholder', TRANSLATIONS[lang][key]);
    }
  });

  // Update titles
  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    const key = el.getAttribute('data-i18n-title');
    if (key && TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
      el.setAttribute('title', TRANSLATIONS[lang][key]);
    }
  });

  toast(`Language changed to ${TRANSLATIONS[lang].lang_name}`);
}

const CATEGORIES = [
  { name: 'Road damage', icon: 'fa-road', text: 'Potholes, cracks and broken pavements.' },
  { name: 'Garbage collection', icon: 'fa-trash-can', text: 'Missed pickups and overflowing bins.' },
  { name: 'Water supply', icon: 'fa-faucet-drip', text: 'No water, low pressure or leaking pipes.' },
  { name: 'Streetlight problems', icon: 'fa-lightbulb', text: 'Lights that are out or flickering.' },
  { name: 'Drainage problems', icon: 'fa-water', text: 'Blocked drains and waterlogged roads.' },
  { name: 'Traffic issues', icon: 'fa-traffic-light', text: 'Broken signals, jams and unsafe junctions.' },
  { name: 'Other civic problems', icon: 'fa-city', text: 'Anything else that affects your area.' }
];

// ==========================================================================
// Theme (Light / Dark Mode) Management
// ==========================================================================
function getStoredTheme() {
  const saved = localStorage.getItem('civic_theme');
  if (saved === 'dark' || saved === 'light') return saved;
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('civic_theme', theme);
  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.setAttribute('aria-label', theme === 'dark' ? t('theme_light') : t('theme_dark'));
    btn.setAttribute('title', theme === 'dark' ? t('theme_light') : t('theme_dark'));
  }
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || getStoredTheme();
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  toast(`Switched to ${next} mode`);
}

// Ensure theme is applied immediately
applyTheme(getStoredTheme());

// ==========================================================================
// API Helper & Utilities
// ==========================================================================
async function api(url, options = {}) {
  const opts = { credentials: 'same-origin', ...options };
  if (opts.body && !(opts.body instanceof FormData)) {
    opts.headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
    opts.body = JSON.stringify(opts.body);
  }
  let res;
  try {
    res = await fetch(url, opts);
  } catch (e) {
    throw new Error('Cannot reach the server. Is it running?');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Something went wrong.');
  return data;
}

function esc(text) {
  return String(text ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function fmtDate(value) {
  if (!value) return '';
  const d = new Date(value.replace(' ', 'T') + 'Z');
  return d.toLocaleString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}

function badge(status) {
  const cls = status === 'Resolved' ? 'resolved' : status === 'In Progress' ? 'progress' : 'pending';
  const icon = status === 'Resolved' ? 'fa-circle-check' : status === 'In Progress' ? 'fa-spinner' : 'fa-clock';
  return `<span class="badge ${cls}"><i class="fa-solid ${icon}"></i> ${esc(status)}</span>`;
}

function showAlert(el, type, message) {
  el.className = `alert alert-${type} show`;
  el.textContent = message;
}

function hideAlert(el) {
  el.className = 'alert';
}

function toast(message) {
  let tBox = document.getElementById('toast');
  if (!tBox) {
    tBox = document.createElement('div');
    tBox.id = 'toast';
    tBox.className = 'toast';
    document.body.appendChild(tBox);
  }
  tBox.textContent = message;
  tBox.classList.add('show');
  clearTimeout(tBox._timer);
  tBox._timer = setTimeout(() => tBox.classList.remove('show'), 2600);
}

// Injects ambient glow lights into background
function injectAmbientLights() {
  if (!document.querySelector('.ambient-glow-1')) {
    const g1 = document.createElement('div');
    g1.className = 'ambient-glow ambient-glow-1';
    document.body.prepend(g1);
  }
  if (!document.querySelector('.ambient-glow-2')) {
    const g2 = document.createElement('div');
    g2.className = 'ambient-glow ambient-glow-2';
    document.body.prepend(g2);
  }
}

// ==========================================================================
// Speech Synthesis Feedback
// ==========================================================================
function speakFeedback(text) {
  if ('speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      const curLang = getCurrentLang();
      utterance.lang = (TRANSLATIONS[curLang] && TRANSLATIONS[curLang].speech_lang) || 'en-IN';
      utterance.rate = 1.0;
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      // Ignore speech synthesis failures
    }
  }
}

// ==========================================================================
// Voice Dictation for Input Fields (.voice-mic-btn)
// ==========================================================================
function initVoiceInputs() {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

  document.querySelectorAll('.voice-mic-btn').forEach((btn) => {
    if (btn._hasVoiceListener) return;
    btn._hasVoiceListener = true;

    btn.title = t('voice_mic_title');
    btn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();

      if (!SpeechRec) {
        toast(t('voice_not_supported'));
        return;
      }

      const targetId = btn.getAttribute('data-target');
      let targetInput = targetId ? document.getElementById(targetId) : null;
      if (!targetInput) {
        targetInput = btn.closest('.input-with-voice')?.querySelector('input, textarea');
      }

      if (!targetInput) return;

      const recognition = new SpeechRec();
      const curLang = getCurrentLang();
      recognition.lang = (TRANSLATIONS[curLang] && TRANSLATIONS[curLang].speech_lang) || 'en-IN';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      btn.classList.add('listening');
      toast('Listening for voice input...');

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (targetInput.tagName === 'TEXTAREA' && targetInput.value.trim()) {
          targetInput.value += ' ' + transcript;
        } else {
          targetInput.value = transcript;
        }
        targetInput.dispatchEvent(new Event('input', { bubbles: true }));
        toast(`Recorded: "${transcript}"`);
      };

      recognition.onerror = () => {
        btn.classList.remove('listening');
        toast('Could not detect speech. Please try again.');
      };

      recognition.onend = () => {
        btn.classList.remove('listening');
      };

      recognition.start();
    };
  });
}

// ==========================================================================
// Voice Assistant Modal & Command Interpreter
// ==========================================================================
let globalVoiceRecognition = null;

function initVoiceAssistant() {
  const triggerBtn = document.getElementById('voice-cmd-btn');
  if (!triggerBtn) return;

  let modalBackdrop = document.getElementById('voice-modal-backdrop');
  if (!modalBackdrop) {
    modalBackdrop = document.createElement('div');
    modalBackdrop.id = 'voice-modal-backdrop';
    modalBackdrop.className = 'voice-modal-backdrop';
    modalBackdrop.innerHTML = `
      <div class="voice-modal">
        <button class="voice-modal-close" id="voice-modal-close" aria-label="Close voice assistant">&times;</button>
        <div class="voice-modal-icon"><i class="fa-solid fa-microphone-lines"></i></div>
        <h3 id="voice-modal-title">${t('voice_assistant')}</h3>
        <p id="voice-modal-desc">${t('voice_listening')}</p>
        <div class="soundwave" id="voice-soundwave">
          <span></span><span></span><span></span><span></span><span></span>
        </div>
        <div class="voice-transcript" id="voice-transcript">${t('voice_speak_now')}</div>
      </div>
    `;
    document.body.appendChild(modalBackdrop);

    document.getElementById('voice-modal-close').onclick = closeVoiceAssistant;
    modalBackdrop.onclick = (e) => {
      if (e.target === modalBackdrop) closeVoiceAssistant();
    };
  }

  triggerBtn.onclick = () => {
    openVoiceAssistant();
  };
}

function openVoiceAssistant() {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    toast(t('voice_not_supported'));
    return;
  }

  const backdrop = document.getElementById('voice-modal-backdrop');
  const transcriptEl = document.getElementById('voice-transcript');
  if (backdrop) backdrop.classList.add('show');
  if (transcriptEl) transcriptEl.textContent = t('voice_speak_now');

  try {
    if (globalVoiceRecognition) {
      globalVoiceRecognition.abort();
    }

    const rec = new SpeechRec();
    const curLang = getCurrentLang();
    rec.lang = (TRANSLATIONS[curLang] && TRANSLATIONS[curLang].speech_lang) || 'en-IN';
    rec.interimResults = true;
    rec.continuous = false;

    rec.onresult = (event) => {
      let finalTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        finalTranscript += event.results[i][0].transcript;
      }
      if (transcriptEl) transcriptEl.textContent = `"${finalTranscript}"`;

      if (event.results[0].isFinal) {
        handleVoiceCommand(finalTranscript);
      }
    };

    rec.onerror = (e) => {
      if (transcriptEl) transcriptEl.textContent = 'Voice recognition stopped. Click Voice to retry.';
    };

    rec.onend = () => {
      // finished
    };

    rec.start();
    globalVoiceRecognition = rec;
  } catch (err) {
    console.error('Voice Assistant start error', err);
  }
}

function closeVoiceAssistant() {
  const backdrop = document.getElementById('voice-modal-backdrop');
  if (backdrop) backdrop.classList.remove('show');
  if (globalVoiceRecognition) {
    try { globalVoiceRecognition.stop(); } catch(e) {}
    globalVoiceRecognition = null;
  }
}

function handleVoiceCommand(rawText) {
  const phrase = rawText.toLowerCase().trim();

  // Navigation commands
  if (phrase.includes('home') || phrase.includes('घर') || phrase.includes('ಮುಖ್ಯಪುಟ') || phrase.includes('முகப்பு') || phrase.includes('హోమ్')) {
    speakFeedback('Opening Home');
    toast('Navigating to Home...');
    setTimeout(() => { location.href = '/home'; }, 700);
    closeVoiceAssistant();
    return;
  }

  if (phrase.includes('report') || phrase.includes('complaint') || phrase.includes('शिकायत') || phrase.includes('ವರದಿ') || phrase.includes('புகார்') || phrase.includes('ఫిర్యాదు')) {
    speakFeedback('Opening Report Issue');
    toast('Navigating to Report Issue...');
    setTimeout(() => { location.href = '/report'; }, 700);
    closeVoiceAssistant();
    return;
  }

  if (phrase.includes('track') || phrase.includes('status') || phrase.includes('ट्रैक') || phrase.includes('ಪತ್ತೆ') || phrase.includes('கண்காணி') || phrase.includes('ట్రాక్')) {
    speakFeedback('Opening Track Complaint');
    toast('Navigating to Track...');
    setTimeout(() => { location.href = '/track'; }, 700);
    closeVoiceAssistant();
    return;
  }

  if (phrase.includes('my complaint') || phrase.includes('मेरी शिकायतें') || phrase.includes('ನನ್ನ ದೂರುಗಳು')) {
    speakFeedback('Opening My Complaints');
    toast('Navigating to My Complaints...');
    setTimeout(() => { location.href = '/my-complaints'; }, 700);
    closeVoiceAssistant();
    return;
  }

  if (phrase.includes('admin') || phrase.includes('dashboard') || phrase.includes('डैशबोर्ड')) {
    speakFeedback('Opening Admin Portal');
    toast('Navigating to Admin...');
    setTimeout(() => { location.href = '/admin'; }, 700);
    closeVoiceAssistant();
    return;
  }

  if (phrase.includes('login') || phrase.includes('log in') || phrase.includes('लॉगिन') || phrase.includes('ಲಾಗಿನ್')) {
    speakFeedback('Opening Login');
    toast('Navigating to Login...');
    setTimeout(() => { location.href = '/login'; }, 700);
    closeVoiceAssistant();
    return;
  }

  // Themes
  if (phrase.includes('dark mode') || phrase.includes('dark') || phrase.includes('डार्क') || phrase.includes('ಕಪ್ಪು')) {
    applyTheme('dark');
    speakFeedback('Switched to Dark Mode');
    toast('Switched to Dark Mode');
    closeVoiceAssistant();
    return;
  }

  if (phrase.includes('light mode') || phrase.includes('light') || phrase.includes('लाइट') || phrase.includes('ಬೆಳಕು')) {
    applyTheme('light');
    speakFeedback('Switched to Light Mode');
    toast('Switched to Light Mode');
    closeVoiceAssistant();
    return;
  }

  // Languages
  if (phrase.includes('hindi') || phrase.includes('हिन्दी')) {
    setLanguage('hi');
    speakFeedback('हिन्दी भाषा चुनी गई');
    closeVoiceAssistant();
    return;
  }
  if (phrase.includes('kannada') || phrase.includes('ಕನ್ನಡ')) {
    setLanguage('kn');
    speakFeedback('ಕನ್ನಡ ಭಾಷೆ ಆಯ್ಕೆಮಾಡಲಾಗಿದೆ');
    closeVoiceAssistant();
    return;
  }
  if (phrase.includes('tamil') || phrase.includes('தமிழ்')) {
    setLanguage('ta');
    speakFeedback('தமிழ் மொழி தேர்ந்தெடுக்கப்பட்டது');
    closeVoiceAssistant();
    return;
  }
  if (phrase.includes('telugu') || phrase.includes('తెలుగు')) {
    setLanguage('te');
    speakFeedback('తెలుగు భాష ఎంచుకోబడింది');
    closeVoiceAssistant();
    return;
  }
  if (phrase.includes('english') || phrase.includes('अंग्रेज़ी')) {
    setLanguage('en');
    speakFeedback('Switched to English');
    closeVoiceAssistant();
    return;
  }

  // If no direct command matched
  toast(`Recognized: "${rawText}"`);
  setTimeout(() => closeVoiceAssistant(), 1500);
}

// ==========================================================================
// Layout Builder: Navbar & Footer for Each Distinct Page
// ==========================================================================
async function buildLayout() {
  injectAmbientLights();

  let user = null;
  try {
    user = (await api('/api/auth/me')).user;
  } catch (e) {
    // Treat as logged out visitor
  }

  // Determine current active page cleanly
  const currentPath = (location.pathname || '/').toLowerCase().replace(/\.html$/, '').replace(/^\//, '');
  const isPage = (route) => {
    const r = route.toLowerCase().replace(/\.html$/, '').replace(/^\//, '');
    if ((r === '' || r === 'home' || r === 'index') && (currentPath === '' || currentPath === 'home' || currentPath === 'index')) {
      return 'active';
    }
    return currentPath === r ? 'active' : '';
  };

  const currentLang = getCurrentLang();

  const header = document.getElementById('site-header');
  if (header) {
    header.className = 'site-header';

    // Build navigation links according to login status
    let navItems = `<li><a href="/home" class="${isPage('/home')}" data-i18n="nav_home">${t('nav_home')}</a></li>`;
    navItems += `<li><a href="/track" class="${isPage('/track')}" data-i18n="nav_track">${t('nav_track')}</a></li>`;

    if (user && user.role === 'admin') {
      navItems += `<li><a href="/admin" class="${isPage('/admin')}" data-i18n="nav_admin"><i class="fa-solid fa-gauge-high"></i> ${t('nav_admin')}</a></li>`;
      navItems += `<li><a href="/report" class="${isPage('/report')}" data-i18n="nav_report">${t('nav_report')}</a></li>`;
      navItems += `<li><a href="/about" class="${isPage('/about')}" data-i18n="nav_about">${t('nav_about')}</a></li>`;
      navItems += `<li><a href="/contact" class="${isPage('/contact')}" data-i18n="nav_contact">${t('nav_contact')}</a></li>`;
    } else if (user && user.role === 'citizen') {
      navItems += `<li><a href="/report" class="${isPage('/report')}" data-i18n="nav_report"><i class="fa-solid fa-bullhorn"></i> ${t('nav_report')}</a></li>`;
      navItems += `<li><a href="/my-complaints" class="${isPage('/my-complaints')} credit-link" data-i18n="nav_my_complaints"><i class="fa-solid fa-folder-open"></i> ${t('nav_my_complaints')}</a></li>`;
      navItems += `<li><a href="/admin-login" class="${isPage('/admin-login')}" data-i18n="nav_admin_login">${t('nav_admin_login')}</a></li>`;
      navItems += `<li><a href="/about" class="${isPage('/about')}" data-i18n="nav_about">${t('nav_about')}</a></li>`;
      navItems += `<li><a href="/contact" class="${isPage('/contact')}" data-i18n="nav_contact">${t('nav_contact')}</a></li>`;
    } else {
      navItems += `<li><a href="/report" class="${isPage('/report')}">Report Issue</a></li>`;
      navItems += `<li><a href="/login" class="${isPage('/login')}" data-i18n="nav_citizen_login">${t('nav_citizen_login')}</a></li>`;
      navItems += `<li><a href="/admin-login" class="${isPage('/admin-login')}" data-i18n="nav_admin_login">${t('nav_admin_login')}</a></li>`;
      navItems += `<li><a href="/about" class="${isPage('/about')}">About</a></li>`;
      navItems += `<li><a href="/contact" class="${isPage('/contact')}">Contact</a></li>`;
    }

    // User / Auth actions
    let authArea = '';
    if (user) {
      authArea = `
        <span class="user-badge ${user.role}">
          <i class="fa-solid ${user.role === 'admin' ? 'fa-shield-halved' : 'fa-user'}"></i>
          <span>${esc(user.name.split(' ')[0])}</span>
        </span>
        <button class="btn btn-outline btn-sm" id="logout-btn" title="Sign out" data-i18n="nav_logout">
          <i class="fa-solid fa-right-from-bracket"></i> ${t('nav_logout')}
        </button>
      `;
    } else {
      authArea = `
        <a class="btn btn-outline btn-sm" href="/login" data-i18n="nav_login">${t('nav_login')}</a>
        <a class="btn btn-primary btn-sm" href="/register" data-i18n="nav_register">${t('nav_register')}</a>
      `;
    }

    // Header HTML with Language Switcher and Voice Command Button
    header.innerHTML = `
      <div class="container nav">
        <a class="brand" href="/home">
          <img src="images/logo.svg" alt="CivicConnect Logo">
          CivicConnect
        </a>
        <ul class="nav-links" id="nav-links">
          ${navItems}
        </ul>
        <div class="nav-actions">
          <!-- Multi-Language Selector -->
          <div class="lang-selector-wrap" title="Change Language / भाषा बदलें">
            <i class="fa-solid fa-language"></i>
            <select id="lang-select" class="lang-select" aria-label="Select Language">
              <option value="en" ${currentLang === 'en' ? 'selected' : ''}>English</option>
              <option value="hi" ${currentLang === 'hi' ? 'selected' : ''}>हिन्दी (Hindi)</option>
              <option value="kn" ${currentLang === 'kn' ? 'selected' : ''}>ಕನ್ನಡ (Kannada)</option>
              <option value="ta" ${currentLang === 'ta' ? 'selected' : ''}>தமிழ் (Tamil)</option>
              <option value="te" ${currentLang === 'te' ? 'selected' : ''}>తెలుగు (Telugu)</option>
            </select>
          </div>

          <!-- Global Voice Command Button -->
          <button class="voice-cmd-btn" id="voice-cmd-btn" aria-label="Voice Command Assistant" title="Voice Command Assistant">
            <i class="fa-solid fa-microphone"></i>
            <span>Voice</span>
          </button>

          <!-- Light / Dark Mode Toggle -->
          <button class="theme-toggle" id="theme-toggle" aria-label="Toggle theme" title="Toggle Light / Dark mode">
            <span class="theme-icon-container">
              <i class="fa-solid fa-moon icon-moon"></i>
              <i class="fa-solid fa-sun icon-sun"></i>
            </span>
          </button>

          ${authArea}
          <button class="nav-toggle" id="nav-toggle" aria-label="Open mobile menu">
            <i class="fa-solid fa-bars"></i>
          </button>
        </div>
      </div>
    `;

    document.getElementById('theme-toggle').onclick = toggleTheme;
    document.getElementById('nav-toggle').onclick = () => {
      document.getElementById('nav-links').classList.toggle('open');
    };

    const langSelect = document.getElementById('lang-select');
    if (langSelect) {
      langSelect.onchange = (e) => {
        setLanguage(e.target.value);
      };
    }

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
      logoutBtn.onclick = async () => {
        try {
          await api('/api/auth/logout', { method: 'POST' });
          toast('Logged out successfully');
          setTimeout(() => { location.href = '/login'; }, 300);
        } catch (e) {
          location.href = '/login';
        }
      };
    }
  }

  // Footer HTML
  const footer = document.getElementById('site-footer');
  if (footer) {
    footer.className = 'site-footer';
    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <h4>CivicConnect</h4>
            <p>A unified civic engagement platform helping citizens report local issues and enabling city administrators to resolve them promptly.</p>
          </div>
          <div>
            <h4>Citizen Services</h4>
            <a href="/report"><i class="fa-solid fa-bullhorn"></i> <span data-i18n="hero_report_btn">${t('hero_report_btn')}</span></a>
            <a href="/track"><i class="fa-solid fa-magnifying-glass-location"></i> <span data-i18n="nav_track">${t('nav_track')}</span></a>
            <a href="${user && user.role === 'citizen' ? '/my-complaints' : '/login'}"><i class="fa-solid fa-folder-open"></i> <span data-i18n="nav_my_complaints">${t('nav_my_complaints')}</span></a>
            <a href="/register"><i class="fa-solid fa-user-plus"></i> <span data-i18n="nav_register">${t('nav_register')}</span></a>
            <a href="/login"><i class="fa-solid fa-right-to-bracket"></i> <span data-i18n="nav_login">${t('nav_login')}</span></a>
          </div>
          <div>
            <h4>Administration</h4>
            <a href="${user && user.role === 'admin' ? '/admin' : '/admin-login'}"><i class="fa-solid fa-gauge-high"></i> <span data-i18n="nav_admin">${t('nav_admin')}</span></a>
            <a href="/admin-login"><i class="fa-solid fa-shield-halved"></i> <span data-i18n="nav_admin_login">${t('nav_admin_login')}</span></a>
            <a href="/track"><i class="fa-solid fa-clock-rotate-left"></i> Public Issue Audit</a>
          </div>
          <div>
            <h4>Quick Links</h4>
            <a href="/home"><i class="fa-solid fa-house"></i> <span data-i18n="nav_home">${t('nav_home')}</span></a>
            <a href="/about"><i class="fa-solid fa-circle-info"></i> <span data-i18n="nav_about">${t('nav_about')}</span></a>
            <a href="/contact"><i class="fa-solid fa-envelope"></i> <span data-i18n="nav_contact">${t('nav_contact')}</span></a>
            <a href="#" onclick="toggleTheme(); return false;"><i class="fa-solid fa-circle-half-stroke"></i> Switch Theme</a>
          </div>
        </div>
        <div class="copyright">
          <div>&copy; ${new Date().getFullYear()} CivicConnect Platform. Voice & Multi-Language Enabled.</div>
          <div>English &bull; हिन्दी &bull; ಕನ್ನಡ &bull; தமிழ் &bull; తెలుగు</div>
        </div>
      </div>
    `;
  }

  // Initialize voice assistant and voice input buttons
  initVoiceAssistant();
  initVoiceInputs();

  // Apply stored language on page load
  if (currentLang !== 'en') {
    setLanguage(currentLang);
  }

  return user;
}

document.addEventListener('DOMContentLoaded', buildLayout);
