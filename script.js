'use strict';
const $ = id => document.getElementById(id);
const KEY = 'edubd_real_demo_v6';

// ==================== SITE LANGUAGE STATE (BANGLA <-> ENGLISH) ====================
const SITE_LANG_KEY = 'edubd_lang_v1';
let siteLang = (() => {
  try {
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem(SITE_LANG_KEY) : null;
    return saved === 'en' ? 'en' : 'bn';
  } catch (e) {
    return 'bn';
  }
})();

function isEn() { return siteLang === 'en'; }
function getSiteLanguage() { return siteLang; }

// ==================== VECTOR SVG ICON SYSTEM (REGISTER & ONBOARDING FLOW) ====================
const REG_FLOW_ICON_PATHS = {
  'school': '<path d="M14 22v-4a2 2 0 1 0-4 0v4"/><path d="m18 10 4 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8l4-2"/><path d="M18 5v17"/><path d="m4 6 8-4 8 4"/><path d="M6 5v17"/><circle cx="12" cy="9" r="2"/>',
  'graduation-cap': '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  'landmark': '<line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/>',
  'target': '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  'layout-grid': '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>',
  'palette': '<circle cx="13.5" cy="6.5" r=".75" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".75" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".75" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".75" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
  'cog': '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  'mosque': '<path d="M2 21h20"/><path d="M3 21V10l1.5-2.5L6 10v11"/><path d="M18 21V10l1.5-2.5L21 10v11"/><path d="M6 12h12"/><path d="M7.5 12c0-3 2-5.2 4.5-6.8 2.5 1.6 4.5 3.8 4.5 6.8"/><path d="M12 2.5v2.7"/><path d="M10 21v-4a2 2 0 0 1 4 0v4"/>',
  'laptop': '<path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/>',
  'building': '<rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/>',
  'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  'user': '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  'teacher': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/>',
  'map-pin': '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  'book-open': '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
  'calendar': '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
  'clipboard-list': '<rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>',
  'clipboard-check': '<rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
  'sparkles': '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>',
  'shield-check': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  'file-text': '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/>',
  'award': '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
  'paperclip': '<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
  'id-card': '<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="11" r="2"/><path d="M5.5 16a3 3 0 0 1 5 0"/><line x1="14" y1="10" x2="19" y2="10"/><line x1="14" y1="14" x2="18" y2="14"/>',
  'clock': '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  'save': '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',
  'camera': '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  'eye': '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  'eye-off': '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/>',
  'phone': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  'mail': '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  'globe': '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  'video': '<path d="m22 8-6 4 6 4V8Z"/><rect x="2" y="6" width="14" height="12" rx="2" ry="2"/>',
  'play': '<polygon points="6 4 20 12 6 20 6 4" fill="currentColor" stroke="none"/>',
  'pause': '<rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/>',
  'list-checks': '<path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/>',
  'check': '<polyline points="20 6 9 17 4 12"/>',
  'check-circle': '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
  'info': '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
  'rotate-ccw': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  'plus-circle': '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>',
  'microscope': '<path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/>',
  'search': '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  'pencil': '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>',
  'arrow-left-right': '<path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>',
  'bd-flag': '<rect x="1" y="4" width="22" height="16" rx="2.5" fill="#006a4e" stroke="none"/><circle cx="10.5" cy="12" r="4.5" fill="#f42a41" stroke="none"/>'
};

const REG_INST_ICON_MAP = {
  'School': 'school',
  'High School': 'school',
  'College': 'graduation-cap',
  'University': 'landmark',
  'Coaching': 'target',
  'Others': 'layout-grid',
  'Kindergarten': 'palette',
  'Polytechnic': 'cog',
  'Madrasah': 'mosque',
  'Training Center': 'laptop'
};

function getRegInstIconName(typeOrId) {
  return REG_INST_ICON_MAP[typeOrId] || 'landmark';
}

function regIcon(name, size = 18, extraClass = '') {
  const paths = REG_FLOW_ICON_PATHS[name] || REG_FLOW_ICON_PATHS['landmark'];
  const cls = extraClass ? `regSvgIcon ${extraClass}` : 'regSvgIcon';
  return `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths}</svg>`;
}

function regInstIcon(typeOrId, size = 20, extraClass = '') {
  return regIcon(getRegInstIconName(typeOrId), size, extraClass);
}

function renderLangToggleButtonHtml() {
  const en = isEn();
  return `<button type="button" class="navLangToggleBtn" onclick="toggleSiteLanguage()" aria-label="${en ? 'বাংলায় পরিবর্তন করুন' : 'Switch language to English'}" title="${en ? 'বাংলায় পরিবর্তন করুন' : 'Switch to English'}" aria-pressed="${en ? 'true' : 'false'}" data-no-translate="1"><span class="navLangGlobe" aria-hidden="true">${regIcon('globe', 14)}</span><span class="navLangPill ${en ? '' : 'active'}" data-lang-pill="bn">বাং</span><span class="navLangPill ${en ? 'active' : ''}" data-lang-pill="en">EN</span></button>`;
}

function syncLangToggleButtons() {
  if (typeof document === 'undefined') return;
  const en = isEn();
  if (document.documentElement) {
    document.documentElement.setAttribute('lang', en ? 'en' : 'bn');
    document.documentElement.dataset.lang = en ? 'en' : 'bn';
  }
  document.querySelectorAll('.navLangToggleBtn').forEach(btn => {
    btn.setAttribute('aria-label', en ? 'বাংলায় পরিবর্তন করুন' : 'Switch language to English');
    btn.setAttribute('title', en ? 'বাংলায় পরিবর্তন করুন' : 'Switch to English');
    btn.setAttribute('aria-pressed', en ? 'true' : 'false');
    btn.querySelectorAll('[data-lang-pill="bn"]').forEach(el => el.classList.toggle('active', !en));
    btn.querySelectorAll('[data-lang-pill="en"]').forEach(el => el.classList.toggle('active', en));
  });
}

// All institution types supported across the platform
const types = ['School', 'High School', 'College', 'University', 'Coaching', 'Kindergarten', 'Polytechnic', 'Madrasah', 'Training Center'];
const iconFor = {
  School: '🏫',
  'High School': '🏫',
  College: '🎓',
  University: '🏛️',
  Coaching: '🎯',
  Madrasah: '🕌',
  Polytechnic: '⚙️',
  Kindergarten: '🎨',
  'Training Center': '💻'
};
const categoryDescriptions = {
  School: 'প্রাথমিক, নিম্ন মাধ্যমিক ও মাধ্যমিক বিদ্যালয়ের শ্রেণি, শাখা, উপস্থিতি ও বোর্ড পরীক্ষার প্রস্তুতি।',
  'High School': 'মাধ্যমিক উচ্চ বিদ্যালয় (৬ষ্ঠ–১০ম শ্রেণি এসএসসি) — বিজ্ঞান, মানবিক ও ব্যবসায় শিক্ষা শাখা।',
  College: 'উচ্চ মাধ্যমিক ও ডিগ্রি কলেজ — বিজ্ঞান, মানবিক এবং ব্যবসায় শিক্ষা বিভাগসমূহ।',
  University: 'সরকারি, বেসরকারি, জাতীয় ও উন্মুক্ত বিশ্ববিদ্যালয়ের অনুষদ, বিভাগ ও ডিগ্রি প্রোগ্রাম।',
  Coaching: 'একাডেমিক, মেডিকেল, ইঞ্জিনিয়ারিং, বিশ্ববিদ্যালয় ভর্তি, বিসিএস ও আইইএলটিএস কোচিং সেন্টার।',
  Madrasah: 'আলিয়া, দাখিল, আলিম, ফাজিল, কামিল ও কওমি মাদ্রাসার কুরআনিক ও সাধারণ শিক্ষাক্রম।',
  Polytechnic: 'সরকারি ও বেসরকারি পলিটেকনিক ও কারিগরি ইনস্টিটিউটের ৪ বছর মেয়াদি ডিপ্লোমা-ইন-ইঞ্জিনিয়ারিং।',
  Kindergarten: 'প্রাক-প্রাথমিক ও কিন্ডারগার্টেন (প্লে-গ্রুপ থেকে ৫ম শ্রেণি) ভিত্তিমূলক শিক্ষা ও যত্ন।',
  'Training Center': 'আইটি, ভাষা, কারিগরি ও পেশাগত দক্ষতা উন্নয়ন প্রশিক্ষণ কেন্দ্র (অনলাইন, অফলাইন ও হাইব্রিড)।'
};

// ==================== BANGLA UI LOCALIZATION HELPERS ====================
const BN_TYPE_MAP = {
  'All': 'সব ধরন',
  'School': 'স্কুল',
  'High School': 'উচ্চ বিদ্যালয়',
  'College': 'কলেজ',
  'University': 'বিশ্ববিদ্যালয়',
  'Coaching': 'কোচিং',
  'Madrasah': 'মাদ্রাসা',
  'Polytechnic': 'পলিটেকনিক',
  'Kindergarten': 'কিন্ডারগার্টেন',
  'Training Center': 'প্রশিক্ষণ কেন্দ্র',
  'Others': 'অন্যান্য'
};

const BN_STATUS_MAP = {
  'Approved': 'অনুমোদিত',
  'Pending': 'অপেক্ষমাণ',
  'Rejected': 'প্রত্যাখ্যাত',
  'Verified': 'যাচাইকৃত',
  'Unverified': 'অযাচাইকৃত',
  'Pending / Unverified': 'অপেক্ষমাণ / অযাচাইকৃত',
  'Verified / Approved': 'যাচাইকৃত / অনুমোদিত',
  'Pending Review': 'যাচাইয়ের অপেক্ষায়',
  'Pending Approval': 'অনুমোদনের অপেক্ষায়',
  'Active': 'সক্রিয়',
  'Inactive': 'নিষ্ক্রিয়',
  'Paid': 'পরিশোধিত',
  'Partial': 'আংশিক',
  'Unpaid': 'অপরিশোধিত',
  'Present': 'উপস্থিত',
  'Absent': 'অনুপস্থিত',
  'Late': 'বিলম্বিত',
  'Published': 'প্রকাশিত',
  'Draft': 'খসড়া',
  'Submitted': 'জমা দেওয়া',
  'Graded': 'মূল্যায়িত',
  'Enrolled': 'ভর্তি সম্পন্ন',
  'Awaiting Payment': 'পেমেন্ট অপেক্ষমাণ',
  'Admissions Open': 'ভর্তি চলছে',
  'Year-round Enrollment': 'বছরব্যাপী ভর্তি',
  'Upcoming Session': 'আসন্ন সেশন',
  'Admissions Closed': 'ভর্তি বন্ধ',
  'Completed': 'সম্পন্ন',
  'Upcoming': 'আসন্ন',
  'Ongoing': 'চলমান',
  'Open': 'চলমান',
  'Closed': 'বন্ধ',
  'Academic': 'একাডেমিক',
  'Admission': 'ভর্তি',
  'Examination': 'পরীক্ষা',
  'Holiday': 'ছুটি',
  'Event': 'ইভেন্ট',
  'Scholarship': 'বৃত্তি',
  'Exam': 'পরীক্ষা'
};

const BN_ROLE_MAP = {
  'Student': 'শিক্ষার্থী',
  'Teacher': 'শিক্ষক',
  'Parent / Guardian': 'অভিভাবক',
  'Parent': 'অভিভাবক',
  'Staff': 'কর্মকর্তা / কর্মচারী',
  'Institution Owner': 'প্রতিষ্ঠান মালিক',
  'Institution Admin': 'প্রতিষ্ঠান অ্যাডমিন',
  'Institution Administrator': 'প্রতিষ্ঠান প্রশাসক',
  'Public Visitor': 'সাধারণ ভিজিটর',
  'Education.bd Super Admin': 'Education.bd সুপার অ্যাডমিন'
};

const BN_MODE_MAP = {
  'All': 'সব মাধ্যম',
  'Online': 'অনলাইন',
  'Offline': 'অফলাইন',
  'Hybrid': 'হাইব্রিড'
};

const BN_LOC_MAP = {
  'All': 'সকল অবস্থান',
  'Dhaka': 'ঢাকা',
  'Chattogram': 'চট্টগ্রাম',
  'Rajshahi': 'রাজশাহী',
  'Sylhet': 'সিলেট',
  'Khulna': 'খুলনা',
  'Barishal': 'বরিশাল',
  'Rangpur': 'রংপুর',
  'Mymensingh': 'ময়মনসিংহ'
};

const BN_ADMIN_MODULE_MAP = {
  'Overview': 'ড্যাশবোর্ড সারসংক্ষেপ',
  'Admissions': 'ভর্তি ব্যবস্থাপনা',
  'Students': 'শিক্ষার্থী তালিকা',
  'Parents': 'অভিভাবক তালিকা',
  'Staff': 'শিক্ষক ও কর্মচারী',
  'Classes & Subjects': 'শ্রেণি ও বিষয়',
  'Attendance': 'দৈনিক উপস্থিতি',
  'Fee Payment': 'ফি ও পেমেন্ট',
  'Examinations': 'পরীক্ষা ও ফলাফল',
  'Academic Calendar': 'একাডেমিক ক্যালেন্ডার',
  'Homework & LMS': 'হোমওয়ার্ক ও এলএমএস',
  'Reports': 'রিপোর্টসমূহ',
  'Finance': 'আর্থিক হিসাব',
  'Verification Queue': 'যাচাইকরণ তালিকা',
  'Institute Settings': 'প্রতিষ্ঠান সেটিংস'
};

const BN_DEGREE_MAP = {
  'Bachelor': 'স্নাতক (ব্যাচেলর)',
  'Masters': 'স্নাতকোত্তর (মাস্টার্স)',
  'PhD': 'পিএইচডি (PhD)'
};

const BN_SYS_MAP = {
  'Semester-wise': 'সেমিস্টার ভিত্তিক',
  'Year-wise': 'বার্ষিক (ইয়ার ভিত্তিক)'
};

const BN_STUDENT_MODULE_MAP = {
  'Overview': 'ড্যাশবোর্ড সারসংক্ষেপ',
  'My Institutions': 'আমার প্রতিষ্ঠানসমূহ',
  'Admissions': 'ভর্তি আবেদনসমূহ',
  'My Classes': 'আমার ক্লাসসমূহ',
  'My Courses': 'আমার কোর্সসমূহ',
  'Class Routine': 'ক্লাস রুটিন',
  'Attendance': 'উপস্থিতি',
  'Homework': 'হোমওয়ার্ক ও অ্যাসাইনমেন্ট',
  'Learning Materials': 'শিক্ষা উপকরণ',
  'Examinations': 'পরীক্ষাসমূহ',
  'Results': 'ফলাফল',
  'Certificates': 'সনদপত্র',
  'Academic History': 'একাডেমিক ইতিহাস',
  'Academic Calendar': 'একাডেমিক ক্যালেন্ডার',
  'Fees and Payments': 'ফি ও পেমেন্ট',
  'Teacher Communication': 'শিক্ষক যোগাযোগ',
  'Notifications': 'নোটিফিকেশন',
  'Personal Profile': 'ব্যক্তিগত প্রোফাইল'
};

const BN_TEACHER_MODULE_MAP = {
  'Overview': 'ড্যাশবোর্ড সারসংক্ষেপ',
  'My Institutions': 'আমার প্রতিষ্ঠানসমূহ',
  'My Classes': 'আমার ক্লাসসমূহ',
  'My Subjects': 'আমার বিষয়সমূহ',
  'My Students': 'আমার শিক্ষার্থীবৃন্দ',
  'Class Schedule': 'ক্লাস সময়সূচি',
  'Attendance Management': 'উপস্থিতি ব্যবস্থাপনা',
  'Homework Creation': 'হোমওয়ার্ক তৈরি',
  'Assignment Management': 'অ্যাসাইনমেন্ট ব্যবস্থাপনা',
  'Submission Review': 'জমাকৃত কাজ মূল্যায়ন',
  'Learning Materials': 'শিক্ষা উপকরণ',
  'Examination Management': 'পরীক্ষা ব্যবস্থাপনা',
  'Marks Entry': 'নম্বর এন্ট্রি',
  'Result Management': 'ফলাফল ব্যবস্থাপনা',
  'Guardian Communication': 'অভিভাবক যোগাযোগ',
  'Academic Calendar': 'একাডেমিক ক্যালেন্ডার',
  'Teaching History': 'শিক্ষকতার ইতিহাস',
  'Notifications': 'নোটিফিকেশন',
  'Personal Profile': 'ব্যক্তিগত প্রোফাইল'
};

const BN_SIDEBAR_GROUP_MAP = {
  'DAILY SUMMARY': 'দৈনিক সারসংক্ষেপ',
  'ACADEMICS & LEARNING': 'একাডেমিক ও শিক্ষণ',
  'ASSESSMENT & RECORDS': 'মূল্যায়ন ও রেকর্ড',
  'CAMPUS & FINANCE': 'ক্যাম্পাস ও আর্থিক',
  'ACCOUNT': 'অ্যাকাউন্ট',
  'TEACHING WORKSPACE': 'শিক্ষণ ওয়ার্কস্পেস',
  'CLASSROOM OPERATIONS': 'শ্রেণিকক্ষ কার্যক্রম',
  'EXAMS & EVALUATION': 'পরীক্ষা ও মূল্যায়ন',
  'ENGAGEMENT & RECORDS': 'যোগাযোগ ও রেকর্ড'
};

const BN_DAY_MAP = {
  'Sunday': 'রবিবার',
  'Monday': 'সোমবার',
  'Tuesday': 'মঙ্গলবার',
  'Wednesday': 'বুধবার',
  'Thursday': 'বৃহস্পতিবার',
  'Friday': 'শুক্রবার',
  'Saturday': 'শনিবার',
  'All Days': 'সব দিন'
};

const BN_NOTICE_CAT_MAP = {
  'All': 'সব নোটিশ',
  'Admission': 'ভর্তি',
  'Examination': 'পরীক্ষা',
  'Academic': 'একাডেমিক',
  'Holiday': 'ছুটি',
  'General': 'সাধারণ'
};

const EN_ALL_LABELS = {
  type: 'All Types',
  mode: 'All Modes',
  location: 'All Locations',
  noticeCat: 'All Notices'
};

function toEnDigits(val) {
  const map = { '০': '0', '১': '1', '২': '2', '৩': '3', '৪': '4', '৫': '5', '৬': '6', '৭': '7', '৮': '8', '৯': '9' };
  return String(val ?? '').replace(/[০-৯]/g, d => map[d] || d);
}

function bnType(t) { return isEn() ? (t === 'All' ? EN_ALL_LABELS.type : (t || '')) : (BN_TYPE_MAP[t] || t || ''); }
function bnStatus(s) { return isEn() ? (s || '') : (BN_STATUS_MAP[s] || s || ''); }
function bnRole(r) { return isEn() ? (r || '') : (BN_ROLE_MAP[r] || r || ''); }
function bnMode(m) { return isEn() ? (m === 'All' ? EN_ALL_LABELS.mode : (m || '')) : (BN_MODE_MAP[m] || m || ''); }
function bnLocation(l) { return isEn() ? (l === 'All' ? EN_ALL_LABELS.location : (l || '')) : (BN_LOC_MAP[l] || l || ''); }
function bnAdminModule(m) { return isEn() ? (m || '') : (BN_ADMIN_MODULE_MAP[m] || m || ''); }
function bnStudentModule(m) { return isEn() ? (m || '') : (BN_STUDENT_MODULE_MAP[m] || m || ''); }
function bnTeacherModule(m) { return isEn() ? (m || '') : (BN_TEACHER_MODULE_MAP[m] || m || ''); }
function bnSidebarGroup(g) { return isEn() ? (g || '') : (BN_SIDEBAR_GROUP_MAP[g] || g || ''); }
function bnDay(d) { return isEn() ? (d || '') : (BN_DAY_MAP[d] || d || ''); }
function bnNoticeCat(c) { return isEn() ? (c === 'All' ? EN_ALL_LABELS.noticeCat : (c || '')) : (BN_NOTICE_CAT_MAP[c] || c || ''); }
function bnDegree(d) { return isEn() ? (d || '') : (BN_DEGREE_MAP[d] || d || ''); }
function bnSys(s) { return isEn() ? (s || '') : (BN_SYS_MAP[s] || s || ''); }
function toBnDigits(val) {
  if (isEn()) return toEnDigits(val);
  const map = { '0': '০', '1': '১', '2': '২', '3': '৩', '4': '৪', '5': '৫', '6': '৬', '7': '৭', '8': '৮', '9': '৯' };
  return String(val ?? '').replace(/[0-9]/g, d => map[d] || d);
}


// ==================== GLOBAL BANGLA UI LOCALIZATION ENGINE ====================

const BN_UI_EXACT = {
  // Navigation, General Actions & Buttons
  'Home': 'হোম',
  'Close': 'বন্ধ করুন',
  'Cancel': 'বাতিল',
  'Done': 'সম্পন্ন',
  'Edit': 'সম্পাদনা',
  'Open': 'খুলুন',
  'Manage': 'পরিচালনা',
  'Apply': 'আবেদন',
  'Apply Now': 'এখনই আবেদন করুন',
  'Apply for Admission →': 'ভর্তির আবেদন করুন →',
  'Apply for Admission ↗': 'ভর্তির আবেদন করুন ↗',
  'Submit Admission Form': 'ভর্তি ফর্ম জমা দিন',
  'Submit Admission Application →': 'ভর্তি আবেদন জমা দিন →',
  'Submit Membership Request →': 'সদস্যপদের অনুরোধ পাঠান →',
  'Send Membership Request →': 'সদস্যপদের অনুরোধ পাঠান →',
  'Submit Opportunity Application →': 'সুযোগের আবেদন জমা দিন →',
  'Submit preview request': 'ডেমো অনুরোধ জমা দিন',
  'Request to Join': 'যুক্ত হওয়ার অনুরোধ',
  'Request to Join Institution': 'প্রতিষ্ঠানে যুক্ত হওয়ার অনুরোধ',
  'Join Institution': 'প্রতিষ্ঠানে যুক্ত হোন',
  'Join an Institution': 'প্রতিষ্ঠানে যুক্ত হোন',
  'Join Live': 'লাইভে যুক্ত হোন',
  'Join Class ↗': 'ক্লাসে যুক্ত হোন ↗',
  'Host Live': 'লাইভ পরিচালনা',
  'Host Live ↗': 'লাইভ পরিচালনা ↗',
  'Leave Classroom': 'ক্লাসরুম ত্যাগ করুন',
  'Preview': 'প্রিভিউ',
  'Preview / Download': 'প্রিভিউ / ডাউনলোড',
  'Preview & Download Certificate ↗': 'সনদপত্র প্রিভিউ ও ডাউনলোড ↗',
  'Preview Report Card ↗': 'রিপোর্ট কার্ড প্রিভিউ ↗',
  'Profile': 'প্রোফাইল',
  'Public Profile': 'পাবলিক প্রোফাইল',
  'Campus Profile': 'ক্যাম্পাস প্রোফাইল',
  'View Campus Profile': 'ক্যাম্পাস প্রোফাইল দেখুন',
  'View Full Profile →': 'সম্পূর্ণ প্রোফাইল দেখুন →',
  'View Course →': 'কোর্স দেখুন →',
  'View Class Routine →': 'ক্লাস রুটিন দেখুন →',
  'View Academic History': 'একাডেমিক ইতিহাস দেখুন',
  'View Teaching History': 'শিক্ষকতার ইতিহাস দেখুন',
  'View Certificates': 'সনদপত্র দেখুন',
  'View all →': 'সব দেখুন →',
  'See all →': 'সব দেখুন →',
  'Review all →': 'সব পর্যালোচনা করুন →',
  'All homework →': 'সব হোমওয়ার্ক →',
  'Full routine →': 'সম্পূর্ণ রুটিন →',
  'Full schedule →': 'সম্পূর্ণ সময়সূচি →',
  'Notice Board →': 'নোটিশ বোর্ড →',
  'View transcript →': 'ট্রান্সক্রিপ্ট দেখুন →',
  'View in Admin Admissions ↗': 'অ্যাডমিন ভর্তি তালিকায় দেখুন ↗',
  'View in Institution Admin Demo ↗': 'প্রতিষ্ঠান অ্যাডমিন ডেমোতে দেখুন ↗',
  'Go to Result Publishing →': 'ফলাফল প্রকাশনায় যান →',
  'Open Full ERP Dashboard ↗': 'সম্পূর্ণ ইআরপি ড্যাশবোর্ড খুলুন ↗',
  'Open Personal Account Hub ↗': 'ব্যক্তিগত অ্যাকাউন্ট হাব খুলুন ↗',
  'Open Verification Queue →': 'যাচাইকরণ তালিকা খুলুন →',
  'Open Workspace ↗': 'ওয়ার্কস্পেস খুলুন ↗',
  'Back to Courses': 'কোর্স তালিকায় ফিরুন',
  '← Back': '← পিছনে যান',
  '← Back to Overview': '← সারসংক্ষেপে ফিরুন',
  '← Back to public website': '← পাবলিক ওয়েবসাইটে ফিরুন',
  'Sign Out': 'লগআউট',
  'Sign Out of Personal Account': 'ব্যক্তিগত অ্যাকাউন্ট থেকে লগআউট করুন',
  'Switch User': 'ব্যবহারকারী পরিবর্তন',
  'Switch to this Role': 'এই ভূমিকায় যান',
  'Switch Teaching Campus': 'শিক্ষকতার ক্যাম্পাস পরিবর্তন',
  'Switch Demo Persona Account': 'ডেমো অ্যাকাউন্ট পরিবর্তন করুন',
  'Quick Institution & Role Switcher': 'দ্রুত প্রতিষ্ঠান ও ভূমিকা পরিবর্তন',
  'Re-apply': 'পুনরায় আবেদন',
  'Reject': 'প্রত্যাখ্যান',
  'Track Status': 'অবস্থা দেখুন',
  'Take Attendance': 'উপস্থিতি নিন',
  'Mark attendance': 'উপস্থিতি চিহ্নিত করুন',
  'Save attendance': 'উপস্থিতি সংরক্ষণ করুন',
  'Save Class Attendance ✓': 'ক্লাস উপস্থিতি সংরক্ষণ করুন ✓',
  'Save Exam Marks ✓': 'পরীক্ষার নম্বর সংরক্ষণ করুন ✓',
  'Save marks': 'নম্বর সংরক্ষণ করুন',
  'Edit Marks': 'নম্বর সম্পাদনা',
  'Marks': 'নম্বর',
  'Marks entry': 'নম্বর এন্ট্রি',
  'Save Faculty Profile ✓': 'শিক্ষক প্রোফাইল সংরক্ষণ করুন ✓',
  'Save Grade & Send Feedback →': 'গ্রেড সংরক্ষণ ও মতামত পাঠান →',
  'Save Personal Profile ✓': 'ব্যক্তিগত প্রোফাইল সংরক্ষণ করুন ✓',
  'Save Profile Changes ✓': 'প্রোফাইল পরিবর্তন সংরক্ষণ করুন ✓',
  'Save Syllabus Progress →': 'সিলেবাস অগ্রগতি সংরক্ষণ করুন →',
  'Save Teacher Remark ✓': 'শিক্ষকের মন্তব্য সংরক্ষণ করুন ✓',
  'Save Account Settings': 'অ্যাকাউন্ট সেটিংস সংরক্ষণ করুন',
  'Save institution settings': 'প্রতিষ্ঠানের সেটিংস সংরক্ষণ করুন',
  'Save promotion / transfer': 'পদোন্নতি / স্থানান্তর সংরক্ষণ করুন',
  'Update Password': 'পাসওয়ার্ড হালনাগাদ করুন',
  'Update Progress': 'অগ্রগতি হালনাগাদ',
  'Update Syllabus Progress': 'সিলেবাস অগ্রগতি হালনাগাদ',
  'Send Reply': 'উত্তর পাঠান',
  'Send Update': 'আপডেট পাঠান',
  'Send Message →': 'বার্তা পাঠান →',
  'Send Guardian Message →': 'অভিভাবককে বার্তা পাঠান →',
  'Message Parent': 'অভিভাবককে বার্তা',
  'Message Parent / Guardian': 'অভিভাবককে বার্তা পাঠান',
  'Send Message to Teacher': 'শিক্ষককে বার্তা পাঠান',
  'Mark all as read ✓': 'সব পঠিত হিসেবে চিহ্নিত করুন ✓',
  'Publish Notice to Board →': 'নোটিশ বোর্ডে প্রকাশ করুন →',
  'Publish News →': 'সংবাদ প্রকাশ করুন →',
  'Publish Review →': 'রিভিউ প্রকাশ করুন →',
  'Publish Homework to Students →': 'শিক্ষার্থীদের জন্য হোমওয়ার্ক প্রকাশ করুন →',
  'Publish Material to Students →': 'শিক্ষার্থীদের জন্য উপকরণ প্রকাশ করুন →',
  'Read Notice ↗': 'নোটিশ পড়ুন ↗',
  'Receipt': 'রসিদ',
  'Print receipt': 'রসিদ প্রিন্ট করুন',
  'Record payment': 'পেমেন্ট রেকর্ড করুন',
  'Confirm demo payment': 'ডেমো পেমেন্ট নিশ্চিত করুন',
  'Confirm Course Enrollment →': 'কোর্স ভর্তি নিশ্চিত করুন →',
  'Create Exam & Open Marks Sheet →': 'পরীক্ষা তৈরি ও নম্বর শীট খুলুন →',
  'Create Institution & Assign Owner Role →': 'প্রতিষ্ঠান তৈরি ও মালিক ভূমিকা যুক্ত করুন →',
  'Create & Own an Institution': 'নতুন প্রতিষ্ঠান তৈরি ও পরিচালনা করুন',
  'Approve admission': 'ভর্তি অনুমোদন করুন',
  'Enroll student': 'শিক্ষার্থী ভর্তি করুন',
  'Verify documents': 'নথি যাচাই করুন',
  'Generate admission invoice': 'ভর্তি ইনভয়েস তৈরি করুন',
  'Change status': 'অবস্থা পরিবর্তন',
  'Open student': 'শিক্ষার্থী দেখুন',
  'Promote / transfer': 'পদোন্নতি / স্থানান্তর',
  'Promotion / Transfer': 'পদোন্নতি / স্থানান্তর',
  'Collect fees': 'ফি সংগ্রহ',
  'Download CSV': 'সিএসভি ডাউনলোড',
  'Export JSON backup': 'JSON ব্যাকআপ এক্সপোর্ট',
  'Reset demo data': 'ডেমো ডেটা রিসেট',
  'Write a Review': 'একটি রিভিউ লিখুন',
  'Upload Learning Material': 'শিক্ষা উপকরণ আপলোড করুন',
  'Schedule Class Test / Examination': 'ক্লাস টেস্ট / পরীক্ষা নির্ধারণ করুন',
  'Next: About Institution →': 'পরবর্তী: প্রতিষ্ঠান সম্পর্কে →',
  'Multi-User Test': 'মাল্টি-ইউজার টেস্ট',
  'Viewing Dashboard ✓': 'ড্যাশবোর্ড প্রদর্শিত হচ্ছে ✓',
  'Active Campus ✓': 'সক্রিয় ক্যাম্পাস ✓',
  'Select...': 'নির্বাচন করুন...',

  // Plus-Action Buttons
  '+ Add': '+ যুক্ত করুন',
  '+ Add event': '+ ইভেন্ট যোগ করুন',
  '+ Add expense': '+ ব্যয় যোগ করুন',
  '+ Application': '+ ভর্তি আবেদন',
  '+ New application': '+ নতুন আবেদন',
  '+ Create exam': '+ পরীক্ষা তৈরি',
  '+ Create homework': '+ হোমওয়ার্ক তৈরি',
  '+ Create invoice': '+ ইনভয়েস তৈরি',
  '+ Create Homework': '+ হোমওয়ার্ক তৈরি',
  '+ Create Institution': '+ প্রতিষ্ঠান তৈরি',
  '+ Create New Institution': '+ নতুন প্রতিষ্ঠান তৈরি',
  '+ Homework': '+ হোমওয়ার্ক',
  '+ Apply to Another Institution': '+ অন্য প্রতিষ্ঠানে আবেদন করুন',
  '+ Discover More Courses': '+ আরও কোর্স দেখুন',
  '+ Join Another Institution': '+ অন্য প্রতিষ্ঠানে যুক্ত হোন',
  '+ Join Another Institution as Faculty': '+ শিক্ষক হিসেবে অন্য প্রতিষ্ঠানে যুক্ত হোন',
  '+ Join an Institution': '+ প্রতিষ্ঠানে যুক্ত হোন',
  '+ Join an Institution →': '+ প্রতিষ্ঠানে যুক্ত হোন →',
  '+ Join with Student ID': '+ শিক্ষার্থী আইডি দিয়ে যুক্ত হোন',
  '+ Message Parent / Guardian': '+ অভিভাবককে বার্তা পাঠান',
  '+ New Message to Teacher': '+ শিক্ষককে নতুন বার্তা',
  '+ Post New Notice': '+ নতুন নোটিশ প্রকাশ',
  '+ Post News': '+ সংবাদ প্রকাশ',
  '+ Post Notice': '+ নোটিশ প্রকাশ',
  '+ Schedule Exam / Class Test': '+ পরীক্ষা / ক্লাস টেস্ট নির্ধারণ',
  '+ Start Admission Application': '+ ভর্তি আবেদন শুরু করুন',
  '+ Submit New Admission Application': '+ নতুন ভর্তি আবেদন জমা দিন',
  '+ Upload Learning Material': '+ শিক্ষা উপকরণ আপলোড করুন',

  // Icon-prefixed Buttons, Badges & Headings
  '▶ Launch Lesson': '▶ লেসন চালু করুন',
  '● Active Role': '● সক্রিয় ভূমিকা',
  '● Active Student Context': '● সক্রিয় শিক্ষার্থী প্রসঙ্গ',
  '● Active Teaching Campus': '● সক্রিয় শিক্ষকতার ক্যাম্পাস',
  '⚡ Quick Faculty Actions': '⚡ দ্রুত শিক্ষক কার্যক্রম',
  '⚡ Quick Student Actions': '⚡ দ্রুত শিক্ষার্থী কার্যক্রম',
  '✅ Record Class Attendance': '✅ ক্লাস উপস্থিতি রেকর্ড করুন',
  '✋ Raise Hand': '✋ হাত তুলুন',
  '✍️ Enter Exam Marks': '✍️ পরীক্ষার নম্বর এন্ট্রি',
  '✍️ Enter Marks': '✍️ নম্বর এন্ট্রি',
  '✓ Cleared for Exam': '✓ পরীক্ষার জন্য অনুমোদিত',
  '✓ Education.bd Verified': '✓ Education.bd যাচাইকৃত',
  '✓ Education.bd Verified Educator': '✓ Education.bd যাচাইকৃত শিক্ষক',
  '✓ Mark All Present': '✓ সবাইকে উপস্থিত চিহ্নিত করুন',
  '✓ Simulate Admin Approval': '✓ অ্যাডমিন অনুমোদন ডেমো',
  '✓ Verified / Approved': '✓ যাচাইকৃত / অনুমোদিত',
  '➕ Create New Homework': '➕ নতুন হোমওয়ার্ক তৈরি',
  '⬇ Download PDF': '⬇ পিডিএফ ডাউনলোড',
  '⬇ PDF': '⬇ পিডিএফ',
  '🎓 STUDENT DASHBOARD': '🎓 শিক্ষার্থী ড্যাশবোর্ড',
  '🎓 Student': '🎓 শিক্ষার্থী',
  '🎯 Level:': '🎯 স্তর:',
  '🏛️ Campus Profile': '🏛️ ক্যাম্পাস প্রোফাইল',
  '🏛️ Switch Institution': '🏛️ প্রতিষ্ঠান পরিবর্তন',
  '👔 Institution Administrator': '👔 প্রতিষ্ঠান প্রশাসক',
  '👤 Personal Account': '👤 ব্যক্তিগত অ্যাকাউন্ট',
  '👩‍🏫 Instructor:': '👩‍🏫 প্রশিক্ষক:',
  '👩‍🏫 TEACHER DASHBOARD': '👩‍🏫 শিক্ষক ড্যাশবোর্ড',
  '👩‍🏫 Teacher / Faculty': '👩‍🏫 শিক্ষক / ফ্যাকাল্টি',
  '👪 Message Guardian': '👪 অভিভাবককে বার্তা',
  '👪 Parent / Guardian': '👪 অভিভাবক',
  '💬 Message Teacher': '💬 শিক্ষককে বার্তা',
  '💳 Course Fee:': '💳 কোর্স ফি:',
  '💳 Pay Due Fees': '💳 বকেয়া ফি পরিশোধ',
  '💺 Capacity:': '💺 আসন সংখ্যা:',
  '💼 Career & Previous Teaching Experience': '💼 কর্মজীবন ও পূর্ববর্তী শিক্ষকতার অভিজ্ঞতা',
  '💼 Staff (Accounts / Library / Office)': '💼 কর্মচারী (হিসাব / লাইব্রেরি / অফিস)',
  '📂 Study Materials': '📂 শিক্ষা উপকরণ',
  '📂 Upload Study Material': '📂 শিক্ষা উপকরণ আপলোড',
  '📌 Latest Pinned Circulars': '📌 সাম্প্রতিক পিনকৃত সার্কুলার',
  '📌 Pinned': '📌 পিনকৃত',
  '📌 Pin to top of Notice Board': '📌 নোটিশ বোর্ডের শীর্ষে পিন করুন',
  '📖 Academic Biography & Specializations': '📖 একাডেমিক জীবনবৃত্তান্ত ও বিশেষ দক্ষতা',
  '📝 Pending & Recent Homework': '📝 বকেয়া ও সাম্প্রতিক হোমওয়ার্ক',
  '📤 Submit Homework': '📤 হোমওয়ার্ক জমা দিন',
  '📤 Submit Homework to Teacher →': '📤 শিক্ষকের কাছে হোমওয়ার্ক জমা দিন →',
  '📥 Grade Student Submissions': '📥 শিক্ষার্থীদের কাজ মূল্যায়ন',
  '📥 Homework Submissions Queue': '📥 জমাকৃত হোমওয়ার্ক তালিকা',
  '🔄 Switch Campus': '🔄 ক্যাম্পাস পরিবর্তন',
  '🔄 Switch Institution': '🔄 প্রতিষ্ঠান পরিবর্তন',
  '🔗 Share Story': '🔗 সংবাদ শেয়ার করুন',
  '🖨️ Download / Print Certificate': '🖨️ সনদপত্র ডাউনলোড / প্রিন্ট',
  '🖨️ Print Admit Card': '🖨️ প্রবেশপত্র প্রিন্ট করুন',
  '🖨️ Print Official Circular': '🖨️ অফিশিয়াল সার্কুলার প্রিন্ট করুন',
  '🖨️ Print Receipt': '🖨️ রসিদ প্রিন্ট করুন',
  '🖨️ Print Transcript': '🖨️ ট্রান্সক্রিপ্ট প্রিন্ট করুন',
  '🖨️ View & Print Report Card': '🖨️ রিপোর্ট কার্ড দেখুন ও প্রিন্ট করুন',
  '⏱️ Duration:': '⏱️ সময়কাল:',
  '🗓️ Schedule:': '🗓️ সময়সূচি:',
  '🗓️ Teaching Schedule & Live Sessions': '🗓️ ক্লাস সময়সূচি ও লাইভ সেশন',
  '🗓️ Upcoming Classes & Routine': '🗓️ আসন্ন ক্লাস ও রুটিন',
  '🪪 Preview & Print Admit Card': '🪪 প্রবেশপত্র প্রিভিউ ও প্রিন্ট',

  // Eyebrows, Section Titles & Panels
  'ACADEMIC LEADERSHIP & EDUCATORS': 'একাডেমিক নেতৃত্ব ও শিক্ষকমণ্ডলী',
  'ACTIVE INSTITUTION & ROLE CONTEXT': 'সক্রিয় প্রতিষ্ঠান ও ভূমিকা প্রসঙ্গ',
  'INDEPENDENT PERSONAL ACCOUNT': 'স্বতন্ত্র ব্যক্তিগত অ্যাকাউন্ট',
  'OFFICIAL CIRCULARS & ANNOUNCEMENTS': 'অফিশিয়াল সার্কুলার ও ঘোষণাবলী',
  'OFFICIAL INSTITUTIONAL NOTICE BOARD': 'অফিশিয়াল প্রতিষ্ঠান নোটিশ বোর্ড',
  'OFFICIAL INSTITUTIONAL CIRCULAR': 'অফিশিয়াল প্রতিষ্ঠান সার্কুলার',
  'EDUCATION.BD VERIFIED ACADEMIC CREDENTIAL': 'EDUCATION.BD যাচাইকৃত একাডেমিক সনদ',
  'CAMPUS NEWS & EVENTS': 'ক্যাম্পাস সংবাদ ও ইভেন্ট',
  'Personal Account & Role Hub': 'ব্যক্তিগত অ্যাকাউন্ট ও ভূমিকা হাব',
  '/ Unified Personal Account': '/ সমন্বিত ব্যক্তিগত অ্যাকাউন্ট',
  'Account Security & Preferences': 'অ্যাকাউন্ট নিরাপত্তা ও পছন্দসমূহ',
  'Personal Profile, Contact & Identity Verification': 'ব্যক্তিগত প্রোফাইল, যোগাযোগ ও পরিচয় যাচাইকরণ',
  'Edit Personal & Contact Information': 'ব্যক্তিগত ও যোগাযোগের তথ্য সম্পাদনা',
  'Edit Personal Identity & Contact': 'ব্যক্তিগত পরিচয় ও যোগাযোগ সম্পাদনা',
  'Student Personal & Academic Profile': 'শিক্ষার্থীর ব্যক্তিগত ও একাডেমিক প্রোফাইল',
  'Teacher Personal & Faculty Profile': 'শিক্ষকের ব্যক্তিগত ও ফ্যাকাল্টি প্রোফাইল',
  'Current Institution Academic Profile': 'বর্তমান প্রতিষ্ঠানের একাডেমিক প্রোফাইল',
  'Current Institution Appointment Details': 'বর্তমান প্রতিষ্ঠানে নিয়োগের বিবরণ',
  'Multi-Institution Academic History': 'বহু-প্রতিষ্ঠান একাডেমিক ইতিহাস',
  'Multi-Institution Teaching & Career History': 'বহু-প্রতিষ্ঠান শিক্ষকতা ও কর্মজীবনের ইতিহাস',
  'My Skill & Special Courses': 'আমার দক্ষতা ও বিশেষ কোর্সসমূহ',
  'Student Academic Card': 'শিক্ষার্থী একাডেমিক কার্ড',
  'Academic Card': 'একাডেমিক কার্ড',
  'Student Fee Invoices & Payment History': 'শিক্ষার্থীর ফি ইনভয়েস ও পেমেন্ট ইতিহাস',
  'Student Payment Receipt': 'শিক্ষার্থীর পেমেন্ট রসিদ',
  'Demo payment receipt': 'ডেমো পেমেন্ট রসিদ',
  'Pay Student Fee Online (Simulated)': 'অনলাইনে শিক্ষার্থী ফি পরিশোধ (ডেমো)',
  'Recent Account Notifications': 'সাম্প্রতিক অ্যাকাউন্ট নোটিফিকেশন',
  'Recent Daily Attendance Log': 'সাম্প্রতিক দৈনিক উপস্থিতি লগ',
  'Subject-wise Attendance Summary': 'বিষয়ভিত্তিক উপস্থিতির সারসংক্ষেপ',
  'Registered Examination Papers': 'নিবন্ধিত পরীক্ষার বিষয়সমূহ',
  'Evaluate Homework Submission': 'জমাকৃত হোমওয়ার্ক মূল্যায়ন করুন',
  'Post Official Institution Notice': 'অফিশিয়াল প্রতিষ্ঠান নোটিশ প্রকাশ করুন',
  'Publish Campus News Story': 'ক্যাম্পাস সংবাদ প্রকাশ করুন',
  'Campus Facilities & Learning Environment': 'ক্যাম্পাস সুবিধাদি ও শিক্ষার পরিবেশ',
  'Campus Features, Medium & Shift': 'ক্যাম্পাস বৈশিষ্ট্য, মাধ্যম ও শিফট',
  'Institution Details & Contact': 'প্রতিষ্ঠানের বিবরণ ও যোগাযোগ',
  'Featured Faculty': 'বিশিষ্ট শিক্ষকমণ্ডলী',
  'Teachers & Faculty': 'শিক্ষক ও ফ্যাকাল্টি',
  'Founders': 'প্রতিষ্ঠাতাবৃন্দ',
  'Required Documents for Verification': 'যাচাইকরণের জন্য প্রয়োজনীয় কাগজপত্র',
  'How Online Admission Works on Education.bd': 'Education.bd-এ অনলাইন ভর্তি যেভাবে কাজ করে',
  'Admission Application': 'ভর্তি আবেদন',
  'Admission Application Submitted!': 'ভর্তি আবেদন জমা হয়েছে!',
  'Admission Application Tracker': 'ভর্তি আবেদন ট্র্যাকার',
  'Course Enrollment': 'কোর্স ভর্তি',
  'Course Syllabus & Learning Modules': 'কোর্স সিলেবাস ও শিক্ষণ মডিউলসমূহ',
  'Enrollment Confirmed!': 'ভর্তি নিশ্চিত হয়েছে!',
  'Request a product demo': 'প্রোডাক্ট ডেমো অনুরোধ করুন',
  'No Active Institution Role Selected': 'কোনো সক্রিয় প্রতিষ্ঠান ভূমিকা নির্বাচিত নেই',
  'Role-Scoped Academic Access:': 'ভূমিকাভিত্তিক সীমিত একাডেমিক অ্যাক্সেস:',
  'All Categories': 'সব ক্যাটাগরি',
  'All News': 'সকল সংবাদ',
  'News': 'সংবাদ',
  'Admissions': 'ভর্তি',
  'Admission': 'ভর্তি',
  'Examination': 'পরীক্ষা',
  'Examinations': 'পরীক্ষাসমূহ',
  'Academic': 'একাডেমিক',
  'Holiday': 'ছুটি',
  'General': 'সাধারণ',
  'General Admission': 'সাধারণ ভর্তি',
  'Attendance': 'উপস্থিতি',
  'Results': 'ফলাফল',
  'Materials': 'উপকরণ',
  'Syllabus': 'সিলেবাস',
  'Syllabus Completion': 'সিলেবাস সম্পন্নতা',
  'Submissions': 'জমাকৃত কাজ',
  'Collections': 'আদায়',
  'Expenses': 'ব্যয়',
  'Transactions': 'লেনদেনসমূহ',
  'Students': 'শিক্ষার্থীবৃন্দ',
  'Student': 'শিক্ষার্থী',
  'Teacher': 'শিক্ষক',
  'Staff': 'কর্মচারী',
  'Parent / Guardian': 'অভিভাবক',
  'Alumnus': 'প্রাক্তন শিক্ষার্থী',
  'Applicant / Visitor': 'আবেদনকারী / ভিজিটর',
  'Active Students': 'সক্রিয় শিক্ষার্থী',
  'Active students': 'সক্রিয় শিক্ষার্থী',
  'Active Track': 'সক্রিয় ট্র্যাক',
  'Current': 'বর্তমান',
  'Current Session': 'বর্তমান শিক্ষাবর্ষ',
  'Present · Active Role': 'বর্তমান · সক্রিয় ভূমিকা',
  'Pending Verification': 'যাচাইয়ের অপেক্ষায়',
  'Approved': 'অনুমোদিত',
  'Present': 'উপস্থিত',
  'Absent': 'অনুপস্থিত',
  'Late': 'বিলম্বিত',
  'Online Live': 'অনলাইন লাইভ',
  'Offline Campus': 'অফলাইন ক্যাম্পাস',
  'On Campus': 'ক্যাম্পাসে',
  'Hybrid': 'হাইব্রিড',
  'In-Person': 'সরাসরি',
  'PDF Note': 'পিডিএফ নোট',
  'Slide Deck': 'স্লাইড ডেক',
  'Video Lecture': 'ভিডিও লেকচার',
  'Practice Worksheet': 'অনুশীলন ওয়ার্কশিট',

  // Days of week
  'Sunday': 'রবিবার',
  'Monday': 'সোমবার',
  'Tuesday': 'মঙ্গলবার',
  'Wednesday': 'বুধবার',
  'Thursday': 'বৃহস্পতিবার',
  'Friday': 'শুক্রবার',
  'Saturday': 'শনিবার',
  'All Days': 'সব দিন',

  // Admin ERP Panels & Stats
  'Admission pipeline': 'ভর্তি প্রক্রিয়া',
  'Applications': 'আবেদনসমূহ',
  'Attendance entries': 'উপস্থিতি এন্ট্রি',
  'Attendance today': 'আজকের উপস্থিতি',
  'Daily attendance': 'দৈনিক উপস্থিতি',
  'Daily operations': 'দৈনিক কার্যক্রম',
  'Calendar events': 'ক্যালেন্ডার ইভেন্ট',
  'Cash balance (demo)': 'নগদ স্থিতি (ডেমো)',
  'Collected': 'আদায় হয়েছে',
  'Current Due Balance': 'বর্তমান বকেয়া',
  'Demo data tools': 'ডেমো ডেটা টুলস',
  'Expense ledger': 'ব্যয় খতিয়ান',
  'Fee revenue': 'ফি আয়',
  'Homework diary and learning resources': 'হোমওয়ার্ক ডায়েরি ও শিক্ষা উপকরণ',
  'Institution configuration': 'প্রতিষ্ঠান কনফিগারেশন',
  'Invoices': 'ইনভয়েসসমূহ',
  'Invoices and payments': 'ইনভয়েস ও পেমেন্ট',
  'Live operational reports': 'লাইভ কার্যক্রম রিপোর্ট',
  'Outstanding': 'বকেয়া',
  'Outstanding Fees': 'বকেয়া ফি',
  'Outstanding fees': 'বকেয়া ফি',
  'Overall Attendance': 'সামগ্রিক উপস্থিতি',
  'Payments': 'পেমেন্টসমূহ',
  'Pending Homework': 'বকেয়া হোমওয়ার্ক',
  'Pending Requests': 'অপেক্ষমাণ অনুরোধ',
  'Pending admissions': 'অপেক্ষমাণ ভর্তি',
  'Recent activity': 'সাম্প্রতিক কার্যক্রম',
  'Staff members': 'শিক্ষক ও কর্মচারী',
  'Status': 'অবস্থা',
  'Submissions to Grade': 'মূল্যায়নের অপেক্ষায়',
  'Total Assigned Fees': 'মোট নির্ধারিত ফি',
  'Total Paid': 'মোট পরিশোধিত',
  'Total invoiced': 'মোট ইনভয়েসকৃত',
  'Uncollected dues': 'অনাদায়ী বকেয়া',
  'Approved Memberships': 'অনুমোদিত সদস্যপদ',
  'Assigned Classes': 'নির্ধারিত ক্লাস',
  'Assigned Students': 'নির্ধারিত শিক্ষার্থী',
  'Assigned Subjects': 'নির্ধারিত বিষয়',
  'Attendance Rate': 'উপস্থিতির হার',
  'Days Absent': 'অনুপস্থিত দিন',
  'Days Present': 'উপস্থিত দিন',
  'Late Arrivals': 'বিলম্বে উপস্থিতি',
  'Enrolled Courses': 'ভর্তি হওয়া কোর্স',
  'Enrolled Subjects': 'তালিকাভুক্ত বিষয়',
  'Identity Status': 'পরিচয় যাচাইয়ের অবস্থা',

  // Table Column Headers
  'Academic Period': 'শিক্ষাবর্ষ / সময়কাল',
  'Academic group': 'একাডেমিক গ্রুপ',
  'Action': 'অ্যাকশন',
  'Actions': 'অ্যাকশনসমূহ',
  'Amount': 'পরিমাণ',
  'Applicant': 'আবেদনকারী',
  'Applicant Name': 'আবেদনকারীর নাম',
  'Application Deadline': 'আবেদনের শেষ তারিখ',
  'Application ID': 'আবেদন আইডি',
  'Assigned By': 'নির্ধারণকারী',
  'Assigned Class': 'নির্ধারিত ক্লাস',
  'Assigned Class / Section': 'নির্ধারিত ক্লাস / শাখা',
  'Assigned Subject': 'নির্ধারিত বিষয়',
  'Assignment': 'অ্যাসাইনমেন্ট',
  'Assignment & Answer Summary': 'অ্যাসাইনমেন্ট ও উত্তরের সারসংক্ষেপ',
  'Assignment Title': 'অ্যাসাইনমেন্টের শিরোনাম',
  'Attachment': 'সংযুক্তি',
  'Attendance %': 'উপস্থিতি %',
  'Attendance Status': 'উপস্থিতির অবস্থা',
  'Available Seats': 'উপলব্ধ আসন',
  'Avg Attendance': 'গড় উপস্থিতি',
  'Category': 'ক্যাটাগরি',
  'Class': 'শ্রেণি',
  'Class / Degree / Program': 'শ্রেণি / ডিগ্রি / প্রোগ্রাম',
  'Class / Program': 'শ্রেণি / প্রোগ্রাম',
  'Class / Section': 'শ্রেণি / শাখা',
  'Code': 'কোড',
  'Course Title': 'কোর্সের শিরোনাম',
  'Current Performance': 'বর্তমান পারফরম্যান্স',
  'Date': 'তারিখ',
  'Date & Size': 'তারিখ ও আকার',
  'Date & Time': 'তারিখ ও সময়',
  'Day': 'দিন',
  'Day & Time': 'দিন ও সময়',
  'Deadline': 'শেষ তারিখ',
  'Description': 'বিবরণ',
  'Designation / Role': 'পদবি / ভূমিকা',
  'Due': 'বকেয়া',
  'Due Date': 'শেষ তারিখ',
  'Due date': 'শেষ তারিখ',
  'Eligibility Criteria': 'যোগ্যতার শর্তাবলী',
  'Enrolled Date': 'ভর্তির তারিখ',
  'Enrollment ID': 'ভর্তি আইডি',
  'Event': 'ইভেন্ট',
  'Event / Academic Milestone': 'ইভেন্ট / একাডেমিক মাইলফলক',
  'Event / Milestone Title': 'ইভেন্ট / মাইলফলকের শিরোনাম',
  'Exam': 'পরীক্ষা',
  'Exam Date': 'পরীক্ষার তারিখ',
  'Exam ID': 'পরীক্ষা আইডি',
  'Examination Title': 'পরীক্ষার শিরোনাম',
  'Fee Description': 'ফি-এর বিবরণ',
  'Fee Structure': 'ফি কাঠামো',
  'Format': 'ধরন',
  'GP': 'জিপি',
  'GPA / Result': 'জিপিএ / ফলাফল',
  'Grade': 'গ্রেড',
  'Grade Point': 'গ্রেড পয়েন্ট',
  'Guardian': 'অভিভাবক',
  'Guardian Contact': 'অভিভাবকের যোগাযোগ',
  'ID': 'আইডি',
  'Institution': 'প্রতিষ্ঠান',
  'Institution Name': 'প্রতিষ্ঠানের নাম',
  'Instructor': 'প্রশিক্ষক',
  'Invoice': 'ইনভয়েস',
  'Invoice ID': 'ইনভয়েস আইডি',
  'Key Achievements': 'উল্লেখযোগ্য অর্জন',
  'Letter Grade': 'লেটার গ্রেড',
  'MCQ / Lab': 'এমসিকিউ / ল্যাব',
  'Marks Distribution': 'নম্বর বণ্টন',
  'Max Marks': 'সর্বোচ্চ নম্বর',
  'Maximum': 'সর্বোচ্চ',
  'Method': 'মাধ্যম',
  'Mode': 'ধরন',
  'Next step': 'পরবর্তী ধাপ',
  'Paid': 'পরিশোধিত',
  'Program / Class': 'প্রোগ্রাম / শ্রেণি',
  'Program / Class / Department': 'প্রোগ্রাম / শ্রেণি / বিভাগ',
  'Remarks': 'মন্তব্য',
  'Resource Title': 'উপকরণের শিরোনাম',
  'Roll': 'রোল',
  'Room / Venue': 'কক্ষ / স্থান',
  'Schedule & Room': 'সময়সূচি ও কক্ষ',
  'Score': 'নম্বর',
  'Score / Max': 'প্রাপ্ত / সর্বোচ্চ',
  'Seats': 'আসন',
  'Section / Credits': 'শাখা / ক্রেডিট',
  'Shared By': 'শেয়ারকারী',
  'Student / Applicant': 'শিক্ষার্থী / আবেদনকারী',
  'Student Name & ID': 'শিক্ষার্থীর নাম ও আইডি',
  'Subject': 'বিষয়',
  'Subject / Course': 'বিষয় / কোর্স',
  'Subject / Course Title': 'বিষয় / কোর্সের শিরোনাম',
  'Subject / Paper': 'বিষয় / পত্র',
  'Subject / Session': 'বিষয় / সেশন',
  'Subjects Taught': 'পাঠদানকৃত বিষয়',
  'Submitted': 'জমাকৃত',
  'Teacher / Instructor': 'শিক্ষক / প্রশিক্ষক',
  'Teacher Remark': 'শিক্ষকের মন্তব্য',
  'Tenure Period': 'কর্মকাল',
  'Time Slot': 'সময়সূচি',
  'Title': 'শিরোনাম',
  'Total': 'মোট',
  'Total Marks': 'মোট নম্বর',
  'Total Score': 'মোট স্কোর',
  'Tuition / Fee': 'টিউশন / ফি',
  'Type': 'ধরন',
  'Venue / Seat': 'ভেন্যু / আসন',
  'Written': 'লিখিত',
  'Written / Theory': 'লিখিত / তাত্ত্বিক',

  // Form Labels & Field Captions
  'Academic Bio': 'একাডেমিক পরিচিতি',
  'Academic Qualification': 'শিক্ষাগত যোগ্যতা',
  'Academic Session:': 'শিক্ষাবর্ষ:',
  'Academic session': 'শিক্ষাবর্ষ',
  'Active Institution:': 'সক্রিয় প্রতিষ্ঠান:',
  'Address': 'ঠিকানা',
  'Admission Invoice:': 'ভর্তি ইনভয়েস:',
  'Admission Status': 'ভর্তির অবস্থা',
  'Advisor / Class Teacher:': 'উপদেষ্টা / শ্রেণিশিক্ষক:',
  'Already Paid:': 'ইতোমধ্যে পরিশোধিত:',
  'Amount Paid:': 'পরিশোধিত পরিমাণ:',
  'Applicant Full Name': 'আবেদনকারীর পূর্ণ নাম',
  'Applicant Name': 'আবেদনকারীর নাম',
  'Applicant Name:': 'আবেদনকারীর নাম:',
  'Applicant information': 'আবেদনকারীর তথ্য',
  'Applicant:': 'আবেদনকারী:',
  'Application ID:': 'আবেদন আইডি:',
  'Applied Class / Program:': 'আবেদনকৃত শ্রেণি / প্রোগ্রাম:',
  'Applying for Class / Program / Department': 'আবেদনকৃত শ্রেণি / প্রোগ্রাম / বিভাগ',
  'Assigned Class / Section': 'নির্ধারিত ক্লাস / শাখা',
  'Assigned Class Sections:': 'নির্ধারিত ক্লাস শাখাসমূহ:',
  'Assigned Group:': 'নির্ধারিত গ্রুপ:',
  'Assigned Subject': 'নির্ধারিত বিষয়',
  'Assigned Subjects:': 'নির্ধারিত বিষয়সমূহ:',
  'Assignment:': 'অ্যাসাইনমেন্ট:',
  'Attach Assignment File (PDF / Image / ZIP Simulation)': 'অ্যাসাইনমেন্ট ফাইল সংযুক্ত করুন (PDF / ছবি / ZIP ডেমো)',
  'Attachment Filename (Optional PDF)': 'সংযুক্ত ফাইলের নাম (ঐচ্ছিক PDF)',
  'Attachment:': 'সংযুক্তি:',
  'Attendance Rate:': 'উপস্থিতির হার:',
  'Author / Department': 'লেখক / বিভাগ',
  'Authorized Signatory': 'অনুমোদিত স্বাক্ষরকারী',
  'Authorized by:': 'অনুমোদনকারী:',
  'Avatar': 'অ্যাভাটার',
  'Benefit / Award:': 'সুবিধা / বৃত্তি:',
  'Blood Group': 'রক্তের গ্রুপ',
  'Board / Authority': 'বোর্ড / কর্তৃপক্ষ',
  'Board / Authority:': 'বোর্ড / কর্তৃপক্ষ:',
  'Campus': 'ক্যাম্পাস',
  'Campus Address': 'ক্যাম্পাসের ঠিকানা',
  'Category:': 'ক্যাটাগরি:',
  'Certifications Submitted:': 'জমাকৃত সনদপত্র:',
  'City / Division': 'শহর / বিভাগ',
  'Class Schedule:': 'ক্লাস সময়সূচি:',
  'Class:': 'শ্রেণি:',
  'Completed Topics': 'সম্পন্ন অধ্যায়সমূহ',
  'Completed Topics:': 'সম্পন্ন অধ্যায়সমূহ:',
  'Contact Phone': 'যোগাযোগের ফোন',
  'Contact Phone Number': 'যোগাযোগের মোবাইল নম্বর',
  'Contact phone': 'যোগাযোগের ফোন',
  'Course:': 'কোর্স:',
  'Cover Photo URL (Optional)': 'কভার ছবির লিংক (ঐচ্ছিক)',
  'Cumulative Standing:': 'সামগ্রিক অবস্থান:',
  'Current Education / Occupation': 'বর্তমান শিক্ষা / পেশা',
  'Current Institution & GPA / Qualification': 'বর্তমান প্রতিষ্ঠান ও জিপিএ / যোগ্যতা',
  'Current Standing:': 'বর্তমান অবস্থান:',
  'Current Status:': 'বর্তমান অবস্থা:',
  'Current Subject Standing:': 'বিষয়ভিত্তিক অবস্থান:',
  'Date of Birth': 'জন্ম তারিখ',
  'Date:': 'তারিখ:',
  'Day & Month Badge': 'দিন ও মাসের ব্যাজ',
  'Day & Time Label': 'দিন ও সময়ের বিবরণ',
  'Delivery Mode:': 'ক্লাসের মাধ্যম:',
  'Department / Faculty': 'বিভাগ / অনুষদ',
  'Department:': 'বিভাগ:',
  'Description:': 'বিবরণ:',
  'Designation:': 'পদবি:',
  'Destination class': 'গন্তব্য শ্রেণি',
  'Detailed Instructions & Evaluation Rubric': 'বিস্তারিত নির্দেশনা ও মূল্যায়ন মানদণ্ড',
  'EIIN / Code:': 'EIIN / কোড:',
  'EIIN / Institution Code': 'EIIN / প্রতিষ্ঠান কোড',
  'EIIN / Institution code (if applicable)': 'EIIN / প্রতিষ্ঠান কোড (প্রযোজ্য হলে)',
  'Eligibility:': 'যোগ্যতা:',
  'Email': 'ইমেইল',
  'Email Address': 'ইমেইল ঠিকানা',
  'Email Notifications': 'ইমেইল নোটিফিকেশন',
  'Email:': 'ইমেইল:',
  'Emergency Contact': 'জরুরি যোগাযোগ',
  'Enrollment ID:': 'ভর্তি আইডি:',
  'Evaluation Feedback:': 'মূল্যায়ন মতামত:',
  'Evaluation Status': 'মূল্যায়নের অবস্থা',
  'Exam Date': 'পরীক্ষার তারিখ',
  'Examination / Test Title': 'পরীক্ষা / ক্লাস টেস্টের শিরোনাম',
  'Examinee Name:': 'পরীক্ষার্থীর নাম:',
  'Faculty / Employee ID:': 'শিক্ষক / কর্মচারী আইডি:',
  'Faculty Avatar': 'শিক্ষকের অ্যাভাটার',
  'Fee Head:': 'ফি খাত:',
  'Fee Summary:': 'ফি সারসংক্ষেপ:',
  'Feedback:': 'মতামত:',
  'File Size / Duration': 'ফাইলের আকার / সময়কাল',
  'Full Circular Details': 'সার্কুলারের বিস্তারিত বিবরণ',
  'Full Name': 'পূর্ণ নাম',
  'Full News Story': 'সংবাদের বিস্তারিত বিবরণ',
  'GPA / Result:': 'জিপিএ / ফলাফল:',
  'GPA / Score:': 'জিপিএ / স্কোর:',
  'Gender': 'লিঙ্গ',
  'Grading scheme': 'গ্রেডিং পদ্ধতি',
  'Guardian / Emergency Contact': 'অভিভাবক / জরুরি যোগাযোগ',
  'Guardian:': 'অভিভাবক:',
  'Homework / Assignment Title': 'হোমওয়ার্ক / অ্যাসাইনমেন্টের শিরোনাম',
  'Identity Verification:': 'পরিচয় যাচাইকরণ:',
  'In-App Dashboard Notifications': 'ড্যাশবোর্ড ইন-অ্যাপ নোটিফিকেশন',
  'Institute': 'প্রতিষ্ঠান',
  'Institution Name': 'প্রতিষ্ঠানের নাম',
  'Institution Type': 'প্রতিষ্ঠানের ধরন',
  'Institution category': 'প্রতিষ্ঠানের ক্যাটাগরি',
  'Institution name': 'প্রতিষ্ঠানের নাম',
  'Institution type': 'প্রতিষ্ঠানের ধরন',
  'Institution:': 'প্রতিষ্ঠান:',
  'Instructor:': 'প্রশিক্ষক:',
  'Invoice ID:': 'ইনভয়েস আইডি:',
  'Issued:': 'ইস্যুর তারিখ:',
  'Latest Term:': 'সর্বশেষ টার্ম:',
  'Learner Full Name': 'শিক্ষার্থীর পূর্ণ নাম',
  'Learner:': 'শিক্ষার্থী:',
  'Location:': 'অবস্থান:',
  'Material Title': 'উপকরণের শিরোনাম',
  'Max MCQ / Lab Marks': 'সর্বোচ্চ এমসিকিউ / ল্যাব নম্বর',
  'Max Written Marks': 'সর্বোচ্চ লিখিত নম্বর',
  'Maximum Marks': 'সর্বোচ্চ নম্বর',
  'Memo No:': 'স্মারক নং:',
  'Memo:': 'স্মারক:',
  'Merit Standing:': 'মেধাক্রম:',
  'Message': 'বার্তা',
  'Message to Parent / Guardian': 'অভিভাবকের জন্য বার্তা',
  'Method': 'মাধ্যম',
  'Mobile Phone': 'মোবাইল নম্বর',
  'NID / Birth Certificate Number': 'জাতীয় পরিচয়পত্র / জন্ম নিবন্ধন নম্বর',
  'Name': 'নাম',
  'Name (English)': 'নাম (ইংরেজি)',
  'Name:': 'নাম:',
  'News Headline': 'সংবাদের শিরোনাম',
  'Next Lesson Topic': 'পরবর্তী পাঠের বিষয়',
  'Next Lesson Topic:': 'পরবর্তী পাঠের বিষয়:',
  'Notice / Circular Title': 'নোটিশ / সার্কুলারের শিরোনাম',
  'Notice Category': 'নোটিশের ক্যাটাগরি',
  'Offered by': 'পরিচালনায়',
  'Parent / Guardian Name': 'অভিভাবকের নাম',
  'Payment Amount (BDT)': 'পেমেন্টের পরিমাণ (টাকা)',
  'Payment Date:': 'পেমেন্টের তারিখ:',
  'Payment Method:': 'পেমেন্ট মাধ্যম:',
  'Payment amount (BDT)': 'পেমেন্টের পরিমাণ (টাকা)',
  'Personal Account ID:': 'ব্যক্তিগত অ্যাকাউন্ট আইডি:',
  'Personal Bio': 'ব্যক্তিগত পরিচিতি',
  'Phone / Email': 'ফোন / ইমেইল',
  'Phone Number': 'মোবাইল নম্বর',
  'Phone:': 'ফোন:',
  'Preferred Participation Mode': 'অংশগ্রহণের পছন্দের মাধ্যম',
  'Present Address': 'বর্তমান ঠিকানা',
  'Preview Ready:': 'প্রিভিউ প্রস্তুত:',
  'Previous Experience': 'পূর্ববর্তী অভিজ্ঞতা',
  'Previous GPA / Result': 'পূর্ববর্তী জিপিএ / ফলাফল',
  'Profile Photo / Avatar': 'প্রোফাইল ছবি / অ্যাভাটার',
  'Program / Class:': 'প্রোগ্রাম / শ্রেণি:',
  'Program:': 'প্রোগ্রাম:',
  'Publish Date': 'প্রকাশের তারিখ',
  'Rating': 'রেটিং',
  'Reference Memo Number': 'রেফারেন্স স্মারক নম্বর',
  'Remaining Due:': 'অবশিষ্ট বকেয়া:',
  'Requested Role': 'কাঙ্ক্ষিত ভূমিকা',
  'Resource Format': 'উপকরণের ধরন',
  'Resource Summary:': 'উপকরণের সারসংক্ষেপ:',
  'SMS Alerts (Attendance, Fees & Results)': 'এসএমএস সতর্কতা (উপস্থিতি, ফি ও ফলাফল)',
  'Section': 'শাখা',
  'Select Student & Guardian': 'শিক্ষার্থী ও অভিভাবক নির্বাচন করুন',
  'Select Teacher / Instructor': 'শিক্ষক / প্রশিক্ষক নির্বাচন করুন',
  'Serial No:': 'ক্রমিক নং:',
  'Serial:': 'ক্রমিক:',
  'Simulated Payment Method': 'ডেমো পেমেন্ট মাধ্যম',
  'Standing:': 'অবস্থান:',
  'Status:': 'অবস্থা:',
  'Student / Employee / Guardian Reference ID (Optional)': 'শিক্ষার্থী / কর্মচারী / অভিভাবক রেফারেন্স আইডি (ঐচ্ছিক)',
  'Student / Employee / Reference ID (if any)': 'শিক্ষার্থী / কর্মচারী / রেফারেন্স আইডি (যদি থাকে)',
  'Student Answer / Notes:': 'শিক্ষার্থীর উত্তর / নোট:',
  'Student ID:': 'শিক্ষার্থী আইডি:',
  'Student:': 'শিক্ষার্থী:',
  'Subject / Topic': 'বিষয় / টপিক',
  'Submission Due Date': 'জমাদানের শেষ তারিখ',
  'Submitted Date:': 'জমাদানের তারিখ:',
  'Summary / Study Instructions': 'সারসংক্ষেপ / অধ্যয়নের নির্দেশনাবলী',
  'Syllabus Completion Percentage (0 – 100%)': 'সিলেবাস সম্পন্নতার হার (০ – ১০০%)',
  'Target Assigned Class': 'নির্ধারিত ক্লাস',
  'Target Assigned Class / Section': 'নির্ধারিত ক্লাস / শাখা',
  'Teacher Academic Remark / Observation': 'শিক্ষকের একাডেমিক মন্তব্য / পর্যবেক্ষণ',
  'Teacher Feedback for Student': 'শিক্ষার্থীর জন্য শিক্ষকের মতামত',
  'Teacher Feedback:': 'শিক্ষকের মতামত:',
  'Teacher Instructions:': 'শিক্ষকের নির্দেশনাবলী:',
  'Total Amount:': 'মোট পরিমাণ:',
  'Total Enrolled Institutions:': 'মোট ভর্তি হওয়া প্রতিষ্ঠান:',
  'Total Experience': 'মোট অভিজ্ঞতা',
  'Total Teaching Institutions:': 'মোট শিক্ষকতার প্রতিষ্ঠান:',
  'Tracking ID:': 'ট্র্যাকিং আইডি:',
  'Two-Factor Authentication (2FA Simulation)': 'টু-ফ্যাক্টর প্রমাণীকরণ (2FA ডেমো)',
  'Verification Note for Institution Admin': 'প্রতিষ্ঠান অ্যাডমিনের জন্য যাচাইকরণ নোট',
  'Verification Status:': 'যাচাইয়ের অবস্থা:',
  'Website:': 'ওয়েবসাইট:',
  'Year': 'বছর',
  'Your Full Name': 'আপনার পূর্ণ নাম',
  'Your Name': 'আপনার নাম',
  'Your Review': 'আপনার রিভিউ',
  'Your Role': 'আপনার ভূমিকা',
  'Your Written Answer / Submission Notes': 'আপনার লিখিত উত্তর / জমাদানের নোট',
  'Your full name': 'আপনার পূর্ণ নাম',
  '2. Select Requested Role': '২. কাঙ্ক্ষিত ভূমিকা নির্বাচন করুন',
  '3. Class / Department / Designation / Child Info': '৩. শ্রেণি / বিভাগ / পদবি / সন্তানের তথ্য',

  // Payment Methods & Rating Options
  'Cash': 'নগদ (ক্যাশ)',
  'Bank transfer': 'ব্যাংক ট্রান্সফার',
  'bKash (demo)': 'বিকাশ (ডেমো)',
  'Nagad (demo)': 'নগদ (ডেমো)',
  'Bank Transfer / Card (demo)': 'ব্যাংক ট্রান্সফার / কার্ড (ডেমো)',
  '★★★★★ (5 - Excellent)': '★★★★★ (৫ - চমৎকার)',
  '★★★★☆ (4 - Very Good)': '★★★★☆ (৪ - খুব ভালো)',
  '★★★☆☆ (3 - Good)': '★★★☆☆ (৩ - ভালো)',
  '★★☆☆☆ (2 - Fair)': '★★☆☆☆ (২ - মোটামুটি)',
  'GPA 5.00': 'জিপিএ ৫.০০',
  'CGPA 4.00': 'সিজিপিএ ৪.০০',
  'Custom': 'কাস্টম',

  // Helper Descriptions, Notices & Empty States
  '1. Submit the online admission application form.': '১. অনলাইন ভর্তি আবেদন ফর্ম পূরণ করে জমা দিন।',
  'All changes are reflected throughout this demo after saving.': 'সংরক্ষণের পর সকল পরিবর্তন এই ডেমো অ্যাপ্লিকেশনে প্রতিফলিত হবে।',
  'Ask academic questions, clarify homework instructions, or message your course teachers directly.': 'একাডেমিক প্রশ্ন জিজ্ঞাসা করুন, হোমওয়ার্কের নির্দেশনা বুঝে নিন অথবা সরাসরি শিক্ষকদের বার্তা পাঠান।',
  'Attendance is saved per student and date in browser storage.': 'শিক্ষার্থী ও তারিখ অনুযায়ী উপস্থিতি ব্রাউজার স্টোরেজে সংরক্ষিত হয়।',
  'Audio: Connected · Attendance: Automatically Recorded ✓': 'অডিও: সংযুক্ত · উপস্থিতি: স্বয়ংক্রিয়ভাবে রেকর্ড হয়েছে ✓',
  'Birth Certificate or National ID Card (digital copy)': 'জন্ম নিবন্ধন অথবা জাতীয় পরিচয়পত্র (ডিজিটাল কপি)',
  'Course Progress: 75%': 'কোর্সের অগ্রগতি: ৭৫%',
  'Demo mode: no password is verified. Do not enter real credentials.': 'ডেমো মোড: কোনো পাসওয়ার্ড যাচাই করা হয় না। প্রকৃত গোপন তথ্য দেবেন না।',
  'Digital verifiable certificates issued to your personal academic record.': 'আপনার ব্যক্তিগত একাডেমিক রেকর্ডে ইস্যুকৃত ডিজিটাল যাচাইযোগ্য সনদপত্রসমূহ।',
  'Document list is a demo placeholder; upload requires a secure backend.': 'নথির তালিকাটি ডেমো উদাহরণ; প্রকৃত আপলোডের জন্য সুরক্ষিত সার্ভার প্রয়োজন।',
  'Document review and approval are simulated.': 'নথি পর্যালোচনা ও অনুমোদন ডেমো হিসেবে প্রদর্শিত হচ্ছে।',
  'Downloads use the same browser records as the modules.': 'ডাউনলোডে মডিউলের একই ব্রাউজার রেকর্ড ব্যবহৃত হয়।',
  'Enter Written and MCQ/Practical scores for students in your assigned class. Grades & GP calculate automatically.': 'আপনার নির্ধারিত ক্লাসের শিক্ষার্থীদের লিখিত ও এমসিকিউ/ব্যবহারিক নম্বর লিখুন। গ্রেড ও জিপি স্বয়ংক্রিয়ভাবে হিসাব হবে।',
  'Export or reset browser-only demo data. Reset cannot be undone.': 'ব্রাউজারের ডেমো ডেটা এক্সপোর্ট বা রিসেট করুন। রিসেট করলে পূর্বের তথ্য ফেরত আনা যাবে না।',
  'Facilities will be updated after verification.': 'যাচাইকরণের পর ক্যাম্পাস সুবিধাদি হালনাগাদ করা হবে।',
  'Filter by Online, Offline, or Hybrid delivery mode and enroll with instant confirmation.': 'অনলাইন, অফলাইন বা হাইব্রিড মাধ্যম অনুযায়ী ফিল্টার করুন এবং তাৎক্ষণিক নিশ্চয়তাসহ ভর্তি হোন।',
  'Filter by day, launch online/hybrid sessions, or jump directly to class attendance.': 'দিন অনুযায়ী ফিল্টার করুন, অনলাইন/হাইব্রিড ক্লাস চালু করুন অথবা সরাসরি উপস্থিতি নিন।',
  'Frontend-only example form — nothing is sent to a server.': 'এটি শুধুমাত্র ডেমো ফর্ম — কোনো তথ্য সার্ভারে পাঠানো হয় না।',
  'Inspect student answers and attachments, award marks, and send evaluation feedback to the Student Dashboard.': 'শিক্ষার্থীদের উত্তর ও সংযুক্তি দেখুন, নম্বর দিন এবং শিক্ষার্থী ড্যাশবোর্ডে মূল্যায়ন মতামত পাঠান।',
  'Institution type controls labels and options. A single unified sidebar is retained.': 'প্রতিষ্ঠানের ধরন অনুযায়ী লেবেল ও অপশন পরিবর্তিত হয়। একটি সমন্বিত সাইডবার অপরিবর্তিত থাকে।',
  'Join an institution or approve a pending membership first.': 'প্রথমে একটি প্রতিষ্ঠানে যুক্ত হোন অথবা অপেক্ষমাণ সদস্যপদ অনুমোদন করুন।',
  'Lecture notes, PDFs, slides, datasets and recorded video lessons shared by your teachers.': 'শিক্ষকদের শেয়ার করা লেকচার নোট, পিডিএফ, স্লাইড, ডেটাসেট ও রেকর্ডকৃত ভিডিও ক্লাস।',
  'Live Stream Active · Screen Sharing Enabled': 'লাইভ স্ট্রিম চালু আছে · স্ক্রিন শেয়ারিং সক্রিয়',
  'Manage active homework assignments, edit due dates, or open student submissions.': 'চলমান হোমওয়ার্ক পরিচালনা করুন, জমাদানের তারিখ পরিবর্তন করুন অথবা শিক্ষার্থীদের জমাকৃত কাজ দেখুন।',
  'Manage your Approved, Pending, and Rejected memberships across schools, colleges, madrasahs, universities and training centers.': 'স্কুল, কলেজ, মাদ্রাসা, বিশ্ববিদ্যালয় ও প্রশিক্ষণ কেন্দ্রে আপনার অনুমোদিত, অপেক্ষমাণ ও প্রত্যাখ্যাত সদস্যপদ পরিচালনা করুন।',
  'Manage your personal identity, join multiple institutions, and switch between your authorized roles.': 'আপনার ব্যক্তিগত পরিচয় পরিচালনা করুন, একাধিক প্রতিষ্ঠানে যুক্ত হোন এবং অনুমোদিত ভূমিকাসমূহের মধ্যে পরিবর্তন করুন।',
  'No approved memberships yet.': 'এখনো কোনো অনুমোদিত সদস্যপদ নেই।',
  'No changes yet. Try creating a record.': 'এখনো কোনো পরিবর্তন নেই। একটি নতুন রেকর্ড তৈরি করে দেখুন।',
  'No exams scheduled yet.': 'এখনো কোনো পরীক্ষা নির্ধারিত হয়নি।',
  'No notices match your current filter.': 'আপনার বর্তমান ফিল্টারের সাথে কোনো নোটিশ মেলেনি।',
  'No notifications yet.': 'এখনো কোনো নোটিফিকেশন নেই।',
  'No pending membership requests.': 'কোনো অপেক্ষমাণ সদস্যপদের অনুরোধ নেই।',
  'No published results yet.': 'এখনো কোনো ফলাফল প্রকাশিত হয়নি।',
  'No real transaction or gateway is connected.': 'কোনো প্রকৃত লেনদেন বা পেমেন্ট গেটওয়ে সংযুক্ত নয়।',
  'No records yet. Add an item to get started.': 'এখনো কোনো রেকর্ড নেই। শুরু করতে নতুন তথ্য যোগ করুন।',
  'No reviews yet. Be the first to share your experience!': 'এখনো কোনো রিভিউ নেই। প্রথম ব্যক্তি হিসেবে আপনার অভিজ্ঞতা শেয়ার করুন!',
  'Official admission circulars, examination routines, academic schedules and holiday announcements.': 'অফিশিয়াল ভর্তি সার্কুলার, পরীক্ষার রুটিন, একাডেমিক সময়সূচি ও ছুটির ঘোষণা।',
  'One personal account can hold different roles across multiple institutions. Click any approved membership to switch immediately.': 'একটি ব্যক্তিগত অ্যাকাউন্ট দিয়ে একাধিক প্রতিষ্ঠানে ভিন্ন ভিন্ন ভূমিকা পালন করা যায়। তাৎক্ষণিক পরিবর্তন করতে যেকোনো অনুমোদিত সদস্যপদে ক্লিক করুন।',
  'Parent / Guardian contact & NID details': 'অভিভাবকের যোগাযোগ ও এনআইডি তথ্য',
  'Previous academic transcript / mark sheet / certificate': 'পূর্ববর্তী একাডেমিক ট্রান্সক্রিপ্ট / নম্বরপত্র / সনদপত্র',
  'Publish homework for your assigned classes. New homework immediately appears in the Student Dashboard.': 'আপনার নির্ধারিত ক্লাসের জন্য হোমওয়ার্ক প্রকাশ করুন। নতুন হোমওয়ার্ক তাৎক্ষণিকভাবে শিক্ষার্থী ড্যাশবোর্ডে দেখা যাবে।',
  'Recent passport-size photograph': 'সাম্প্রতিক পাসপোর্ট সাইজের ছবি',
  'Record daily student attendance for your assigned classes. Saved attendance automatically syncs with the Student Dashboard.': 'আপনার নির্ধারিত ক্লাসের দৈনিক উপস্থিতি রেকর্ড করুন। সংরক্ষিত উপস্থিতি স্বয়ংক্রিয়ভাবে শিক্ষার্থী ড্যাশবোর্ডে যুক্ত হবে।',
  'Register a new school, college, madrasah, university or training center under your personal account.': 'আপনার ব্যক্তিগত অ্যাকাউন্টের অধীনে নতুন স্কুল, কলেজ, মাদ্রাসা, বিশ্ববিদ্যালয় বা প্রশিক্ষণ কেন্দ্র নিবন্ধন করুন।',
  'Review available seats, eligibility requirements and submit your online application directly.': 'উপলব্ধ আসন ও যোগ্যতার শর্তাবলী দেখুন এবং সরাসরি অনলাইন আবেদন জমা দিন।',
  'Review grade distribution and publish subject results to student report cards.': 'গ্রেড বণ্টন পর্যালোচনা করুন এবং শিক্ষার্থীদের রিপোর্ট কার্ডে বিষয়ভিত্তিক ফলাফল প্রকাশ করুন।',
  'Review uploaded certifications and owner NID documents before approving listings.': 'তালিকাভুক্তি অনুমোদনের আগে আপলোডকৃত সনদপত্র ও মালিকের এনআইডি নথি পর্যালোচনা করুন।',
  'Schedule class tests, quizzes, and term assessments for your assigned classes and subjects.': 'আপনার নির্ধারিত ক্লাস ও বিষয়ের জন্য ক্লাস টেস্ট, কুইজ ও সাময়িক পরীক্ষা নির্ধারণ করুন।',
  'Search for your school, college, madrasah, university or training center and submit a role membership request.': 'আপনার স্কুল, কলেজ, মাদ্রাসা, বিশ্ববিদ্যালয় বা প্রশিক্ষণ কেন্দ্র খুঁজুন এবং সদস্যপদের অনুরোধ পাঠান।',
  'Select applicable streams and campus features.': 'প্রযোজ্য শাখা ও ক্যাম্পাস বৈশিষ্ট্যসমূহ নির্বাচন করুন।',
  'Send academic progress updates, attendance notices, or appreciation messages to guardians of students in your assigned classes.': 'আপনার নির্ধারিত ক্লাসের শিক্ষার্থীদের অভিভাবকদের কাছে একাডেমিক অগ্রগতি, উপস্থিতি বা প্রশংসা বার্তা পাঠান।',
  'Showing only classes, subjects, students, assessments and materials assigned to': 'শুধুমাত্র নির্ধারিত ক্লাস, বিষয়, শিক্ষার্থী, মূল্যায়ন ও উপকরণ প্রদর্শিত হচ্ছে:',
  'Switch between the campuses where you hold an approved Teacher / Faculty role under your personal account.': 'আপনার ব্যক্তিগত অ্যাকাউন্টের অধীনে যে ক্যাম্পাসগুলোতে অনুমোদিত শিক্ষক ভূমিকা রয়েছে সেগুলোর মধ্যে পরিবর্তন করুন।',
  'Switch between the schools, colleges, madrasahs, universities and training centers where you study under one personal account.': 'একটি ব্যক্তিগত অ্যাকাউন্টের অধীনে আপনি যে সকল স্কুল, কলেজ, মাদ্রাসা, বিশ্ববিদ্যালয় ও প্রশিক্ষণ কেন্দ্রে অধ্যয়ন করেন সেগুলোর মধ্যে পরিবর্তন করুন।',
  'Test how different individuals experience Education.bd with their own institution memberships.': 'বিভিন্ন ব্যবহারকারী কীভাবে নিজস্ব প্রতিষ্ঠানের সদস্যপদ নিয়ে Education.bd ব্যবহার করেন তা পরীক্ষা করুন।',
  'This application has been added to the shared database and can be reviewed inside the Institution Admin Demo.': 'এই আবেদনটি ডেটাবেজে যুক্ত হয়েছে এবং প্রতিষ্ঠান অ্যাডমিন ডেমোতে পর্যালোচনা করা যাবে।',
  'This is to certify that': 'এই মর্মে প্রত্যয়ন করা যাচ্ছে যে',
  'Track curriculum completion and upcoming lesson topics for your assigned subjects.': 'আপনার নির্ধারিত বিষয়গুলোর সিলেবাস অগ্রগতি এবং পরবর্তী পাঠের বিষয় ট্র্যাক করুন।',
  'Track online admission applications submitted across institutions on Education.bd.': 'Education.bd-এ বিভিন্ন প্রতিষ্ঠানে জমাকৃত অনলাইন ভর্তি আবেদনসমূহ ট্র্যাক করুন।',
  'Upcoming assessments, marks submission deadlines, faculty meetings, and institutional holidays.': 'আসন্ন মূল্যায়ন, নম্বর জমাদানের শেষ তারিখ, শিক্ষক সভা এবং প্রতিষ্ঠানের ছুটিসমূহ।',
  'Upcoming examination dates, assignment deadlines, holidays and campus events.': 'আসন্ন পরীক্ষার তারিখ, অ্যাসাইনমেন্টের শেষ তারিখ, ছুটি ও ক্যাম্পাস ইভেন্ট।',
  'Upcoming examination routine, exam hall allocation, syllabus and digital admit card.': 'আসন্ন পরীক্ষার রুটিন, পরীক্ষার হল বরাদ্দ, সিলেবাস এবং ডিজিটাল প্রবেশপত্র।',
  'Upload study notes, slides, and recorded video lectures for your assigned classes. Uploaded resources sync with the Student Dashboard.': 'আপনার নির্ধারিত ক্লাসের জন্য স্টাডি নোট, স্লাইড ও রেকর্ডকৃত ভিডিও লেকচার আপলোড করুন। আপলোডকৃত উপকরণ শিক্ষার্থী ড্যাশবোর্ডে যুক্ত হবে।',
  'Verified academic credentials, subject specializations, and previous teaching experience.': 'যাচাইকৃত একাডেমিক যোগ্যতা, বিশেষায়িত বিষয় এবং পূর্ববর্তী শিক্ষকতার অভিজ্ঞতা।',
  'Verified on Education.bd Notice Board': 'Education.bd নোটিশ বোর্ডে যাচাইকৃত',
  'View teacher instructions, submit your homework files/answers, and check evaluation feedback.': 'শিক্ষকের নির্দেশনা দেখুন, আপনার হোমওয়ার্ক ফাইল/উত্তর জমা দিন এবং মূল্যায়ন মতামত যাচাই করুন।',
  'You haven\'t activated an institution membership yet. Join an institution or register a new campus below.': 'আপনি এখনো কোনো প্রতিষ্ঠানের সদস্যপদ সক্রিয় করেননি। নিচ থেকে কোনো প্রতিষ্ঠানে যুক্ত হোন অথবা নতুন ক্যাম্পাস নিবন্ধন করুন।',
  'Your unified personal identity across all connected institutions on Education.bd.': 'Education.bd-এ সংযুক্ত সকল প্রতিষ্ঠানে আপনার সমন্বিত ব্যক্তিগত পরিচয়।',
  'Active institutions & roles': 'সক্রিয় প্রতিষ্ঠান ও ভূমিকা',
  'Awaiting approval': 'অনুমোদনের অপেক্ষায়',
  'Online, Offline & Hybrid': 'অনলাইন, অফলাইন ও হাইব্রিড',
  'NID Verified': 'এনআইডি যাচাইকৃত',
  'All cleared': 'সম্পূর্ণ পরিশোধিত',
  'Payable online': 'অনলাইনে পরিশোধযোগ্য',
  'In your class sections': 'আপনার নির্ধারিত শাখাসমূহে',

  // Placeholders
  'Brief description of what students should study...': 'শিক্ষার্থীদের কী পড়তে হবে তার সংক্ষিপ্ত বিবরণ লিখুন...',
  'Email or mobile number': 'ইমেইল বা মোবাইল নম্বর',
  'Enter anything or leave blank': 'যেকোনো কিছু লিখুন বা ফাঁকা রাখুন',
  'Father / Mother / Guardian': 'পিতা / মাতা / অভিভাবক',
  'Full name': 'পূর্ণ নাম',
  'House, Road, Thana, District': 'বাড়ি, রোড, থানা, জেলা',
  'Leave blank to keep current password': 'বর্তমান পাসওয়ার্ড রাখতে ফাঁকা রাখুন',
  'No password required for demo': 'ডেমোর জন্য পাসওয়ার্ড প্রয়োজন নেই',
  'Optional ID': 'ঐচ্ছিক আইডি',
  'Optional note or roll number': 'ঐচ্ছিক নোট বা রোল নম্বর',
  'Optional note...': 'ঐচ্ছিক নোট...',
  'Provide clear instructions, chapter references, and file format requirements...': 'স্পষ্ট নির্দেশনা, অধ্যায়ের রেফারেন্স এবং ফাইলের ধরন উল্লেখ করুন...',
  'Provide constructive academic feedback...': 'গঠনমূলক একাডেমিক মতামত লিখুন...',
  'Road, Area, District': 'রোড, এলাকা, জেলা',
  'Search institution by name, location or EIIN...': 'নাম, অবস্থান বা EIIN দিয়ে প্রতিষ্ঠান খুঁজুন...',
  'Search notices by title or memo number...': 'শিরোনাম বা স্মারক নম্বর দিয়ে নোটিশ খুঁজুন...',
  'Search student by name, ID, roll or guardian...': 'নাম, আইডি, রোল বা অভিভাবক দিয়ে শিক্ষার্থী খুঁজুন...',
  'Student full name': 'শিক্ষার্থীর পূর্ণ নাম',
  'Write about academics, faculty, campus facilities...': 'শিক্ষা কার্যক্রম, শিক্ষক ও ক্যাম্পাস সুবিধা সম্পর্কে লিখুন...',
  'Write the full campus event or news article details...': 'ক্যাম্পাস ইভেন্ট বা সংবাদের বিস্তারিত বিবরণ লিখুন...',
  'Write the official notice instructions and details...': 'অফিশিয়াল নোটিশের নির্দেশনা ও বিস্তারিত লিখুন...',
  'Write your message for the guardian...': 'অভিভাবকের জন্য আপনার বার্তা লিখুন...',
  'Write your question clearly...': 'আপনার প্রশ্ন স্পষ্টভাবে লিখুন...',
  'Your full name': 'আপনার পূর্ণ নাম',
  'e.g. 25 Nov': 'যেমন: ২৫ নভেম্বর',
  'e.g. Chapter 9 Trigonometry Lecture Notes & Formula Sheet': 'যেমন: অধ্যায় ৯ ত্রিকোণমিতি লেকচার নোট ও সূত্রপত্র',
  'e.g. Chapter 9: Trigonometric Ratios Problem Set': 'যেমন: অধ্যায় ৯: ত্রিকোণমিতিক অনুপাত অনুশীলনী',
  'e.g. Class Test 4 — Trigonometry & Mensuration': 'যেমন: ক্লাস টেস্ট ৪ — ত্রিকোণমিতি ও পরিমিতি',
  'e.g. Dhaka Model School (or leave blank)': 'যেমন: ঢাকা মডেল স্কুল (অথবা ফাঁকা রাখুন)',
  'e.g. GPA 5.00 / Class 7 Pass': 'যেমন: জিপিএ ৫.০০ / ৭ম শ্রেণি উত্তীর্ণ',
  'e.g. Grade 9 Sec A / Lecturer in Physics / Guardian of STD-1001': 'যেমন: ৯ম শ্রেণি ক-শাখা / পদার্থবিজ্ঞান প্রভাষক / অভিভাবক',
  'e.g. HSC GPA 5.00, Dhaka Imperial College': 'যেমন: এইচএসসি জিপিএ ৫.০০, ঢাকা ইম্পেরিয়াল কলেজ',
  'e.g. HSC Student / University 2nd Year / Job Seeker': 'যেমন: এইচএসসি শিক্ষার্থী / বিশ্ববিদ্যালয় ২য় বর্ষ / চাকরিপ্রার্থী',
  'e.g. Mahmudul Islam': 'যেমন: মাহমুদুল ইসলাম',
  'e.g. Monthly Academic Progress & Attendance Update': 'যেমন: মাসিক একাডেমিক অগ্রগতি ও উপস্থিতি হালনাগাদ',
  'e.g. Question about upcoming lab assignment': 'যেমন: আসন্ন ল্যাব অ্যাসাইনমেন্ট সংক্রান্ত প্রশ্ন',
  'e.g. STD-1005 or EMP-210': 'যেমন: STD-1005 বা EMP-210',
  'e.g. Scholarship & Admission Test Seat Plan Published': 'যেমন: বৃত্তি ও ভর্তি পরীক্ষার আসন বিন্যাস প্রকাশিত',
  'e.g. Sunrise International School': 'যেমন: সানরাইজ ইন্টারন্যাশনাল স্কুল',
  'e.g. Tuesday, 5:00 pm': 'যেমন: মঙ্গলবার, বিকাল ৫:০০টা',
  'Search records...': 'তথ্য খুঁজুন...',

  // Static Toast / Notification Strings
  'Account settings and notification preferences saved': 'অ্যাকাউন্ট সেটিংস ও নোটিফিকেশন পছন্দ সংরক্ষিত হয়েছে',
  'All notifications marked as read': 'সব নোটিফিকেশন পঠিত হিসেবে চিহ্নিত করা হয়েছে',
  'Amount exceeds invoice balance': 'পরিমাণটি ইনভয়েসের বকেয়ার চেয়ে বেশি',
  'Attendance logged for live session': 'লাইভ সেশনের উপস্থিতি রেকর্ড হয়েছে',
  'Attendance saved': 'উপস্থিতি সংরক্ষিত হয়েছে',
  'Browser storage full or blocked — changes may not persist': 'ব্রাউজার স্টোরেজ পূর্ণ বা বন্ধ — পরিবর্তন সংরক্ষিত নাও হতে পারে',
  'Certificate file must be 5MB or smaller.': 'সনদপত্রের ফাইল ৫ মেগাবাইট বা তার কম হতে হবে।',
  'Complete admission fee before enrolling': 'চূড়ান্ত ভর্তির আগে ভর্তি ফি পরিশোধ করুন',
  'Exam created — ready for marks entry': 'পরীক্ষা তৈরি হয়েছে — নম্বর এন্ট্রির জন্য প্রস্তুত',
  'Example request submitted locally': 'ডেমো অনুরোধটি লোকালি জমা হয়েছে',
  'Hand raised in live session': 'লাইভ সেশনে হাত তোলা হয়েছে',
  'Homework published and synced to Student Dashboard!': 'হোমওয়ার্ক প্রকাশিত হয়েছে এবং শিক্ষার্থী ড্যাশবোর্ডে যুক্ত হয়েছে!',
  'Homework submitted successfully!': 'হোমওয়ার্ক সফলভাবে জমা হয়েছে!',
  'Invoice total cannot be less than payments already received': 'ইনভয়েসের মোট পরিমাণ ইতোমধ্যে প্রাপ্ত পেমেন্টের চেয়ে কম হতে পারে না',
  'Learning material published and synced to Student Dashboard!': 'শিক্ষা উপকরণ প্রকাশিত হয়েছে এবং শিক্ষার্থী ড্যাশবোর্ডে যুক্ত হয়েছে!',
  'Marks saved and available in Student Profile': 'নম্বর সংরক্ষিত হয়েছে এবং শিক্ষার্থী প্রোফাইলে যুক্ত হয়েছে',
  'News link copied to clipboard!': 'সংবাদের লিংক ক্লিপবোর্ডে কপি হয়েছে!',
  'Official institution logo crest attached!': 'প্রতিষ্ঠানের অফিশিয়াল লোগো সংযুক্ত হয়েছে!',
  'Only Approved memberships can be activated': 'শুধুমাত্র অনুমোদিত সদস্যপদ সক্রিয় করা যাবে',
  'Password reset successful — signed in to your account': 'পাসওয়ার্ড রিসেট সফল হয়েছে — আপনার অ্যাকাউন্টে লগইন সম্পন্ন',
  'Payment recorded and balances updated': 'পেমেন্ট রেকর্ড হয়েছে এবং স্থিতি হালনাগাদ করা হয়েছে',
  'Personal profile and identity information saved': 'ব্যক্তিগত প্রোফাইল ও পরিচয় তথ্য সংরক্ষিত হয়েছে',
  'Please sign in or create a personal account first': 'অনুগ্রহ করে প্রথমে লগইন করুন অথবা ব্যক্তিগত অ্যাকাউন্ট তৈরি করুন',
  'Record not found': 'রেকর্ড পাওয়া যায়নি',
  'Record saved successfully': 'রেকর্ড সফলভাবে সংরক্ষিত হয়েছে',
  'Reply posted': 'উত্তর পোস্ট করা হয়েছে',
  'Reply sent to guardian': 'অভিভাবকের কাছে উত্তর পাঠানো হয়েছে',
  'Sample data restored': 'নমুনা ডেটা পুনরুদ্ধার করা হয়েছে',
  'Settings saved': 'সেটিংস সংরক্ষিত হয়েছে',
  'Signed in to demo dashboard': 'ডেমো ড্যাশবোর্ডে লগইন সম্পন্ন হয়েছে',
  'Signed out from demo session': 'ডেমো সেশন থেকে লগআউট সম্পন্ন হয়েছে',
  'Student academic remark saved': 'শিক্ষার্থীর একাডেমিক মন্তব্য সংরক্ষিত হয়েছে',
  'Syllabus completion updated': 'সিলেবাস অগ্রগতি হালনাগাদ হয়েছে',
  'Thank you! Your review has been published.': 'ধন্যবাদ! আপনার রিভিউ প্রকাশিত হয়েছে।',
  'Type a custom department, class, or subject name first': 'প্রথমে একটি কাস্টম বিভাগ, শ্রেণি বা বিষয়ের নাম লিখুন',
  'Unsupported file type. Upload PDF, JPG, or PNG.': 'অসমর্থিত ফাইল ধরন। PDF, JPG বা PNG আপলোড করুন।',
  'Welcome to the Education.bd demo dashboard': 'Education.bd ডেমো ড্যাশবোর্ডে স্বাগতম',
  'You do not have an active institution role selected — showing Personal Account': 'কোনো সক্রিয় প্রতিষ্ঠান ভূমিকা নির্বাচিত নেই — ব্যক্তিগত অ্যাকাউন্ট প্রদর্শিত হচ্ছে',
  '· Category:': '· ক্যাটাগরি:',
  '· Due:': '· বকেয়া:',
  '· Institution:': '· প্রতিষ্ঠান:',
  '· Interactive Virtual Classroom Simulation': '· ইন্টারেক্টিভ ভার্চুয়াল ক্লাসরুম ডেমো',
  '· Max Marks:': '· সর্বোচ্চ নম্বর:',
  '· Publish to Public Profile News Section': '· পাবলিক প্রোফাইলের সংবাদ অংশে প্রকাশ করুন',
  '· Publish to Public Profile Notice Board': '· পাবলিক প্রোফাইলের নোটিশ বোর্ডে প্রকাশ করুন',
  '· Signed by:': '· স্বাক্ষরকারী:',
  '· View subject-wise marks and print official report cards.': '· বিষয়ভিত্তিক নম্বর দেখুন এবং অফিশিয়াল রিপোর্ট কার্ড প্রিন্ট করুন।',

  // Audit Polish — Remaining UI Chrome Labels across All 85 Views
  'Previous Campus Photo': 'পূর্ববর্তী ক্যাম্পাসের ছবি',
  'Next Campus Photo': 'পরবর্তী ক্যাম্পাসের ছবি',
  'Verified Faculty': 'যাচাইকৃত শিক্ষক',
  'NEWS': 'সংবাদ',
  'High School': 'উচ্চ বিদ্যালয়',
  'Male': 'পুরুষ',
  'Female': 'নারী',
  'Other': 'অন্যান্য',
  'Your institution listing is saved as Pending / Unverified until admin review of uploaded certification documents.': 'আপলোডকৃত সনদপত্রগুলো অ্যাডমিন যাচাই না করা পর্যন্ত আপনার প্রতিষ্ঠানটি অপেক্ষমাণ / অযাচাইকৃত হিসেবে সংরক্ষিত থাকবে।',
  'Your navigation and permissions automatically adapt to your approved': 'আপনার মেনু এবং অনুমতিসমূহ স্বয়ংক্রিয়ভাবে আপনার অনুমোদিত',
  'role at': 'ভূমিকা অনুযায়ী সমন্বয় করা হয়েছে — প্রতিষ্ঠান:',
  '. Switch to another institution or role from the top bar at any time.': '। উপরের বার থেকে যেকোনো সময় অন্য প্রতিষ্ঠান বা ভূমিকায় পরিবর্তন করতে পারবেন।',
  'Student directory': 'শিক্ষার্থী ডিরেক্টরি',
  'Institute employees': 'প্রতিষ্ঠানের কর্মচারীবৃন্দ',
  'Needs action': 'পদক্ষেপ প্রয়োজন',
  'Invoices less payments': 'ইনভয়েস বাদে বকেয়া',
  '+ Add student': '+ শিক্ষার্থী যুক্ত করুন',
  'Name / ID': 'নাম / আইডি',
  'Guardian directory': 'অভিভাবক ডিরেক্টরি',
  '+ Add parent': '+ অভিভাবক যুক্ত করুন',
  'Phone': 'ফোন',
  'Relationship': 'সম্পর্ক',
  'Staff directory': 'শিক্ষক ও কর্মচারী ডিরেক্টরি',
  '+ Add staff': '+ কর্মচারী যুক্ত করুন',
  'Role / Department': 'পদবি / বিভাগ',
  'Subjects': 'বিষয়সমূহ',
  '+ Add class': '+ শ্রেণি যুক্ত করুন',
  'Assigned teacher': 'নির্ধারিত শিক্ষক',
  'Publish': 'প্রকাশ করুন',
  'Submit': 'জমা দিন',
  'View': 'দেখুন',
  'Evaluated': 'মূল্যায়িত',
  '● Online': '● অনলাইন',
  '● Offline': '● অফলাইন',
  '● Hybrid': '● হাইব্রিড',
  'Verified attendance': 'যাচাইকৃত উপস্থিতি',
  'Excused / medical': 'ছুটি / মেডিকেল',
  'Recorded check-ins': 'নথিভুক্ত উপস্থিতি',
  '📤 Submit Now': '📤 এখনই জমা দিন',
  'View / Update': 'দেখুন / হালনাগাদ',
  'Verified receipts': 'যাচাইকৃত রসিদ',
  'Action required': 'পদক্ষেপ প্রয়োজন',
  'With': 'প্রাপক:',
  '✓ Pending Review': '✓ পর্যালোচনার অপেক্ষায়',
  'Grade Now': 'এখনই নম্বর দিন',
  'Edit Grade': 'নম্বর সম্পাদনা',
  '✍️ Grade & Feedback': '✍️ নম্বর ও মতামত',
  'All My Assigned Classes': 'আমার সকল নির্ধারিত ক্লাস',
  'Attendance Date': 'উপস্থিতির তারিখ',
  'Select Examination / Assessment': 'পরীক্ষা / মূল্যায়ন নির্বাচন করুন',
  'Exam Status:': 'পরীক্ষার অবস্থা:',
  'Unpublish Result': 'ফলাফল অপ্রকাশিত করুন',
  'Publish Result to Students ✓': 'শিক্ষার্থীদের জন্য ফলাফল প্রকাশ করুন ✓',
  'Assessment': 'মূল্যায়ন',
  'Admission Window': 'ভর্তি কার্যক্রম',
  'Skill Fellowship': 'দক্ষতা ফেলোশিপ',
  '📜 Merit Award': '📜 মেধা পুরস্কার',
  '📜 Co-Curricular': '📜 সহশিক্ষা কার্যক্রম',
  '🏛️ Institution Owner': '🏛️ প্রতিষ্ঠান মালিক',
  '🏫 SCHOOL': '🏫 স্কুল',
  '🎓 COLLEGE': '🎓 কলেজ',
  '🏛️ UNIVERSITY': '🏛️ বিশ্ববিদ্যালয়',
  '🕌 MADRASAH': '🕌 মাদ্রাসা',
  '⚙️ POLYTECHNIC': '⚙️ পলিটেকনিক',
  '🧸 KINDERGARTEN': '🧸 কিন্ডারগার্টেন',
  '💻 TRAINING CENTER': '💻 প্রশিক্ষণ কেন্দ্র',
  '🏫 School': '🏫 স্কুল',
  '🎓 College': '🎓 কলেজ',
  '🏛️ University': '🏛️ বিশ্ববিদ্যালয়',
  '🕌 Madrasah': '🕌 মাদ্রাসা',
  '⚙️ Polytechnic': '⚙️ পলিটেকনিক',
  '🧸 Kindergarten': '🧸 কিন্ডারগার্টেন',
  '💻 Training Center': '💻 প্রশিক্ষণ কেন্দ্র'
};

const BN_UI_PATTERNS = [
  [/^About (.+)$/, (_, a) => `${a} সম্পর্কে`],
  [/^Welcome,\s*(.+)$/, (_, a) => `স্বাগতম, ${a}`],
  [/^Welcome back,\s*(.+)!$/, (_, a) => `পুনরায় স্বাগতম, ${a}!`],
  [/^All Notices \((\d+)\)\s*→?$/, (_, n) => `সকল নোটিশ (${toBnDigits(n)}) →`],
  [/^📢 (.+) — Notice Board$/, (_, a) => `📢 ${a} — নোটিশ বোর্ড`],
  [/^📢 Notices & Circulars Posted by (.+)$/, (_, a) => `📢 ${a}-এর নোটিশ ও সার্কুলারসমূহ`],
  [/^Academic Programs & Open Admissions \((.+)\)$/, (_, a) => `একাডেমিক প্রোগ্রাম ও চলমান ভর্তি (${toBnDigits(a)})`],
  [/^Admission Information — Session (.+)$/, (_, a) => `ভর্তি তথ্য — শিক্ষাবর্ষ ${toBnDigits(a)}`],
  [/^Courses & Special Programs at (.+)$/, (_, a) => `${a}-এর কোর্স ও বিশেষ প্রোগ্রামসমূহ`],
  [/^👩‍🏫 Faculty, Teachers & Instructors at (.+)$/, (_, a) => `👩‍🏫 ${a}-এর শিক্ষক ও প্রশিক্ষকবৃন্দ`],
  [/^Verified Reviews \((\d+)\)$/, (_, n) => `যাচাইকৃত রিভিউ (${toBnDigits(n)})`],
  [/^Share your feedback as a student, parent or alumnus of (.+)\.$/, (_, a) => `${a}-এর শিক্ষার্থী, অভিভাবক বা প্রাক্তন শিক্ষার্থী হিসেবে আপনার মতামত শেয়ার করুন।`],
  [/^(\d+)\s+seats \/ batch$/, (_, n) => `${toBnDigits(n)}টি আসন / ব্যাচ`],
  [/^(\d+)\s+seats$/, (_, n) => `${toBnDigits(n)}টি আসন`],
  [/^Launch (.+) Workspace ↗$/, (_, r) => `${bnRole(r)} ওয়ার্কস্পেস খুলুন ↗`],
  [/^Authorized Modules & Capabilities for (.+)$/, (_, r) => `${bnRole(r)}-এর অনুমোদিত মডিউল ও সুবিধাসমূহ`],
  [/^ROLE-BASED WORKSPACE PREVIEW · (.+)$/, (_, t) => `ভূমিকাভিত্তিক ওয়ার্কস্পেস প্রিভিউ · ${bnType(t.charAt(0) + t.slice(1).toLowerCase())}`],
  [/^(.+?) Dashboard — (.+)$/, (_, r, inst) => `${bnRole(r.replace(/^[\p{Emoji}\s]+/u, '')) || r} ড্যাশবোর্ড — ${inst}`],
  [/^My Institution Memberships & Roles \((\d+)\)$/, (_, n) => `আমার প্রতিষ্ঠানের সদস্যপদ ও ভূমিকা (${toBnDigits(n)})`],
  [/^✓ Approved Memberships \((\d+)\)$/, (_, n) => `✓ অনুমোদিত সদস্যপদ (${toBnDigits(n)})`],
  [/^⏳ Pending Membership Requests \((\d+)\)$/, (_, n) => `⏳ অপেক্ষমাণ সদস্যপদের অনুরোধ (${toBnDigits(n)})`],
  [/^✕ Rejected Requests \((\d+)\)$/, (_, n) => `✕ প্রত্যাখ্যাত অনুরোধ (${toBnDigits(n)})`],
  [/^Personal Notifications \((\d+)\)$/, (_, n) => `ব্যক্তিগত নোটিফিকেশন (${toBnDigits(n)})`],
  [/^Student Notifications \((\d+)\)$/, (_, n) => `শিক্ষার্থী নোটিফিকেশন (${toBnDigits(n)})`],
  [/^Faculty Notifications \((\d+)\)$/, (_, n) => `শিক্ষক নোটিফিকেশন (${toBnDigits(n)})`],
  [/^1\. Select Target Institution \((\d+) matches\) \*$/, (_, n) => `১. কাঙ্ক্ষিত প্রতিষ্ঠান নির্বাচন করুন (${toBnDigits(n)}টি পাওয়া গেছে) *`],
  [/^Student Portal \/ (.+) \/ (.+)$/, (_, inst, mod) => `শিক্ষার্থী পোর্টাল / ${inst} / ${bnStudentModule(mod)}`],
  [/^Teacher Portal \/ (.+) \/ (.+)$/, (_, inst, mod) => `শিক্ষক পোর্টাল / ${inst} / ${bnTeacherModule(mod)}`],
  [/^My Enrolled Institutions \((\d+)\)$/, (_, n) => `আমার ভর্তি হওয়া প্রতিষ্ঠানসমূহ (${toBnDigits(n)})`],
  [/^My Teaching Institutions \((\d+)\)$/, (_, n) => `আমার শিক্ষকতার প্রতিষ্ঠানসমূহ (${toBnDigits(n)})`],
  [/^My Admission Applications \((\d+)\)$/, (_, n) => `আমার ভর্তি আবেদনসমূহ (${toBnDigits(n)})`],
  [/^My Certificates \((\d+)\)$/, (_, n) => `আমার সনদপত্রসমূহ (${toBnDigits(n)})`],
  [/^Switch Student Institution \((\d+)\)$/, (_, n) => `শিক্ষার্থী প্রতিষ্ঠান পরিবর্তন (${toBnDigits(n)})`],
  [/^Switch Teaching Campus \((\d+)\)$/, (_, n) => `শিক্ষকতার ক্যাম্পাস পরিবর্তন (${toBnDigits(n)})`],
  [/^Switch to (.+) →$/, (_, a) => `${a}-এ পরিবর্তন করুন →`],
  [/^Enrolled Academic Classes & Subjects — (.+)$/, (_, a) => `তালিকাভুক্ত একাডেমিক ক্লাস ও বিষয়সমূহ — ${a}`],
  [/^Weekly Class Routine — (.+)$/, (_, a) => `সাপ্তাহিক ক্লাস রুটিন — ${a}`],
  [/^Homework & Assignments — (.+)$/, (_, a) => `হোমওয়ার্ক ও অ্যাসাইনমেন্ট — ${a}`],
  [/^Learning Materials & Resources — (.+)$/, (_, a) => `শিক্ষা উপকরণ ও রিসোর্স — ${a}`],
  [/^Learning Materials & Lecture Resources \((\d+)\)$/, (_, n) => `শিক্ষা উপকরণ ও লেকচার রিসোর্স (${toBnDigits(n)})`],
  [/^Examinations & Admit Cards — (.+)$/, (_, a) => `পরীক্ষা ও প্রবেশপত্র — ${a}`],
  [/^Published Academic Results & Transcripts — (.+)$/, (_, a) => `প্রকাশিত একাডেমিক ফলাফল ও ট্রান্সক্রিপ্ট — ${a}`],
  [/^Issued Certificates & Achievements — (.+)$/, (_, a) => `ইস্যুকৃত সনদপত্র ও অর্জনসমূহ — ${a}`],
  [/^Academic Calendar & Institutional Events — (.+)$/, (_, a) => `একাডেমিক ক্যালেন্ডার ও প্রতিষ্ঠানের ইভেন্ট — ${a}`],
  [/^Teacher & Instructor Communication — (.+)$/, (_, a) => `শিক্ষক ও প্রশিক্ষকের সাথে যোগাযোগ — ${a}`],
  [/^My Assigned Classes & Sections — (.+)$/, (_, a) => `আমার নির্ধারিত ক্লাস ও শাখা — ${a}`],
  [/^My Assigned Subjects & Syllabus Tracker — (.+)$/, (_, a) => `আমার নির্ধারিত বিষয় ও সিলেবাস ট্র্যাকার — ${a}`],
  [/^Students in My Assigned Classes \((\d+)\)$/, (_, n) => `আমার নির্ধারিত ক্লাসের শিক্ষার্থী (${toBnDigits(n)})`],
  [/^My Weekly Teaching Schedule — (.+)$/, (_, a) => `আমার সাপ্তাহিক ক্লাস সময়সূচি — ${a}`],
  [/^Class Attendance Management — (.+)$/, (_, a) => `ক্লাস উপস্থিতি ব্যবস্থাপনা — ${a}`],
  [/^Create New Homework \/ Assignment — (.+)$/, (_, a) => `নতুন হোমওয়ার্ক / অ্যাসাইনমেন্ট তৈরি — ${a}`],
  [/^Assignment Management \((\d+)\) — (.+)$/, (_, n, a) => `অ্যাসাইনমেন্ট ব্যবস্থাপনা (${toBnDigits(n)}) — ${a}`],
  [/^Student Homework Submission Review \((\d+)\)$/, (_, n) => `শিক্ষার্থীদের জমাকৃত কাজ মূল্যায়ন (${toBnDigits(n)})`],
  [/^Examination Management — (.+)$/, (_, a) => `পরীক্ষা ব্যবস্থাপনা — ${a}`],
  [/^Subject-wise Examination Marks Entry — (.+)$/, (_, a) => `বিষয়ভিত্তিক পরীক্ষার নম্বর এন্ট্রি — ${a}`],
  [/^Subject Result Processing & Publishing — (.+)$/, (_, a) => `বিষয়ভিত্তিক ফলাফল প্রস্তুত ও প্রকাশনা — ${a}`],
  [/^Parent \/ Guardian Communication — (.+)$/, (_, a) => `অভিভাবক যোগাযোগ — ${a}`],
  [/^Faculty & Academic Calendar — (.+)$/, (_, a) => `শিক্ষক ও একাডেমিক ক্যালেন্ডার — ${a}`],
  [/^Recently Enrolled Courses \((\d+)\)$/, (_, n) => `সম্প্রতি ভর্তি হওয়া কোর্স (${toBnDigits(n)})`],
  [/^View All Assignments \((\d+)\)\s*→?$/, (_, n) => `সকল অ্যাসাইনমেন্ট দেখুন (${toBnDigits(n)}) →`],
  [/^Enroll in Course \((.+)\) →$/, (_, p) => `কোর্সে ভর্তি হোন (${p}) →`],
  [/^Pay Admission Fee \((.+)\) →$/, (_, p) => `ভর্তি ফি পরিশোধ করুন (${p}) →`],
  [/^Confirm Simulated Payment \((.+)\) →$/, (_, p) => `ডেমো পেমেন্ট নিশ্চিত করুন (${p}) →`],
  [/^Pay (৳.+)$/, (_, p) => `পরিশোধ করুন ${p}`],
  [/^Balance:\s*(.+)$/, (_, p) => `বকেয়া: ${p}`],
  [/^Marks Awarded \(Out of (.+)\) \*$/, (_, m) => `প্রাপ্ত নম্বর (সর্বোচ্চ ${toBnDigits(m)}-এর মধ্যে) *`],
  [/^Faculty ID:\s*(.+)$/, (_, id) => `শিক্ষক আইডি: ${id}`],
  [/^Student ID\s+(.+)$/, (_, id) => `শিক্ষার্থী আইডি ${id}`],
  [/^Posted on (.+)$/, (_, d) => `প্রকাশিত: ${toBnDigits(d)}`],
  [/^Updated:\s*(.+)$/, (_, d) => `হালনাগাদ: ${d}`],
  [/^Open (.+) →$/, (_, a) => `${a} খুলুন →`],
  [/^Paid via (.+) on (.+)$/, (_, m, d) => `${m}-এর মাধ্যমে পরিশোধিত (${toBnDigits(d)})`],
  [/^(\d+) Assigned Class Groups?$/, (_, n) => `${toBnDigits(n)}টি নির্ধারিত ক্লাস গ্রুপ`],
  [/^🏫 (\d+) Assigned Classes$/, (_, n) => `🏫 ${toBnDigits(n)}টি নির্ধারিত ক্লাস`],
  [/^📚 (\d+) Subjects$/, (_, n) => `📚 ${toBnDigits(n)}টি বিষয়`],
  [/^📚 (\d+) Classes$/, (_, n) => `📚 ${toBnDigits(n)}টি ক্লাস`],
  [/^🎓 (\d+) Students$/, (_, n) => `🎓 ${toBnDigits(n)} জন শিক্ষার্থী`],
  [/^✅ (.+) Attendance$/, (_, r) => `✅ ${toBnDigits(r)} উপস্থিতি`],
  [/^🏆 Academic Performance \((.+)\)$/, (_, g) => `🏆 একাডেমিক পারফরম্যান্স (${g})`],
  [/^✓ (.+) Account$/, (_, s) => `✓ ${bnStatus(s)} অ্যাকাউন্ট`],
  [/^✓ (.+) Identity$/, (_, s) => `✓ ${bnStatus(s)} পরিচয়`],
  [/^● (.+) Mode$/, (_, m) => `● ${bnMode(m)} মাধ্যম`],
  [/^● (.+) Live Classroom$/, (_, m) => `● ${bnMode(m)} লাইভ ক্লাসরুম`],
  [/^(.+) \(Default\)$/, (_, m) => `${bnMode(m)} (ডিফল্ট)`],
  [/^(.+) Mode · (.+)$/, (_, m, f) => `${bnMode(m)} মাধ্যম · ${f}`],
  [/^(\d+) received$/, (_, n) => `${toBnDigits(n)}টি জমা পড়েছে`],
  [/^(\d+) sessions \/ week$/, (_, n) => `সপ্তাহে ${toBnDigits(n)}টি ক্লাস`],
  [/^⬇ Download Resource \((.+)\)$/, (_, s) => `⬇ রিসোর্স ডাউনলোড (${s})`],
  [/^📎 Attached Circular:\s*(.+)$/, (_, f) => `📎 সংযুক্ত সার্কুলার: ${f}`],
  [/^💻 Courses Taught on Education\.bd \((\d+)\)$/, (_, n) => `💻 Education.bd-এ পরিচালিত কোর্সসমূহ (${toBnDigits(n)})`],
  [/^EXAMINATION ADMIT CARD · SESSION (.+)$/, (_, s) => `পরীক্ষার প্রবেশপত্র · শিক্ষাবর্ষ ${toBnDigits(s)}`],
  [/^OFFICIAL ACADEMIC REPORT CARD \/ TRANSCRIPT · (.+)$/, (_, s) => `অফিশিয়াল একাডেমিক রিপোর্ট কার্ড / ট্রান্সক্রিপ্ট · ${s}`],
  [/^Admission · (.+)$/, (_, n) => `ভর্তি আবেদন · ${n}`],
  [/^(.+) report$/, (_, n) => `${n} রিপোর্ট`],
  [/^(\d+) Present · (\d+) Absent$/, (_, p, a) => `${toBnDigits(p)} দিন উপস্থিত · ${toBnDigits(a)} দিন অনুপস্থিত`],
  [/^(\d+) total assignments$/, (_, n) => `মোট ${toBnDigits(n)}টি অ্যাসাইনমেন্ট`],
  [/^(\d+) total submissions$/, (_, n) => `মোট ${toBnDigits(n)}টি জমাকৃত কাজ`],
  [/^(\d+) document\(s\)$/, (_, n) => `${toBnDigits(n)}টি নথি`],
  [/^Scoped to (.+)\.$/, (_, a) => `নির্ধারিত প্রতিষ্ঠান: ${a}।`],
  [/^Scoped strictly to students enrolled in your assigned sections at (.+)\.$/, (_, a) => `শুধুমাত্র ${a}-এ আপনার নির্ধারিত শাখার শিক্ষার্থীদের জন্য সীমাবদ্ধ।`],
  [/^Only classes and sections assigned to (.+) are accessible here\.$/, (_, a) => `এখানে শুধুমাত্র ${a}-এর জন্য নির্ধারিত ক্লাস ও শাখাসমূহ প্রদর্শিত হচ্ছে।`],
  [/^Complete lifelong academic timeline linked to your Unified Personal Account \((.+)\)\.$/, (_, a) => `আপনার সমন্বিত ব্যক্তিগত অ্যাকাউন্ট (${a})-এর সাথে যুক্ত সম্পূর্ণ একাডেমিক ইতিহাস।`],
  [/^Verified academic teaching record across institutions linked to your Unified Personal Account \((.+)\)\.$/, (_, a) => `আপনার সমন্বিত ব্যক্তিগত অ্যাকাউন্ট (${a})-এর সাথে যুক্ত বিভিন্ন প্রতিষ্ঠানে শিক্ষকতার যাচাইকৃত রেকর্ড।`],
  [/^Connected to your Unified Personal Account \((.+)\)\. Changes saved here update your personal account across Education\.bd\.$/, (_, a) => `আপনার সমন্বিত ব্যক্তিগত অ্যাকাউন্ট (${a})-এর সাথে সংযুক্ত। এখানে সংরক্ষিত পরিবর্তনসমূহ Education.bd-এর সর্বত্র হালনাগাদ হবে।`],
  [/^Connected to your Unified Personal Account \((.+)\)\.$/, (_, a) => `আপনার সমন্বিত ব্যক্তিগত অ্যাকাউন্ট (${a})-এর সাথে সংযুক্ত।`],
  [/^Online, Offline, and Hybrid courses offered by (.+) or enrolled via Course Discovery\.$/, (_, a) => `${a} কর্তৃক পরিচালিত অথবা কোর্স ডিসকভারি থেকে ভর্তি হওয়া অনলাইন, অফলাইন ও হাইব্রিড কোর্সসমূহ।`],
  [/^No (.+) courses listed for this institution yet\. Try switching the mode filter to "All"\.$/, (_, m) => `এই প্রতিষ্ঠানের জন্য এখনো কোনো ${bnMode(m)} কোর্স তালিকাভুক্ত হয়নি। অনুগ্রহ করে "সব মাধ্যম" ফিল্টার নির্বাচন করুন।`],
  [/^No prior external institution experience listed \(joined (.+) directly\)\.$/, (_, a) => `পূর্ববর্তী অন্য কোনো প্রতিষ্ঠানের অভিজ্ঞতা তালিকাভুক্ত নেই (সরাসরি ${a}-এ যোগদান করেছেন)।`],
  [/^2\. Your application immediately enters (.+)'s Admission Pipeline\.$/, (_, a) => `২. আপনার আবেদনটি তাৎক্ষণিকভাবে ${a}-এর ভর্তি প্রক্রিয়ায় যুক্ত হবে।`],
  [/^3\. Once verified and approved by the institution, you can pay admission fees and complete enrollment\.$/, () => `৩. প্রতিষ্ঠান কর্তৃক যাচাই ও অনুমোদিত হলে আপনি ভর্তি ফি পরিশোধ করে চূড়ান্ত ভর্তি সম্পন্ন করতে পারবেন।`],
  [/^⏳ (.+) Teaching Experience$/, (_, e) => `⏳ ${e} শিক্ষকতার অভিজ্ঞতা`],
  [/^⏳ (.+) exp$/, (_, e) => `⏳ ${e} অভিজ্ঞতা`],
  [/^📋 (\d+) Prior Role\(s\)$/, (_, n) => `📋 পূর্ববর্তী ${toBnDigits(n)}টি পদ`],
  [/^🌟 Current Faculty$/, () => `🌟 বর্তমান শিক্ষক`],
  [/^(.+) · Official Digital Receipt$/, (_, a) => `${a} · অফিশিয়াল ডিজিটাল রসিদ`],
  [/^(.+) · Direct Academic Communication$/, (_, a) => `${a} · সরাসরি একাডেমিক যোগাযোগ`],
  [/^(.+) · Guardian Communication$/, (_, a) => `${a} · অভিভাবক যোগাযোগ`],
  [/^(.+) · Assigned Academic Group$/, (_, a) => `${a} · নির্ধারিত একাডেমিক গ্রুপ`],
  [/^(.+) · Share with your assigned class$/, (_, a) => `${a} · আপনার নির্ধারিত ক্লাসের সাথে শেয়ার করুন`],
  [/^(.+) · Filter by day or join online\/hybrid sessions directly\.$/, (_, a) => `${a} · দিন অনুযায়ী ফিল্টার করুন অথবা সরাসরি অনলাইন/হাইব্রিড ক্লাসে যুক্ত হোন।`],
  [/^(.+) · (\d+) memberships$/, (_, e, n) => `${e} · ${toBnDigits(n)}টি সদস্যপদ`],
  // Dynamic toast & notification patterns
  [/^Active context: (.+) · Role: (.+)$/, (_, inst, r) => `সক্রিয় প্রতিষ্ঠান: ${inst} · ভূমিকা: ${bnRole(r)}`],
  [/^Added "(.+)" to (.+) setup$/, (_, v, t) => `${bnType(t)} সেটআপে "${v}" যুক্ত হয়েছে`],
  [/^Added subject "(.+)"$/, (_, v) => `"${v}" বিষয়টি যুক্ত হয়েছে`],
  [/^Assignment status updated to (.+)$/, (_, s) => `অ্যাসাইনমেন্টের অবস্থা হালনাগাদ হয়েছে: ${bnStatus(s)}`],
  [/^Attendance saved for (.+) on (.+)$/, (_, c, d) => `${c}-এর ${toBnDigits(d)} তারিখের উপস্থিতি সংরক্ষিত হয়েছে`],
  [/^Certificate "(.+)" uploaded for validation\.$/, (_, f) => `যাচাইয়ের জন্য "${f}" সনদপত্র আপলোড করা হয়েছে।`],
  [/^Created (.+) — You are now active as Institution Owner$/, (_, n) => `${n} তৈরি হয়েছে — আপনি এখন প্রতিষ্ঠানের মালিক হিসেবে সক্রিয়`],
  [/^Graded (.+): (.+)\/(.+)$/, (_, n, m, max) => `${n}-কে নম্বর দেওয়া হয়েছে: ${toBnDigits(m)}/${toBnDigits(max)}`],
  [/^Join request sent to (.+) for role: (.+)$/, (_, inst, r) => `${inst}-এ ${bnRole(r)} ভূমিকার জন্য যুক্ত হওয়ার অনুরোধ পাঠানো হয়েছে`],
  [/^Marks saved for (.+)$/, (_, n) => `${n}-এর নম্বর সংরক্ষিত হয়েছে`],
  [/^Membership (.+): (.+) at (.+)$/, (_, s, r, inst) => `সদস্যপদ ${bnStatus(s)}: ${inst}-এ ${bnRole(r)}`],
  [/^Membership request sent to (.+) as (.+)$/, (_, inst, r) => `${inst}-এ ${bnRole(r)} হিসেবে সদস্যপদের অনুরোধ পাঠানো হয়েছে`],
  [/^Opened (.+) Management Dashboard as (.+)$/, (_, inst, r) => `${bnRole(r)} হিসেবে ${inst}-এর ব্যবস্থাপনা ড্যাশবোর্ড খোলা হয়েছে`],
  [/^Opened Student Dashboard for (.+)$/, (_, inst) => `${inst}-এর শিক্ষার্থী ড্যাশবোর্ড খোলা হয়েছে`],
  [/^Opened Teacher Dashboard for (.+)$/, (_, inst) => `${inst}-এর শিক্ষক ড্যাশবোর্ড খোলা হয়েছে`],
  [/^Payment of (.+) confirmed! Receipt generated\.$/, (_, amt) => `${amt} পেমেন্ট নিশ্চিত হয়েছে! রসিদ তৈরি করা হয়েছে।`],
  [/^Result status: (.+)$/, (_, s) => `ফলাফলের অবস্থা: ${bnStatus(s)}`],
  [/^Signed in as (.+) \((\d+) institution memberships\)$/, (_, n, c) => `${n} হিসেবে লগইন সম্পন্ন (${toBnDigits(c)}টি প্রতিষ্ঠানের সদস্যপদ)`],
  [/^Switched Student Dashboard to (.+)$/, (_, inst) => `শিক্ষার্থী ড্যাশবোর্ড ${inst}-এ পরিবর্তন করা হয়েছে`],
  [/^Switched Teacher Dashboard to (.+)$/, (_, inst) => `শিক্ষক ড্যাশবোর্ড ${inst}-এ পরিবর্তন করা হয়েছে`],
  [/^Switched active role to (.+) at (.+)$/, (_, r, inst) => `${inst}-এ সক্রিয় ভূমিকা ${bnRole(r)}-এ পরিবর্তন করা হয়েছে`],
  [/^Viewing (.+) Role Workspace for (.+)$/, (_, r, inst) => `${inst}-এর জন্য ${bnRole(r)} ওয়ার্কস্পেস প্রদর্শিত হচ্ছে`],
  [/^Message sent to (.+)$/, (_, n) => `${n}-এর কাছে বার্তা পাঠানো হয়েছে`],
  [/^News story published to (.+)$/, (_, n) => `${n}-এ সংবাদ প্রকাশিত হয়েছে`],
  [/^Official notice published to (.+)$/, (_, n) => `${n}-এ অফিশিয়াল নোটিশ প্রকাশিত হয়েছে`],
  [/^Application submitted for (.+)$/, (_, n) => `${n}-এর জন্য আবেদন জমা দেওয়া হয়েছে`],
  [/^Downloaded (.+)$/, (_, n) => `ডাউনলোড সম্পন্ন: ${n}`],
  [/^Downloading circular: (.+)$/, (_, n) => `সার্কুলার ডাউনলোড হচ্ছে: ${n}`],
  [/^Loaded (.+)$/, (_, n) => `লোড হয়েছে: ${n}`],
  [/^Previewing (.+)$/, (_, n) => `প্রিভিউ দেখা হচ্ছে: ${n}`],
  [/^Marked all students in current sheet as (.+)$/, (_, s) => `বর্তমান তালিকার সকল শিক্ষার্থীকে "${bnStatus(s)}" হিসেবে চিহ্নিত করা হয়েছে`],
  [/^(\d+) campuses?$/, (_, n) => `${toBnDigits(n)}টি ক্যাম্পাস`],
  [/^(\d+) students$/, (_, n) => `${toBnDigits(n)} জন শিক্ষার্থী`],
  [/^Showing (\d+) students in$/, (_, n) => `${toBnDigits(n)} জন শিক্ষার্থী প্রদর্শিত হচ্ছে —`],
  [/^Written:\s*(\d+)\s*\+\s*MCQ:\s*(\d+)\s*=$/, (_, w, m) => `লিখিত: ${toBnDigits(w)} + এমসিকিউ: ${toBnDigits(m)} =`],
  [/^Written \(Max (\d+)\)$/, (_, n) => `লিখিত (সর্বোচ্চ ${toBnDigits(n)})`],
  [/^MCQ \/ Lab \(Max (\d+)\)$/, (_, n) => `এমসিকিউ / ল্যাব (সর্বোচ্চ ${toBnDigits(n)})`],
  [/^Total \((\d+)\)$/, (_, n) => `মোট (${toBnDigits(n)})`],
  [/^· Exam Date:\s*([0-9-]+)\s*· Candidates:\s*(\d+)$/, (_, d, n) => `· পরীক্ষার তারিখ: ${toBnDigits(d)} · পরীক্ষার্থী: ${toBnDigits(n)} জন`],
  [/^Published:\s*([0-9-]+)\s*· Merit Position:$/, (_, d) => `প্রকাশিত: ${toBnDigits(d)} · মেধাক্রম:`],
  [/^Academic session (.+)$/, (_, s) => `শিক্ষাবর্ষ ${toBnDigits(s)}`],
  [/^· Session (.+)$/, (_, s) => `· শিক্ষাবর্ষ ${toBnDigits(s)}`],
  [/^Write a reply to (.+)\.\.\.$/, (_, n) => `${n}-কে উত্তর লিখুন...`],
  [/^Write a follow-up message to (.+)\.\.\.$/, (_, n) => `${n}-কে পরবর্তী বার্তা লিখুন...`],
  [/^(.+) · Faculty ID:$/, (_, r) => `${r} · শিক্ষক আইডি:`],
  [/^\(([^)]+)\) · Student:$/, (_, p) => `(${p}) · শিক্ষার্থী:`]
];

function localizeTextToBangla(raw) {
  if (typeof raw !== 'string' || !raw || !/[A-Za-z]/.test(raw)) return raw;
  const m = raw.match(/^(\s*)([\s\S]*?)(\s*)$/);
  if (!m) return raw;
  const [, lead, core, trail] = m;
  if (!core) return raw;

  // 1. Direct exact lookup
  if (Object.prototype.hasOwnProperty.call(BN_UI_EXACT, core)) {
    return lead + BN_UI_EXACT[core] + trail;
  }
  // 2. Match with trailing required asterisk ("Field Name *")
  if (core.endsWith(' *')) {
    const base = core.slice(0, -2);
    if (Object.prototype.hasOwnProperty.call(BN_UI_EXACT, base)) {
      return lead + BN_UI_EXACT[base] + ' *' + trail;
    }
  }
  // 3. Match with trailing colon ("Label:")
  if (core.endsWith(':')) {
    const base = core.slice(0, -1);
    if (Object.prototype.hasOwnProperty.call(BN_UI_EXACT, base)) {
      return lead + BN_UI_EXACT[base] + ':' + trail;
    }
  }
  // 4. Match core enum maps (type / status / role / mode / day / notice category)
  if (BN_TYPE_MAP[core]) return lead + BN_TYPE_MAP[core] + trail;
  if (BN_STATUS_MAP[core]) return lead + BN_STATUS_MAP[core] + trail;
  if (BN_ROLE_MAP[core]) return lead + BN_ROLE_MAP[core] + trail;
  if (BN_MODE_MAP[core]) return lead + BN_MODE_MAP[core] + trail;
  if (BN_DAY_MAP[core]) return lead + BN_DAY_MAP[core] + trail;
  if (BN_NOTICE_CAT_MAP[core]) return lead + BN_NOTICE_CAT_MAP[core] + trail;

  // 5. Dynamic pattern rules
  for (let i = 0; i < BN_UI_PATTERNS.length; i++) {
    const [re, fn] = BN_UI_PATTERNS[i];
    if (re.test(core)) {
      return lead + core.replace(re, fn) + trail;
    }
  }
  return raw;
}

// ==================== GLOBAL BANGLA -> ENGLISH TRANSLATION ENGINE ====================
const BN_CHAR_RE = /[\u0980-\u09F2\u09F4-\u09FF]/; // excludes ৳ (U+09F3)

const BN_TO_EN_EXACT = {
  // Page <title>s
  'Education.bd — বাংলাদেশের সমন্বিত শিক্ষা প্ল্যাটফর্ম': 'Education.bd — Unified Education Platform for Bangladesh',
  'প্রতিষ্ঠান ডিরেক্টরি — Education.bd': 'Institution Directory — Education.bd',
  'কোর্সসমূহ ও একাডেমিক প্রোগ্রাম — Education.bd': 'Course Discovery — Education.bd',
  'প্রতিষ্ঠানের প্রোফাইল — Education.bd': 'Institution Profile — Education.bd',
  'আমার ব্যক্তিগত অ্যাকাউন্ট — Education.bd': 'My Personal Account — Education.bd',
  'শিক্ষার্থী ড্যাশবোর্ড — Education.bd': 'Student Dashboard — Education.bd',
  'শিক্ষক ড্যাশবোর্ড — Education.bd': 'Teacher Dashboard — Education.bd',
  'প্রতিষ্ঠান অ্যাডমিন ড্যাশবোর্ড — Education.bd': 'Institution Admin Dashboard — Education.bd',
  'প্রতিষ্ঠান নিবন্ধন ও অনবোর্ডিং — Education.bd': 'Institution Registration & Onboarding — Education.bd',
  'লগইন — Education.bd': 'Sign In — Education.bd',
  'নতুন অ্যাকাউন্ট ও প্রতিষ্ঠান তৈরি — Education.bd': 'Create Account & Institution — Education.bd',
  'আমার ব্যক্তিগত প্রোফাইল ও যুক্ত প্রতিষ্ঠানসমূহ — Education.bd': 'My Personal Profile & Connected Institutions — Education.bd',

  // Navbar, Top Bar, Mobile Drawer & Left Sidebar
  'মেনু খুলুন': 'Toggle Menu',
  'প্রধান নেভিগেশন': 'Primary Navigation',
  'প্রতিষ্ঠান, কোর্স বা মডিউল খুঁজুন...': 'Search institutions, courses, modules...',
  '+ প্রতিষ্ঠান তৈরি করুন': '+ Create Institution',
  '+ প্রতিষ্ঠান তৈরি করুন →': '+ Create Institution →',
  '+ প্রতিষ্ঠান তৈরি করুন ↗': '+ Create Institution ↗',
  'লগইন →': 'Login →',
  'লগইন': 'Login',
  'লগইন করুন': 'Sign In',
  'লগআউট': 'Sign Out',
  '🚪 লগআউট': '🚪 Sign Out',
  'বিজ্ঞপ্তি': 'Notifications',
  'আমার অ্যাকাউন্ট খুলুন': 'Open My Account',
  'আমার অ্যাকাউন্ট': 'My Account',
  'আমার অ্যাকাউন্ট হাব': 'My Account Hub',
  '👤 আমার অ্যাকাউন্ট হাব': '👤 My Account Hub',
  '🎓 শিক্ষার্থী পোর্টাল': '🎓 Student Portal',
  '👩‍🏫 শিক্ষক পোর্টাল': '👩‍🏫 Teacher Portal',
  '👔 অ্যাডমিন ডেমো': '👔 Admin Demo',
  'ক্যাটাগরি': 'Categories',
  'হোমপেজ': 'Homepage',
  'কোর্স ও দক্ষতা': 'Courses & Skills',
  'বৃত্তি ও সুযোগ': 'Scholarships & Opportunities',
  'সব প্রতিষ্ঠান': 'All Institutions',
  'সব': 'All',
  'সকল': 'All',
  'ওয়ার্কস্পেস': 'Workspaces',
  'শিক্ষার্থী পোর্টাল': 'Student Portal',
  'শিক্ষক পোর্টাল': 'Teacher Portal',
  'অ্যাডমিন ইআরপি ডেমো': 'Admin ERP Demo',
  'ক্যাম্পাস নিবন্ধন — নতুন প্রতিষ্ঠান তৈরি করুন': 'Campus Registration — Create New Institution',
  '🏫 ক্যাম্পাস নিবন্ধন': '🏫 Campus Registration',
  'আপনার স্কুল, কলেজ, বিশ্ববিদ্যালয়, পলিটেকনিক বা কিন্ডারগার্টেন Education.bd-এ যুক্ত করুন': 'Register your school, college, university, polytechnic or kindergarten on Education.bd',
  'নতুন প্রতিষ্ঠান তৈরি করুন': 'Create New Institution',
  'সাইডবার সংকুচিত করুন (শুধু আইকন)': 'Collapse sidebar (icons only)',
  'সাইডবার প্রসারিত করুন (লেখা ও আইকন)': 'Expand sidebar (labels & icons)',
  'সাইডবার সংকুচিত করুন': 'Collapse sidebar',
  'সাইডবার প্রসারিত করুন': 'Expand sidebar',

  // Homepage Hero & Sections
  '✦ বাংলাদেশের সমন্বিত শিক্ষা প্ল্যাটফর্ম': '✦ UNIFIED EDUCATION PLATFORM FOR BANGLADESH',
  'একই প্ল্যাটফর্মে,': 'One platform.',
  'প্রতিটি প্রতিষ্ঠান ও শিক্ষার্থী।': 'Every institution & learner.',
  'যাচাইকৃত স্কুল, কলেজ, মাদ্রাসা, পলিটেকনিক, বিশ্ববিদ্যালয়, কিন্ডারগার্টেন ও প্রশিক্ষণ কেন্দ্র খুঁজুন — অথবা একটি সমন্বিত অ্যাকাউন্ট থেকেই ভর্তি, শিক্ষা কার্যক্রম, কোর্স ও পরিচালনা সামলান।': 'Discover verified schools, colleges, madrasahs, polytechnics, universities, kindergartens and training centers — or manage admissions, academics, courses and operations under one unified account.',
  'যাচাইকৃত স্কুল, কলেজ, মাদ্রাসা, পলিটেকনিক, বিশ্ববিদ্যালয় ও প্রশিক্ষণ কেন্দ্র খুঁজুন — অথবা একটি সমন্বিত অ্যাকাউন্ট থেকেই ভর্তি, শিক্ষা কার্যক্রম, কোর্স ও পরিচালনা সামলান।': 'Discover verified schools, colleges, madrasahs, polytechnics, universities and training centers — or manage admissions, academics, courses and operations under one unified account.',
  'প্রতিষ্ঠানের নাম, শহর বা কোর্স খুঁজুন...': 'Search institution name, city, or course...',
  'প্রতিষ্ঠানের ধরন অনুযায়ী ফিল্টার': 'Filter by institution type',
  'সব ক্যাটাগরি': 'All Categories',
  'অবস্থান অনুযায়ী ফিল্টার': 'Filter by location',
  'সকল অবস্থান': 'All Locations',
  'খুঁজুন ↗': 'Search ↗',
  'প্রতিষ্ঠানসমূহ দেখুন ↗': 'Explore Institutions ↗',
  'ব্যক্তিগত অ্যাকাউন্ট তৈরি': 'Create Personal Account',
  '+ প্রতিষ্ঠান নিবন্ধন': '+ Register Institution',
  '+ প্রতিষ্ঠান নিবন্ধন করুন': '+ Register Institution',
  '▶ ইন্টারেক্টিভ ইআরপি ডেমো': '▶ Interactive ERP Demo',
  'যাচাইকৃত প্রতিষ্ঠান': 'Verified Institutions',
  'প্রতিষ্ঠানের ধরন': 'Institution Categories',
  'জনপ্রিয় কোর্স': 'Featured Courses',
  'সমন্বিত ব্যক্তিগত অ্যাকাউন্ট': 'Unified Personal Account',
  'বাংলাদেশের শ্রেণিকক্ষ': 'Bangladesh classroom',
  'স্কুল থেকে বিশ্ববিদ্যালয় ও প্রশিক্ষণ': 'Schools to Universities & Training',
  'অনলাইন, অফলাইন ও হাইব্রিড': 'Online, Offline & Hybrid',
  'কোর্স খুঁজুন ও অনলাইনে আবেদন করুন': 'Discover courses & apply online',

  'প্রতিষ্ঠানের ক্যাটাগরি': 'INSTITUTION CATEGORIES',
  'সব ধরনের শিক্ষা প্রতিষ্ঠানের জন্য নির্মিত': 'Built for every kind of educational institution',
  'যাচাইকৃত প্রতিষ্ঠান খুঁজতে বা Education.bd-এ আপনার নিজের ক্যাম্পাস নিবন্ধন করতে একটি ধরন বেছে নিন।': 'Select a category to browse verified institutions or register your own campus on Education.bd.',
  'সম্পূর্ণ ডিরেক্টরি দেখুন ↗': 'Browse full directory ↗',

  'ক্যাম্পাস অন্বেষণ': 'DISCOVER CAMPUSES',
  'বাংলাদেশের শীর্ষস্থানীয় শিক্ষা প্রতিষ্ঠানসমূহ': 'Featured institutions across Bangladesh',
  'পাবলিক প্রোফাইল, একাডেমিক প্রোগ্রাম, শিক্ষকমণ্ডলী, রিভিউ এবং চলমান ভর্তি তথ্য দেখুন।': 'Explore public profiles, academic programs, faculty, reviews and open admissions.',
  'সব প্রতিষ্ঠান দেখুন ↗': 'View all institutions ↗',

  'দক্ষতা ও একাডেমিক প্রোগ্রাম': 'SKILL & ACADEMIC PROGRAMS',
  'জনপ্রিয় কোর্স ও প্রোগ্রামসমূহ': 'Featured courses & programs',
  'অনলাইন, অফলাইন বা হাইব্রিড মাধ্যম অনুযায়ী বাছাই করুন এবং সরাসরি ভর্তি হোন।': 'Filter by Online, Offline, or Hybrid delivery mode and enroll directly with partner institutions.',
  'সব কোর্স দেখুন ↗': 'Explore all courses ↗',

  'বৃত্তি, ভর্তি ও ইভেন্ট': 'SCHOLARSHIPS, ADMISSIONS & EVENTS',
  'শিক্ষা ও বৃত্তির সুযোগসমূহ': 'Education opportunities',
  'চলমান ভর্তি বিজ্ঞপ্তি, মেধাবৃত্তি, স্কিল ফেলোশিপ ও জাতীয় শিক্ষা ইভেন্ট।': 'Open admission windows, merit scholarships, skill fellowships and national academic events.',
  'সংশ্লিষ্ট প্রতিষ্ঠান খুঁজুন ↗': 'Find offering institutions ↗',

  'আস্থার সাথে প্রতিষ্ঠান পরিচালনা করুন': 'MANAGE YOUR INSTITUTE WITH CONFIDENCE',
  'কাগজপত্রের ঝামেলা কমান, শিক্ষাদানে মনোযোগ বাড়ান।': 'Less paperwork. More time for teaching and learning.',
  'স্কুল, কলেজ, মাদ্রাসা, পলিটেকনিক, বিশ্ববিদ্যালয় ও প্রশিক্ষণ কেন্দ্রের উপযোগী একটি সুশৃঙ্খল ড্যাশবোর্ডে দৈনন্দিন কার্যক্রম পরিচালনা করুন।': 'Run daily operations through one clear, organized dashboard that adapts to schools, colleges, madrasahs, polytechnics, universities and training centers.',
  'ম্যানেজমেন্ট ড্যাশবোর্ড দেখুন ↗': 'Preview management dashboard ↗',
  'প্রতিষ্ঠান অ্যাকাউন্ট তৈরি করুন': 'Create Institution Account',
  '✅ আজকের উপস্থিতি সম্পন্ন': '✅ Attendance completed',

  'সমন্বিত ইকোসিস্টেম মডিউল': 'UNIFIED ECOSYSTEM MODULES',
  'প্রতিষ্ঠান পরিচালনার প্রয়োজনীয় সব টুল একসাথে': 'Everything you need to run your institution',
  'সকল ব্যবহারকারীর জন্য সংযুক্ত একাডেমিক, আর্থিক ও প্রশাসনিক ব্যবস্থাপনা দেখুন।': 'Discover academic, financial and administrative tools connected across all user roles.',
  'সব ফিচার দেখুন ↗': 'See all features ↗',
  'সব মডিউল দেখুন ↗': 'See all modules ↗',
  'প্রশাসন': 'Administration',
  'আর্থিক': 'Finance',
  'ইন্টারেক্টিভ রেকর্ড, ফর্ম এবং সমন্বিত কার্যক্রম দেখুন।': 'Explore interactive records, forms and connected workflows.',
  'মডিউল খুলুন →': 'Open module →',

  'এক ড্যাশবোর্ডে সম্পূর্ণ দৃশ্যমানতা': 'ONE DASHBOARD, COMPLETE VISIBILITY',
  'প্রতিষ্ঠানের সর্বশেষ অবস্থা জানুন — তাৎক্ষণিকভাবে।': 'Know what\'s happening at your institution — instantly.',
  'ভর্তি, উপস্থিতি, বকেয়া ফি, শিক্ষক-কর্মচারীদের কার্যক্রম ও পরীক্ষার ফলাফল নজরদারি করুন। অ্যাকাউন্ট পরিবর্তন না করেই ক্যাম্পাস ও ভূমিকা বদলান।': 'Monitor admissions, attendance, outstanding fees, staff activity and academic performance. Switch between campuses, roles and departments without switching accounts.',
  'ইন্টারেক্টিভ ড্যাশবোর্ড খুলুন ↗': 'Open interactive dashboard ↗',
  '✦ প্রতিষ্ঠানের সারসংক্ষেপ ◉ মূল ক্যাম্পাস': '✦ Institute overview ◉ Main Campus',
  'আজ': 'Today',
  '৳ ৮.৫ লাখ': '৳ 8.5L',
  'চলতি মাস': 'This month',
  'উপস্থিতির ধারা': 'Attendance trend',

  'আটটি সংযুক্ত ব্যবহারকারী ভূমিকা': 'EIGHT CONNECTED USER TYPES',
  'Education.bd-এ আপনার কাজের ধরন বেছে নিন': 'Choose how you work on Education.bd',
  'একটি ব্যক্তিগত অ্যাকাউন্ট দিয়েই একাধিক প্রতিষ্ঠানে বিভিন্ন ভূমিকায় কাজ করতে পারবেন।': 'One personal account lets you hold roles across multiple institutions simultaneously.',

  'কীভাবে কাজ করে': 'HOW IT WORKS',
  'একটি ব্যক্তিগত অ্যাকাউন্ট। একাধিক প্রতিষ্ঠান ও ভূমিকা।': 'One personal account. Multiple institutions & roles.',
  'আপনি শিক্ষার্থী, অভিভাবক, শিক্ষক বা প্রতিষ্ঠানের মালিক হোন না কেন — শুরু করতে লাগবে মাত্র কয়েক মিনিট।': 'Whether you are a student, parent, teacher, or institution owner, getting started takes minutes.',
  'আপনার ব্যক্তিগত প্রোফাইল দিয়ে একবার নিবন্ধন করুন — শুরুতে কোনো প্রতিষ্ঠান বাধ্যতামূলক নয়।': 'Register once with your personal profile — no institution required upfront.',
  'খুঁজুন অথবা তৈরি করুন': 'Discover or Create',
  'পাবলিক ডিরেক্টরি থেকে ভর্তি ও কোর্সে আবেদন করুন, অথবা নতুন প্রতিষ্ঠান নিবন্ধন করুন।': 'Browse the public directory to apply, enroll in courses, or register a new institution.',
  'যুক্ত হোন ও ভূমিকা বদলান': 'Join & Switch Roles',
  'একাধিক প্রতিষ্ঠানে শিক্ষার্থী, শিক্ষক, অভিভাবক, কর্মকর্তা বা অ্যাডমিন হিসেবে কাজ করুন।': 'Hold Student, Teacher, Parent, Staff or Admin roles across multiple institutions.',
  'সমন্বয় ও অগ্রগতি': 'Collaborate & Grow',
  'রিয়েল-টাইমে ক্লাস, উপস্থিতি, পরীক্ষা, ফি এবং সনদপত্র পরিচালনা করুন।': 'Manage classes, attendance, exams, fees and certificates in real time.',
  'শিক্ষার্থী, শিক্ষক ও অভিভাবকদের জন্য': 'FOR LEARNERS, TEACHERS & PARENTS',
  'আপনার ব্যক্তিগত Education.bd অ্যাকাউন্ট দিয়ে শুরু করুন': 'Start with your personal Education.bd account',
  'ভর্তির আবেদন করুন, অনলাইন/অফলাইন কোর্সে যুক্ত হোন অথবা আপনার প্রতিষ্ঠানের সাথে সংযুক্ত থাকুন।': 'Apply for admission, enroll in online/offline courses, or connect with your institution.',
  'অ্যাকাউন্ট তৈরি করুন →': 'Create Account →',
  'প্রতিষ্ঠান মালিক ও অধ্যক্ষদের জন্য': 'FOR INSTITUTION OWNERS & PRINCIPALS',
  'আপনার ক্যাম্পাসকে Education.bd-এ যুক্ত করুন': 'Bring your campus onto Education.bd',
  'স্কুল, কলেজ, বিশ্ববিদ্যালয়, পলিটেকনিক বা কিন্ডারগার্টেন নিবন্ধন করুন এবং যাচাইয়ের পর অ্যাডমিন ড্যাশবোর্ড ব্যবহার করুন।': 'Register your school, college, university, polytechnic or kindergarten and unlock the admin dashboard after verification.',
  'অ্যাডমিন ডেমো দেখুন': 'Explore Admin Demo',

  // Footer
  'বাংলাদেশের স্কুল, কলেজ, মাদ্রাসা, পলিটেকনিক, বিশ্ববিদ্যালয়, প্রশিক্ষণ কেন্দ্র, শিক্ষার্থী, শিক্ষক ও অভিভাবকদের সমন্বিত শিক্ষা প্ল্যাটফর্ম।': 'A unified education ecosystem connecting schools, colleges, madrasahs, polytechnics, universities, training centers, students, teachers and parents across Bangladesh.',
  'অন্বেষণ করুন': 'Discover',
  'প্রতিষ্ঠান ডিরেক্টরি': 'Institution Directory',
  'কোর্সসমূহ': 'Courses',
  'বৃত্তি ও ভর্তি': 'Scholarships & Admissions',
  'ব্যক্তিগত ব্যবহারকারীদের জন্য': 'For Individuals',
  'শিক্ষার্থী ড্যাশবোর্ড': 'Student Dashboard',
  'শিক্ষক ড্যাশবোর্ড': 'Teacher Dashboard',
  'কোর্সে ভর্তি হোন': 'Enroll in a Course',
  'ভর্তির আবেদন করুন': 'Apply for Admission',
  'প্রতিষ্ঠানের জন্য': 'For Institutions',
  'প্রতিষ্ঠান নিবন্ধন': 'Create Institution',
  'ইন্টারেক্টিভ ইআরপি ডেমো': 'Interactive ERP Demo',
  'প্ল্যাটফর্মের বৈশিষ্ট্য': 'Platform Features',
  '© ২০২৬ Education.bd · বাংলাদেশের সমন্বিত শিক্ষা প্ল্যাটফর্ম · ইন্টারেক্টিভ প্রোটোটাইপ': '© 2026 Education.bd · Unified Education Platform for Bangladesh · Interactive Frontend Prototype',

  // Directory & Courses Pages
  '/ প্রতিষ্ঠান ডিরেক্টরি': '/ Institution Directory',
  '/ কোর্সসমূহ': '/ Courses',
  'যাচাইকৃত শিক্ষা প্রতিষ্ঠান খুঁজুন': 'Explore Verified Institutions',
  'বাংলাদেশজুড়ে স্কুল, কলেজ, মাদ্রাসা, পলিটেকনিক, বিশ্ববিদ্যালয়, কিন্ডারগার্টেন ও প্রশিক্ষণ কেন্দ্র খুঁজুন ও ফিল্টার করুন।': 'Search and filter schools, colleges, madrasahs, polytechnics, universities, kindergartens and training centers across Bangladesh.',
  'কোর্সসমূহ দেখুন →': 'Browse Courses →',
  '+ আপনার প্রতিষ্ঠান নিবন্ধন করুন': '+ Register Your Institution',
  'প্রতিষ্ঠানের নাম, EIIN, প্রোগ্রাম বা কীওয়ার্ড লিখুন...': 'Search by institution name, EIIN, program, or keyword...',
  'সব ধরনের প্রতিষ্ঠান': 'All Institution Types',
  'অবস্থান': 'Location',
  'সকল বিভাগ/শহর': 'All Locations',
  'ভর্তি অবস্থা': 'Admission Status',
  'সব ভর্তি অবস্থা': 'All Admission Status',
  'সাজানোর ধরন': 'Sort By',
  'সাজান: সর্বোচ্চ রেটিং': 'Sort: Highest Rated',
  'সাজান: সর্বাধিক শিক্ষার্থী': 'Sort: Most Students',
  'সাজান: নাম অনুসারে': 'Sort: Name (A–Z)',
  'রিসেট': 'Reset',
  'কোর্স ও একাডেমিক প্রোগ্রাম খুঁজুন': 'Discover Courses & Academic Programs',
  'বাংলাদেশের যাচাইকৃত প্রতিষ্ঠানসমূহের অনলাইন, অফলাইন এবং হাইব্রিড কোর্স তুলনা করে সরাসরি ভর্তি হোন।': 'Compare Online, Offline and Hybrid courses offered by verified institutions across Bangladesh.',
  '← প্রতিষ্ঠানসমূহ দেখুন': '← Browse Institutions',
  'কোর্সের নাম, দক্ষতা, প্রশিক্ষক বা প্রতিষ্ঠান খুঁজুন...': 'Search course title, skill, instructor or institution...',
  'ক্লাসের ধরন': 'Delivery Mode',
  'সব মাধ্যম (অনলাইন / অফলাইন / হাইব্রিড)': 'All Modes (Online / Offline / Hybrid)',
  'বিষয়ভিত্তিক বিভাগ': 'Subject Area',
  'সকল বিষয়': 'All Subject Areas',
  'প্রযুক্তি ও আইটি': 'Technology & IT',
  'বিজ্ঞান ও প্রকৌশল': 'Science & Engineering',
  'ব্যবসায় ও ফিন্যান্স': 'Business & Finance',
  'ইসলামিক ও আরবি শিক্ষা': 'Islamic & Arabic Studies',
  'ভাষা ও যোগাযোগ দক্ষতা': 'Language & Communication',
  'বোর্ড পরীক্ষার প্রস্তুতি': 'Board Exam Prep',
  'প্রোফাইল, প্রোগ্রাম, শিক্ষকমণ্ডলী ও রিভিউ দেখতে যেকোনো প্রতিষ্ঠানে ক্লিক করুন।': 'Click any institution to explore its profile, programs, faculty and reviews.',
  'কোনো মিল পাওয়া যায়নি': 'No matching institutions found',
  'ফিল্টার রিসেট করুন অথবা Education.bd-এ নতুন প্রতিষ্ঠান নিবন্ধন করুন।': 'Try resetting your filters or register a new institution on Education.bd.',
  'ফিল্টার রিসেট': 'Reset Filters',
  'ফিল্টার রিসেট করুন': 'Reset Filters',
  'অনলাইন, অফলাইন অথবা হাইব্রিড মাধ্যম অনুযায়ী ফিল্টার করুন': 'Filter by Online, Offline, or Hybrid delivery mode',
  'আপনার ফিল্টারের সাথে কোনো কোর্স মেলেনি': 'No courses match your filters',
  'সব অনলাইন, অফলাইন ও হাইব্রিড কোর্স দেখতে ফিল্টার রিসেট করুন।': 'Reset filters to see all Online, Offline, and Hybrid courses.',

  // Category Descriptions
  'প্রাথমিক, নিম্ন মাধ্যমিক ও মাধ্যমিক বিদ্যালয়ের শ্রেণি, শাখা, উপস্থিতি ও বোর্ড পরীক্ষার প্রস্তুতি।': 'Primary, junior secondary & secondary school classes, sections, attendance and board exam preparation.',
  'মাধ্যমিক উচ্চ বিদ্যালয় (৬ষ্ঠ–১০ম শ্রেণি এসএসসি) — বিজ্ঞান, মানবিক ও ব্যবসায় শিক্ষা শাখা।': 'Secondary high schools (Grades 6–10 SSC) — Science, Humanities & Business Studies tracks.',
  'উচ্চ মাধ্যমিক ও ডিগ্রি কলেজ — বিজ্ঞান, মানবিক এবং ব্যবসায় শিক্ষা বিভাগসমূহ।': 'Higher secondary & degree colleges — Science, Humanities and Business Studies departments.',
  'আলিয়া, দাখিল, আলিম, ফাজিল, কামিল ও কওমি মাদ্রাসার কুরআনিক ও সাধারণ শিক্ষাক্রম।': 'Alia, Dakhil, Alim, Fazil, Kamil & Qawmi madrasahs combining Quranic and general curricula.',
  'সরকারি ও বেসরকারি পলিটেকনিক ও কারিগরি ইনস্টিটিউটের ৪ বছর মেয়াদি ডিপ্লোমা-ইন-ইঞ্জিনিয়ারিং।': 'Public & private polytechnic and technical institutes offering 4-year Diploma-in-Engineering.',
  'সরকারি, বেসরকারি, জাতীয় ও উন্মুক্ত বিশ্ববিদ্যালয়ের অনুষদ, বিভাগ ও ডিগ্রি প্রোগ্রাম।': 'Public, private, national & open university faculties, departments and degree programs.',
  'প্রাক-প্রাথমিক ও কিন্ডারগার্টেন (প্লে-গ্রুপ থেকে ৫ম শ্রেণি) ভিত্তিমূলক শিক্ষা ও যত্ন।': 'Pre-primary & kindergartens (Playgroup to Grade 5) offering foundational learning and care.',
  'আইটি, ভাষা, কারিগরি ও পেশাগত দক্ষতা উন্নয়ন প্রশিক্ষণ কেন্দ্র (অনলাইন, অফলাইন ও হাইব্রিড)।': 'IT, language, vocational & professional skill training centers (Online, Offline & Hybrid).',
  'একটি সমন্বিত প্ল্যাটফর্মে একাডেমিক প্রশাসন, শিক্ষার্থী, শিক্ষক ও আর্থিক ব্যবস্থাপনা।': 'Academic administration, students, teachers and finance on one unified platform.',

  // Cards, Discovery, Notices & Institution Profile
  '+ নিবন্ধন': '+ Register',
  'বিস্তারিত ও আবেদন →': 'Details & Apply →',
  'প্রতিষ্ঠান প্রোফাইল': 'Institution Profile',
  '✓ যাচাইকৃত': '✓ Verified',
  'আবেদন': 'Apply',
  'প্রোফাইল দেখুন →': 'View Profile →',
  'কোর্স ফি': 'Course Fee',
  'বিস্তারিত': 'Details',
  'ভর্তি হোন →': 'Enroll →',
  'অনুষদ, বিভাগ ও ডিগ্রি প্রোগ্রামসমূহ': 'Faculties, Departments & Degree Programs',
  'অনুমোদনের পর বিভাগ যুক্ত করা হবে': 'Departments will be added after approval',
  'অনুমোদনের পর যুক্ত করা হবে': 'Will be added after approval',
  'শ্রেণি পরিসর ও শিক্ষাবর্ষ': 'Class Range & Academic Session',
  'ইঞ্জিনিয়ারিং টেকনোলজি ও ডিপ্লোমা প্রোগ্রাম': 'Engineering Technologies & Diploma Programs',
  'একাডেমিক গ্রুপ ও প্রোগ্রামসমূহ': 'Academic Groups & Programs',
  '🏛️ প্রতিষ্ঠান পরিচিতি': '🏛️ Overview',
  'ভর্তির অবস্থা': 'Admission Status',
  'বর্তমান শিক্ষাবর্ষ': 'Current Session',

  // Portal Cards (8 User Roles)
  'যাচাইকৃত শিক্ষা প্রতিষ্ঠান, কোর্স, বৃত্তি ও পাবলিক প্রোফাইল দেখুন।': 'Explore verified institutions, courses, scholarships and public profiles.',
  'ডিরেক্টরি দেখুন →': 'Explore Directory →',
  'ক্লাস, কোর্স, হোমওয়ার্ক, পরীক্ষা, ফলাফল ও সনদপত্র পরিচালনা করুন।': 'Manage classes, courses, homework, exams, results and certificates.',
  'ক্লাস, কোর্স, রুটিন, উপস্থিতি, হোমওয়ার্ক, পরীক্ষা, ফলাফল ও ফি পরিচালনা করুন।': 'Manage classes, courses, routines, attendance, homework, exams, results and fees.',
  'শিক্ষার্থী পোর্টাল →': 'Student Portal →',
  'শিক্ষার্থী ড্যাশবোর্ড →': 'Student Dashboard →',
  'নির্ধারিত ক্লাস, উপস্থিতি, হোমওয়ার্ক ও পরীক্ষার নম্বর এন্ট্রি করুন।': 'Manage assigned classes, attendance, homework and exam marks entry.',
  'নির্ধারিত ক্লাস, উপস্থিতি, হোমওয়ার্ক, অ্যাসাইনমেন্ট ও নম্বর এন্ট্রি করুন।': 'Manage assigned classes, attendance, homework, assignments and marks entry.',
  'শিক্ষক পোর্টাল →': 'Teacher Portal →',
  'শিক্ষক ড্যাশবোর্ড →': 'Teacher Dashboard →',
  'সন্তানের উপস্থিতি, রুটিন, ফলাফল ও ফি পরিশোধ নজরদারি করুন।': 'Monitor child attendance, routines, results and fee payments.',
  'অভিভাবক অ্যাক্সেস →': 'Parent Access →',
  'কর্মকর্তা / স্টাফ': 'Staff',
  'হিসাব, লাইব্রেরি, ভর্তি ও অফিসিয়াল কাজের ভূমিকাভিত্তিক ওয়ার্কস্পেস।': 'Role-based workspace for accounts, library, admissions and office tasks.',
  'স্টাফ অ্যাক্সেস →': 'Staff Access →',
  'Education.bd-এ এক বা একাধিক ক্যাম্পাস নিবন্ধন ও পরিচালনা করুন।': 'Register and operate one or more campuses on Education.bd.',
  'প্রতিষ্ঠান তৈরি করুন →': 'Create Institution →',
  'ভর্তি, একাডেমিক, এইচআর ও আর্থিক হিসাবের সম্পূর্ণ ইআরপি ড্যাশবোর্ড।': 'Full ERP dashboard for admissions, academics, HR and financial management.',
  'অ্যাডমিন ডেমো খুলুন →': 'Open Admin Demo →',
  'প্ল্যাটফর্মব্যাপী প্রতিষ্ঠান যাচাইকরণ, অনুমোদন ও বিশ্লেষণ।': 'Platform-wide institution verification, approval and analytics.',
  'যাচাইকরণ তালিকা →': 'Verification Queue →',

  // Search Results
  'শিক্ষা প্রতিষ্ঠানসমূহ': 'Institutions',
  'কোর্স ও প্রোগ্রাম': 'Courses & Programs',
  'ইআরপি ড্যাশবোর্ড মডিউল': 'ERP Dashboard Modules',
  'কোনো প্রতিষ্ঠান, কোর্স বা মডিউল পাওয়া যায়নি।': 'No institutions, courses or modules found.',

  // Admin Dashboard & Sidebar
  'এক প্ল্যাটফর্ম। প্রতিটি শিক্ষা প্রতিষ্ঠান।': 'One platform. Every institution.',
  'প্রতিষ্ঠান কনফিগার করুন': 'Configure institution',
  'ডেমো প্রতিষ্ঠান': 'Demo Institution',
  'স্কুল · মূল ক্যাম্পাস': 'School · Main Campus',
  'ব্যবস্থাপনা': 'MANAGEMENT',
  'পাবলিক ও অ্যাকাউন্ট': 'PUBLIC & ACCOUNT',
  'আমার ব্যক্তিগত অ্যাকাউন্ট': 'My Personal Account',
  '← হোমপেজে ফিরুন': '← Back to homepage',
  '⌕ শিক্ষার্থী, শিক্ষক বা পেজ খুঁজুন...': '⌕ Search students, staff or pages...',
  '🏫 ডেমো প্রতিষ্ঠান · মূল ক্যাম্পাস • অনলাইন ◉': '🏫 Demo Institution · Main Campus • Online ◉',
  'ইন্টারেক্টিভ প্রোডাক্ট প্রিভিউ': 'Interactive product preview',
  '— মডিউলগুলো ঘুরে দেখুন এবং স্থানীয়ভাবে নমুনা তথ্য যোগ করুন।': '— Explore example modules and add sample records locally.',
  'পাবলিক ওয়েবসাইট': 'Public Website',
  'তথ্য খুঁজুন': 'Search records',
  'লোকাল ডেমো': 'Local Demo',

  // Verification Queue & Review Modal
  'নথিপত্র পর্যালোচনার অপেক্ষায়': 'Documents awaiting review',
  'সক্রিয় যাচাইকৃত প্রতিষ্ঠান': 'Active verified institutions',
  'মোট প্রতিষ্ঠান': 'Total Institutions',
  'প্ল্যাটফর্ম ডিরেক্টরি': 'Platform directory',
  'জমাকৃত সনদপত্র': 'Submitted Certificates',
  'আপলোডকৃত সনদ ফাইল': 'Uploaded certificate files',
  'প্রতিষ্ঠান, মালিক, এনআইডি বা ধরন লিখে খুঁজুন...': 'Search institution, owner, NID or type...',
  'প্রতিষ্ঠান যাচাইকরণ ও নথিপত্র পর্যালোচনা তালিকা': 'Institution Verification & Document Review Queue',
  'মালিক ও এনআইডি': 'Owner & NID',
  'সনদপত্র': 'Certificates',
  'যাচাইকরণ অবস্থা': 'Verification Status',
  'কার্যক্রম': 'Actions',
  'নথি দেখুন': 'Inspect Docs',
  'অনুমোদন ✓': 'Approve ✓',
  'বাতিল করুন': 'Revoke',
  '১. মৌলিক পোর্টফোলিও': '1. Basic Portfolio',
  'প্রতিষ্ঠাকাল': 'Established',
  'প্রতিষ্ঠাতাগণ': 'Founders',
  '২. আপলোডকৃত সনদপত্রসমূহ': '2. Uploaded Certificates',
  'সনদপত্রের ধরন / নাম': 'Certificate Type / Name',
  'সনদপত্র নম্বর': 'Certificate Number',
  'নথি ফাইল': 'Document File',
  'আপলোডকৃত': 'Uploaded',
  'আপলোড সম্পন্ন': 'Uploaded',
  'সংযুক্ত': 'Attached',
  'কর্মচারী / শিক্ষক': 'Staff / Teacher',
  'হোমওয়ার্ক': 'Homework',
  'শাখা ও একাডেমিক সিস্টেম': 'Tracks & Academic System',
  'টেকনোলজি ও সিস্টেম কনফিগারেশন': 'Technology & System Configuration',
  'ফাইল আপলোড করা হয়নি': 'No file uploaded',
  'পর্যালোচনার অপেক্ষায়': 'Pending Review',
  'কোনো সনদপত্র সংযুক্ত করা হয়নি।': 'No certificates attached.',
  '৩. মালিকের পরিচয় ও যোগাযোগ': '3. Owner Identity & Contact',
  'মোবাইল': 'Mobile',
  'এনআইডি নম্বর': 'NID Number',
  'এনআইডি নথি': 'NID Document',
  'আপলোড করা হয়নি': 'Not uploaded',
  '✓ অনুমোদন ও যাচাই করুন': '✓ Approve & Verify',
  'অযাচাইকৃত হিসেবে চিহ্নিত করুন': 'Mark as Unverified',
  'সাধারণ': 'General',

  // Settings & CRUD Modals
  'জিপিএ ৫.০০ (GPA 5.00)': 'GPA 5.00',
  'সিজিপিএ ৪.০০ (CGPA 4.00)': 'CGPA 4.00',
  'ব্রাউজারে সংরক্ষিত ডেমো ডেটা এক্সপোর্ট বা রিসেট করুন। রিসেট করলে পূর্বের তথ্য ফেরত আনা যাবে না।': 'Export or reset browser-only demo data. Reset cannot be undone.',
  'আবেদনকৃত শ্রেণি / প্রোগ্রাম': 'Applying Class / Program',
  'শিক্ষার্থীর নাম': 'Student Name',
  'শাখা / সেকশন': 'Section',
  'রোল নম্বর': 'Roll Number',
  'ফোন নম্বর': 'Phone Number',
  'শিক্ষক / কর্মচারীর নাম': 'Teacher / Staff Name',
  'মাসিক বেতন (টাকা)': 'Monthly Salary (BDT)',
  'শ্রেণি / প্রোগ্রামের নাম': 'Class / Program Name',
  'বিষয়ের নাম': 'Subject Name',
  'বিষয় কোড': 'Subject Code',
  'পরিমাণ (টাকা)': 'Amount (BDT)',
  'পরিশোধের শেষ তারিখ': 'Payment Due Date',
  'পরীক্ষার নাম': 'Exam Name',
  'ইভেন্টের শিরোনাম': 'Event Title',
  'ইভেন্টের ধরন': 'Event Type',
  'হোমওয়ার্কের শিরোনাম': 'Homework Title',
  'নির্দেশনাবলী': 'Instructions',
  'ব্যয়ের বিবরণ': 'Expense Description',
  'ব্যয়ের তারিখ': 'Expense Date',
  'প্রতিষ্ঠানের সেটিংস হালনাগাদ করা হয়েছে': 'Institution settings updated',

  // Role Capabilities
  'ক্লাস ও রুটিন দেখা': 'View classes & routines',
  'হোমওয়ার্ক জমা দেওয়া': 'Submit homework',
  'উপস্থিতি ও ফলাফল দেখা': 'View attendance & results',
  'ফি পরিশোধ ও সনদ ডাউনলোড': 'Pay fees & download certificates',
  'নির্ধারিত ক্লাস পরিচালনা': 'Manage assigned classes',
  'শিক্ষার্থীদের উপস্থিতি গ্রহণ': 'Record student attendance',
  'হোমওয়ার্ক তৈরি ও মূল্যায়ন': 'Create & grade homework',
  'পরীক্ষার নম্বর এন্ট্রি': 'Enter exam marks',
  'সন্তানদের প্রোফাইল পরিবর্তন': 'Switch child profiles',
  'উপস্থিতি ও রুটিন পর্যবেক্ষণ': 'Monitor attendance & routines',
  'পরীক্ষার ফলাফল দেখা': 'View exam results',
  'শিক্ষার্থীর ফি পরিশোধ': 'Pay student fees',
  'ভূমিকাভিত্তিক কাজের ওয়ার্কস্পেস': 'Role-based work workspace',
  'কাজের সময়সূচি ও উপস্থিতি': 'Work schedule & attendance',
  'ছুটির আবেদন': 'Leave requests',
  'বিভাগীয় কার্যক্রম': 'Department operations',
  'সম্পূর্ণ ক্যাম্পাস পরিচালনা': 'Full campus governance',
  'একাডেমিক ও আর্থিক তদারকি': 'Academic & financial oversight',
  'স্টাফ ও অ্যাডমিন অনুমোদন': 'Staff & admin approvals',
  'মাল্টি-ক্যাম্পাস সেটিংস': 'Multi-campus settings',
  'ভর্তি ও তালিকাভুক্তি': 'Admissions & enrollment',
  'একাডেমিক কনফিগারেশন': 'Academic configuration',
  'ফি ও আর্থিক ব্যবস্থাপনা': 'Fees & financial management',
  'স্টাফ ও ডিরেক্টরি নিয়ন্ত্রণ': 'Staff & directory control',
  'প্রতিষ্ঠান যাচাই ও অনুমোদন': 'Institution verification & approval',
  'কোর্স ও রিভিউ মডারেশন': 'Course & review moderation',
  'সাবস্ক্রিপশন ব্যবস্থাপনা': 'Subscription management',
  'প্ল্যাটফর্ম বিশ্লেষণ': 'Platform analytics',

  // Auth Pages (Login / Register / Forgot / Success)
  'যাচাইকৃত স্কুল, কলেজ, মাদ্রাসা ও বিশ্ববিদ্যালয়ের সাথে যুক্ত হোন': 'Connect with verified schools, colleges, madrasahs & universities',
  'একই অ্যাকাউন্টে শিক্ষার্থী, শিক্ষক, অভিভাবক বা অ্যাডমিন ভূমিকা পরিচালনা করুন': 'Manage Student, Teacher, Parent or Admin roles under one account',
  'বিনামূল্যে ভর্তি আবেদন ও কোর্সে এনরোল করুন': 'Apply for admissions and enroll in courses for free',
  'বাংলাদেশের যাচাইকৃত শিক্ষা প্রতিষ্ঠান ও শিক্ষকমণ্ডলী': 'Verified educational institutions & educators across Bangladesh',
  'আপনার ব্যক্তিগত মোবাইল নম্বর ও তথ্য সম্পূর্ণ সুরক্ষিত থাকে': 'Your personal mobile number & data stay completely secure',
  'একটি ব্যক্তিগত অ্যাকাউন্ট দিয়েই সব ক্যাম্পাস ও ভূমিকা পরিচালনা করুন': 'Manage all campuses & roles from one personal account',
  'নতুন অ্যাকাউন্ট': 'Create Account',
  'পাসওয়ার্ড রিসেট করুন': 'Reset Password',
  'ওটিপি যাচাইয়ের জন্য আপনার নিবন্ধিত মোবাইল নম্বর বা ইমেইল দিন।': 'Enter your registered mobile number or email for OTP verification.',
  'মোবাইল নম্বর অথবা ইমেইল': 'Mobile Number or Email',
  '01XXXXXXXXX অথবা rafiq@edu.bd': '01XXXXXXXXX or rafiq@edu.bd',
  '01XXXXXXXXX অথবা ইমেইল ঠিকানা': '01XXXXXXXXX or email address',
  '৬ সংখ্যার ওটিপি কোড (ডেমো)': '6-Digit OTP Code (Demo)',
  'নতুন পাসওয়ার্ড': 'New Password',
  'পাসওয়ার্ড দেখুন': 'Show password',
  'পাসওয়ার্ড দেখুন বা লুকান': 'Show or hide password',
  'পাসওয়ার্ড দেখুন / লুকান': 'Show / Hide password',
  'নিশ্চিতকরণ পাসওয়ার্ড দেখুন বা লুকান': 'Show or hide confirm password',
  'পাসওয়ার্ড রিসেট ও লগইন করুন': 'Reset Password & Sign In',
  '← লগইন পেজে ফিরুন': '← Back to Login',
  '✓ অ্যাকাউন্ট ও নিবন্ধন সম্পন্ন হয়েছে': '✓ Account & Registration Complete',
  'অ্যাকাউন্ট আইডি:': 'Account ID:',
  '· যোগাযোগ:': '· Contact:',
  'লোগো': 'Logo',
  'প্রতিষ্ঠানের লোগো': 'Institution Logo',
  'অ্যাডমিন যাচাইকরণ তালিকা →': 'Admin Verification Queue →',
  'প্রতিষ্ঠান প্রোফাইল দেখুন': 'View Institution Profile',
  'আমার ব্যক্তিগত প্রোফাইল': 'My Personal Profile',
  'পরবর্তী: আমার ব্যক্তিগত প্রোফাইল →': 'Next: My Personal Profile →',
  'প্রতিষ্ঠান ডিরেক্টরি দেখুন': 'Browse Institution Directory',
  'পাসওয়ার্ড': 'Password',
  'আপনার পাসওয়ার্ড লিখুন': 'Enter your password',
  'পাসওয়ার্ড লিখুন': 'Enter password',
  'পাসওয়ার্ড নিশ্চিত করুন': 'Confirm Password',
  'পুনরায় পাসওয়ার্ড লিখুন': 'Re-enter password',
  'পাসওয়ার্ড ভুলে গেছেন?': 'Forgot password?',
  '১-ক্লিকে ডেমো অ্যাকাউন্ট লগইন': '1-CLICK DEMO ACCOUNT LOGIN',
  '👨‍🏫 ড. রফিকুল ইসলাম': '👨‍🏫 Dr. Rafiqul Islam',
  'শিক্ষক, শিক্ষার্থী, অভিভাবক, মালিক ও অ্যাডমিন': 'Teacher, Student, Parent, Owner & Admin',
  '👩‍🎓 আয়েশা রহমান': '👩‍🎓 Ayesha Rahman',
  'স্কুল ও আইটি প্রশিক্ষণ কেন্দ্রের শিক্ষার্থী': 'School & IT Training Center Student',
  'যেমন: সাদিয়া রহমান': 'e.g. Sadia Rahman',
  'অ্যাকাউন্ট তৈরি করুন': 'Create Account',
  'Education.bd শর্তাবলী': 'Education.bd Terms of Service',
  'Education.bd গোপনীয়তা নীতি': 'Education.bd Privacy Policy',
  'পাসওয়ার্ড দুটি মেলেনি। অনুগ্রহ করে একই পাসওয়ার্ড পুনরায় লিখুন।': 'Passwords do not match. Please re-enter the same password.',
  'পাসওয়ার্ড দুটি মেলেনি।': 'Passwords do not match.',

  // Account Hub Tabs
  '📊 অ্যাকাউন্ট ও ভূমিকা সারসংক্ষেপ': '📊 Account & Role Overview',
  '🚀 সক্রিয় ভূমিকা ওয়ার্কস্পেস': '🚀 Active Role Workspace',
  'কোনোটি নয়': 'None',
  '🏛️ আমার প্রতিষ্ঠান ও ভূমিকা': '🏛️ My Institutions & Roles',
  '➕ প্রতিষ্ঠানে যুক্ত হোন': '➕ Join Institution',
  '🪪 ব্যক্তিগত প্রোফাইল ও পরিচয়': '🪪 Personal Profile & Identity',
  '🔔 নোটিফিকেশন': '🔔 Notifications',
  '⚙️ অ্যাকাউন্ট সেটিংস': '⚙️ Account Settings',

  // Onboarding Topbar, Blocks, Configs & All 5 Steps
  '← সব প্রতিষ্ঠানের ধরন': '← All Institution Types',
  'সংরক্ষণ ও প্রস্থান': 'Save & Exit',
  'হোমে ফিরুন': 'Back to Home',
  'শিক্ষার্থী / ব্যক্তিগত': 'Student / Personal',
  'শিক্ষক / পেশাজীবী': 'Teacher / Educator',
  'অতিথি আবেদনকারী': 'Guest Applicant',
  '১ম–১০ম শ্রেণি': 'Grades 1–10',
  'প্রাথমিক ও মাধ্যমিক বিদ্যালয়ের শ্রেণি পরিসর, শিক্ষাবর্ষ শুরুর তথ্য ও ক্যাম্পাস সুবিধা।': 'Primary & secondary school class range, academic session details and campus facilities.',
  'এইচএসসি ও ডিগ্রি': 'HSC & Degree',
  'উচ্চ মাধ্যমিক ও ডিগ্রি কলেজের একাডেমিক গ্রুপ, শাখা ও বোর্ড যাচাইকরণ।': 'Higher secondary & degree college academic groups, tracks and board verification.',
  'উচ্চশিক্ষা': 'Higher Education',
  'সরকারি, বেসরকারি, জাতীয় ও উন্মুক্ত বিশ্ববিদ্যালয়ের অনুষদ, বিভাগ ও ডিগ্রি কাঠামো।': 'Public, private, national & open university faculties, departments and degree structure.',
  'ডিপ্লোমা টেক': 'Diploma Tech',
  'কারিগরি ও ডিপ্লোমা ইনস্টিটিউটের টেকনোলজি গ্রুপ এবং বিটিইবি যাচাইকরণ।': 'Technical & diploma institute technology groups and BTEB verification.',
  '১ম–৫ম শ্রেণি': 'Grades 1–5',
  'প্রাক-প্রাথমিক ও কিন্ডারগার্টেন — প্লে-গ্রুপ থেকে ৫ম শ্রেণি ও শিক্ষাবর্ষের তথ্য।': 'Pre-primary & kindergarten — Playgroup to Grade 5 and session details.',

  // Onboarding Config Labels & Placeholders
  'যেমন: বেঙ্গল বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়': 'e.g. Bengal University of Science & Technology',
  'যেমন: গবেষণা, উদ্ভাবন ও উচ্চশিক্ষায় উৎকর্ষ': 'e.g. Excellence in research, innovation & higher education',
  'বিশ্ববিদ্যালয়ের ধরন': 'University Type',
  'সরকারি (পাবলিক)': 'Public (Government)',
  'বেসরকারি (প্রাইভেট)': 'Private',
  'জাতীয় (ন্যাশনাল)': 'National',
  'উন্মুক্ত (ওপেন)': 'Open University',
  'এমপিওভুক্ত / বেসরকারি': 'MPO / Non-Government',
  'আন্তর্জাতিক / ইংলিশ মিডিয়াম': 'International / English Medium',
  'মন্টেসরি / আন্তর্জাতিক': 'Montessori / International',
  'জাতীয় বিশ্ববিদ্যালয় অধিভুক্ত': 'National University Affiliated',
  'ক্যাডেট / ক্যান্টনমেন্ট': 'Cadet / Cantonment',
  'মনোটেকনিক / বিশেষায়িত': 'Monotechnic / Specialized',
  'ইউজিসি সনদপত্র (UGC)': 'UGC Certificate',
  'ইউজিসি সনদপত্র (UGC Certificate)': 'UGC Certificate',
  'ট্রেড লাইসেন্স': 'Trade License',
  'ফায়ার সার্ভিস সনদপত্র': 'Fire Service Certificate',
  'জমি / সম্পত্তির দলিল': 'Land / Property Deed',
  'সরকারি লাইসেন্স / অনুমোদনপত্র': 'Government License / Approval',
  'শিক্ষা বোর্ড / EIIN অনুমোদন': 'Education Board / EIIN Approval',
  'বিটিইবি (BTEB) সনদপত্র': 'BTEB Certificate',
  'অন্যান্য সনদপত্র (নিজে নাম লিখুন)': 'Custom Certificate (Enter Name)',

  'অনুষদ ও একাডেমিক কাঠামো': 'Faculties & Academic Structure',
  'অনুষদ, বিভাগ ও ডিগ্রি': 'Faculties, Departments & Degrees',
  'শ্রেণি ও শিক্ষাবর্ষ': 'Classes & Academic Session',
  'শ্রেণি পরিসর ও সেশন শুরু': 'Class Range & Session Start',
  'শ্রেণি পরিসর ও সেশন': 'Class Range & Session',
  '১ম–৫ম শ্রেণি ও সেশন তথ্য': 'Grades 1–5 & Session Info',
  'একাডেমিক গ্রুপ': 'Academic Groups',
  'গ্রুপ, শাখা ও সিস্টেম': 'Groups, Tracks & System',
  'টেকনোলজি ও প্রোগ্রাম': 'Technologies & Programs',
  'ডিপ্লোমা গ্রুপ ও টেকনোলজি': 'Diploma Groups & Technologies',

  'যেমন: গ্রিন ভ্যালি মডেল স্কুল': 'e.g. Green Valley Model School',
  'যেমন: এনসিটিবি পাঠ্যক্রমে মানসম্মত প্রাথমিক ও মাধ্যমিক শিক্ষা': 'e.g. Quality primary & secondary education under NCTB curriculum',
  'স্কুলের ধরন': 'School Type',
  'যেমন: লিটল স্প্রাউটস কিন্ডারগার্টেন': 'e.g. Little Sprouts Kindergarten',
  'যেমন: আনন্দঘন প্রাক-প্রাথমিক ও ভিত্তিমূলক শিক্ষা': 'e.g. Joyful pre-primary and foundational learning',
  'কিন্ডারগার্টেনের ধরন': 'Kindergarten Type',
  'যেমন: ঢাকা ইম্পেরিয়াল কলেজ': 'e.g. Dhaka Imperial College',
  'যেমন: উচ্চ মাধ্যমিক ও ডিগ্রি শিক্ষায় উৎকর্ষ': 'e.g. Excellence in Higher Secondary & Degree education',
  'কলেজের ধরন': 'College Type',
  'যেমন: ঢাকা সেন্ট্রাল পলিটেকনিক ইনস্টিটিউট': 'e.g. Dhaka Central Polytechnic Institute',
  'যেমন: ব্যবহারিক ডিপ্লোমা-ইন-ইঞ্জিনিয়ারিং ও কারিগরি শিক্ষা': 'e.g. Practical Diploma-in-Engineering & technical education',
  'পলিটেকনিকের ধরন': 'Polytechnic Type',

  // University Faculties & Departments
  'প্রকৌশল (ইঞ্জিনিয়ারিং)': 'Engineering',
  'প্রকৌশল': 'Engineering',
  'কম্পিউটার সায়েন্স': 'Computer Science',
  'মেকানিক্যাল': 'Mechanical Engineering',
  'ইলেকট্রিক্যাল': 'Electrical Engineering',
  'সিভিল ইঞ্জিনিয়ারিং': 'Civil Engineering',
  'সফটওয়্যার ইঞ্জিনিয়ারিং': 'Software Engineering',
  'আর্কিটেকচার': 'Architecture',
  'ব্যবসায় শিক্ষা': 'Business Studies',
  'ব্যবসায় প্রশাসন (বিবিএ/এমবিএ)': 'Business Administration (BBA/MBA)',
  'অ্যাকাউন্টিং ও ফিন্যান্স': 'Accounting & Finance',
  'মার্কেটিং': 'Marketing',
  'ম্যানেজমেন্ট ও এইচআরএম': 'Management & HRM',
  'ব্যাংকিং ও ইনস্যুরেন্স': 'Banking & Insurance',
  'বিজ্ঞান': 'Science',
  'পদার্থবিজ্ঞান': 'Physics',
  'রসায়ন': 'Chemistry',
  'গণিত': 'Mathematics',
  'পরিসংখ্যান': 'Statistics',
  'মাইক্রোবায়োলজি': 'Microbiology',
  'বায়োকেমিস্ট্রি': 'Biochemistry',
  'কলা ও মানবিক': 'Arts & Humanities',
  'ইংরেজি': 'English',
  'বাংলা': 'Bangla',
  'ইতিহাস': 'History',
  'দর্শন': 'Philosophy',
  'ইসলামিক স্টাডিজ': 'Islamic Studies',
  'চারুকলা': 'Fine Arts',
  'সামাজিক বিজ্ঞান': 'Social Sciences',
  'অর্থনীতি': 'Economics',
  'সমাজবিজ্ঞান': 'Sociology',
  'রাষ্ট্রবিজ্ঞান': 'Political Science',
  'লোকপ্রশাসন': 'Public Administration',
  'সাংবাদিকতা ও গণযোগাযোগ': 'Journalism & Mass Communication',
  'আইন': 'Law',
  'আইন ও বিচার': 'Law & Justice',
  'ভূমি ব্যবস্থাপনা ও আইন': 'Land Management & Law',
  'স্বাস্থ্য ও জীবনবিজ্ঞান': 'Health & Life Sciences',
  'ফার্মেসি': 'Pharmacy',
  'পাবলিক হেলথ': 'Public Health',
  'জেনেটিক ইঞ্জিনিয়ারিং ও বায়োটেকনোলজি': 'Genetic Engineering & Biotechnology',

  // Classes, Curriculums, College & Polytechnic Groups
  'প্লে-গ্রুপ': 'Playgroup',
  'নার্সারি': 'Nursery',
  'কেজি': 'KG',
  'কেজি-১': 'KG-1',
  'কেজি-২': 'KG-2',
  '১ম শ্রেণি': 'Class 1',
  '২য় শ্রেণি': 'Class 2',
  '৩য় শ্রেণি': 'Class 3',
  '৪র্থ শ্রেণি': 'Class 4',
  '৫ম শ্রেণি': 'Class 5',
  '৬ষ্ঠ শ্রেণি': 'Class 6',
  '৭ম শ্রেণি': 'Class 7',
  '৮ম শ্রেণি': 'Class 8',
  '৯ম শ্রেণি': 'Class 9',
  '১০ম শ্রেণি': 'Class 10',
  'এনসিটিবি বাংলা মাধ্যম': 'NCTB Bangla Medium',
  'বাংলা মাধ্যম': 'Bangla Medium',
  'ইংলিশ ভার্সন': 'English Version',
  'ইংলিশ মিডিয়াম (ক্যামব্রিজ / এডএক্সেল)': 'English Medium (Cambridge / Edexcel)',
  'ইংলিশ মিডিয়াম': 'English Medium',
  'মাদ্রাসা / সাধারণ ধারা': 'Madrasah / General Stream',
  'মন্টেসরি / খেলাভিত্তিক': 'Montessori / Play-based',
  'মানবিক': 'Humanities',
  'মানবিক / কলা': 'Humanities / Arts',
  'এইচএসসি বিজ্ঞান (একাদশ–দ্বাদশ)': 'HSC Science (Grades 11–12)',
  'পদার্থ, রসায়ন ও উচ্চতর গণিত': 'Physics, Chemistry & Higher Math',
  'জীববিজ্ঞান ও মেডিকেল প্রস্তুতি': 'Biology & Medical Prep',
  'আইসিটি ও কম্পিউটিং': 'ICT & Computing',
  'এইচএসসি ব্যবসায় শিক্ষা (একাদশ–দ্বাদশ)': 'HSC Business Studies (Grades 11–12)',
  'হিসাববিজ্ঞান ও ফিন্যান্স': 'Accounting & Finance',
  'ব্যবসায় সংগঠন ও ব্যবস্থাপনা': 'Business Organization & Management',
  'মার্কেটিং ও ব্যাংকিং': 'Marketing & Banking',
  'এইচএসসি মানবিক (একাদশ–দ্বাদশ)': 'HSC Humanities (Grades 11–12)',
  'অর্থনীতি ও পৌরনীতি': 'Economics & Civics',
  'ইতিহাস ও ইসলামের ইতিহাস': 'History & Islamic History',
  'সমাজবিজ্ঞান ও ভূগোল': 'Sociology & Geography',
  'এইচএসসি (বিএম / কারিগরি)': 'HSC (BM / Technical)',
  'কম্পিউটার অপারেশন ও অফিস অ্যাপ': 'Computer Operation & Office Apps',
  'অ্যাকাউন্টিং ও উদ্যোক্তা উন্নয়ন': 'Accounting & Entrepreneurship',
  'ব্যাংকিং ও সেক্রেটারিয়াল সায়েন্স': 'Banking & Secretarial Science',
  'ডিগ্রি ও অনার্স (জাতীয় বিশ্ববিদ্যালয়)': 'Degree & Honours (National University)',
  'বি.এ. / বি.এস.এস. (পাস / অনার্স)': 'B.A. / B.S.S. (Pass / Honours)',
  'বি.বি.এস. / বিবিএ (অনার্স)': 'B.B.S. / BBA (Honours)',
  'বি.এস.সি. (পাস / অনার্স)': 'B.Sc. (Pass / Honours)',
  'ইঞ্জিনিয়ারিং টেকনোলজি': 'Engineering Technology',
  'কম্পিউটার সায়েন্স অ্যান্ড টেকনোলজি (সিএসটি)': 'Computer Science & Technology (CST)',
  'ইলেকট্রিক্যাল টেকনোলজি': 'Electrical Technology',
  'সিভিল টেকনোলজি': 'Civil Technology',
  'মেকানিক্যাল টেকনোলজি': 'Mechanical Technology',
  'ইলেকট্রনিক্স টেকনোলজি': 'Electronics Technology',
  'আর্কিটেকচার টেকনোলজি': 'Architecture Technology',
  'আইটি ও কম্পিউটিং': 'IT & Computing',
  'ডাটা টেলিকমিউনিকেশন ও নেটওয়ার্কিং': 'Data Telecommunication & Networking',
  'গ্রাফিক ডিজাইন ও মাল্টিমিডিয়া': 'Graphic Design & Multimedia',
  'সফটওয়্যার ও ওয়েব টেকনোলজি': 'Software & Web Technology',
  'টেক্সটাইল ও অ্যাপারেল': 'Textile & Apparel',
  'টেক্সটাইল ইঞ্জিনিয়ারিং টেকনোলজি': 'Textile Engineering Technology',
  'অ্যাপারেল ম্যানুফ্যাকচারিং টেকনোলজি': 'Apparel Manufacturing Technology',
  'ওয়েট প্রসেসিং টেকনোলজি': 'Wet Processing Technology',
  'অটোমোবাইল ও পাওয়ার': 'Automobile & Power',
  'অটোমোবাইল টেকনোলজি': 'Automobile Technology',
  'পাওয়ার টেকনোলজি': 'Power Technology',
  'রেফ্রিজারেশন ও এয়ার কন্ডিশনিং (আরএসি)': 'Refrigeration & Air Conditioning (RAC)',
  'মেরিন ও সার্ভেয়িং': 'Marine & Surveying',
  'মেরিন টেকনোলজি': 'Marine Technology',
  'শিপবিল্ডিং টেকনোলজি': 'Shipbuilding Technology',
  'সার্ভেয়িং টেকনোলজি': 'Surveying Technology',
  '৪ বছর মেয়াদি ডিপ্লোমা-ইন-ইঞ্জিনিয়ারিং': '4-Year Diploma-in-Engineering',
  'এইচএসসি (ভোকেশনাল / বিএমটি)': 'HSC (Vocational / BMT)',
  'স্বল্পমেয়াদি কারিগরি ট্রেড কোর্স': 'Short Technical Trade Course',
  'এইচএসসি / ডিগ্রি ট্র্যাক': 'HSC / Degree Track',

  // Campus Facilities
  'কেন্দ্রীয় লাইব্রেরি': 'Central Library',
  'কম্পিউটার ও আইটি ল্যাব': 'Computer & IT Lab',
  'বিজ্ঞান ও গবেষণা ল্যাব': 'Science & Research Lab',
  'স্মার্ট / মাল্টিমিডিয়া শ্রেণিকক্ষ': 'Smart / Multimedia Classrooms',
  'উচ্চগতির ক্যাম্পাস ওয়াই-ফাই': 'High-Speed Campus Wi-Fi',
  'অডিটোরিয়াম ও সেমিনার হল': 'Auditorium & Seminar Hall',
  'শিক্ষার্থী হোস্টেল / আবাসিক হল': 'Student Hostel / Residential Hall',
  'ক্যাম্পাস পরিবহন / বাস সার্ভিস': 'Campus Transport / Bus Service',
  'ক্যাফেটেরিয়া ও ডাইনিং হল': 'Cafeteria & Dining Hall',
  'মেডিকেল ও প্রাথমিক চিকিৎসা কেন্দ্র': 'Medical & First Aid Center',
  'খেলার মাঠ ও জিমনেসিয়াম': 'Playground & Gymnasium',
  '২৪/৭ সিসিটিভি ও ক্যাম্পাস নিরাপত্তা': '24/7 CCTV & Campus Security',
  'নামাজের স্থান / মসজিদ': 'Prayer Room / Mosque',
  'হুইলচেয়ার ও বিশেষ চাহিদা সুবিধা': 'Wheelchair & Accessibility Facilities',
  'নিরাপদ শিশু খেলার জোন': 'Safe Kids Play Zone',
  'চারুকলা, সংগীত ও সৃজনশীল কক্ষ': 'Art, Music & Creative Room',
  'অভিভাবক ড্রপ-অফ ও পিকআপ জোন': 'Parent Drop-off & Pickup Zone',
  'ডে-কেয়ার ও বিশ্রাম কক্ষ': 'Daycare & Rest Room',
  'ইঞ্জিনিয়ারিং ওয়ার্কশপ ও মেশিনারি ল্যাব': 'Engineering Workshop & Machinery Lab',
  'ইন্ডাস্ট্রিয়াল অ্যাটাচমেন্ট ও প্লেসমেন্ট সেল': 'Industrial Attachment & Placement Cell',
  'বিতর্ক ও সাংস্কৃতিক ক্লাব কক্ষ': 'Debate & Cultural Club Room',
  'ক্যারিয়ার ও বিশ্ববিদ্যালয় ভর্তি পরামর্শ সেল': 'Career & University Admission Counseling Cell',
  'উদ্ভাবন ও স্টার্টআপ ইনকিউবেটর': 'Innovation & Startup Incubator',
  'ক্যারিয়ার ও জব প্লেসমেন্ট সেল': 'Career & Job Placement Cell',
  'আন্তর্জাতিক শিক্ষার্থী অফিস': 'International Student Office',

  // Months
  'জানুয়ারি': 'January',
  'ফেব্রুয়ারি': 'February',
  'মার্চ': 'March',
  'এপ্রিল': 'April',
  'মে': 'May',
  'জুন': 'June',
  'জুলাই': 'July',
  'আগস্ট': 'August',
  'সেপ্টেম্বর': 'September',
  'অক্টোবর': 'October',
  'নভেম্বর': 'November',
  'ডিসেম্বর': 'December',
  'নভেম্বর – ডিসেম্বর': 'November – December',

  // Onboarding Wizard UI Strings
  'প্রতিষ্ঠান নিবন্ধন ও অনবোর্ডিং': 'Institution Registration & Onboarding',
  'আপনার প্রতিষ্ঠানের ধরন নির্বাচন করুন': 'Select Your Institution Type',
  'পরবর্তী ধাপে যেতে যেকোনো একটি ক্যাটাগরি বেছে নিন।': 'Choose a category to continue to the next step.',
  'আপনার অসম্পূর্ণ খসড়া রয়েছে:': 'You have an unfinished draft:',
  'খসড়া চালিয়ে যান →': 'Resume Draft →',
  'মুছে ফেলুন': 'Clear',
  'প্রতিষ্ঠানের ধরনসমূহ': 'Institution Types',
  '৫ ধাপ': '5 Steps',
  'নিবন্ধন শুরু →': 'Start Registration →',
  'মৌলিক তথ্য': 'Basic Information',
  'পোর্টফোলিও, ধরন ও প্রতিষ্ঠাতা': 'Portfolio, type & founders',
  'ক্যাম্পাস সুযোগ-সুবিধা': 'Campus Facilities',
  'সুবিধাসমূহ ও নতুন যোগ': 'Facilities & custom items',
  'সনদপত্র ও যাচাইকরণ': 'Certificates & Verification',
  'সনদ নম্বর ও ফাইল আপলোড': 'Certificate numbers & files',
  'মালিকের তথ্য ও জমা': 'Owner Info & Submit',
  'এনআইডি ও চূড়ান্ত জমা': 'NID & final submission',
  'নিবন্ধনের ধাপসমূহ': 'Registration steps',
  '⏳ অযাচাইকৃত · খসড়া': '⏳ Unverified · Draft',
  'অযাচাইকৃত · খসড়া': 'Unverified · Draft',
  'ধরন বদলান': 'Change Type',
  '💾 খসড়া সংরক্ষণ করুন': '💾 Save Draft',
  'খসড়া সংরক্ষণ করুন': 'Save Draft',
  'অন্য ধরন বেছে নিন': 'Choose another type',
  'মডিফাই': 'Modify',
  'পূর্ণ প্রিভিউ': 'Full Preview',
  'অনুমোদনের অপেক্ষায়': 'Awaiting Approval',
  'অনুমোদনের অপেক্ষায় (অযাচাইকৃত)': 'Awaiting Approval (Unverified)',
  'সক্রিয় প্রোফাইল': 'Active Profile',
  'এই ধাপে করণীয়:': 'Action items for this step:',
  'অ্যাকাউন্ট ও নিবন্ধন সম্পন্ন হয়েছে': 'Account & Registration Complete',
  'একাডেমিক ও সুবিধা': 'Academics & Facilities',
  'একাডেমিক কাঠামো ও ক্যাম্পাস সুবিধা': 'Academic structure & campus facilities',
  'যোগাযোগ (কন্টাক্ট)': 'Contact Info',
  'পরবর্তী: একাডেমিক ও সুবিধা →': 'Next: Academics & Facilities →',
  '← একাডেমিক ও সুবিধা': '← Academics & Facilities',
  'পরবর্তী: যোগাযোগ (কন্টাক্ট) →': 'Next: Contact Info →',
  '← যোগাযোগ (কন্টাক্ট)': '← Contact Info',
  'ক্যাম্পাসের সুযোগ-সুবিধাসমূহ': 'Campus Facilities',
  'প্রতিষ্ঠানের পরিচিতি': 'Institution Profile',
  'লোগো আপলোড হয়েছে (পরিবর্তন)': 'Logo uploaded (Change)',
  'লোগো আপলোড করুন': 'Upload Logo',
  'অপেক্ষমাণ / অযাচাইকৃত হিসেবে সংরক্ষিত হবে': 'Will be saved as Pending / Unverified',
  'কভার ছবি যোগ করুন': 'Add Cover Photo',
  'অপেক্ষমাণ / অযাচাইকৃত — অ্যাডমিন অনুমোদনের অপেক্ষায়': 'Pending / Unverified — Awaiting Admin Approval',
  'শিক্ষক প্রোফাইল প্রস্তুত': 'Teacher Profile Ready',
  'ব্যক্তিগত অ্যাকাউন্ট প্রস্তুত': 'Personal Account Ready',
  'খসড়া স্থানীয়ভাবে সংরক্ষিত হয়েছে।': 'Draft saved locally.',
  'মৌলিক তথ্য (পোর্টফোলিও)': 'Basic Information (Portfolio)',
  'আপনার প্রতিষ্ঠানের প্রাথমিক পোর্টফোলিও তথ্য দিন। অনুমোদন সনদপত্র ও যাচাইকরণ নথি ধাপ ৪-এ আলাদাভাবে সংযুক্ত করা হবে।': 'Enter your institution\'s core portfolio details. Approval certificates and verification documents are uploaded in Step 4.',
  'প্রতিষ্ঠানের পরিচিতি': 'Institution Identity',
  'আবশ্যক তথ্য': 'Required',
  'আবশ্যক': 'Required',
  'ঐচ্ছিক': 'Optional',
  'সংক্ষিপ্ত শিরোনাম / ট্যাগলাইন': 'Short Title / Tagline',
  'প্রতিষ্ঠাকাল (স্থাপিত সাল)': 'Established Year',
  'যেমন: ২০০৫': 'e.g. 2005',
  'একাধিক যোগ করা যাবে': 'Add multiple',
  '+ প্রতিষ্ঠাতা যোগ করুন': '+ Add Founder',
  'প্রতিষ্ঠানটির এক বা একাধিক প্রতিষ্ঠাতার নাম যুক্ত করুন।': 'Add the name(s) of one or more founders of this institution.',
  'প্রতিষ্ঠাতার পূর্ণ নাম (যেমন: অধ্যাপক ড. এম. এ. রহিম)': 'Founder\'s full name (e.g. Prof. Dr. M. A. Rahim)',
  'মুছুন': 'Remove',
  'প্রতিষ্ঠাতা মুছুন': 'Remove founder',
  'ক্যাম্পাসের অবস্থান ও লোগো': 'Campus Location & Logo',
  'বিভাগ': 'Division',
  'জেলা / শহর': 'District / City',
  'যেমন: ঢাকা, চট্টগ্রাম': 'e.g. Dhaka, Chattogram',
  '✓ লোগো আপলোড হয়েছে (পরিবর্তন)': '✓ Logo uploaded (Change)',
  '📷 লোগো আপলোড করুন': '📷 Upload Logo',
  'প্লট / বাড়ি, রোড, এলাকা': 'Plot / House, Road, Area',
  '← ধরন পরিবর্তন': '← Change Type',
  'খসড়া স্বয়ংক্রিয়ভাবে সংরক্ষিত': 'Draft auto-saved',
  '← মৌলিক তথ্য': '← Basic Info',
  'পরবর্তী: ক্যাম্পাস সুযোগ-সুবিধা →': 'Next: Campus Facilities →',
  'পরবর্তী: সনদপত্র ও যাচাইকরণ →': 'Next: Certificates & Verification →',
  'পরবর্তী: মালিকের তথ্য ও জমা →': 'Next: Owner Info & Submit →',
  '← ক্যাম্পাস সুযোগ-সুবিধা': '← Campus Facilities',
  '← সনদপত্র ও যাচাইকরণ': '← Certificates & Verification',
  'ধাপ ২ / ৫ · বিশ্ববিদ্যালয়ের একাডেমিক কাঠামো': 'Step 2 / 5 · University Academic Structure',
  'অনুষদ, বিভাগ ও একাডেমিক কাঠামো': 'Faculties, Departments & Academic Structure',
  'এক বা একাধিক অনুষদ গ্রুপ নির্বাচন করলে এর অধীন বিভাগসমূহ লোড হবে। তালিকায় না থাকলে নতুন অনুষদ বা বিভাগ যোগ করুন এবং প্রতিটি বিভাগের ডিগ্রি ও সিস্টেম নির্ধারণ করুন।': 'Select one or more faculty groups to load their departments. Add custom faculties or departments and configure degrees & systems.',
  '১. অনুষদ গ্রুপ নির্বাচন করুন (মূল গ্রুপ)': '1. Select Faculty Groups (Main Groups)',
  'তালিকায় অনুষদ নেই? নতুন নাম লিখুন (যেমন: কৃষি বিজ্ঞান, মেরিন সায়েন্স)...': 'Faculty not listed? Type a new name (e.g. Agriculture, Marine Science)...',
  '+ নতুন অনুষদ যোগ': '+ Add Faculty',
  '২. বিভাগ ও ডিগ্রি কনফিগারেশন': '2. Departments & Degree Configuration',
  'উপরে কমপক্ষে একটি অনুষদ গ্রুপ নির্বাচন করুন': 'Select at least one faculty group above',
  'অনুষদ সরান': 'Remove Faculty',
  '+ নতুন বিভাগ যোগ': '+ Add Department',
  'বিভাগ সরান': 'Remove Department',
  'চালুকৃত ডিগ্রি:': 'Degrees Offered:',
  'সেমিস্টার ভিত্তিক': 'Semester-wise',
  'বার্ষিক ভিত্তিক': 'Year-wise',
  'সেমিস্টার': 'Semesters',
  'বছর': 'Years',
  'স্নাতক, স্নাতকোত্তর ও পিএইচডি কনফিগার করতে উপরে এক বা একাধিক বিভাগ নির্বাচন করুন।': 'Select one or more departments above to configure Bachelor, Masters & PhD.',
  'শ্রেণি পরিসর (Class Range)': 'Class Range',
  'শুরুর শ্রেণি (থেকে)': 'Starting Class (From)',
  'শেষ শ্রেণি (পর্যন্ত)': 'Ending Class (To)',
  'অন্তর্ভুক্ত শ্রেণিসমূহ:': 'Included Classes:',
  'মাধ্যমিক বিভাগ (৯ম–১০ম শ্রেণি)': 'Secondary Streams (Grades 9–10)',
  'ভর্তি ও শিক্ষাবর্ষ শুরুর প্রাথমিক তথ্য': 'Admission & Academic Session Overview',
  'শিক্ষাবর্ষ শুরুর মাস': 'Session Start Month',
  'শিক্ষাবর্ষ (সাল)': 'Academic Year',
  'যেমন: ২০২৬': 'e.g. 2026',
  'সাধারণ ভর্তি সময়কাল': 'Typical Admission Window',
  'যেমন: নভেম্বর – ডিসেম্বর': 'e.g. November – December',
  'শিক্ষাক্রম / শিক্ষার মাধ্যম': 'Curriculum / Medium of Instruction',
  'নতুন শিক্ষাক্রম বা মাধ্যম যোগ করুন...': 'Add custom curriculum or medium...',
  '+ নতুন যোগ': '+ Add New',
  'বিস্তারিত ভর্তির সময়সূচি, আসন সংখ্যা এবং বেতন-ফি কাঠামো অনুমোদনের পর অ্যাডমিন ড্যাশবোর্ড থেকে পরিচালনা করা যাবে।': 'Detailed admission schedules, seat capacities and fee structures can be configured from the Admin Dashboard after approval.',
  'ইঞ্জিনিয়ারিং টেকনোলজি ও ডিপ্লোমা কাঠামো': 'Engineering Technology & Diploma Structure',
  'একাডেমিক গ্রুপ ও প্রোগ্রাম কাঠামো': 'Academic Groups & Program Structure',
  'টেকনোলজি গ্রুপ নির্বাচন করলে সংশ্লিষ্ট ডিপ্লোমা টেকনোলজিগুলো লোড হবে। নতুন গ্রুপ বা টেকনোলজি যোগ করুন এবং সেমিস্টার/বার্ষিক সিস্টেম নির্ধারণ করুন।': 'Select technology groups to load diploma technologies. Add custom groups or technologies and set the semester/year system.',
  'একাডেমিক গ্রুপ নির্বাচন করলে সংশ্লিষ্ট শাখা ও প্রোগ্রামগুলো লোড হবে। নতুন গ্রুপ বা শাখা যোগ করে একাডেমিক সিস্টেম নির্ধারণ করুন।': 'Select academic groups to load corresponding tracks & programs. Add custom groups or tracks and configure the academic system.',
  '১. টেকনোলজি গ্রুপ নির্বাচন করুন (মূল গ্রুপ)': '1. Select Technology Groups (Main Groups)',
  '১. একাডেমিক গ্রুপ নির্বাচন করুন (মূল গ্রুপ)': '1. Select Academic Groups (Main Groups)',
  'নতুন টেকনোলজি গ্রুপ যোগ করুন...': 'Add new technology group...',
  'নতুন একাডেমিক গ্রুপ যোগ করুন...': 'Add new academic group...',
  '+ নতুন গ্রুপ যোগ': '+ Add Group',
  '২. টেকনোলজি ও সিস্টেম কনফিগারেশন': '2. Technology & System Configuration',
  '২. শাখা ও একাডেমিক সিস্টেম': '2. Tracks & Academic System',
  'উপরে কমপক্ষে একটি টেকনোলজি গ্রুপ নির্বাচন করুন': 'Select at least one technology group above',
  'উপরে কমপক্ষে একটি একাডেমিক গ্রুপ নির্বাচন করুন': 'Select at least one academic group above',
  'গ্রুপ নির্বাচন করলে নিচে তার অধীন ইঞ্জিনিয়ারিং টেকনোলজিসমূহ লোড হবে।': 'Selecting a group loads its engineering technologies below.',
  'গ্রুপ নির্বাচন করলে নিচে তার অধীন শাখা ও প্রোগ্রামসমূহ লোড হবে।': 'Selecting a group loads its tracks & programs below.',
  'গ্রুপ সরান': 'Remove Group',
  'সরান': 'Remove',
  'পদ্ধতি': 'System',
  'যেমন: ৮ (ঐচ্ছিক)': 'e.g. 8 (Optional)',
  'যেমন: ২ (ঐচ্ছিক)': 'e.g. 2 (Optional)',
  'ধাপ ৩ / ৫ · ক্যাম্পাসের সুযোগ-সুবিধা': 'Step 3 / 5 · Campus Facilities',
  'আপনার ক্যাম্পাসে বর্তমানে যেসব সুযোগ-সুবিধা চালু আছে তা নির্বাচন করুন। তালিকায় না থাকলে নিচে নতুন সুবিধা যোগ করুন।': 'Select all facilities currently available at your campus. Add custom facilities below if not listed.',
  'ক্যাম্পাসের সুবিধাসমূহ': 'Campus Facilities',
  'সব মুছুন': 'Clear All',
  'নতুন ক্যাম্পাস সুবিধা যোগ করুন (যেমন: রোবোটিক্স ল্যাব, সুইমিং পুল, সোলার ক্যাম্পাস)...': 'Add custom facility (e.g. Robotics Lab, Swimming Pool, Solar Campus)...',
  '+ নতুন সুবিধা যোগ': '+ Add Facility',
  'ধাপ ৪ / ৫ · সনদপত্র ও নথিপত্র যাচাইকরণ': 'Step 4 / 5 · Certificates & Document Verification',
  'প্রতিষ্ঠানের সরকারি নিবন্ধন, সনদ বা লাইসেন্স আপলোড করুন। যাচাইয়ের জন্য একাধিক সনদপত্র সংযুক্ত করা যাবে।': 'Upload official government registration, certificates or licenses. Multiple documents can be attached for verification.',
  'ডিফল্ট যাচাইকরণ অবস্থা: অযাচাইকৃত (অ্যাডমিন পর্যালোচনার অপেক্ষায়)': 'Default Verification Status: Unverified (Pending Admin Review)',
  'প্রাথমিক সনদপত্র': 'Primary Certificate',
  'যেমন: UGC-2024-00412 / TL-882190': 'e.g. UGC-2024-00412 / TL-882190',
  'সনদপত্রের নাম লিখুন': 'Enter Certificate Name',
  'সনদপত্রের সঠিক নাম লিখুন': 'Enter exact certificate name',
  'ফাইল আপলোড (PDF / ছবি)': 'Upload File (PDF / Image)',
  'সনদপত্রের ফাইল আপলোড করতে ক্লিক করুন': 'Click to upload certificate file',
  'PDF, JPG, PNG বা WebP (সর্বোচ্চ ৫ মেগাবাইট)': 'PDF, JPG, PNG or WebP (max 5MB)',
  'ফাইল মুছুন': 'Remove file',
  'ব্রাউজ': 'Browse',
  '+ আরও একটি সনদপত্র যোগ করুন': '+ Add Another Certificate',
  'এখনো যুক্ত করা হয়নি': 'Not added yet',
  'ধাপ ৫ / ৫ · মালিকের পরিচয় ও চূড়ান্ত জমা': 'Step 5 / 5 · Owner Identity & Final Submission',
  'প্রতিষ্ঠানের মালিক বা অনুমোদিত প্রতিনিধির জাতীয় পরিচয়পত্র (NID) তথ্য দিয়ে অ্যাডমিন অনুমোদনের জন্য জমা দিন।': 'Provide the institution owner or authorized representative\'s NID details and submit for admin approval.',
  'মালিক / অনুমোদিত প্রতিনিধির তথ্য': 'Owner / Authorized Representative Info',
  'এনআইডি অনুযায়ী পূর্ণ নাম লিখুন': 'Enter full name as per NID',
  'প্রতিষ্ঠাতা / চেয়ারম্যান': 'Founder / Chairman',
  'যেমন: প্রতিষ্ঠাতা, চেয়ারম্যান, ট্রাস্টি, অধ্যক্ষ': 'e.g. Founder, Chairman, Trustee, Principal',
  'জাতীয় পরিচয়পত্র (NID) নম্বর': 'National ID (NID) Number',
  '১০, ১৩ বা ১৭ সংখ্যার এনআইডি নম্বর': '10, 13 or 17-digit NID number',
  'এনআইডি ডকুমেন্ট আপলোড (PDF / ছবি)': 'Upload NID Document (PDF / Image)',
  'এনআইডি কপি / ছবি আপলোড করুন': 'Upload NID copy / photo',
  'PDF, JPG, PNG (সর্বোচ্চ ৫ মেগাবাইট)': 'PDF, JPG, PNG (max 5MB)',
  'এনআইডি ফাইল মুছুন': 'Remove NID file',
  'জমার আগে সারসংক্ষেপ': 'Pre-Submission Review Summary',
  '⏳ অপেক্ষমাণ / অযাচাইকৃত হিসেবে সংরক্ষিত হবে': '⏳ Will be saved as Pending / Unverified',
  '১. মৌলিক তথ্য': '1. Basic Information',
  'পরিবর্তন': 'Edit',
  'পূরণ আবশ্যক': 'Required',
  'ক্যাটাগরি ও ধরন': 'Category & Type',
  '২–৪. একাডেমিক, সুবিধা ও সনদপত্র': '2–4. Academics, Facilities & Certificates',
  'ক্যাম্পাস সুবিধা': 'Campus Facilities',
  'প্রাথমিক অবস্থা': 'Initial Status',
  'যাচাইয়ের জন্য জমার প্রস্তুত': 'Ready to submit for verification',
  'যাচাইয়ের জন্য জমা দিন ✓': 'Submit for Verification ✓',

  // Legacy Reg Sub-Step & Cert Upload
  '← পিছনে': '← Back',
  'এখনই এড়িয়ে যান (শুধু ব্যক্তিগত অ্যাকাউন্ট)': 'Skip for now (Personal account only)',
  '← সব ধরন': '← All Types',
  'এখনই এড়িয়ে যান': 'Skip for now',
  'অনুমোদন সনদপত্র (EIIN / UGC / বোর্ড)': 'Approval Certificate (EIIN / UGC / Board)',
  '(ঐচ্ছিক)': '(Optional)',
  'অফিসিয়াল অনুমোদন সনদপত্র আপলোড করুন (PDF, JPG, PNG)': 'Upload official approval certificate (PDF, JPG, PNG)',
  'সনদপত্র আপলোড করুন': 'Upload Certificate',
  'PDF, JPG বা PNG (সর্বোচ্চ ৫MB)': 'PDF, JPG or PNG (max 5MB)',
  'সনদপত্র মুছুন': 'Remove certificate',

  // Personal Onboarding (3-Step Flow)
  'অ্যাকাউন্ট নিবন্ধনের ধাপসমূহ': 'Account registration steps',
  'অ্যাকাউন্ট': 'Account',
  'পরিচয়': 'Identity',
  'ছবি, নাম ও মোবাইল': 'Photo, name & mobile',
  'ঠিকানা': 'Address',
  'বিভাগ ও জেলা': 'Division & district',
  'পেশাগত তথ্য': 'Professional Info',
  'শিক্ষা তথ্য': 'Academic Info',
  'পদবি ও আগ্রহ': 'Role & interests',
  'আপনার নাম': 'Your Name',
  'পরিচয় পূরণ': 'Complete Identity',
  'ধাপ ১ / ৩': 'Step 1 / 3',
  'শিক্ষার্থী ও প্রতিষ্ঠানের সাথে যুক্ত হতে আপনার প্রাথমিক পরিচয় দিন।': 'Share your basic identity to connect with learners and institutions.',
  'ভর্তি আবেদন, কোর্স এনরোল ও রিপোর্টে এই তথ্য ব্যবহার হবে।': 'This info will be used for admissions, course enrollments and reports.',
  'কভার ছবি': 'Cover Photo',
  'কভার রঙ': 'Cover color',
  '📷 কভার ছবি যোগ করুন': '📷 Add Cover Photo',
  'প্রোফাইল ছবি': 'Profile Photo',
  'প্রোফাইল ছবি যোগ করুন': 'Add Profile Photo',
  'প্রোফাইল ছবি — ঐচ্ছিক · শিক্ষার্থী ও প্রতিষ্ঠান দেখবে': 'Profile photo — Optional · Visible to learners & institutions',
  'প্রোফাইল ছবি — ঐচ্ছিক · শুধু আপনি ও আপনার প্রতিষ্ঠান দেখবেন': 'Profile photo — Optional · Visible only to you & your institution',
  'নাম (বাংলা)': 'Name (Bangla)',
  'তানভীর আহমেদ': 'Tanvir Ahmed',
  'ভর্তি ও ফলাফলের খবর এই নম্বরে যাবে': 'Admission & result updates will be sent to this number',
  'নির্বাচন করুন': 'Select',
  '← পূর্ববর্তী': '← Previous',
  'পরবর্তী ধাপ →': 'Next Step →',
  'ঠিকানা পূরণ': 'Complete Address',
  'ধাপ ২ / ৩': 'Step 2 / 3',
  'আপনার কাছাকাছি ভালো শিক্ষা প্রতিষ্ঠান, কোর্স ও শিক্ষক খুঁজে পেতে ঠিকানা দিন।': 'Add your address to discover nearby institutions, courses and teachers.',
  'জেলা': 'District',
  'যেমন: গাজীপুর, ঢাকা, কুমিল্লা': 'e.g. Gazipur, Dhaka, Cumilla',
  'উপজেলা / থানা': 'Upazila / Thana',
  'যেমন: জয়দেবপুর, ধানমন্ডি': 'e.g. Joydebpur, Dhanmondi',
  'পোস্ট কোড': 'Postal Code',
  'যেমন: ১৭০০': 'e.g. 1700',
  'পুরো ঠিকানা': 'Full Address',
  'বাড়ি নং, রোড, গ্রাম / মহল্লা': 'House No., Road, Village / Area',
  'ধাপ ৩ / ৩': 'Step 3 / 3',
  'আপনার পদবি, শিক্ষাগত যোগ্যতা ও পাঠদানের বিষয় যোগ করুন — সব তথ্য ঐচ্ছিক।': 'Add your role, qualifications and teaching subjects — all optional.',
  'আপনার ভূমিকা / পদবি': 'Your Role / Designation',
  'স্কুল শিক্ষক': 'School Teacher',
  'কলেজ প্রভাষক': 'College Lecturer',
  'বিশ্ববিদ্যালয় শিক্ষক': 'University Faculty',
  'মাদ্রাসা শিক্ষক': 'Madrasah Teacher',
  'প্রশিক্ষক / মেন্টর': 'Instructor / Mentor',
  'প্রাইভেট টিউটর': 'Private Tutor',
  'জীববিজ্ঞান': 'Biology',
  'আইসিটি': 'ICT',
  'হিসাববিজ্ঞান': 'Accounting',
  'আরবি': 'Arabic',
  'প্রোগ্রামিং': 'Programming',
  'সর্বোচ্চ শিক্ষাগত যোগ্যতা': 'Highest Qualification',
  'যেমন: M.Sc. in Mathematics (DU), B.Ed.': 'e.g. M.Sc. in Mathematics (DU), B.Ed.',
  'অভিজ্ঞতা': 'Experience',
  'যেমন: ৫ বছর': 'e.g. 5 years',
  'পাঠদানের বিষয়সমূহ': 'Subjects Taught',
  'এড়িয়ে সম্পন্ন করুন': 'Skip & Finish',
  'প্রোফাইল চালু করুন ✓': 'Launch Profile ✓',
  'স্বতন্ত্র শিক্ষার্থী': 'Independent Learner',
  'প্রাথমিক (১ম–৫ম)': 'Primary (Grades 1–5)',
  'মাধ্যমিক / এসএসসি': 'Secondary / SSC',
  'উচ্চ মাধ্যমিক / এইচএসসি': 'Higher Secondary / HSC',
  'স্নাতক (অনার্স)': 'Undergraduate (Honours)',
  'স্নাতকোত্তর': 'Postgraduate (Masters)',
  'পলিটেকনিক / কারিগরি': 'Polytechnic / Technical',
  'বিজ্ঞান ও গণিত': 'Science & Mathematics',
  'আইসিটি ও প্রোগ্রামিং': 'ICT & Programming',
  'ইংরেজি ও IELTS': 'English & IELTS',
  'বিশ্ববিদ্যালয় ভর্তি প্রস্তুতি': 'University Admission Prep',
  'বিসিএস ও ক্যারিয়ার': 'BCS & Career',
  'আরবি ও ইসলামিক শিক্ষা': 'Arabic & Islamic Studies',
  'ডিজাইন ও ফ্রিল্যান্সিং': 'Design & Freelancing',
  'আপনার শ্রেণি, প্রতিষ্ঠান ও আগ্রহের বিষয় জানালে উপযোগী কোর্স ও ভর্তি তথ্য দেখাতে পারব — সব ঐচ্ছিক।': 'Tell us your grade, institution and interests for tailored courses & admissions — all optional.',
  'ব্যবহারকারীর ধরন': 'User Role',
  'বর্তমান শ্রেণি / পর্যায়': 'Current Grade / Level',
  'বর্তমান শিক্ষা প্রতিষ্ঠান': 'Current Institution',
  'যেমন: ঢাকা কলেজ / গ্রিন ভ্যালি একাডেমি': 'e.g. Dhaka College / Green Valley Academy',
  'আগ্রহের বিষয় / কোর্স': 'Topics / Courses of Interest',
  'নিবন্ধন সম্পন্ন করুন ✓': 'Complete Registration ✓',

  // Welcome / Post-Registration Screen
  '⏳ অপেক্ষমাণ / অযাচাইকৃত — অ্যাডমিন অনুমোদনের অপেক্ষায়': '⏳ Pending / Unverified — Awaiting Admin Approval',
  '✦ শিক্ষক প্রোফাইল প্রস্তুত': '✦ Teacher Profile Ready',
  '✦ ব্যক্তিগত অ্যাকাউন্ট প্রস্তুত': '✦ Personal Account Ready',
  'প্রতিষ্ঠান নিবন্ধন সফলভাবে জমা হয়েছে!': 'Institution Registration Submitted Successfully!',
  'আপনার প্রতিষ্ঠানটি অপেক্ষমাণ / অযাচাইকৃত হিসেবে সংরক্ষিত হয়েছে। Education.bd অ্যাডমিন আপনার সনদপত্র ও মালিকের এনআইডি যাচাই করার পর যাচাইকৃত / অনুমোদিত অবস্থা চালু করবেন।': 'Your institution has been saved as Pending / Unverified. Once Education.bd admins verify your certificates and owner NID, Verified / Approved status will be enabled.',
  'আপনার Education.bd প্রোফাইল তৈরি হয়েছে। যেকোনো সময় প্রতিষ্ঠান, কোর্স ও ড্যাশবোর্ড ব্যবহার করতে পারবেন।': 'Your Education.bd profile is ready. You can explore institutions, courses and dashboards anytime.',
  'জমা দেওয়া হয়েছে': 'Submitted',
  'পরবর্তী পদক্ষেপ': 'Next Steps',
  'যাচাইকরণ অবস্থা দেখুন অথবা অ্যাডমিন পর্যালোচনা পরীক্ষা করুন': 'Track verification status or test admin review',
  'অ্যাডমিন যাচাইকরণ তালিকা খুলুন': 'Open Admin Verification Queue',
  'আপলোডকৃত সনদপত্র পর্যালোচনা ও অনুমোদন করুন': 'Review and approve uploaded certificates',
  'প্রতিষ্ঠানের প্রোফাইল দেখুন': 'View Institution Profile',
  'আপনার তালিকা দেখুন (বর্তমানে অপেক্ষমাণ / অযাচাইকৃত)': 'Preview your listing (currently Pending / Unverified)',
  'আরেকটি প্রতিষ্ঠান নিবন্ধন করুন': 'Register Another Institution',
  '৫টি প্রতিষ্ঠানের ধরন নির্বাচন স্ক্রিনে ফিরে যান': 'Return to the 5 institution types selector',
  'শিক্ষক ড্যাশবোর্ডে যান': 'Go to Teacher Dashboard',
  'শিক্ষার্থী ড্যাশবোর্ডে যান': 'Go to Student Dashboard',
  'আপনার ক্লাস, কোর্স ও আপডেট পরিচালনা করুন': 'Manage your classes, courses & updates',
  'আপনার অ্যাকাউন্ট ও যুক্ত প্রতিষ্ঠানসমূহ দেখুন': 'View your account & connected institutions',
  'বাংলাদেশের যাচাইকৃত শিক্ষা প্রতিষ্ঠানসমূহ খুঁজুন': 'Explore verified educational institutions across Bangladesh',

  // User Personal Profile Page
  'প্রদান করা হয়নি': 'Not provided',
  'বিভাগ / শহর': 'Division / City',
  'অ্যাকাউন্ট আইডি': 'Account ID',
  'এনআইডি / জন্ম নিবন্ধন': 'NID / Birth Certificate',
  'পরিচয় নথি': 'Identity Document',
  'সদস্য হওয়ার তারিখ': 'Member Since',
  '★ প্রতিষ্ঠিত': '★ Created',
  '✓ যুক্ত': '✓ Joined',
  'ভূমিকা': 'Role',
  'রেফারেন্স আইডি': 'Reference ID',
  'যুক্ত হওয়ার তারিখ': 'Joined On',
  '📄 অনুমোদন সনদপত্র:': '📄 Approval Certificate:',
  'ড্যাশবোর্ড খুলুন ↗': 'Open Dashboard ↗',
  'ব্যক্তিগত প্রোফাইল': 'Personal Profile',
  'যাচাইকৃত অ্যাকাউন্ট': 'Verified Account',
  'Education.bd-এর সদস্য': 'Education.bd Member',
  '✏️ প্রোফাইল সম্পাদনা': '✏️ Edit Profile',
  '+ প্রতিষ্ঠানে যুক্ত হোন': '+ Join Institution',
  'তৈরিকৃত প্রতিষ্ঠান': 'Created Institutions',
  'যুক্ত প্রতিষ্ঠান': 'Joined Institutions',
  'তৈরিকৃত': 'Created',
  'যুক্ত': 'Joined',
  'অ্যাকাউন্টের অবস্থা': 'Account Status',
  'ব্যক্তিগত তথ্য': 'Personal Information',
  'যাচাইকৃত ব্যক্তিগত ও যোগাযোগের বিবরণ': 'Verified personal & contact details',
  'যোগাযোগ ও অবস্থান': 'Contact & Location',
  'পরিচয় ও বিবরণ': 'Identity & Details',
  'অ্যাকাউন্ট ও নিরাপত্তা পরিচালনা →': 'Manage Account & Security →',
  'আমার প্রতিষ্ঠানসমূহ': 'My Institutions',
  'আপনার তৈরিকৃত বা যুক্ত সকল শিক্ষা প্রতিষ্ঠান': 'All educational institutions you created or joined',
  'এখনো কোনো প্রতিষ্ঠান যুক্ত নেই': 'No Institutions Connected Yet',
  'নতুন প্রতিষ্ঠান তৈরি করুন অথবা বিদ্যমান প্রতিষ্ঠানে সদস্য হিসেবে যুক্ত হোন।': 'Create a new institution or join an existing institution as a member.',
  'নতুন প্রতিষ্ঠান খুঁজুন ও যুক্ত হোন': 'Discover & Join New Institutions',
  'যাচাইকৃত প্রতিষ্ঠানে সদস্যপদের আবেদন করুন অথবা নতুন ক্যাম্পাস চালু করুন': 'Request membership at verified institutions or launch a new campus',
  'প্রতিষ্ঠান খুঁজুন...': 'Search institutions...',
  'Education.bd-এ নতুন প্রতিষ্ঠান নিবন্ধন করুন': 'Register a New Institution on Education.bd',
  'কয়েক মিনিটেই আপনার স্কুল, কলেজ, বিশ্ববিদ্যালয়, পলিটেকনিক বা কিন্ডারগার্টেন সেটআপ করুন।': 'Set up your school, college, university, polytechnic or kindergarten in minutes.',
  '+ যুক্ত হোন': '+ Join',
  'কোনো প্রতিষ্ঠান পাওয়া যায়নি।': 'No institutions found.',

  // Onboarding & System Notifications (Bangla-authored toasts)
  'সংরক্ষিত খসড়া মুছে ফেলা হয়েছে।': 'Saved draft cleared.',
  'আপনার নিবন্ধন খসড়া সংরক্ষিত হয়েছে। যেকোনো সময় আবার এখান থেকে শুরু করতে পারবেন।': 'Your registration draft has been saved. You can resume anytime.',
  'অনুগ্রহ করে একটি বৈধ ছবি ফাইল নির্বাচন করুন।': 'Please select a valid image file.',
  'কভার ছবি আপলোড হয়েছে।': 'Cover photo uploaded.',
  'অনুগ্রহ করে একটি বৈধ ছবি ফাইল নির্বাচন করুন (PNG, JPG, WebP)।': 'Please select a valid image file (PNG, JPG, WebP).',
  'অনুগ্রহ করে একটি বৈধ ছবি ফাইল নির্বাচন করুন (PNG, JPG, WebP, SVG)।': 'Please select a valid image file (PNG, JPG, WebP, SVG).',
  'ছবির আকার সর্বোচ্চ ৩ মেগাবাইট হতে পারবে।': 'Image size must be 3MB or smaller.',
  'প্রতিষ্ঠানের লোগো আপলোড হয়েছে।': 'Institution logo uploaded.',
  'প্রোফাইল ছবি আপলোড হয়েছে।': 'Profile photo uploaded.',
  'প্রতিষ্ঠানের ছবি সফলভাবে আপলোড হয়েছে!': 'Institution image uploaded successfully!',
  'প্রথমে নতুন অনুষদ গ্রুপের নাম লিখুন।': 'Please enter a new faculty group name first.',
  'প্রথমে নতুন বিভাগের নাম লিখুন।': 'Please enter a new department name first.',
  'প্রথমে নতুন গ্রুপের নাম লিখুন।': 'Please enter a new group name first.',
  'প্রথমে নতুন টেকনোলজির নাম লিখুন।': 'Please enter a new technology name first.',
  'প্রথমে নতুন শাখা বা ট্র্যাকের নাম লিখুন।': 'Please enter a new track or branch name first.',
  'প্রথমে নতুন সুবিধার নাম লিখুন।': 'Please enter a new facility name first.',
  'ফাইল ফরম্যাট সমর্থিত নয়। অনুগ্রহ করে PDF, JPG, PNG বা WebP ফাইল আপলোড করুন।': 'Unsupported file format. Please upload PDF, JPG, PNG or WebP.',
  'ফাইলের আকার ৫ মেগাবাইটের বেশি। অনুগ্রহ করে ছোট ফাইল নির্বাচন করুন।': 'File exceeds 5MB. Please select a smaller file.',
  'প্রথমে প্রতিষ্ঠানের নাম লিখুন।': 'Please enter the institution name first.',
  'অনুগ্রহ করে আপনার নাম লিখুন': 'Please enter your name',
  'প্রথমে নতুন অনুষদ, বিভাগ বা শাখার নাম লিখুন': 'Please enter a new faculty, department or branch name first',
  'ধাপ ১ (মৌলিক তথ্য)-এ প্রতিষ্ঠানের নাম লেখা বাধ্যতামূলক।': 'Institution name in Step 1 (Basic Info) is required.',
  'জমা দেওয়ার আগে মালিকের পূর্ণ নাম লিখুন।': 'Please enter the owner\'s full name before submitting.',
  'মালিকের কমপক্ষে মোবাইল নম্বর অথবা ইমেইল ঠিকানা দিন।': 'Please provide at least the owner\'s mobile number or email.',
  'জমা দেওয়ার আগে মালিকের জাতীয় পরিচয়পত্র (NID) নম্বর লিখুন।': 'Please enter the owner\'s NID number before submitting.',
  'নিবন্ধন জমা দিতে তথ্যের সত্যতা ঘোষণা চেকবক্সে টিক দিন।': 'Please check the declaration box to submit registration.',
  'প্রতিষ্ঠানটি অপেক্ষমাণ / অযাচাইকৃত হিসেবে অ্যাডমিন যাচাইয়ের জন্য জমা দেওয়া হয়েছে!': 'Institution submitted as Pending / Unverified for admin verification!',
  'আপনার প্রোফাইল সফলভাবে তৈরি হয়েছে!': 'Your profile has been created successfully!',
  'ডেমো রিসেট': 'Demo reset'
};

// Build automatic reverse map from existing English -> Bangla UI dictionaries
const BN_TO_EN_REVERSE = (() => {
  const rev = Object.create(null);
  const sources = [
    BN_UI_EXACT,
    BN_TYPE_MAP,
    BN_STATUS_MAP,
    BN_ROLE_MAP,
    BN_MODE_MAP,
    BN_LOC_MAP,
    BN_ADMIN_MODULE_MAP,
    BN_STUDENT_MODULE_MAP,
    BN_TEACHER_MODULE_MAP,
    BN_SIDEBAR_GROUP_MAP,
    BN_DAY_MAP,
    BN_NOTICE_CAT_MAP,
    BN_DEGREE_MAP,
    BN_SYS_MAP
  ];
  for (let s = 0; s < sources.length; s++) {
    const obj = sources[s];
    for (const enKey in obj) {
      if (!Object.prototype.hasOwnProperty.call(obj, enKey)) continue;
      const bnVal = obj[enKey];
      if (bnVal && !Object.prototype.hasOwnProperty.call(rev, bnVal)) {
        rev[bnVal] = enKey;
      }
    }
  }
  return rev;
})();

function lookupBnToEnExact(str) {
  if (Object.prototype.hasOwnProperty.call(BN_TO_EN_EXACT, str)) return BN_TO_EN_EXACT[str];
  if (Object.prototype.hasOwnProperty.call(BN_TO_EN_REVERSE, str)) return BN_TO_EN_REVERSE[str];
  return null;
}

function translateBnToken(tok) {
  const t = String(tok || '').trim();
  const exact = lookupBnToEnExact(t);
  return exact || toEnDigits(t);
}

const BN_TO_EN_PATTERNS = [
  // Notice / Profile / Card dynamic counters
  [/^([০-৯0-9]+)টি তালিকাভুক্ত$/, (_, n) => `${toEnDigits(n)} listed`],
  [/^(.+) দেখুন →$/, (_, a) => `Explore ${translateBnToken(a)} →`],
  [/^(.+) কোর্স$/, (_, m) => `${translateBnToken(m)} Courses`],
  [/^শেষ তারিখ:$/, () => 'Deadline:'],
  [/^📍 (.+) · স্থাপিত ([০-৯0-9]+)$/, (_, loc, yr) => `📍 ${translateBnToken(loc)} · Est. ${toEnDigits(yr)}`],
  [/^📍 (.+)$/, (_, loc) => `📍 ${translateBnToken(loc)}`],
  [/^🎓 ([০-৯0-9,]+) শিক্ষার্থী$/, (_, n) => `🎓 ${toEnDigits(n)} students`],
  [/^👩‍🏫 ([০-৯0-9,]+) শিক্ষক$/, (_, n) => `👩‍🏫 ${toEnDigits(n)} teachers`],
  [/^👥 ([০-৯0-9,]+) জন ভর্তি$/, (_, n) => `👥 ${toEnDigits(n)} enrolled`],
  [/^([০-৯0-9,]+) জন ভর্তি$/, (_, n) => `${toEnDigits(n)} enrolled`],
  [/^🏛️ EIIN\/কোড:\s*(.+)$/, (_, c) => `🏛️ EIIN/Code: ${toEnDigits(c)}`],
  [/^📅 স্থাপিত:\s*([০-৯0-9]+)$/, (_, y) => `📅 Est: ${toEnDigits(y)}`],
  [/^স্থাপিত:\s*([০-৯0-9]+)$/, (_, y) => `Est: ${toEnDigits(y)}`],
  [/^★ ([০-৯0-9.]+) \(([০-৯0-9]+)টি রিভিউ\)$/, (_, r, n) => `★ ${toEnDigits(r)} (${toEnDigits(n)} reviews)`],
  [/^📢 নোটিশ বোর্ড \(([০-৯0-9]+)\)$/, (_, n) => `📢 Notice Board (${toEnDigits(n)})`],
  [/^📰 সংবাদ ও ইভেন্ট \(([০-৯0-9]+)\)$/, (_, n) => `📰 News & Events (${toEnDigits(n)})`],
  [/^🎟️ ভর্তি তথ্য \(([০-৯0-9]+)\)$/, (_, n) => `🎟️ Admissions (${toEnDigits(n)})`],
  [/^💻 কোর্সসমূহ \(([০-৯0-9]+)\)$/, (_, n) => `💻 Courses (${toEnDigits(n)})`],
  [/^👩‍🏫 শিক্ষক ও প্রশিক্ষক \(([০-৯0-9]+)\)$/, (_, n) => `👩‍🏫 Teachers (${toEnDigits(n)})`],
  [/^★ রিভিউ ও রেটিং \(([০-৯0-9]+)\)$/, (_, n) => `★ Reviews (${toEnDigits(n)})`],
  [/^(.+) \(([০-৯0-9]+)\)$/, (_, lbl, n) => {
    const tr = lookupBnToEnExact(lbl.trim());
    return tr ? `${tr} (${toEnDigits(n)})` : `${toEnDigits(lbl)} (${toEnDigits(n)})`;
  }],
  [/^📚 (.+) থেকে (.+)$/, (_, a, b) => `📚 ${translateBnToken(a)} to ${translateBnToken(b)}`],
  [/^(.+) থেকে (.+) · সেশন (.+)$/, (_, a, b, s) => `${translateBnToken(a)} to ${translateBnToken(b)} · Session ${translateBnToken(s.split(' ')[0])} ${toEnDigits(s.split(' ').slice(1).join(' '))}`.trim()],
  [/^📅 শিক্ষাবর্ষ শুরু:\s*(.+)$/, (_, s) => {
    const parts = s.trim().split(/\s+/);
    return `📅 Session starts: ${parts.map(translateBnToken).join(' ')}`;
  }],

  // Admin / Verification / CRUD dynamic patterns
  [/^🛡️ ([০-৯0-9]+)টি প্রতিষ্ঠান নিবন্ধন যাচাইয়ের অপেক্ষায় রয়েছে$/, (_, n) => `🛡️ ${toEnDigits(n)} institution registration(s) awaiting verification`],
  [/^এনআইডি:\s*(.+)$/, (_, v) => `NID: ${toEnDigits(v)}`],
  [/^([০-৯0-9]+)টি নথি$/, (_, n) => `${toEnDigits(n)} document(s)`],
  [/^সুযোগ-সুবিধা \(([০-৯0-9]+)\):$/, (_, n) => `Facilities (${toEnDigits(n)}):`],
  [/^২\. আপলোডকৃত সনদপত্রসমূহ \(([০-৯0-9]+)\)$/, (_, n) => `2. Uploaded Certificates (${toEnDigits(n)})`],
  [/^যাচাইকৃত \/ অনুমোদিত — (.+)$/, (_, inst) => `Verified / Approved — ${inst}`],
  [/^যাচাইকরণ হালনাগাদ — (.+)$/, (_, inst) => `Verification Update — ${inst}`],
  [/^(.+) এখন যাচাইকৃত \/ অনুমোদিত!$/, (_, inst) => `${inst} is now Verified / Approved!`],
  [/^(.+) অপেক্ষমাণ \/ অযাচাইকৃত অবস্থায় রাখা হয়েছে।$/, (_, inst) => `${inst} has been set to Pending / Unverified.`],
  [/^আপনার সনদপত্রগুলো যাচাই সম্পন্ন হয়েছে এবং (.+) এখন যাচাইকৃত \/ অনুমোদিত। এখন অ্যাডমিন ড্যাশবোর্ড থেকে ভর্তি ও ফি পরিচালনা করতে পারবেন।$/, (_, inst) => `Your certificates have been verified and ${inst} is now Verified / Approved. You can now manage admissions and fees from the Admin Dashboard.`],
  [/^(.+) পুনরায় অপেক্ষমাণ \/ অযাচাইকৃত অবস্থায় স্থানান্তর করা হয়েছে।$/, (_, inst) => `${inst} has been moved back to Pending / Unverified status.`],
  [/^(.+) সম্পাদনা করুন$/, (_, t) => `Edit ${translateBnToken(t)}`],
  [/^(.+) যুক্ত করুন$/, (_, t) => `Add ${translateBnToken(t)}`],
  [/^(.+) সংরক্ষণ করুন$/, (_, t) => `Save ${translateBnToken(t)}`],
  [/^ইন্টারেক্টিভ শিক্ষা ব্যবস্থাপনা · (.+)$/, (_, rest) => `Interactive Education Management · ${toEnDigits(rest)}`],
  [/^সার্কুলার ডাউনলোড হচ্ছে:\s*(.+)$/, (_, f) => `Downloading circular: ${f}`],
  [/^শিক্ষার্থী পোর্টাল \/ (.+) \/ (.+)$/, (_, inst, mod) => `Student Portal / ${inst} / ${translateBnToken(mod)}`],
  [/^শিক্ষক পোর্টাল \/ (.+) \/ (.+)$/, (_, inst, mod) => `Teacher Portal / ${inst} / ${translateBnToken(mod)}`],

  // Onboarding dynamic strings & counts
  [/^নতুন (.+)$/, (_, t) => `New ${translateBnToken(t)}`],
  [/^(.+) নিবন্ধন$/, (_, t) => `${translateBnToken(t)} Registration`],
  [/^৫টির মধ্যে ([০-৯0-9]+)টি ধাপ পূরণ হয়েছে$/, (_, n) => `${toEnDigits(n)} of 5 steps completed`],
  [/^ধাপ ([০-৯0-9]+) \/ ([০-৯0-9]+) · (.+) একাডেমিক তথ্য$/, (_, a, b, t) => `Step ${toEnDigits(a)} / ${toEnDigits(b)} · ${translateBnToken(t)} Academic Info`],
  [/^ধাপ ([০-৯0-9]+) \/ ([০-৯0-9]+) · (.+) একাডেমিক কাঠামো$/, (_, a, b, t) => `Step ${toEnDigits(a)} / ${toEnDigits(b)} · ${translateBnToken(t)} Academic Structure`],
  [/^ধাপ ([০-৯0-9]+) \/ ([০-৯0-9]+) · (.+)$/, (_, a, b, rest) => `Step ${toEnDigits(a)} / ${toEnDigits(b)} · ${translateBnToken(rest)}`],
  [/^পরবর্তী:\s*(.+) →$/, (_, t) => `Next: ${translateBnToken(t)} →`],
  [/^আপনার (.+)-এ চালুকৃত শ্রেণি পরিসর এবং শিক্ষাবর্ষ শুরুর প্রাথমিক তথ্য নির্ধারণ করুন।$/, (_, t) => `Set the class range and academic session start details for your ${translateBnToken(t)}.`],
  [/^মোট ([০-৯0-9]+)টি শ্রেণি$/, (_, n) => `${toEnDigits(n)} classes total`],
  [/^([০-৯0-9]+)টি নির্বাচিত$/, (_, n) => `${toEnDigits(n)} selected`],
  [/^([০-৯0-9]+)টি সংযুক্ত$/, (_, n) => `${toEnDigits(n)} attached`],
  [/^([০-৯0-9]+)টি বিভাগ কনফিগার করা হয়েছে$/, (_, n) => `${toEnDigits(n)} department(s) configured`],
  [/^([০-৯0-9]+)টি কনফিগার করা হয়েছে$/, (_, n) => `${toEnDigits(n)} configured`],
  [/^([০-৯0-9]+)টির মধ্যে ([০-৯0-9]+)টি বিভাগ নির্বাচিত$/, (_, total, sel) => `${toEnDigits(sel)} of ${toEnDigits(total)} departments selected`],
  [/^([০-৯0-9]+)টির মধ্যে ([০-৯0-9]+)টি নির্বাচিত$/, (_, total, sel) => `${toEnDigits(sel)} of ${toEnDigits(total)} selected`],
  [/^([০-৯0-9]+)টি অনুষদ গ্রুপ, ([০-৯0-9]+)টি বিভাগ$/, (_, f, d) => `${toEnDigits(f)} faculty group(s), ${toEnDigits(d)} department(s)`],
  [/^([০-৯0-9]+)টি গ্রুপ, ([০-৯0-9]+)টি শাখা$/, (_, g, t) => `${toEnDigits(g)} group(s), ${toEnDigits(t)} track(s)`],
  [/^([০-৯0-9]+)টি গ্রুপ, ([০-৯0-9]+)টি টেকনোলজি$/, (_, g, t) => `${toEnDigits(g)} group(s), ${toEnDigits(t)} technology(ies)`],
  [/^([০-৯0-9]+)টি বিভাগ$/, (_, n) => `${toEnDigits(n)} depts`],
  [/^([০-৯0-9]+)টি অনুষদ$/, (_, n) => `${toEnDigits(n)} faculties`],
  [/^([০-৯0-9]+)টি শাখা$/, (_, n) => `${toEnDigits(n)} tracks`],
  [/^([০-৯0-9]+)টি গ্রুপ$/, (_, n) => `${toEnDigits(n)} groups`],
  [/^([০-৯0-9]+)টি টেক\.$/, (_, n) => `${toEnDigits(n)} tech`],
  [/^([০-৯0-9]+)টি সনদ$/, (_, n) => `${toEnDigits(n)} cert(s)`],
  [/^([০-৯0-9]+)টি$/, (_, n) => `${toEnDigits(n)}`],
  [/^সনদপত্র #([০-৯0-9]+)$/, (_, n) => `Certificate #${toEnDigits(n)}`],
  [/^(.+)-এর অধীনে নতুন বিভাগ যোগ করুন\.\.\.$/, (_, f) => `Add a new department under ${translateBnToken(f)}...`],
  [/^(.+)-এর অধীনে নতুন টেকনোলজি যোগ করুন\.\.\.$/, (_, g) => `Add a new technology under ${translateBnToken(g)}...`],
  [/^(.+)-এর অধীনে নতুন শাখা যোগ করুন\.\.\.$/, (_, g) => `Add a new track under ${translateBnToken(g)}...`],
  [/^যেমন:\s*([০-৯0-9]+) সেমিস্টার \(ঐচ্ছিক\)$/, (_, n) => `e.g. ${toEnDigits(n)} semesters (Optional)`],
  [/^যেমন:\s*([০-৯0-9]+) বছর \(ঐচ্ছিক\)$/, (_, n) => `e.g. ${toEnDigits(n)} years (Optional)`],
  [/^যেমন:\s*([০-৯0-9]+) সেমিস্টার$/, (_, n) => `e.g. ${toEnDigits(n)} semesters`],
  [/^যেমন:\s*([০-৯0-9]+) বছর$/, (_, n) => `e.g. ${toEnDigits(n)} years`],
  [/^(.+) · অ্যাডমিন যাচাইয়ের জন্য প্রস্তুত$/, (_, s) => `${translateBnToken(s)} · Ready for admin review`],
  [/^(.+) · যাচাইয়ের জন্য প্রস্তুত$/, (_, s) => `${translateBnToken(s)} · Ready for verification`],
  [/^"(.+)" নতুন অনুষদ গ্রুপ হিসেবে যোগ ও নির্বাচন করা হয়েছে।$/, (_, v) => `"${v}" added and selected as a new faculty group.`],
  [/^"(.+)"-এর অধীনে "(.+)" বিভাগ যোগ করা হয়েছে।$/, (_, f, v) => `Added "${v}" department under "${translateBnToken(f)}".`],
  [/^"(.+)"-এর অধীনে "(.+)" যোগ করা হয়েছে।$/, (_, g, v) => `Added "${v}" under "${translateBnToken(g)}".`],
  [/^"(.+)" শিক্ষাক্রম হিসেবে যোগ করা হয়েছে।$/, (_, v) => `Added "${v}" to curriculums.`],
  [/^"(.+)" যোগ ও নির্বাচন করা হয়েছে।$/, (_, v) => `Added and selected "${v}".`],
  [/^"(.+)" নতুন ক্যাম্পাস সুবিধা হিসেবে যোগ করা হয়েছে।$/, (_, v) => `Added "${v}" as a new campus facility.`],
  [/^"(.+)" সফলভাবে আপলোড হয়েছে।$/, (_, f) => `"${f}" uploaded successfully.`],
  [/^"(.+)" সফলভাবে যুক্ত করা হয়েছে$/, (_, v) => `"${v}" added successfully`],
  [/^এনআইডি নথি "(.+)" সংযুক্ত হয়েছে।$/, (_, f) => `NID document "${f}" attached.`],
  [/^Education\.bd-এ স্বাগতম,\s*(.+)!$/, (_, n) => `Welcome to Education.bd, ${n}!`],
  [/^✓ (.+) পরিচয়$/, (_, s) => `✓ ${translateBnToken(s)} Identity`],
  [/^✓ (.+)$/, (_, s) => `✓ ${translateBnToken(s)}`],
  [/^সব \(([০-৯0-9]+)\)$/, (_, n) => `All (${toEnDigits(n)})`],
  [/^তৈরিকৃত \(([০-৯0-9]+)\)$/, (_, n) => `Created (${toEnDigits(n)})`],
  [/^যুক্ত \(([০-৯0-9]+)\)$/, (_, n) => `Joined (${toEnDigits(n)})`],
  [/^(.+) একাডেমিক সিস্টেম$/, (_, rest) => `${rest.split(/\s+/).map(translateBnToken).join(' ')} Academic System`],
  [/^ভাষা বাংলায় পরিবর্তন করা হয়েছে$/, () => 'Language switched to Bangla']
];

function localizeTextToEnglish(raw) {
  if (typeof raw !== 'string' || !raw || !BN_CHAR_RE.test(raw)) return raw;
  const m = raw.match(/^(\s*)([\s\S]*?)(\s*)$/);
  if (!m) return raw;
  const [, lead, core, trail] = m;
  if (!core) return raw;

  const norm = core.replace(/[\s\u00a0]+/g, ' ').trim();

  // 1. Direct exact lookup (hand-crafted dictionary + auto-reversed maps)
  const exact = lookupBnToEnExact(core) || (norm !== core ? lookupBnToEnExact(norm) : null);
  if (exact !== null) return lead + exact + trail;

  // 2. Trailing required asterisk ("লেবেল *") or colon ("লেবেল:")
  if (core.endsWith(' *')) {
    const base = core.slice(0, -2);
    const tr = lookupBnToEnExact(base);
    if (tr !== null) return lead + tr + ' *' + trail;
  }
  if (core.endsWith(':')) {
    const base = core.slice(0, -1);
    const tr = lookupBnToEnExact(base);
    if (tr !== null) return lead + tr + ':' + trail;
  }

  // 3. Dynamic regex patterns
  for (let i = 0; i < BN_TO_EN_PATTERNS.length; i++) {
    const [re, fn] = BN_TO_EN_PATTERNS[i];
    if (re.test(core)) {
      return lead + core.replace(re, fn) + trail;
    }
    if (norm !== core && re.test(norm)) {
      return lead + norm.replace(re, fn) + trail;
    }
  }

  // 4. Compound separator (" · ") fallback
  if (core.includes(' · ')) {
    const parts = core.split(' · ');
    const mapped = parts.map(p => localizeTextToEnglish(p));
    if (mapped.some((p, i) => p !== parts[i])) {
      return lead + toEnDigits(mapped.join(' · ')) + trail;
    }
  }

  // 5. Pure Bengali digits + punctuation/symbols (e.g. "০১", "৮+", "৯৪%", "১,২৪৮", "↑ ৮.২%")
  if (/[০-৯]/.test(core)) {
    return lead + toEnDigits(core) + trail;
  }

  return raw;
}

function localizeTextForCurrentLang(raw) {
  return isEn() ? localizeTextToEnglish(raw) : localizeTextToBangla(raw);
}

const __i18nTextCache = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
const __i18nAttrCache = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
let __i18nOrigDocTitle = '';
let __i18nAppliedDocTitle = '';
let __bnLocalizing = false;

function localizeDocumentTitle() {
  if (typeof document === 'undefined' || !document.title) return;
  if (!__i18nOrigDocTitle || document.title !== __i18nAppliedDocTitle) {
    __i18nOrigDocTitle = document.title;
  }
  const nextTitle = localizeTextForCurrentLang(__i18nOrigDocTitle);
  __i18nAppliedDocTitle = nextTitle;
  if (document.title !== nextTitle) {
    document.title = nextTitle;
  }
}

function localizeDomForCurrentLanguage(root) {
  const target = root || (typeof document !== 'undefined' ? document.body : null);
  if (!target || __bnLocalizing) return;
  __bnLocalizing = true;
  try {
    const skipTags = { SCRIPT: 1, STYLE: 1, CODE: 1, PRE: 1, SVG: 1, NOSCRIPT: 1 };
    const attrsToTranslate = ['placeholder', 'title', 'aria-label', 'alt'];

    const processTextNode = (node) => {
      const cur = node.nodeValue;
      if (!cur) return;
      let source = cur;
      if (__i18nTextCache) {
        const entry = __i18nTextCache.get(node);
        if (entry && cur === entry.applied) {
          source = entry.source;
        }
      }
      const next = isEn()
        ? (BN_CHAR_RE.test(source) ? localizeTextToEnglish(source) : source)
        : (/[A-Za-z]/.test(source) ? localizeTextToBangla(source) : source);
      if (__i18nTextCache && (next !== source || __i18nTextCache.has(node))) {
        __i18nTextCache.set(node, { source, applied: next });
      }
      if (next !== cur) {
        node.nodeValue = next;
      }
    };

    const processAttrs = (el) => {
      if (!el.getAttribute) return;
      let attrMap = __i18nAttrCache ? __i18nAttrCache.get(el) : null;
      for (let i = 0; i < attrsToTranslate.length; i++) {
        const attr = attrsToTranslate[i];
        const cur = el.getAttribute(attr);
        if (!cur) continue;
        let source = cur;
        if (attrMap && attrMap[attr] && cur === attrMap[attr].applied) {
          source = attrMap[attr].source;
        }
        const next = isEn()
          ? (BN_CHAR_RE.test(source) ? localizeTextToEnglish(source) : source)
          : (/[A-Za-z]/.test(source) ? localizeTextToBangla(source) : source);
        if (__i18nAttrCache && (next !== source || (attrMap && attrMap[attr]))) {
          if (!attrMap) {
            attrMap = {};
            __i18nAttrCache.set(el, attrMap);
          }
          attrMap[attr] = { source, applied: next };
        }
        if (next !== cur) {
          el.setAttribute(attr, next);
        }
      }
    };

    const walk = (node) => {
      if (!node) return;
      if (node.nodeType === 3) {
        processTextNode(node);
        return;
      }
      if (node.nodeType !== 1) return;
      if (
        skipTags[node.tagName] ||
        node.getAttribute?.('data-no-bn') === '1' ||
        node.getAttribute?.('data-no-translate') === '1'
      ) return;

      processAttrs(node);

      const children = node.childNodes;
      if (children && children.length) {
        for (let i = 0; i < children.length; i++) {
          walk(children[i]);
        }
      }
    };
    walk(target);
  } finally {
    __bnLocalizing = false;
  }
}

function localizeDomToBangla(root) {
  localizeDomForCurrentLanguage(root);
}

function rerenderDynamicViewsForLanguage() {
  try {
    if (typeof renderTopHeaderAuthAndContextBar === 'function') renderTopHeaderAuthAndContextBar();
    if (typeof renderSide === 'function') renderSide();
    if (typeof renderHomepageDiscovery === 'function') renderHomepageDiscovery();
    if (typeof renderFeatures === 'function') renderFeatures();
    if (typeof renderPortals === 'function') renderPortals();
    if (page === 'directory' && typeof renderDirectory === 'function') renderDirectory();
    if (page === 'courses' && typeof renderCourseCatalog === 'function') renderCourseCatalog();
    if (page === 'profile' && typeof renderPublicProfile === 'function') renderPublicProfile(currentProfileId);
    if (page === 'account' && typeof renderPersonalAccountDashboard === 'function') renderPersonalAccountDashboard();
    if (page === 'student' && typeof renderStudentDashboard === 'function') renderStudentDashboard();
    if (page === 'teacher' && typeof renderTeacherDashboard === 'function') renderTeacherDashboard();
    if (page === 'demo' && typeof renderDemo === 'function') renderDemo();
    if (page === 'auth' && typeof renderAuth === 'function') renderAuth();
    if (page === 'inst-setup' && typeof renderInstitutionSetupPage === 'function') renderInstitutionSetupPage();
    if (page === 'user-profile' && typeof renderUserPersonalProfilePage === 'function') renderUserPersonalProfilePage();
  } catch (e) { }
}

function setSiteLanguage(nextLang, opts) {
  siteLang = nextLang === 'en' ? 'en' : 'bn';
  try {
    if (typeof localStorage !== 'undefined') localStorage.setItem(SITE_LANG_KEY, siteLang);
  } catch (e) { }
  syncLangToggleButtons();
  if (!opts || opts.rerender !== false) {
    rerenderDynamicViewsForLanguage();
  }
  localizeDocumentTitle();
  localizeDomForCurrentLanguage(document.body);
  if (!opts || opts.silent !== true) {
    notify(siteLang === 'en' ? 'Switched to English' : 'ভাষা বাংলায় পরিবর্তন করা হয়েছে');
  }
}

function toggleSiteLanguage() {
  setSiteLanguage(isEn() ? 'bn' : 'en');
}

function initBanglaAutoLocalizer() {
  if (typeof document === 'undefined' || !document.body) return;
  syncLangToggleButtons();
  localizeDocumentTitle();
  localizeDomForCurrentLanguage(document.body);
  if (typeof MutationObserver !== 'undefined' && !window.__bnObserverInstalled) {
    window.__bnObserverInstalled = true;
    const obs = new MutationObserver((mutations) => {
      if (__bnLocalizing) return;
      for (let i = 0; i < mutations.length; i++) {
        const m = mutations[i];
        if (m.type === 'childList' && m.addedNodes && m.addedNodes.length) {
          for (let j = 0; j < m.addedNodes.length; j++) {
            localizeDomForCurrentLanguage(m.addedNodes[j]);
          }
        } else if (m.type === 'characterData' && m.target) {
          localizeDomForCurrentLanguage(m.target);
        }
      }
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
}

const menu = [
  ['📊', 'Overview'],
  ['🎟️', 'Admissions'],
  ['🎓', 'Students'],
  ['👪', 'Parents'],
  ['👩‍🏫', 'Staff'],
  ['📚', 'Classes & Subjects'],
  ['🗓️', 'Attendance'],
  ['💳', 'Fee Payment'],
  ['🧪', 'Examinations'],
  ['📅', 'Academic Calendar'],
  ['📝', 'Homework & LMS'],
  ['📈', 'Reports'],
  ['💼', 'Finance'],
  ['🛡️', 'Verification Queue'],
  ['🏫', 'Institute Settings']
];

const INITIAL_INSTITUTIONS = [
  {
    id: 'INST-101',
    name: 'Green Valley Academy',
    type: 'School',
    location: 'Dhaka',
    address: 'House 14, Road 9, Dhanmondi, Dhaka 1209',
    eiin: '108241',
    established: 2004,
    verified: true,
    rating: 4.9,
    studentsCount: 1248,
    teachersCount: 54,
    admissionStatus: 'Admissions Open',
    session: '2026–2027',
    board: 'Dhaka Education Board',
    phone: '+880 1711-001122',
    email: 'admissions@greenvalley.edu.bd',
    website: 'greenvalley.edu.bd',
    tagline: 'Excellence in NCTB & English Version secondary education.',
    about: 'Green Valley Academy is a premier co-educational school in Dhanmondi offering Playgroup to Grade 10 under the National Curriculum (Bangla & English Version) with modern science labs, smart classrooms, and holistic co-curricular clubs.',
    facilities: ['Smart Classrooms', 'Science & ICT Labs', 'Library & Reading Hall', 'School Transport', 'Safe Campus CCTV', 'Sports Ground'],
    programs: [
      { name: 'Primary Wing (Grade 1 – Grade 5)', seats: 60, fee: '৳ 3,500 / month', deadline: '2026-12-20', eligibility: 'Age 6+ and placement assessment' },
      { name: 'Junior Secondary (Grade 6 – Grade 8)', seats: 45, fee: '৳ 4,200 / month', deadline: '2026-12-25', eligibility: 'Previous academic transcript & interview' },
      { name: 'SSC Program (Grade 9 – Grade 10)', seats: 35, fee: '৳ 4,800 / month', deadline: '2026-12-30', eligibility: 'JSC/Grade 8 pass with GPA 4.00+' }
    ],
    teachers: [
      { name: 'Farhana Ahmed', role: 'Senior Mathematics Teacher', dept: 'Mathematics', qualification: 'M.Sc. in Mathematics (DU), B.Ed.', exp: '11 years', bio: 'National Olympiad mentor specializing in secondary geometry and algebra.' },
      { name: 'ashraful Alam', role: 'Head of Science', dept: 'Physics & Chemistry', qualification: 'M.Sc. in Physics (JU)', exp: '14 years', bio: 'Leads practical laboratory curriculum and annual science fair initiatives.' },
      { name: 'Sabrina Chowdhury', role: 'English Literature Coordinator', dept: 'English', qualification: 'M.A. in English (DU)', exp: '8 years', bio: 'Focuses on communicative English, debate coaching and writing skills.' }
    ],
    reviews: [
      { author: 'Khaled Rahman', role: 'Parent (Grade 8)', rating: 5, date: '2026-11-10', comment: 'Attendance notifications, exam result cards, and teacher communication are extraordinarily well organized.' },
      { author: 'Nusrat Jahan', role: 'Student (Grade 7)', rating: 5, date: '2026-10-28', comment: 'Our science labs and digital homework diary make learning super enjoyable.' }
    ]
  },
  {
    id: 'INST-102',
    name: 'Dhaka Imperial College',
    type: 'College',
    location: 'Dhaka',
    address: 'Uttara Sector 7, Dhaka 1230',
    eiin: '108592',
    established: 1998,
    verified: true,
    rating: 4.8,
    studentsCount: 2150,
    teachersCount: 82,
    admissionStatus: 'Admissions Open',
    session: '2026–2027',
    board: 'Dhaka Education Board',
    phone: '+880 1712-334455',
    email: 'info@dhakaimperial.edu.bd',
    website: 'dhakaimperial.edu.bd',
    tagline: 'Leading Higher Secondary (HSC) college in Science, Business & Humanities.',
    about: 'Dhaka Imperial College prepares Grade 11 and Grade 12 learners for HSC board examinations and competitive university entrance tests with dedicated faculty mentorship and structured weekly assessments.',
    facilities: ['Physics, Chemistry & Biology Labs', 'Digital Auditorium', 'Central Library', 'Medical Corner', 'Debate & Cultural Club'],
    programs: [
      { name: 'HSC Science Group (Bangla & English Version)', seats: 350, fee: '৳ 5,500 / month', deadline: '2026-12-15', eligibility: 'SSC GPA 5.00 in Science group' },
      { name: 'HSC Business Studies Group', seats: 220, fee: '৳ 4,600 / month', deadline: '2026-12-18', eligibility: 'SSC GPA 4.25+ in any group' },
      { name: 'HSC Humanities Group', seats: 150, fee: '৳ 4,200 / month', deadline: '2026-12-18', eligibility: 'SSC GPA 3.75+ in any group' }
    ],
    teachers: [
      { name: 'Prof. Mahmudul Hasan', role: 'Associate Professor of Chemistry', dept: 'Science', qualification: 'M.Sc. in Organic Chemistry (BUET/DU)', exp: '16 years', bio: 'Author of HSC chemistry guides and medical/engineering admission mentor.' },
      { name: 'Sharmin Sultana', role: 'Senior Lecturer in Accounting', dept: 'Business Studies', qualification: 'MBA in Accounting & Information Systems (DU)', exp: '10 years', bio: 'Specializes in financial accounting and business entrepreneurship.' },
      { name: 'Tanviruzzaman Khan', role: 'Lecturer in ICT', dept: 'Information Technology', qualification: 'B.Sc. in CSE (RUET)', exp: '7 years', bio: 'Teaches C programming, HTML, database systems and digital logic design.' }
    ],
    reviews: [
      { author: 'Samiul Haque', role: 'HSC Science Student', rating: 5, date: '2026-11-05', comment: 'Weekly model tests and lab classes helped me build strong confidence for HSC and BUET prep.' }
    ]
  },
  {
    id: 'INST-103',
    name: 'Al-Noor Model Kamil Madrasah',
    type: 'Madrasah',
    location: 'Chattogram',
    address: 'Nasirabad Housing Society, Chattogram 4000',
    eiin: '104318',
    established: 1995,
    verified: true,
    rating: 4.9,
    studentsCount: 1420,
    teachersCount: 48,
    admissionStatus: 'Admissions Open',
    session: '2026–2027',
    board: 'Bangladesh Madrasah Education Board',
    phone: '+880 1819-556677',
    email: 'office@alnoormadrasah.edu.bd',
    website: 'alnoormadrasah.edu.bd',
    tagline: 'Harmonizing authentic Islamic scholarship with modern science and ICT.',
    about: 'Al-Noor Model Kamil Madrasah offers Hifzul Quran, Ibtidaiyah, Dakhil (Science & General), Alim, Fazil and Kamil programs combining Arabic & Quranic mastery with English, Mathematics and Computer Science.',
    facilities: ['Hifz & Tajweed Hall', 'Islamic Research Library', 'Computer & Science Lab', 'Residential Hostel', 'Prayer Complex'],
    programs: [
      { name: 'Ibtidaiyah & Hifzul Quran Foundation', seats: 80, fee: '৳ 2,800 / month', deadline: '2026-12-28', eligibility: 'Age 5–10 with Nazera assessment' },
      { name: 'Dakhil Science & General (Class 6 – 10)', seats: 120, fee: '৳ 3,200 / month', deadline: '2026-12-28', eligibility: 'Ibtidaiyah/Class 5 pass' },
      { name: 'Alim & Fazil Honours Program', seats: 90, fee: '৳ 3,600 / month', deadline: '2026-12-30', eligibility: 'Dakhil / Alim minimum GPA 4.00' }
    ],
    teachers: [
      { name: 'Maulana Mufti Habibur Rahman', role: 'Head Muhaddith & Principal', dept: 'Hadith & Fiqh', qualification: 'Kamil (Hadith), M.A. in Islamic Studies (CU)', exp: '19 years', bio: 'Renowned scholar of Hadith and Islamic jurisprudence.' },
      { name: 'Hafez Qari Abdulllah Al-Mamun', role: 'Director of Hifz & Tajweed', dept: 'Quranic Sciences', qualification: 'International Qira’at Diploma (Al-Azhar)', exp: '12 years', bio: 'Mentored over 250 Huffaz with international recitation awards.' },
      { name: 'Md. Zahirul Islam', role: 'Senior Science & ICT Teacher', dept: 'Dakhil Science', qualification: 'M.Sc. in Mathematics (CU)', exp: '9 years', bio: 'Integrates modern STEM instruction for Dakhil and Alim learners.' }
    ],
    reviews: [
      { author: 'Abdurashid Chowdhury', role: 'Guardian', rating: 5, date: '2026-11-12', comment: 'Balanced excellence in both Quranic adab and Dakhil Science subjects.' }
    ]
  },
  {
    id: 'INST-104',
    name: 'Bengal University of Science & Technology (BUST)',
    type: 'University',
    location: 'Dhaka',
    address: 'Plot 22, Bashundhara R/A, Dhaka 1229',
    eiin: 'UNI-041',
    established: 2008,
    verified: true,
    rating: 4.8,
    studentsCount: 4850,
    teachersCount: 195,
    admissionStatus: 'Admissions Open',
    session: 'Spring 2027',
    board: 'UGC Approved',
    phone: '+880 1713-998877',
    email: 'admissions@bust.ac.bd',
    website: 'bust.ac.bd',
    tagline: 'UGC-approved research university for Engineering, AI, Business & Life Sciences.',
    about: 'Bengal University of Science & Technology (BUST) offers outcome-based undergraduate and postgraduate degree programs across four faculties with credit-based semester systems, industry internships, and funded research labs.',
    facilities: ['AI & Robotics Lab', 'High-Speed Digital Library', 'Innovation Incubator', 'Campus Wi-Fi 6', 'Career Placement Cell', 'Student Transport'],
    programs: [
      { name: 'B.Sc. in Computer Science & Engineering (CSE)', seats: 180, fee: '৳ 62,000 / semester', deadline: '2026-12-22', eligibility: 'HSC Science with GPA 4.50+ & Admission Test' },
      { name: 'B.Sc. in Electrical & Electronic Engineering (EEE)', seats: 120, fee: '৳ 58,000 / semester', deadline: '2026-12-22', eligibility: 'HSC Science with Math & Physics' },
      { name: 'Bachelor of Business Administration (BBA)', seats: 160, fee: '৳ 52,000 / semester', deadline: '2026-12-24', eligibility: 'Combined SSC & HSC GPA 8.00+' },
      { name: 'M.Sc. in Data Science & Artificial Intelligence', seats: 60, fee: '৳ 48,000 / semester', deadline: '2026-12-28', eligibility: '4-year Bachelor degree in STEM / Business' }
    ],
    teachers: [
      { name: 'Dr. Tareq Aziz Chowdhury', role: 'Professor & Chair, Dept. of CSE', dept: 'Computer Science & Engineering', qualification: 'Ph.D. in Machine Learning (NUS)', exp: '15 years', bio: 'Leads the Bangla NLP & Smart Education Research Lab with 45+ peer-reviewed publications.' },
      { name: 'Dr.Naila Karim', role: 'Associate Professor, School of Business', dept: 'Finance & Economics', qualification: 'Ph.D. in FinTech & Economics (Manchester)', exp: '12 years', bio: 'Advises startup founders and teaches corporate finance and econometrics.' },
      { name: 'Engr. Rashedul Bari', role: 'Assistant Professor, Dept. of EEE', dept: 'Electrical Engineering', qualification: 'M.Sc. in Renewable Energy (BUET)', exp: '8 years', bio: 'Researches smart grid systems and embedded IoT hardware.' }
    ],
    reviews: [
      { author: 'Tahmidul Islam', role: 'CSE 6th Semester Student', rating: 5, date: '2026-11-18', comment: 'Semester registration, credit tracking and AI research mentorship at BUST are top-notch.' },
      { author: 'Maliha Tasnim', role: 'BBA Student', rating: 4, date: '2026-10-19', comment: 'Great industry placement support and modern campus facilities.' }
    ]
  },
  {
    id: 'INST-105',
    name: 'NextGen Skills & IT Training Center',
    type: 'Training Center',
    location: 'Sylhet',
    address: 'Zindabazar Point, Sylhet 3100',
    eiin: 'BTEB-52091',
    established: 2017,
    verified: true,
    rating: 4.9,
    studentsCount: 1680,
    teachersCount: 28,
    admissionStatus: 'Year-round Enrollment',
    session: 'Batch 24 (Dec 2026)',
    board: 'BTEB & NSDA Affiliated',
    phone: '+880 1611-223344',
    email: 'enroll@nextgenskills.com.bd',
    website: 'nextgenskills.com.bd',
    tagline: 'Job-ready IT, Freelancing, Language & Vocational bootcamps (Online, Offline & Hybrid).',
    about: 'NextGen Skills & IT Training Center empowers youth and professionals across Bangladesh with hands-on project-based bootcamps in Web Development, UI/UX Design, Digital Marketing, IELTS and Spoken English.',
    facilities: ['High-Spec Mac & PC Labs', 'Live Online LMS Studio', 'Freelancing Co-Working Zone', 'Job Placement Desk', 'BTEB Certification'],
    programs: [
      { name: 'Full-Stack Web Development Bootcamp (MERN)', seats: 40, fee: '৳ 12,000 (Full Course)', deadline: '2026-12-12', eligibility: 'Basic computer literacy & passion for coding' },
      { name: 'UI/UX Product Design Professional Track', seats: 35, fee: '৳ 8,500 (Full Course)', deadline: '2026-12-15', eligibility: 'Open to college/university students & graduates' },
      { name: 'IELTS & Academic English Mastery', seats: 50, fee: '৳ 6,500 (Full Course)', deadline: '2026-12-18', eligibility: 'Placement diagnostic test' }
    ],
    teachers: [
      { name: 'Arafat Hossain', role: 'Lead Full-Stack Instructor', dept: 'Software Engineering', qualification: 'Senior Software Architect (8+ yrs industry)', exp: '8 years', bio: 'Trained 3,000+ junior developers working in local and remote tech companies.' },
      { name: 'Sadia Afrin', role: 'Principal UI/UX Mentor', dept: 'Product Design', qualification: 'Certified UX Specialist', exp: '6 years', bio: 'Product designer specializing in design systems and human-centered interfaces.' }
    ],
    reviews: [
      { author: 'Rayhan Kabir', role: 'MERN Batch 21 Graduate', rating: 5, date: '2026-11-15', comment: 'Hybrid classes allowed me to attend lab sessions in Sylhet and review recordings online!' }
    ]
  },
  {
    id: 'INST-106',
    name: 'Rajshahi Collegiate Model School',
    type: 'School',
    location: 'Rajshahi',
    address: 'Boalia, Saheb Bazar, Rajshahi 6100',
    eiin: '126409',
    established: 1988,
    verified: true,
    rating: 4.7,
    studentsCount: 1590,
    teachersCount: 61,
    admissionStatus: 'Admissions Open',
    session: '2026–2027',
    board: 'Rajshahi Education Board',
    phone: '+880 1715-667788',
    email: 'contact@rcms.edu.bd',
    website: 'rcms.edu.bd',
    tagline: 'Heritage of academic discipline and board scholarship distinction in Rajshahi.',
    about: 'Rajshahi Collegiate Model School has consistently achieved 100% pass rates and top board merit scholarships in JSC and SSC examinations while nurturing athletics, coding and debate.',
    facilities: ['Science Labs', 'Auditorium', 'Botanical Garden', 'Computer Club', 'Library'],
    programs: [
      { name: 'Class 3 to Class 8 General Admission', seats: 75, fee: '৳ 2,400 / month', deadline: '2026-12-22', eligibility: 'Admission test & previous report card' },
      { name: 'Class 9 Science & Commerce', seats: 60, fee: '৳ 2,900 / month', deadline: '2026-12-26', eligibility: 'Class 8 pass' }
    ],
    teachers: [
      { name: 'Md. Golam Mostafa', role: 'Headmaster', dept: 'Administration & Mathematics', qualification: 'M.Sc. in Mathematics (RU), M.Ed.', exp: '22 years', bio: 'Dedicated educator focused on student character and analytical thinking.' }
    ],
    reviews: [
      { author: 'Ferdousi Begum', role: 'Parent', rating: 5, date: '2026-11-01', comment: 'Best school environment in Rajshahi with transparent fee and result updates.' }
    ]
  },
  {
    id: 'INST-107',
    name: 'Khulna Polytechnic & Skill Institute',
    type: 'Training Center',
    location: 'Khulna',
    address: 'Khalishpur, Khulna 9000',
    eiin: 'BTEB-35018',
    established: 2012,
    verified: true,
    rating: 4.8,
    studentsCount: 940,
    teachersCount: 32,
    admissionStatus: 'Year-round Enrollment',
    session: 'Winter 2026–2027',
    board: 'BTEB Approved',
    phone: '+880 1911-445566',
    email: 'admission@kpsi.edu.bd',
    website: 'kpsi.edu.bd',
    tagline: 'Hands-on Electrical, AutoCAD, Networking and Industrial Automation training.',
    about: 'Khulna Polytechnic & Skill Institute provides BTEB-accredited short courses and diploma tracks with industrial lab equipment and apprenticeship placements.',
    facilities: ['PLC & Automation Lab', 'AutoCAD Studio', 'Networking Hardware Lab', 'Apprenticeship Cell'],
    programs: [
      { name: 'Industrial Electrical & PLC Automation', seats: 30, fee: '৳ 9,500 (Full Course)', deadline: '2026-12-20', eligibility: 'SSC / Diploma students or technicians' },
      { name: 'Civil AutoCAD & 3D Architectural Modeling', seats: 35, fee: '৳ 7,500 (Full Course)', deadline: '2026-12-22', eligibility: 'Basic computer knowledge' }
    ],
    teachers: [
      { name: 'Engr. Kamrul Ahsan', role: 'Chief Instructor (Electrical)', dept: 'Automation', qualification: 'B.Sc. in EEE (KUET)', exp: '10 years', bio: 'Industrial automation specialist with factory commissioning experience.' }
    ],
    reviews: [
      { author: 'Mehedi Hasan', role: 'Trainee', rating: 5, date: '2026-10-22', comment: 'Practical lab equipment and real PLC practice helped me secure a plant job.' }
    ]
  },
  {
    id: 'INST-108',
    name: 'Chattogram City Women’s Degree College',
    type: 'College',
    location: 'Chattogram',
    address: 'Khulshi, Chattogram 4225',
    eiin: '104890',
    established: 2001,
    verified: true,
    rating: 4.8,
    studentsCount: 1740,
    teachersCount: 64,
    admissionStatus: 'Admissions Open',
    session: '2026–2027',
    board: 'Chattogram Board & National University',
    phone: '+880 1814-778899',
    email: 'info@ccwdc.edu.bd',
    website: 'ccwdc.edu.bd',
    tagline: 'Empowering young women through HSC and Honours education in a safe campus.',
    about: 'Offering HSC (Science, Humanities, Business) and National University Honours programs with dedicated female hostel, transport and scholarship programs.',
    facilities: ['Dedicated Transport Fleet', 'Secure Female Hostel', 'Digital Library', 'Science & ICT Labs'],
    programs: [
      { name: 'HSC (Science / Business / Humanities)', seats: 300, fee: '৳ 3,800 / month', deadline: '2026-12-19', eligibility: 'SSC pass with board minimum GPA' },
      { name: 'BBA & B.A. (Honours) in English', seats: 120, fee: '৳ 4,200 / month', deadline: '2026-12-29', eligibility: 'HSC pass under National University rules' }
    ],
    teachers: [
      { name: 'Prof. Rokeya Begum', role: 'Principal', dept: 'English Literature', qualification: 'M.A. in English (CU)', exp: '24 years', bio: 'Champion of women’s higher education and academic leadership in Chattogram.' }
    ],
    reviews: [
      { author: 'Taslima Akter', role: 'HSC 2nd Year Student', rating: 5, date: '2026-11-08', comment: 'Very supportive faculty and safe transport across Chattogram city.' }
    ]
  }
];

const INITIAL_COURSES = [
  {
    id: 'CRS-201',
    title: 'Full-Stack Web Development with JavaScript & React',
    institutionId: 'INST-105',
    institutionName: 'NextGen Skills & IT Training Center',
    instType: 'Training Center',
    category: 'Technology & IT',
    mode: 'Hybrid',
    duration: '16 Weeks (48 Sessions)',
    schedule: 'Sun, Tue, Thu · 7:00 PM – 9:00 PM',
    fee: 12000,
    instructor: 'Arafat Hossain',
    rating: 4.9,
    enrolled: 142,
    seats: 40,
    level: 'Beginner to Intermediate',
    summary: 'Build responsive web applications from HTML/CSS and modern ES6 JavaScript to React components, REST APIs and deployment.',
    modules: ['HTML5, CSS3 & Responsive Flexbox/Grid', 'Modern JavaScript (ES6+, DOM & Async)', 'React UI Architecture & State Management', 'Backend API Integration & Capstone Portfolio']
  },
  {
    id: 'CRS-202',
    title: 'HSC Higher Mathematics & Physics Crash Program',
    institutionId: 'INST-102',
    institutionName: 'Dhaka Imperial College',
    instType: 'College',
    category: 'Board Exam Prep',
    mode: 'Online',
    duration: '10 Weeks (30 Live Classes)',
    schedule: 'Fri & Sat · 4:00 PM – 6:30 PM',
    fee: 4500,
    instructor: 'Prof. Mahmudul Hasan',
    rating: 4.8,
    enrolled: 310,
    seats: 150,
    level: 'HSC Candidates (Grade 11–12)',
    summary: 'Comprehensive board creative question (CQ) and MCQ mastery for HSC Science learners with live doubt solving and digital model tests.',
    modules: ['Calculus & Vector Mechanics Mastery', 'Electricity, Magnetism & Modern Physics', 'Creative Question (CQ) Problem Solving', '10 Full-Length Timed Board Model Exams']
  },
  {
    id: 'CRS-203',
    title: 'Applied Data Science & Machine Learning with Python',
    institutionId: 'INST-104',
    institutionName: 'Bengal University of Science & Technology (BUST)',
    instType: 'University',
    category: 'Science & Engineering',
    mode: 'Offline',
    duration: '14 Weeks (1 Semester Credit Track)',
    schedule: 'Mon & Wed · 11:00 AM – 1:30 PM (Bashundhara Campus)',
    fee: 15500,
    instructor: 'Dr. Tareq Aziz Chowdhury',
    rating: 4.9,
    enrolled: 88,
    seats: 45,
    level: 'Undergraduate / Graduate',
    summary: 'University-certified short semester program covering Python data analysis, Pandas, Scikit-Learn, and practical AI evaluation.',
    modules: ['Python for Data Analysis & Visualization', 'Statistical Modeling & Feature Engineering', 'Supervised & Unsupervised Machine Learning', 'Real-World Dataset Research Project']
  },
  {
    id: 'CRS-204',
    title: 'Quranic Tajweed, Arabic Grammar & Spoken Arabic',
    institutionId: 'INST-103',
    institutionName: 'Al-Noor Model Kamil Madrasah',
    instType: 'Madrasah',
    category: 'Islamic & Arabic Studies',
    mode: 'Online',
    duration: '12 Weeks (36 Classes)',
    schedule: 'Sat, Mon, Wed · 8:30 PM – 9:45 PM',
    fee: 3000,
    instructor: 'Hafez Qari Abdulllah Al-Mamun',
    rating: 5.0,
    enrolled: 265,
    seats: 80,
    level: 'All Ages',
    summary: 'Learn authentic Makharij, Tajweed rules, foundational Nahw/Sarf grammar, and conversational Arabic from certified Qaris and scholars.',
    modules: ['Makharij & Sifat of Arabic Letters', 'Rules of Noon Sakinah, Meem & Madd', 'Foundational Arabic Grammar (Nahw & Sarf)', 'Daily Arabic Vocabulary & Recitation Practice']
  },
  {
    id: 'CRS-205',
    title: 'SSC English & Mathematics Foundation Course',
    institutionId: 'INST-101',
    institutionName: 'Green Valley Academy',
    instType: 'School',
    category: 'Board Exam Prep',
    mode: 'Offline',
    duration: '12 Weeks',
    schedule: 'Sun, Tue, Thu · 3:30 PM – 5:00 PM (Dhanmondi Campus)',
    fee: 5000,
    instructor: 'Farhana Ahmed',
    rating: 4.9,
    enrolled: 195,
    seats: 50,
    level: 'Grade 8 – Grade 10',
    summary: 'Strengthen core algebra, geometry, English grammar and composition skills with small-batch classroom mentoring.',
    modules: ['Algebraic Expressions & Trigonometry', 'Geometric Theorems & Practical Constructions', 'English Grammar, Reading Comprehension & Writing', 'Weekly Progress Quizzes & Guardian Feedback']
  },
  {
    id: 'CRS-206',
    title: 'UI/UX Product Design & Figma Design Systems',
    institutionId: 'INST-105',
    institutionName: 'NextGen Skills & IT Training Center',
    instType: 'Training Center',
    category: 'Technology & IT',
    mode: 'Online',
    duration: '10 Weeks (30 Sessions)',
    schedule: 'Sat, Mon, Wed · 8:00 PM – 10:00 PM',
    fee: 8500,
    instructor: 'Sadia Afrin',
    rating: 4.9,
    enrolled: 164,
    seats: 45,
    level: 'Beginner Friendly',
    summary: 'Master user research, wireframing, interactive prototyping, design tokens and responsive design in Figma.',
    modules: ['User Research, Personas & Journey Mapping', 'Information Architecture & Wireframing', 'Figma Auto-Layout, Components & Tokens', 'Clickable Prototype & Usability Testing']
  },
  {
    id: 'CRS-207',
    title: 'Industrial PLC & Electrical Automation Certificate',
    institutionId: 'INST-107',
    institutionName: 'Khulna Polytechnic & Skill Institute',
    instType: 'Training Center',
    category: 'Science & Engineering',
    mode: 'Offline',
    duration: '8 Weeks (Practical Lab)',
    schedule: 'Fri & Sat · 9:00 AM – 1:00 PM (Khulna Campus)',
    fee: 9500,
    instructor: 'Engr. Kamrul Ahsan',
    rating: 4.8,
    enrolled: 74,
    seats: 30,
    level: 'Diploma / Engineering Learners',
    summary: 'Hands-on ladder logic programming, sensor wiring, VFD motor control and HMI panel design on real industrial trainers.',
    modules: ['Industrial Relay & Contactor Control Circuits', 'PLC Ladder Logic Programming (Siemens & Delta)', 'VFD Motor Drives & Sensor Interfacing', 'HMI Panel Troubleshooting & Safety']
  },
  {
    id: 'CRS-208',
    title: 'Financial Accounting & Business Analytics Fundamentals',
    institutionId: 'INST-104',
    institutionName: 'Bengal University of Science & Technology (BUST)',
    instType: 'University',
    category: 'Business & Finance',
    mode: 'Hybrid',
    duration: '8 Weeks',
    schedule: 'Thu (Campus) & Sat (Online) · 6:30 PM – 8:30 PM',
    fee: 7800,
    instructor: 'Dr. Naila Karim',
    rating: 4.8,
    enrolled: 112,
    seats: 60,
    level: 'College / University / Professionals',
    summary: 'Learn balance sheets, cash-flow forecasting, Excel financial modeling and KPI dashboards for Bangladeshi enterprises.',
    modules: ['Financial Statements & Double-Entry Accounting', 'Cost Analysis & Budgeting', 'Excel Financial Modeling & Forecasting', 'Business KPI Reporting Capstone']
  },
  {
    id: 'CRS-209',
    title: 'Academic IELTS & Communicative English Bootcamp',
    institutionId: 'INST-108',
    institutionName: 'Chattogram City Women’s Degree College',
    instType: 'College',
    category: 'Language & Communication',
    mode: 'Hybrid',
    duration: '8 Weeks (24 Sessions)',
    schedule: 'Sun, Tue, Thu · 4:00 PM – 5:30 PM',
    fee: 5500,
    instructor: 'Prof. Rokeya Begum',
    rating: 4.8,
    enrolled: 128,
    seats: 45,
    level: 'Intermediate',
    summary: 'Boost Speaking, Writing Task 1 & 2, Listening and Reading band scores with full mock tests and 1-on-1 speaking feedback.',
    modules: ['IELTS Reading & Listening Strategies', 'Academic Writing Task 1 & Essay Structure', 'Fluency & Pronunciation Mock Interviews', '4 Full Cambridge-Standard Mock Tests']
  }
];

const INITIAL_OPPORTUNITIES = [
  {
    id: 'OPP-301',
    title: 'National Merit & Need-Based Scholarship 2026–2027',
    type: 'Scholarship',
    institutionId: 'INST-104',
    institutionName: 'Bengal University of Science & Technology (BUST)',
    deadline: '2026-12-20',
    benefit: 'Up to 100% Tuition Waiver',
    eligibility: 'Golden GPA 5.00 in SSC & HSC or top 5% admission test score',
    summary: 'Full and partial tuition fee waivers for incoming undergraduate students in CSE, EEE and BBA for the Spring 2027 semester.'
  },
  {
    id: 'OPP-302',
    title: 'Annual School & Madrasah Admission Drive (Session 2027)',
    type: 'Admission Window',
    institutionId: 'INST-101',
    institutionName: 'Green Valley Academy',
    deadline: '2026-12-25',
    benefit: 'Digital Application & Instant Admit Card',
    eligibility: 'Playgroup to Grade 9 applicants across Dhaka',
    summary: 'Apply online directly through Education.bd without standing in queues. Early applicants receive a 25% admission processing fee discount.'
  },
  {
    id: 'OPP-303',
    title: 'Youth Freelancing & Full-Stack Coding Fellowship',
    type: 'Skill Fellowship',
    institutionId: 'INST-105',
    institutionName: 'NextGen Skills & IT Training Center',
    deadline: '2026-12-15',
    benefit: '50% Funded Seat + Internship Placement',
    eligibility: 'College & university students across Bangladesh (Online or Sylhet Campus)',
    summary: 'Competitive skill fellowship supporting 100 talented learners with subsidized training and guaranteed software agency interview.'
  }
];

const SEED = {
  institute: {
    name: 'Green Valley Academy',
    type: 'School',
    campus: 'Main Campus',
    session: '2026–2027',
    board: 'Dhaka',
    eiin: '108241',
    phone: '+880 1711-001122',
    address: 'House 14, Road 9, Dhanmondi, Dhaka 1209',
    grading: 'GPA 5.00'
  },
  institutions: INITIAL_INSTITUTIONS,
  courses: INITIAL_COURSES,
  opportunities: INITIAL_OPPORTUNITIES,
  courseEnrollments: [],
  opportunityApplications: [],
  joinRequests: [],
  users: [{ name: 'Demo Administrator', email: 'admin@edu.bd', password: 'demo123', role: 'Admin' }],
  students: [
    { id: 'STD-1001', name: 'Ayesha Rahman', class: 'Grade 8', section: 'A', roll: '12', guardian: 'PAR-501', phone: '01711000011', status: 'Active', admissionId: null },
    { id: 'STD-1002', name: 'Tanvir Hasan', class: 'Grade 9', section: 'B', roll: '07', guardian: 'PAR-502', phone: '01711000022', status: 'Active', admissionId: null },
    { id: 'STD-1003', name: 'Nusrat Jahan', class: 'Grade 7', section: 'A', roll: '04', guardian: 'PAR-501', phone: '01711000033', status: 'Active', admissionId: null }
  ],
  parents: [
    { id: 'PAR-501', name: 'Khaled Rahman', phone: '01700000001', relation: 'Father', status: 'Active' },
    { id: 'PAR-502', name: 'Samira Hasan', phone: '01700000002', relation: 'Mother', status: 'Active' }
  ],
  staff: [
    { id: 'EMP-201', name: 'Farhana Ahmed', role: 'Mathematics Teacher', phone: '01700000003', salary: 22000, status: 'Active' },
    { id: 'EMP-202', name: 'Rakib Islam', role: 'Administrator', phone: '01700000004', salary: 28000, status: 'Active' }
  ],
  classes: [
    { id: 'CLS-1', name: 'Grade 7', section: 'A', teacher: 'EMP-201' },
    { id: 'CLS-2', name: 'Grade 8', section: 'A', teacher: 'EMP-201' },
    { id: 'CLS-3', name: 'Grade 9', section: 'B', teacher: 'EMP-202' }
  ],
  subjects: [
    { id: 'SUB-1', name: 'Mathematics', class: 'Grade 8', code: 'MAT-8' },
    { id: 'SUB-2', name: 'English', class: 'Grade 8', code: 'ENG-8' }
  ],
  admissions: [
    { id: 'APP-701', name: 'Mahi Akter', class: 'Grade 6', phone: '01700000005', guardian: 'Habib Akter', status: 'Pending', invoiceId: '', studentId: '', institutionId: 'INST-101', institutionName: 'Green Valley Academy' }
  ],
  attendance: [],
  invoices: [],
  payments: [],
  exams: [{ id: 'EX-1', name: 'Half-yearly examination', class: 'Grade 8', subject: 'Mathematics', max: 100, status: 'Draft' }],
  marks: [],
  events: [{ id: 'EV-1', title: 'Annual sports day', date: '2026-12-10', type: 'Event' }],
  homework: [],
  expenses: [{ id: 'EXP-1', title: 'Stationery supplies', amount: 1500, date: '2026-11-20', category: 'Supplies' }],
  notices: [{ id: 'N-1', title: 'Welcome to Education.bd', body: 'This is a local interactive school-management demonstration.', date: '2026-11-23' }],
  logs: []
};

const clone = x => JSON.parse(JSON.stringify(x));
function load() {
  try {
    let saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && saved.institute && saved.students) {
      // Ensure Step 1 collections exist even if user had an earlier localStorage snapshot
      if (!Array.isArray(saved.institutions) || !saved.institutions.length) saved.institutions = clone(INITIAL_INSTITUTIONS);
      if (!Array.isArray(saved.courses) || !saved.courses.length) saved.courses = clone(INITIAL_COURSES);
      if (!Array.isArray(saved.opportunities) || !saved.opportunities.length) saved.opportunities = clone(INITIAL_OPPORTUNITIES);
      if (!Array.isArray(saved.courseEnrollments)) saved.courseEnrollments = [];
      if (!Array.isArray(saved.opportunityApplications)) saved.opportunityApplications = [];
      if (!Array.isArray(saved.joinRequests)) saved.joinRequests = [];
      return saved;
    }
    return clone(SEED);
  } catch (e) {
    return clone(SEED);
  }
}

let db = load(),
  session = (() => { try { return sessionStorage.getItem('edubd_session_v6') || '' } catch (e) { return '' } })(),
  page = 'home',
  active = 'Overview',
  subtab = '',
  search = '',
  authMode = 'login',
  toastTimer;

// Step 1 UI state variables
let homeInstFilter = 'All';
let homeCourseMode = 'All';
let currentProfileId = 'INST-101';
let currentProfileTab = 'Overview';
let profileCourseMode = 'All';
let profileNoticeCategory = 'All';
let profileNoticeSearch = '';

function getDefaultNoticesForInstitution(inst) {
  const code = (inst.name || 'INST').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 4);
  return [
    {
      id: `${inst.id}-N1`,
      title: `Admission Circular & Seat Availability for Session ${inst.session || '2026–2027'}`,
      category: 'Admission',
      date: '2026-11-24',
      memoNo: `${code}/ADM/2026/114`,
      pinned: true,
      attachment: `${code}_Admission_Circular_2027.pdf`,
      signatory: `Principal / Admission Committee, ${inst.name}`,
      body: `Online applications are now open for ${inst.name} (${inst.session || '2026–2027'}). Applicants and guardians can submit admission forms directly through the Education.bd public profile, upload verification documents, and download digital admit cards.`
    },
    {
      id: `${inst.id}-N2`,
      title: `Annual Final Examination & Assessment Schedule — December 2026`,
      category: 'Examination',
      date: '2026-11-21',
      memoNo: `${code}/EXAM/2026/089`,
      pinned: true,
      attachment: `${code}_Exam_Routine_Dec2026.pdf`,
      signatory: `Controller of Examinations, ${inst.name}`,
      body: `The final term examination and practical assessments at ${inst.name} will commence from 05 December 2026. All students are advised to clear any pending tuition/semester dues and collect their digital admit cards from the Student Portal.`
    },
    {
      id: `${inst.id}-N3`,
      title: `Parent-Teacher Academic Consultation & Progress Review Day`,
      category: 'Academic',
      date: '2026-11-18',
      memoNo: `${code}/ACAD/2026/072`,
      pinned: false,
      attachment: `${code}_Consultation_Schedule.pdf`,
      signatory: `Academic Coordinator, ${inst.name}`,
      body: `Guardians and learners are invited to attend the academic consultation session on Saturday, 28 November 2026 from 10:00 AM to 01:30 PM at the ${inst.location} campus to review attendance, continuous assessment marks, and upcoming board/semester preparation.`
    },
    {
      id: `${inst.id}-N4`,
      title: `Victory Day National Celebration, Sports & Cultural Program`,
      category: 'Holiday',
      date: '2026-11-14',
      memoNo: `${code}/GEN/2026/058`,
      pinned: false,
      attachment: `${code}_VictoryDay_Program.pdf`,
      signatory: `Head of Co-Curricular Affairs, ${inst.name}`,
      body: `In observance of Great Victory Day (16 December), ${inst.name} will host an inter-department quiz, debate, essay competition, and cultural program. Regular classes will remain closed on 16 December 2026.`
    }
  ];
}

function ensureInstitutionNotices(inst) {
  if (!inst) return [];
  if (!Array.isArray(inst.notices) || !inst.notices.length) {
    inst.notices = getDefaultNoticesForInstitution(inst);
  }
  return inst.notices;
}

function formatNoticeDateParts(dateStr) {
  const d = new Date(dateStr || '2026-11-24');
  if (isEn()) {
    if (isNaN(d.getTime())) return { month: 'Nov', day: '24', year: '2026' };
    const enMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return {
      month: enMonths[d.getMonth()] || 'Nov',
      day: String(d.getDate()).padStart(2, '0'),
      year: String(d.getFullYear())
    };
  }
  if (isNaN(d.getTime())) return { month: 'নভে', day: '২৪', year: '২০২৬' };
  const months = ['জানু', 'ফেব্রু', 'মার্চ', 'এপ্রি', 'মে', 'জুন', 'জুলা', 'আগ', 'সেপ্টে', 'অক্টো', 'নভে', 'ডিসে'];
  return {
    month: months[d.getMonth()] || 'নভে',
    day: toBnDigits(String(d.getDate()).padStart(2, '0')),
    year: toBnDigits(String(d.getFullYear()))
  };
}

function renderInstitutionNoticeItemHTML(instId, n) {
  const dp = formatNoticeDateParts(n.date);
  return `
    <div class="instNoticeItem ${n.pinned ? 'pinned' : ''}">
      <div class="noticeDateBox">
        <span class="ndMonth">${esc(dp.month)}</span>
        <span class="ndDay">${esc(dp.day)}</span>
        <span class="ndYear">${esc(dp.year)}</span>
      </div>
      <div class="noticeBodyCol">
        <div class="noticeMetaTop">
          ${n.pinned ? '<span class="noticePinBadge">📌 পিনকৃত</span>' : ''}
          <span class="noticeCatBadge ${esc(n.category)}">${esc(bnNoticeCat(n.category))}</span>
          <span class="muted" style="font-size:10.5px">স্মারক নং: <b>${esc(n.memoNo)}</b></span>
        </div>
        <h4 onclick="openInstitutionNoticeDetailModal('${instId}','${n.id}')">${esc(n.title)}</h4>
        <p>${esc(n.body)}</p>
        <div class="muted" style="font-size:11px">✍️ ${esc(n.signatory)} ${n.attachment ? ` · <span style="color:var(--green);font-weight:700">📎 ${esc(n.attachment)}</span>` : ''}</div>
      </div>
      <div class="noticeActionCol">
        <button class="button sm" onclick="openInstitutionNoticeDetailModal('${instId}','${n.id}')">নোটিশ পড়ুন ↗</button>
        ${n.attachment ? `<button class="table-button" onclick="notify('সার্কুলার ডাউনলোড হচ্ছে: ${esc(n.attachment)}')">⬇ পিডিএফ</button>` : ''}
      </div>
    </div>
  `;
}

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = n => '৳ ' + Number(n || 0).toLocaleString('en-BD', { maximumFractionDigits: 2 });
const today = () => new Date().toLocaleDateString('en-CA');
const by = (arr, id) => arr.find(x => x.id === id);
const uid = (p) => p + '-' + (Date.now().toString(36).slice(-6).toUpperCase()) + Math.random().toString(36).slice(2, 5).toUpperCase();

function persist(log) {
  if (log) {
    db.logs.unshift({ at: new Date().toLocaleString(), text: log });
    db.logs = db.logs.slice(0, 40);
  }
  try {
    localStorage.setItem(KEY, JSON.stringify(db));
  } catch (e) {
    notify('Browser storage full or blocked — changes may not persist');
  }
}

function notify(msg) {
  let el = $('toast');
  if (!el) return;
  el.textContent = typeof localizeTextForCurrentLang === 'function' ? localizeTextForCurrentLang(String(msg ?? '')) : msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 3200);
}

function refresh() {
  renderSide();
  renderHomepageDiscovery();
  if (page === 'directory') renderDirectory();
  if (page === 'courses') renderCourseCatalog();
  if (page === 'profile') renderPublicProfile(currentProfileId);
  if (page === 'demo') renderDemo();
}

function toggleMobileMenu() {
  if (document.body.classList.contains('admin-mode')) {
    $('sidebar')?.classList.toggle('open');
  } else {
    $('mobPublicNav')?.classList.toggle('hidden');
  }
}

function closeMobileMenu() {
  $('mobPublicNav')?.classList.add('hidden');
  $('sidebar')?.classList.remove('open');
}

function updateTopNavHighlight(next) {
  document.querySelectorAll('#topNavLinks a[data-nav]').forEach(a => {
    const target = a.getAttribute('data-nav');
    const isMatch = (target === next) || (target === 'directory' && next === 'profile');
    a.classList.toggle('active', isMatch);
  });
}

function changePage(next) {
  page = next;
  closeMobileMenu();
  document.body.classList.toggle('admin-mode', next === 'demo');
  $('homePage')?.classList.toggle('hidden', next !== 'home');
  $('directoryPage')?.classList.toggle('hidden', next !== 'directory');
  $('coursesPage')?.classList.toggle('hidden', next !== 'courses');
  $('profilePage')?.classList.toggle('hidden', next !== 'profile');
  $('demoPage')?.classList.toggle('hidden', next !== 'demo');
  const auth = $('authPage');
  if (auth) auth.classList.toggle('hidden', next !== 'auth');
  const pubFooter = $('publicFooter');
  if (pubFooter) pubFooter.classList.toggle('hidden', next === 'demo' || next === 'auth');

  updateTopNavHighlight(next);
  renderSide();
  if (next === 'home') renderHomepageDiscovery();
  if (next === 'directory') renderDirectory();
  if (next === 'courses') renderCourseCatalog();
  if (next === 'profile') renderPublicProfile(currentProfileId);
  if (next === 'demo') renderDemo();
  window.scrollTo(0, 0);
}

function showPage(next) {
  if (next === 'demo' && !session) {
    authMode = 'login';
    renderAuth();
    changePage('auth');
    return;
  }
  changePage(next);
}

function openAuth(mode) {
  authMode = mode || 'login';
  renderAuth();
  changePage('auth');
}

function openCreateInstitutionFlow(preselectedType) {
  authMode = 'register';
  if (preselectedType && INSTITUTION_ONBOARDING_PROFILES?.[preselectedType]) {
    selectRegInstitutionType(preselectedType);
  }
  regWizardStep = 1;
  renderAuth();
  changePage('auth');
}

function logout() {
  session = '';
  try { sessionStorage.removeItem('edubd_session_v6'); } catch (e) { }
  changePage('home');
  notify('Signed out from demo session');
}

function closeModal() {
  if (typeof __obGuidePlayTimer !== 'undefined' && __obGuidePlayTimer) {
    clearInterval(__obGuidePlayTimer);
    __obGuidePlayTimer = null;
  }
  $('overlay')?.classList.add('hidden');
}

function modal(body) {
  const mc = $('modalContent');
  if (!mc) return;
  mc.innerHTML = '<button class="close" onclick="closeModal()" aria-label="বন্ধ করুন">×</button>' + body;
  if (typeof localizeDomToBangla === 'function') localizeDomToBangla(mc);
  $('overlay')?.classList.remove('hidden');
}

// ==================== STEP 1: HOMEPAGE, DIRECTORY, COURSES & PUBLIC PROFILE ====================

function renderTypes() {
  let a = $('institutionCards');
  if (!a) return;
  a.innerHTML = types.map(t => {
    const count = db.institutions.filter(i => i.type === t).length;
    const tBn = bnType(t);
    return `<div class="typecard" onclick="filterDirectoryByType('${t}')">
      <div style="display:grid;place-items:center;height:125px;background:linear-gradient(130deg,#e7f8ee,#c7ecdd);font-size:48px;position:relative">
        ${iconFor[t] || '🏫'}
        <span class="verifiedBadge" style="position:absolute;top:10px;right:10px">${toBnDigits(count)}টি তালিকাভুক্ত</span>
      </div>
      <div class="detail">
        <b>${esc(tBn)}</b>
        <p>${esc(categoryDescriptions[t] || 'একটি সমন্বিত প্ল্যাটফর্মে একাডেমিক প্রশাসন, শিক্ষার্থী, শিক্ষক ও আর্থিক ব্যবস্থাপনা।')}</p>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
          <span class="label">${esc(tBn)} দেখুন →</span>
          <button class="table-button" onclick="event.stopPropagation();beginInstitute('${t}')">+ নিবন্ধন</button>
        </div>
      </div>
    </div>`;
  }).join('');
}

function renderHomepageDiscovery() {
  const statInst = $('heroStatInst');
  if (statInst) statInst.textContent = toBnDigits(db.institutions.length) + '+';
  const statCrs = $('heroStatCourses');
  if (statCrs) statCrs.textContent = toBnDigits(db.courses.length) + '+';

  renderTypes();

  // Featured Institutions filter chips on homepage
  const instChips = $('homeInstFilterChips');
  if (instChips) {
    instChips.innerHTML = ['All', ...types].map(t =>
      `<button class="chip ${homeInstFilter === t ? 'active' : ''}" onclick="homeInstFilter='${t}';renderHomepageDiscovery()">${t === 'All' ? 'সব ক্যাটাগরি' : bnType(t)}</button>`
    ).join('');
  }

  // Featured Institutions cards
  const instGrid = $('featuredInstGrid');
  if (instGrid) {
    const list = db.institutions.filter(i => homeInstFilter === 'All' || i.type === homeInstFilter).slice(0, 6);
    instGrid.innerHTML = list.map(renderInstitutionCardHTML).join('');
  }

  // Featured Courses mode chips on homepage
  const crsChips = $('homeCourseModeChips');
  if (crsChips) {
    crsChips.innerHTML = ['All', 'Online', 'Offline', 'Hybrid'].map(m =>
      `<button class="chip ${homeCourseMode === m ? 'active' : ''}" onclick="homeCourseMode='${m}';renderHomepageDiscovery()">${m === 'All' ? 'সব মাধ্যম' : bnMode(m) + ' কোর্স'}</button>`
    ).join('');
  }

  // Featured Courses cards
  const crsGrid = $('featuredCourseGrid');
  if (crsGrid) {
    const list = db.courses.filter(c => homeCourseMode === 'All' || c.mode === homeCourseMode).slice(0, 6);
    crsGrid.innerHTML = list.map(renderCourseCardHTML).join('');
  }

  // Education Opportunities
  const oppGrid = $('opportunityGrid');
  if (oppGrid) {
    oppGrid.innerHTML = db.opportunities.map(o => `
      <div class="oppCard">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px">
            <span class="verifiedBadge">${esc(bnStatus(o.type))}</span>
            <span class="muted" style="font-size:11px">শেষ তারিখ: <b>${esc(toBnDigits(o.deadline))}</b></span>
          </div>
          <h3 style="font-size:16px;margin:0 0 7px">${esc(o.title)}</h3>
          <div class="courseInstLink" onclick="openPublicProfile('${o.institutionId}')">${iconFor[by(db.institutions, o.institutionId)?.type] || '🏛️'} ${esc(o.institutionName)}</div>
          <p class="muted" style="line-height:1.6;margin:6px 0 12px">${esc(o.summary)}</p>
        </div>
        <div>
          <div class="instTags" style="margin-bottom:12px">
            <span class="instTag">🎁 ${esc(o.benefit)}</span>
            <span class="instTag">📋 ${esc(o.eligibility)}</span>
          </div>
          <div class="btnrow">
            <button class="button sm" onclick="openOpportunityModal('${o.id}')">বিস্তারিত ও আবেদন →</button>
            <button class="button ghost sm" onclick="openPublicProfile('${o.institutionId}')">প্রতিষ্ঠান প্রোফাইল</button>
          </div>
        </div>
      </div>
    `).join('');
  }
}

function renderInstitutionCardHTML(inst) {
  const avgRating = toBnDigits(Number(inst.rating || 4.8).toFixed(1));
  const reviewCount = toBnDigits((inst.reviews || []).length);
  const progSummary = (inst.programs || []).slice(0, 2).map(p => `<span class="instTag">${esc(p.name)}</span>`).join('');
  return `
    <div class="instCard">
      <div>
        <div class="instCardBanner">
          <div style="display:flex;gap:12px;align-items:center">
            <div class="instLogo">${iconFor[inst.type] || '🏫'}</div>
            <div>
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                <span class="eyebrow">${esc(bnType(inst.type))}</span>
                ${inst.verified
                  ? '<span class="verifiedBadge">✓ যাচাইকৃত</span>'
                  : `<span class="unverifiedBadge">⏳ ${esc(bnStatus(inst.approvalStatus || inst.verificationStatus || 'Pending / Unverified'))}</span>`}
              </div>
              <div class="muted" style="font-size:11px;margin-top:3px">📍 ${esc(bnLocation(inst.location))}${inst.established ? ` · স্থাপিত ${toBnDigits(inst.established)}` : ''}</div>
            </div>
          </div>
          <span class="ratingPill">★ ${avgRating} (${reviewCount})</span>
        </div>
        <div class="instCardBody">
          <h3 onclick="openPublicProfile('${inst.id}')">${esc(inst.name)}</h3>
          <div class="instMeta">
            <span>🎓 ${toBnDigits(Number(inst.studentsCount || 0).toLocaleString())} শিক্ষার্থী</span>
            <span>👩‍🏫 ${toBnDigits(inst.teachersCount || 0)} শিক্ষক</span>
            <span>🏛️ ${esc(inst.board || 'যাচাইয়ের অপেক্ষায়')}</span>
          </div>
          <p class="muted" style="line-height:1.55;margin:0 0 8px">${esc(inst.tagline)}</p>
          <div class="instTags">${progSummary}</div>
        </div>
      </div>
      <div class="instCardFooter">
        <span class="pill">${esc(bnStatus(inst.admissionStatus || 'Admissions Open'))}</span>
        <div class="btnrow">
          <button class="table-button" onclick="openPublicAdmissionModal('${inst.id}')">আবেদন</button>
          <button class="button sm" onclick="openPublicProfile('${inst.id}')">প্রোফাইল দেখুন →</button>
        </div>
      </div>
    </div>
  `;
}

function renderCourseCardHTML(c) {
  return `
    <div class="courseCard">
      <div>
        <div class="courseCardTop">
          <span class="modeBadge ${esc(c.mode)}">● ${esc(bnMode(c.mode))}</span>
          <span class="ratingPill">★ ${toBnDigits(Number(c.rating || 4.8).toFixed(1))}</span>
        </div>
        <h3 onclick="openCourseDetailModal('${c.id}')" style="cursor:pointer">${esc(c.title)}</h3>
        <div class="courseInstLink" onclick="openPublicProfile('${c.institutionId}')">
          ${iconFor[c.instType] || '🏛️'} ${esc(c.institutionName)}
        </div>
        <p class="muted" style="line-height:1.55;margin:4px 0 8px">${esc(c.summary)}</p>
        <div class="courseMetaList">
          <div>⏱️ <b>${esc(c.duration)}</b></div>
          <div>👩‍🏫 <b>${esc(c.instructor)}</b></div>
          <div>📂 <b>${esc(c.category)}</b></div>
          <div>👥 <b>${toBnDigits(c.enrolled)} জন ভর্তি</b></div>
        </div>
      </div>
      <div class="coursePriceRow">
        <div>
          <small class="muted" style="display:block;font-size:10px">কোর্স ফি</small>
          <strong>${toBnDigits(money(c.fee))}</strong>
        </div>
        <div class="btnrow">
          <button class="button ghost sm" onclick="openCourseDetailModal('${c.id}')">বিস্তারিত</button>
          <button class="button sm" onclick="openCourseEnrollModal('${c.id}')">ভর্তি হোন →</button>
        </div>
      </div>
    </div>
  `;
}

// Hero Search Action
function runHeroSearch() {
  const q = ($('heroSearchInput')?.value || '').trim();
  const t = $('heroSearchType')?.value || 'All';
  const loc = $('heroSearchLocation')?.value || 'All';
  showPage('directory');
  if ($('dirSearch')) $('dirSearch').value = q;
  if ($('dirTypeFilter')) $('dirTypeFilter').value = t;
  if ($('dirLocationFilter')) $('dirLocationFilter').value = loc;
  renderDirectory();
}

function filterDirectoryByType(type) {
  showPage('directory');
  if ($('dirTypeFilter')) $('dirTypeFilter').value = type;
  renderDirectory();
}

function updateDirectoryFilters() {
  renderDirectory();
}

function resetDirectoryFilters() {
  if ($('dirSearch')) $('dirSearch').value = '';
  if ($('dirTypeFilter')) $('dirTypeFilter').value = 'All';
  if ($('dirLocationFilter')) $('dirLocationFilter').value = 'All';
  if ($('dirAdmissionFilter')) $('dirAdmissionFilter').value = 'All';
  if ($('dirSortFilter')) $('dirSortFilter').value = 'rating';
  renderDirectory();
}

function renderDirectory() {
  const q = ($('dirSearch')?.value || '').trim().toLowerCase();
  const typeVal = $('dirTypeFilter')?.value || 'All';
  const locVal = $('dirLocationFilter')?.value || 'All';
  const admVal = $('dirAdmissionFilter')?.value || 'All';
  const sortVal = $('dirSortFilter')?.value || 'rating';

  // Quick type chips
  const chipsEl = $('dirTypeChips');
  if (chipsEl) {
    chipsEl.innerHTML = ['All', ...types].map(t => {
      const count = t === 'All' ? db.institutions.length : db.institutions.filter(i => i.type === t).length;
      return `<button class="chip ${typeVal === t ? 'active' : ''}" onclick="$('dirTypeFilter').value='${t}';renderDirectory()">${t === 'All' ? 'সব প্রতিষ্ঠান' : bnType(t)} (${toBnDigits(count)})</button>`;
    }).join('');
  }

  let filtered = db.institutions.filter(inst => {
    const matchType = typeVal === 'All' || inst.type === typeVal;
    const matchLoc = locVal === 'All' || inst.location.toLowerCase() === locVal.toLowerCase();
    const matchAdm = admVal === 'All' || (inst.admissionStatus || '') === admVal;
    const haystack = [
      inst.name,
      inst.type,
      bnType(inst.type),
      inst.location,
      bnLocation(inst.location),
      inst.eiin,
      inst.board,
      inst.tagline,
      ...(inst.programs || []).map(p => p.name)
    ].join(' ').toLowerCase();
    const matchQ = !q || haystack.includes(q);
    return matchType && matchLoc && matchAdm && matchQ;
  });

  filtered.sort((a, b) => {
    if (sortVal === 'students') return (b.studentsCount || 0) - (a.studentsCount || 0);
    if (sortVal === 'name') return a.name.localeCompare(b.name);
    return (b.rating || 0) - (a.rating || 0);
  });

  const metaEl = $('dirMetaSummary');
  if (metaEl) {
    metaEl.innerHTML = isEn()
      ? `<span>Showing <b>${filtered.length}</b> of <b>${db.institutions.length}</b> institutions</span>
      <span>Click any institution to explore its profile, programs, faculty and reviews.</span>`
      : `<span>মোট <b>${toBnDigits(db.institutions.length)}</b>টির মধ্যে <b>${toBnDigits(filtered.length)}</b>টি প্রতিষ্ঠান দেখানো হচ্ছে</span>
      <span>প্রোফাইল, প্রোগ্রাম, শিক্ষকমণ্ডলী ও রিভিউ দেখতে যেকোনো প্রতিষ্ঠানে ক্লিক করুন।</span>`;
  }

  const gridEl = $('directoryGrid');
  if (gridEl) {
    if (!filtered.length) {
      gridEl.innerHTML = `<div class="panel" style="grid-column:1/-1;text-align:center;padding:40px">
        <h3>কোনো মিল পাওয়া যায়নি</h3>
        <p class="muted">ফিল্টার রিসেট করুন অথবা Education.bd-এ নতুন প্রতিষ্ঠান নিবন্ধন করুন।</p>
        <div class="btnrow" style="justify-content:center;margin-top:12px">
          <button class="button ghost sm" onclick="resetDirectoryFilters()">ফিল্টার রিসেট</button>
          <button class="button sm" onclick="openCreateInstitutionFlow()">+ প্রতিষ্ঠান নিবন্ধন করুন</button>
        </div>
      </div>`;
    } else {
      gridEl.innerHTML = filtered.map(renderInstitutionCardHTML).join('');
    }
  }
}

// ==================== COURSE DISCOVERY CATALOG ====================

function resetCourseFilters() {
  if ($('courseSearchInput')) $('courseSearchInput').value = '';
  if ($('courseModeSelect')) $('courseModeSelect').value = 'All';
  if ($('courseInstTypeSelect')) $('courseInstTypeSelect').value = 'All';
  if ($('courseCategorySelect')) $('courseCategorySelect').value = 'All';
  renderCourseCatalog();
}

function renderCourseCatalog() {
  const q = ($('courseSearchInput')?.value || '').trim().toLowerCase();
  const modeVal = $('courseModeSelect')?.value || 'All';
  const instTypeVal = $('courseInstTypeSelect')?.value || 'All';
  const catVal = $('courseCategorySelect')?.value || 'All';

  const modeChips = $('courseCatalogModeChips');
  if (modeChips) {
    modeChips.innerHTML = ['All', 'Online', 'Offline', 'Hybrid'].map(m => {
      const cnt = m === 'All' ? db.courses.length : db.courses.filter(c => c.mode === m).length;
      return `<button class="chip ${modeVal === m ? 'active' : ''}" onclick="$('courseModeSelect').value='${m}';renderCourseCatalog()">${m === 'All' ? 'সব মাধ্যম' : bnMode(m)} (${toBnDigits(cnt)})</button>`;
    }).join('');
  }

  const filtered = db.courses.filter(c => {
    const matchMode = modeVal === 'All' || c.mode === modeVal;
    const matchInstType = instTypeVal === 'All' || c.instType === instTypeVal;
    const matchCat = catVal === 'All' || c.category === catVal;
    const hay = [c.title, c.institutionName, c.instructor, c.category, c.summary, c.level].join(' ').toLowerCase();
    const matchQ = !q || hay.includes(q);
    return matchMode && matchInstType && matchCat && matchQ;
  });

  const meta = $('courseCatalogMeta');
  if (meta) {
    meta.innerHTML = isEn()
      ? `<span>Showing <b>${filtered.length}</b> of <b>${db.courses.length}</b> courses</span>
      <span>Filter by Online, Offline, or Hybrid delivery mode</span>`
      : `<span>মোট <b>${toBnDigits(db.courses.length)}</b>টির মধ্যে <b>${toBnDigits(filtered.length)}</b>টি কোর্স দেখানো হচ্ছে</span>
      <span>অনলাইন, অফলাইন অথবা হাইব্রিড মাধ্যম অনুযায়ী ফিল্টার করুন</span>`;
  }

  const grid = $('courseCatalogGrid');
  if (grid) {
    if (!filtered.length) {
      grid.innerHTML = `<div class="panel" style="grid-column:1/-1;text-align:center;padding:40px">
        <h3>আপনার ফিল্টারের সাথে কোনো কোর্স মেলেনি</h3>
        <p class="muted">সব অনলাইন, অফলাইন ও হাইব্রিড কোর্স দেখতে ফিল্টার রিসেট করুন।</p>
        <button class="button ghost sm" onclick="resetCourseFilters()">ফিল্টার রিসেট করুন</button>
      </div>`;
    } else {
      grid.innerHTML = filtered.map(renderCourseCardHTML).join('');
    }
  }
}

// ==================== PUBLIC INSTITUTION PROFILE ====================

function openPublicProfile(instId, tabName) {
  currentProfileId = instId;
  currentProfileTab = tabName || 'Overview';
  profileCourseMode = 'All';
  showPage('profile');
}

function switchProfileTab(tabName) {
  currentProfileTab = tabName;
  renderPublicProfile(currentProfileId);
}

function previewInstitutionInAdminDemo(instId) {
  const inst = by(db.institutions, instId);
  if (!inst) return;
  db.institute.name = inst.name;
  db.institute.type = inst.type;
  db.institute.campus = inst.location + ' Campus';
  db.institute.session = inst.session || '2026–2027';
  db.institute.board = inst.board || 'Dhaka';
  db.institute.eiin = inst.eiin || '';
  db.institute.phone = inst.phone || '';
  db.institute.address = inst.address || '';
  persist('Switched active demo institution to ' + inst.name);
  showPage('demo');
  notify('Loaded ' + inst.name + ' in Admin Dashboard');
}

function renderPublicAcademicStructureBlock(inst) {
  const s = inst?.academicStructure;
  if (!s || typeof s !== 'object') return '';

  if (s.kind === 'university' && Array.isArray(s.faculties) && s.faculties.length) {
    return `
      <div style="margin-top:16px">
        <h4 style="font-size:13px;margin:0 0 10px">অনুষদ, বিভাগ ও ডিগ্রি প্রোগ্রামসমূহ</h4>
        <div style="display:flex;flex-direction:column;gap:10px">
          ${s.faculties.map(fac => `
            <div style="padding:12px 14px;border-radius:11px;background:#f7fbf9;border:1px solid #dfece5">
              <b style="font-size:12.5px;color:#0b4f3d;display:block;margin-bottom:6px">🏛️ ${esc(fac.name)}</b>
              ${(fac.departments || []).length ? `
                <div style="display:flex;flex-direction:column;gap:6px">
                  ${fac.departments.map(dept => {
                    const degs = (dept.degrees || []).map(d => {
                      const subTxt = Array.isArray(d.subCategories) && d.subCategories.length
                        ? ' [' + d.subCategories.map(sc => `${sc.name}${sc.count ? ` · ${toBnDigits(sc.count)} ${sc.system === 'Semester-wise' ? 'সেমিস্টার' : 'বছর'}` : ''}`).join(', ') + ']'
                        : (d.count ? ` (${bnSys(d.system)} · ${toBnDigits(d.count)} ${d.system === 'Semester-wise' ? 'সেমিস্টার' : 'বছর'})` : ` (${bnSys(d.system)})`);
                      return `${bnDegree(d.degree)}${subTxt}`;
                    });
                    return `<div style="font-size:12px;color:#27443c"><b>• ${esc(dept.name)}</b>${degs.length ? ` <span class="muted">— ${esc(degs.join(' | '))}</span>` : ''}</div>`;
                  }).join('')}
                </div>
              ` : '<div class="muted" style="font-size:11.5px">অনুমোদনের পর বিভাগ যুক্ত করা হবে</div>'}
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  if (s.kind === 'school_kg') {
    return `
      <div style="margin-top:16px">
        <h4 style="font-size:13px;margin:0 0 8px">শ্রেণি পরিসর ও শিক্ষাবর্ষ</h4>
        <div class="instTags">
          <span class="instTag">📚 ${esc(s.classRangeFrom || '১ম শ্রেণি')} থেকে ${esc(s.classRangeTo || '১০ম শ্রেণি')}</span>
          ${s.sessionStartMonth ? `<span class="instTag">📅 শিক্ষাবর্ষ শুরু: ${esc(s.sessionStartMonth)} ${esc(toBnDigits(s.sessionYear || ''))}</span>` : ''}
          ${(s.curriculums || []).map(c => `<span class="instTag">✓ ${esc(c)}</span>`).join('')}
          ${(s.groups || []).map(g => `<span class="instTag">🎓 ${esc(g)}</span>`).join('')}
        </div>
      </div>
    `;
  }

  if (s.kind === 'coaching' && Array.isArray(s.groups) && s.groups.length) {
    return `
      <div style="margin-top:16px">
        <h4 style="font-size:13px;margin:0 0 10px">কোচিং প্রোগ্রাম, ব্যাচ ও ক্লাস মাধ্যম</h4>
        <div style="display:flex;flex-direction:column;gap:8px">
          ${s.groups.map(grp => `
            <div style="padding:10px 13px;border-radius:10px;background:#f7fbf9;border:1px solid #dfece5">
              <b style="font-size:12.5px;color:#0b4f3d;display:block;margin-bottom:5px">🎯 ${esc(grp.name)}</b>
              <div style="display:flex;flex-direction:column;gap:4px">
                ${(grp.items || []).map(it => {
                  const modes = (it.modes || []).map(m => bnMode(m)).join(', ');
                  return `<div style="font-size:12px;color:#27443c"><b>• ${esc(it.name)}</b>${modes ? ` <span class="muted">— মাধ্যম: ${esc(modes)}</span>` : ''}${it.duration ? ` <span class="muted">(${esc(it.duration)})</span>` : ''}</div>`;
                }).join('') || '<span class="muted" style="font-size:11.5px">অনুমোদনের পর ব্যাচ যুক্ত করা হবে</span>'}
              </div>
            </div>
          `).join('')}
        </div>
        ${Array.isArray(s.highlights) && s.highlights.length ? `
          <div class="instTags" style="margin-top:10px">
            ${s.highlights.map(h => `<span class="instTag">✓ ${esc(h)}</span>`).join('')}
          </div>
        ` : ''}
      </div>
    `;
  }

  if ((s.kind === 'college' || s.kind === 'polytechnic' || s.kind === 'training') && Array.isArray(s.groups) && s.groups.length) {
    return `
      <div style="margin-top:16px">
        <h4 style="font-size:13px;margin:0 0 10px">${s.kind === 'polytechnic' ? 'ইঞ্জিনিয়ারিং টেকনোলজি ও ডিপ্লোমা প্রোগ্রাম' : (s.kind === 'training' ? 'প্রশিক্ষণ ট্র্যাক ও কোর্সসমূহ' : 'একাডেমিক গ্রুপ ও প্রোগ্রামসমূহ')}</h4>
        <div style="display:flex;flex-direction:column;gap:8px">
          ${s.groups.map(grp => `
            <div style="padding:10px 13px;border-radius:10px;background:#f7fbf9;border:1px solid #dfece5">
              <b style="font-size:12.5px;color:#0b4f3d;display:block;margin-bottom:4px">${esc(grp.name)}</b>
              <div style="font-size:12px;color:#27443c">
                ${(grp.items || []).map(it => `${esc(it.name)} (${esc(bnSys(it.system))}${it.count ? ` · ${esc(toBnDigits(it.count))}` : ''})`).join(' · ') || 'অনুমোদনের পর যুক্ত করা হবে'}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  return '';
}

function renderPublicProfile(instId) {
  const root = $('publicProfileContainer');
  if (!root) return;
  const inst = by(db.institutions, instId) || db.institutions[0];
  if (!inst) return;
  currentProfileId = inst.id;

  const instCourses = db.courses.filter(c => c.institutionId === inst.id);
  const filteredCourses = instCourses.filter(c => profileCourseMode === 'All' || c.mode === profileCourseMode);
  const instNotices = ensureInstitutionNotices(inst);
  const instNews = ensureInstitutionNews(inst);
  const reviews = inst.reviews || [];
  const avgRating = reviews.length
    ? (reviews.reduce((s, r) => s + Number(r.rating || 5), 0) / reviews.length).toFixed(1)
    : Number(inst.rating || 4.8).toFixed(1);

  const tabs = [
    ['Overview', '🏛️ প্রতিষ্ঠান পরিচিতি'],
    ['Notices', '📢 নোটিশ বোর্ড (' + toBnDigits(instNotices.length) + ')'],
    ['News', '📰 সংবাদ ও ইভেন্ট (' + toBnDigits(instNews.length) + ')'],
    ['Admissions', '🎟️ ভর্তি তথ্য (' + toBnDigits((inst.programs || []).length) + ')'],
    ['Courses', '💻 কোর্সসমূহ (' + toBnDigits(instCourses.length) + ')'],
    ['Teachers', '👩‍🏫 শিক্ষক ও প্রশিক্ষক (' + toBnDigits((inst.teachers || []).length) + ')'],
    ['Reviews', '★ রিভিউ ও রেটিং (' + toBnDigits(reviews.length) + ')']
  ];

  let tabBody = '';

  if (currentProfileTab === 'Overview') {
    tabBody = `
      <div class="profileLayout">
        <div>
          <div class="panel" style="margin-top:0">
            <h3>About ${esc(inst.name)}</h3>
            ${inst.tagline ? `<p style="font-weight:700;color:#0b5d47;font-size:13px;margin:8px 0 0">${esc(inst.tagline)}</p>` : ''}
            <p class="muted" style="line-height:1.75;font-size:13px;margin-top:8px">${esc(inst.about)}</p>
            ${Array.isArray(inst.founders) && inst.founders.length ? `
              <div style="margin-top:14px">
                <h4 style="font-size:13px;margin:0 0 8px">Founders</h4>
                <div class="instTags">
                  ${inst.founders.map(f => `<span class="instTag">👤 ${esc(f)}</span>`).join('')}
                </div>
              </div>
            ` : ''}
            ${renderPublicAcademicStructureBlock(inst)}
            <h4 style="font-size:13px;margin:18px 0 10px">Campus Facilities &amp; Learning Environment</h4>
            <div class="instTags">
              ${(inst.facilities || []).length
                ? (inst.facilities || []).map(f => `<span class="instTag">✓ ${esc(f)}</span>`).join('')
                : '<span class="muted">Facilities will be updated after verification.</span>'}
            </div>
          </div>

          <!-- Official Institutional Notice Board on Overview -->
          <div class="instNoticeBoardPanel">
            <div class="panel-head" style="margin-bottom:12px">
              <div>
                <span class="eyebrow">OFFICIAL CIRCULARS &amp; ANNOUNCEMENTS</span>
                <h3 style="margin:3px 0 0">📢 ${esc(inst.name)} — Notice Board</h3>
              </div>
              <div class="btnrow">
                <button class="table-button" onclick="openPostInstitutionNoticeModal('${inst.id}')">+ Post Notice</button>
                <button class="button ghost sm" onclick="switchProfileTab('Notices')">All Notices (${instNotices.length}) →</button>
              </div>
            </div>
            <div>
              ${instNotices.slice(0, 3).map(n => renderInstitutionNoticeItemHTML(inst.id, n)).join('')}
            </div>
          </div>

          <div class="panel">
            <div class="panel-head">
              <h3>Academic Programs &amp; Open Admissions (${esc(inst.session)})</h3>
              <button class="button sm" onclick="openPublicAdmissionModal('${inst.id}')">Apply for Admission →</button>
            </div>
            ${table(
      ['Program / Class', 'Seats', 'Fee Structure', 'Deadline', 'Action'],
      (inst.programs || []).map(p => `<tr>
                <td><b>${esc(p.name)}</b><div class="muted">${esc(p.eligibility)}</div></td>
                <td>${esc(p.seats)}</td>
                <td>${esc(p.fee)}</td>
                <td>${esc(p.deadline)}</td>
                <td><button class="table-button" onclick="openPublicAdmissionModal('${inst.id}','${esc(p.name)}')">Apply</button></td>
              </tr>`)
    )}
          </div>
        </div>

        <div>
          <div class="panel" style="margin-top:0">
            <h3>Institution Details &amp; Contact</h3>
            <div style="font-size:12px;line-height:2;color:#385349;margin-top:10px">
              <div><b>Category:</b> ${esc(inst.type)}${inst.institutionCategory || inst.subType ? ` · ${esc(inst.institutionCategory || inst.subType)}` : ''}</div>
              <div><b>Verification Status:</b> ${inst.verified ? '<span style="color:#087b5b;font-weight:700">✓ Verified / Approved</span>' : `<span style="color:#b45309;font-weight:700">⏳ ${esc(inst.approvalStatus || 'Pending / Unverified')}</span>`}</div>
              ${inst.eiin ? `<div><b>EIIN / Code:</b> ${esc(inst.eiin)}</div>` : ''}
              ${inst.board ? `<div><b>Board / Authority:</b> ${esc(inst.board)}</div>` : ''}
              ${inst.session ? `<div><b>Academic Session:</b> ${esc(inst.session)}</div>` : ''}
              ${Array.isArray(inst.certifications) && inst.certifications.length ? `<div><b>Certifications Submitted:</b> ${inst.certifications.length} document(s)</div>` : ''}
              <div><b>Location:</b> ${esc(inst.address || inst.location || 'Bangladesh')}</div>
              <div><b>Phone:</b> ${esc(inst.phone || '—')}</div>
              <div><b>Email:</b> ${esc(inst.email || '—')}</div>
              ${inst.website ? `<div><b>Website:</b> <span style="color:var(--green)">${esc(inst.website)}</span></div>` : ''}
            </div>
            <div class="btnrow" style="margin-top:16px">
              <button class="button sm" onclick="openPublicAdmissionModal('${inst.id}')">Submit Admission Form</button>
              <button class="button ghost sm" onclick="openJoinInstitutionModal('${inst.id}')">Request to Join</button>
            </div>
          </div>

          <div class="panel">
            <div class="panel-head">
              <h3>📌 Latest Pinned Circulars</h3>
              <button class="linkbtn" onclick="switchProfileTab('Notices')">Notice Board →</button>
            </div>
            <div class="notice-list">
              ${instNotices.slice(0, 3).map(n => `
                <article style="cursor:pointer" onclick="openInstitutionNoticeDetailModal('${inst.id}','${n.id}')">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px">
                    <span class="noticeCatBadge ${esc(n.category)}">${esc(n.category)}</span>
                    <small class="muted">${esc(n.date)}</small>
                  </div>
                  <b style="font-size:12px;color:var(--ink)">${esc(n.title)}</b>
                </article>
              `).join('')}
            </div>
          </div>

          <div class="panel">
            <div class="panel-head">
              <h3>Featured Faculty</h3>
              <button class="linkbtn" onclick="switchProfileTab('Teachers')">See all →</button>
            </div>
            <div class="notice-list">
              ${(inst.teachers || []).slice(0, 3).map((rawT, idx) => {
      const t = enrichTeacherProfileData(inst, rawT, idx);
      return `
                <article style="display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer" onclick="openTeacherBioModal('${inst.id}',${idx})">
                  <div style="display:flex;align-items:center;gap:11px;min-width:0">
                    <img src="${esc(t.photo)}" alt="${esc(t.name)}" style="width:42px;height:42px;border-radius:11px;object-fit:cover;border:1.5px solid #cbe5d8;flex-shrink:0" onerror="this.onerror=null;this.src='${t.fallbackSvg}'">
                    <div style="min-width:0">
                      <b style="display:block;font-size:12.5px;color:var(--ink)">${esc(t.name)}</b>
                      <div class="muted" style="font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(t.role)} · ${esc(t.qualification)}</div>
                    </div>
                  </div>
                  <button class="table-button" onclick="event.stopPropagation();openTeacherBioModal('${inst.id}',${idx})">Profile</button>
                </article>
              `;
    }).join('')}
            </div>
          </div>
        </div>
      </div>

      ${renderInstitutionNewsSectionHTML(inst)}
    `;
  } else if (currentProfileTab === 'News') {
    tabBody = `
      ${renderInstitutionNewsSectionHTML(inst, true)}
    `;
  } else if (currentProfileTab === 'Notices') {
    const noticeCats = ['All', 'Admission', 'Examination', 'Academic', 'Holiday'];
    const filteredNotices = instNotices.filter(n => {
      const mCat = profileNoticeCategory === 'All' || n.category === profileNoticeCategory;
      const mQ = !profileNoticeSearch || [n.title, n.body, n.memoNo, n.category].join(' ').toLowerCase().includes(profileNoticeSearch.toLowerCase());
      return mCat && mQ;
    });

    tabBody = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <span class="eyebrow">OFFICIAL INSTITUTIONAL NOTICE BOARD</span>
            <h3 style="margin:4px 0 3px">📢 Notices &amp; Circulars Posted by ${esc(inst.name)}</h3>
            <p class="muted" style="margin:0">Official admission circulars, examination routines, academic schedules and holiday announcements.</p>
          </div>
          <button class="button sm" onclick="openPostInstitutionNoticeModal('${inst.id}')">+ Post New Notice</button>
        </div>

        <div class="inputrow" style="align-items:center;justify-content:space-between">
          <div class="chips" style="margin:0">
            ${noticeCats.map(c => `<button class="chip ${profileNoticeCategory === c ? 'active' : ''}" onclick="profileNoticeCategory='${c}';renderPublicProfile('${inst.id}')">${c === 'All' ? 'All Notices (' + instNotices.length + ')' : c}</button>`).join('')}
          </div>
          <input placeholder="Search notices by title or memo number..." value="${esc(profileNoticeSearch)}" oninput="profileNoticeSearch=this.value;renderPublicProfile('${inst.id}')" style="max-width:300px">
        </div>

        <div style="margin-top:14px">
          ${filteredNotices.length
        ? filteredNotices.map(n => renderInstitutionNoticeItemHTML(inst.id, n)).join('')
        : '<div class="empty-state">No notices match your current filter.</div>'}
        </div>
      </div>
    `;
  } else if (currentProfileTab === 'Admissions') {
    tabBody = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Admission Information — Session ${esc(inst.session)}</h3>
            <p class="muted" style="margin:4px 0 0">Review available seats, eligibility requirements and submit your online application directly.</p>
          </div>
          <button class="button" onclick="openPublicAdmissionModal('${inst.id}')">+ Start Admission Application</button>
        </div>
        ${table(
      ['Program / Class / Department', 'Available Seats', 'Tuition / Fee', 'Eligibility Criteria', 'Application Deadline', 'Apply'],
      (inst.programs || []).map(p => `<tr>
            <td><b>${esc(p.name)}</b></td>
            <td><span class="pill">${esc(p.seats)} seats</span></td>
            <td><b>${esc(p.fee)}</b></td>
            <td>${esc(p.eligibility)}</td>
            <td>${esc(p.deadline)}</td>
            <td><button class="button sm" onclick="openPublicAdmissionModal('${inst.id}','${esc(p.name)}')">Apply Now</button></td>
          </tr>`)
    )}
      </div>
      <div class="two-col">
        <div class="panel">
          <h3>Required Documents for Verification</h3>
          <ul style="font-size:12px;line-height:1.9;color:#425e53;padding-left:18px">
            <li>Birth Certificate or National ID Card (digital copy)</li>
            <li>Recent passport-size photograph</li>
            <li>Previous academic transcript / mark sheet / certificate</li>
            <li>Parent / Guardian contact &amp; NID details</li>
          </ul>
        </div>
        <div class="panel">
          <h3>How Online Admission Works on Education.bd</h3>
          <p class="muted" style="line-height:1.7">1. Submit the online admission application form.<br>
            2. Your application immediately enters ${esc(inst.name)}'s Admission Pipeline.<br>
            3. Once verified and approved by the institution, you can pay admission fees and complete enrollment.</p>
          <button class="button ghost sm" onclick="previewInstitutionInAdminDemo('${inst.id}')">View in Institution Admin Demo ↗</button>
        </div>
      </div>
    `;
  } else if (currentProfileTab === 'Courses') {
    tabBody = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Courses &amp; Special Programs at ${esc(inst.name)}</h3>
            <p class="muted" style="margin:4px 0 0">Filter by Online, Offline, or Hybrid delivery mode and enroll with instant confirmation.</p>
          </div>
          <div class="chips" style="margin:0">
            ${['All', 'Online', 'Offline', 'Hybrid'].map(m =>
      `<button class="chip ${profileCourseMode === m ? 'active' : ''}" onclick="profileCourseMode='${m}';renderPublicProfile('${inst.id}')">${m}</button>`
    ).join('')}
          </div>
        </div>
        ${filteredCourses.length
        ? `<div class="courseGrid" style="margin-top:16px">${filteredCourses.map(renderCourseCardHTML).join('')}</div>`
        : `<div class="empty-state">No ${esc(profileCourseMode)} courses listed for this institution yet. Try switching the mode filter to "All".</div>`
      }
      </div>
    `;
  } else if (currentProfileTab === 'Teachers') {
    tabBody = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <span class="eyebrow">ACADEMIC LEADERSHIP &amp; EDUCATORS</span>
            <h3 style="margin:3px 0 0">👩‍🏫 Faculty, Teachers &amp; Instructors at ${esc(inst.name)}</h3>
            <p class="muted" style="margin:4px 0 0">Verified academic credentials, subject specializations, and previous teaching experience.</p>
          </div>
        </div>
        <div class="teacherGrid">
          ${(inst.teachers || []).map((rawT, idx) => {
      const t = enrichTeacherProfileData(inst, rawT, idx);
      const firstPrev = (t.previousExperience || [])[0];
      return `<div class="proTeacherCard">
              <div>
                <div class="proTeacherCardTop">
                  <div class="proTeacherPhotoWrap">
                    <img class="proTeacherPhoto" src="${esc(t.photo)}" alt="${esc(t.name)}" onerror="this.onerror=null;this.src='${t.fallbackSvg}'">
                    <span class="proTeacherVerifiedDot" title="Verified Faculty">✓</span>
                  </div>
                  <div class="proTeacherTitleBlock">
                    <h4>${esc(t.name)}</h4>
                    <div class="proTeacherRoleText">${esc(t.role)}</div>
                    <div class="proTeacherMetaPills">
                      <span class="instTag" style="margin:0">🏛️ ${esc(t.dept)}</span>
                      <span class="instTag" style="margin:0">⏳ ${esc(t.exp)} exp</span>
                    </div>
                  </div>
                </div>

                <div class="proTeacherQualBox" style="margin-top:13px">
                  <div style="font-weight:800;color:#183a2e;margin-bottom:4px">🎓 ${esc(t.qualification)}</div>
                  <div style="color:#49655a">${esc(t.bio)}</div>
                </div>

                ${firstPrev ? `
                  <div class="proTeacherPrevExpPreview" style="margin-top:10px">
                    <small>Previous Experience</small>
                    <b>${esc(firstPrev.role)}</b> · ${esc(firstPrev.institution)} <span class="muted">(${esc(firstPrev.period)})</span>
                  </div>
                ` : ''}
              </div>

              <div class="proTeacherFooter">
                <span class="muted" style="font-size:11px;font-weight:700">${(t.previousExperience || []).length ? `📋 ${(t.previousExperience || []).length} Prior Role(s)` : '🌟 Current Faculty'}</span>
                <button class="button sm" onclick="openTeacherBioModal('${inst.id}',${idx})">View Full Profile →</button>
              </div>
            </div>`;
    }).join('')}
        </div>
      </div>
    `;
  } else if (currentProfileTab === 'Reviews') {
    tabBody = `
      <div class="profileLayout">
        <div>
          <div class="panel" style="margin-top:0">
            <div class="panel-head">
              <h3>Verified Reviews (${reviews.length})</h3>
              <span class="ratingPill" style="font-size:13px">★ ${avgRating} / 5.0</span>
            </div>
            ${reviews.length ? reviews.map(r => `
              <div class="reviewCard">
                <div class="reviewHeader">
                  <div>
                    <b>${esc(r.author)}</b>
                    <span class="muted"> · ${esc(r.role)}</span>
                  </div>
                  <span class="ratingPill">★ ${esc(r.rating)}.0</span>
                </div>
                <p style="font-size:12px;line-height:1.65;color:#365147;margin:0 0 6px">${esc(r.comment)}</p>
                <small class="muted">Posted on ${esc(r.date)}</small>
              </div>
            `).join('') : '<div class="empty-state">No reviews yet. Be the first to share your experience!</div>'}
          </div>
        </div>
        <div>
          <div class="panel" style="margin-top:0">
            <h3>Write a Review</h3>
            <p class="muted">Share your feedback as a student, parent or alumnus of ${esc(inst.name)}.</p>
            <form onsubmit="submitInstitutionReview(event,'${inst.id}')">
              <div class="field">
                <label>Your Name *</label>
                <input name="author" required placeholder="e.g. Mahmudul Islam">
              </div>
              <div class="field">
                <label>Your Role *</label>
                <select name="role" required>
                  <option value="Student">Student</option>
                  <option value="Parent / Guardian">Parent / Guardian</option>
                  <option value="Alumnus">Alumnus</option>
                  <option value="Visitor">Applicant / Visitor</option>
                </select>
              </div>
              <div class="field">
                <label>Rating *</label>
                <select name="rating" required>
                  <option value="5">★★★★★ (5 - Excellent)</option>
                  <option value="4">★★★★☆ (4 - Very Good)</option>
                  <option value="3">★★★☆☆ (3 - Good)</option>
                  <option value="2">★★☆☆☆ (2 - Fair)</option>
                </select>
              </div>
              <div class="field">
                <label>Your Review *</label>
                <textarea name="comment" rows="3" required placeholder="Write about academics, faculty, campus facilities..."></textarea>
              </div>
              <button class="button" type="submit">Publish Review →</button>
            </form>
          </div>
        </div>
      </div>
    `;
  }

  const heroSlides = ensureInstitutionHeroSlides(inst);
  const activeSlideIdx = ((profileHeroSlideIdx % heroSlides.length) + heroSlides.length) % heroSlides.length;
  const activeSlide = heroSlides[activeSlideIdx] || heroSlides[0];
  const heroSvgFallback = "data:image/svg+xml;utf8," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="500" viewBox="0 0 1200 500">
      <defs>
        <linearGradient id="hg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#053f35"/>
          <stop offset="55%" stop-color="#087b5b"/>
          <stop offset="100%" stop-color="#149974"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="500" fill="url(#hg)"/>
      <circle cx="980" cy="110" r="210" fill="rgba(255,255,255,0.08)"/>
      <circle cx="210" cy="420" r="260" fill="rgba(255,255,255,0.06)"/>
    </svg>`
  );

  root.innerHTML = `
    <div class="profileHero">
      <div class="profileCover hasHeroCarousel">
        <div class="profileHeroSlides">
          ${heroSlides.map((s, idx) => `
            <div class="profileHeroSlide ${idx === activeSlideIdx ? 'active' : ''}">
              <img src="${esc(s.image)}" alt="${esc(s.caption)}" onerror="this.onerror=null;this.src='${heroSvgFallback}'">
            </div>
          `).join('')}
        </div>
        <div class="profileHeroOverlay"></div>

        <div class="profileHeroTopBar">
          <div class="profileHeroSlideCaption">
            <span>📸 ${esc(activeSlide.caption)}</span>
            <span style="opacity:0.78">(${activeSlideIdx + 1}/${heroSlides.length})</span>
          </div>
          <div class="profileHeroCarouselControls">
            <div class="profileHeroDotsRow">
              ${heroSlides.map((s, idx) => `
                <button
                  type="button"
                  class="profileHeroDot ${idx === activeSlideIdx ? 'active' : ''}"
                  title="${esc(s.caption)}"
                  onclick="setProfileHeroSlide('${inst.id}', ${idx})"
                ></button>
              `).join('')}
            </div>
            <button type="button" class="heroCarouselArrow" title="Previous Campus Photo" onclick="stepProfileHeroSlide('${inst.id}', -1)">‹</button>
            <button type="button" class="heroCarouselArrow" title="Next Campus Photo" onclick="stepProfileHeroSlide('${inst.id}', 1)">›</button>
          </div>
        </div>

        <div class="profileHeroBottomContent">
          <div class="profileIdentity">
            <div class="profileAvatar">${iconFor[inst.type] || '🏫'}</div>
            <div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                <span class="verifiedBadge" style="background:#ffffff24;color:#fff">✦ ${esc(bnType(inst.type))}${inst.institutionCategory ? ' · ' + esc(inst.institutionCategory) : ''}</span>
                ${inst.verified
                  ? '<span class="verifiedBadge">✓ Education.bd যাচাইকৃত</span>'
                  : `<span class="unverifiedBadge">⏳ ${esc(bnStatus(inst.approvalStatus || 'Pending / Unverified'))}</span>`}
                <span class="verifiedBadge" style="background:#fff4d6;color:#8c5800">★ ${toBnDigits(avgRating)} (${toBnDigits(reviews.length)}টি রিভিউ)</span>
              </div>
              <h1>${esc(inst.name)}</h1>
              <div class="profileSubMeta">
                <span>📍 ${esc(inst.address)}</span>
                <span>🏛️ EIIN/কোড: ${esc(inst.eiin)}</span>
                <span>📅 স্থাপিত: ${esc(toBnDigits(inst.established))}</span>
                <span>🎓 ${esc(inst.board)}</span>
              </div>
            </div>
          </div>
          <div class="btnrow">
            <button class="button pink" onclick="openPublicAdmissionModal('${inst.id}')">ভর্তির আবেদন করুন ↗</button>
            <button class="button ghost" onclick="openJoinInstitutionModal('${inst.id}')">প্রতিষ্ঠানে যুক্ত হোন</button>
          </div>
        </div>
      </div>
      <div class="profileQuickStats">
        <div class="profileStatBox"><small>Active Students</small><strong>${Number(inst.studentsCount || 0).toLocaleString()}</strong></div>
        <div class="profileStatBox"><small>Teachers &amp; Faculty</small><strong>${esc(inst.teachersCount)}</strong></div>
        <div class="profileStatBox"><small>ভর্তির অবস্থা</small><strong style="color:var(--green)">${esc(bnStatus(inst.admissionStatus))}</strong></div>
        <div class="profileStatBox"><small>বর্তমান শিক্ষাবর্ষ</small><strong>${esc(toBnDigits(inst.session))}</strong></div>
      </div>
    </div>

    <div class="profileTabs">
      ${tabs.map(([key, label]) =>
    `<button class="profileTabBtn ${currentProfileTab === key ? 'active' : ''}" onclick="switchProfileTab('${key}')">${label}</button>`
  ).join('')}
    </div>

    ${tabBody}
  `;
  if (typeof localizeDomToBangla === 'function') localizeDomToBangla(root);
}

// ==================== STEP 1 INTERACTIVE MODALS & SIMULATIONS ====================

function openPublicAdmissionModal(instId, defaultProgram = '') {
  const inst = by(db.institutions, instId) || db.institutions[0];
  if (!inst) return;
  const progOptions = (inst.programs || []).map(p =>
    `<option value="${esc(p.name)}" ${p.name === defaultProgram ? 'selected' : ''}>${esc(p.name)} (${esc(p.fee)})</option>`
  ).join('');

  modal(`
    <h2>Admission Application</h2>
    <p class="muted">${iconFor[inst.type] || '🏫'} <b>${esc(inst.name)}</b> · Session ${esc(inst.session)}</p>
    <form onsubmit="submitPublicAdmission(event,'${inst.id}')">
      <div class="formgrid">
        <div class="field wide">
          <label>Applying for Class / Program / Department *</label>
          <select name="class" required>
            ${progOptions || `<option value="General Admission">General Admission</option>`}
          </select>
        </div>
        <div class="field">
          <label>Applicant Full Name *</label>
          <input name="name" required placeholder="Student full name">
        </div>
        <div class="field">
          <label>Date of Birth *</label>
          <input name="dob" type="date" value="2010-05-15" required>
        </div>
        <div class="field">
          <label>Parent / Guardian Name *</label>
          <input name="guardian" required placeholder="Father / Mother / Guardian">
        </div>
        <div class="field">
          <label>Contact Phone Number *</label>
          <input name="phone" required placeholder="017XXXXXXXX">
        </div>
        <div class="field">
          <label>Email Address</label>
          <input name="email" type="email" placeholder="applicant@email.com">
        </div>
        <div class="field">
          <label>Previous GPA / Result</label>
          <input name="prevResult" placeholder="e.g. GPA 5.00 / Class 7 Pass">
        </div>
        <div class="field wide">
          <label>Present Address *</label>
          <input name="address" required placeholder="House, Road, Thana, District">
        </div>
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Cancel</button>
        <button class="button" type="submit">Submit Admission Application →</button>
      </footer>
    </form>
  `);
}

function submitPublicAdmission(e, instId) {
  e.preventDefault();
  const inst = by(db.institutions, instId) || db.institutions[0];
  const d = Object.fromEntries(new FormData(e.target).entries());
  const appId = nextSeq('APP', db.admissions);
  const newApp = {
    id: appId,
    name: d.name.trim(),
    class: d.class,
    phone: d.phone.trim(),
    guardian: d.guardian.trim(),
    status: 'Pending',
    invoiceId: '',
    studentId: '',
    institutionId: inst.id,
    institutionName: inst.name
  };
  db.admissions.unshift(newApp);
  persist(`New admission application ${appId} submitted to ${inst.name}`);
  modal(`
    <div style="text-align:center;padding:12px 6px">
      <div style="font-size:44px;margin-bottom:8px">✅</div>
      <h2>Admission Application Submitted!</h2>
      <p class="muted">Tracking ID: <b>${esc(appId)}</b> · Institution: <b>${esc(inst.name)}</b></p>
      <div class="panel" style="text-align:left">
        <div><b>Applicant:</b> ${esc(newApp.name)}</div>
        <div><b>Program / Class:</b> ${esc(newApp.class)}</div>
        <div><b>Guardian:</b> ${esc(newApp.guardian)} (${esc(newApp.phone)})</div>
        <div><b>Status:</b> <span class="pill Pending">Pending Verification</span></div>
      </div>
      <p class="muted">This application has been added to the shared database and can be reviewed inside the Institution Admin Demo.</p>
      <div class="btnrow" style="justify-content:center;margin-top:14px">
        <button class="button ghost" onclick="closeModal()">Done</button>
        <button class="button" onclick="closeModal();active='Admissions';previewInstitutionInAdminDemo('${inst.id}')">View in Admin Admissions ↗</button>
      </div>
    </div>
  `);
  refresh();
}

function openCourseDetailModal(courseId) {
  const c = by(db.courses, courseId);
  if (!c) return;
  modal(`
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">
      <span class="modeBadge ${esc(c.mode)}">● ${esc(c.mode)} Mode</span>
      <span class="verifiedBadge">${esc(c.category)}</span>
      <span class="ratingPill">★ ${Number(c.rating).toFixed(1)}</span>
    </div>
    <h2>${esc(c.title)}</h2>
    <p class="muted">Offered by <b style="color:var(--green);cursor:pointer" onclick="closeModal();openPublicProfile('${c.institutionId}')">${esc(c.institutionName)} ↗</b></p>
    <p style="font-size:13px;line-height:1.7">${esc(c.summary)}</p>
    <div class="courseMetaList" style="margin:14px 0">
      <div>👩‍🏫 Instructor: <b>${esc(c.instructor)}</b></div>
      <div>⏱️ Duration: <b>${esc(c.duration)}</b></div>
      <div>🗓️ Schedule: <b>${esc(c.schedule)}</b></div>
      <div>🎯 Level: <b>${esc(c.level)}</b></div>
      <div>💺 Capacity: <b>${esc(c.seats)} seats / batch</b></div>
      <div>💳 Course Fee: <b>${money(c.fee)}</b></div>
    </div>
    <h4 style="font-size:13px;margin:14px 0 8px">Course Syllabus &amp; Learning Modules</h4>
    <ul style="font-size:12px;line-height:1.85;color:#355247;padding-left:18px;margin-bottom:18px">
      ${(c.modules || []).map(m => `<li>${esc(m)}</li>`).join('')}
    </ul>
    <footer>
      <button class="button ghost" type="button" onclick="closeModal()">Close</button>
      <button class="button" type="button" onclick="openCourseEnrollModal('${c.id}')">Enroll in Course (${money(c.fee)}) →</button>
    </footer>
  `);
}

function openCourseEnrollModal(courseId) {
  const c = by(db.courses, courseId);
  if (!c) return;
  modal(`
    <h2>Course Enrollment</h2>
    <p class="muted"><b>${esc(c.title)}</b> · ${esc(c.institutionName)}</p>
    <form onsubmit="submitCourseEnrollment(event,'${c.id}')">
      <div class="formgrid">
        <div class="field">
          <label>Learner Full Name *</label>
          <input name="name" required placeholder="Your full name">
        </div>
        <div class="field">
          <label>Phone Number *</label>
          <input name="phone" required placeholder="017XXXXXXXX">
        </div>
        <div class="field">
          <label>Email Address *</label>
          <input name="email" type="email" required placeholder="you@example.com">
        </div>
        <div class="field">
          <label>Preferred Participation Mode *</label>
          <select name="mode">
            <option value="${esc(c.mode)}">${esc(c.mode)} (Default)</option>
            <option value="Online">Online Live</option>
            <option value="Offline">Offline Campus</option>
            <option value="Hybrid">Hybrid</option>
          </select>
        </div>
        <div class="field wide">
          <label>Current Education / Occupation</label>
          <input name="background" placeholder="e.g. HSC Student / University 2nd Year / Job Seeker">
        </div>
      </div>
      <div class="panel" style="padding:12px 14px;margin:6px 0 14px;font-size:12px">
        <b>Fee Summary:</b> ${money(c.fee)} · Schedule: ${esc(c.schedule)}
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Cancel</button>
        <button class="button" type="submit">Confirm Course Enrollment →</button>
      </footer>
    </form>
  `);
}

function submitCourseEnrollment(e, courseId) {
  e.preventDefault();
  const c = by(db.courses, courseId);
  if (!c) return;
  const d = Object.fromEntries(new FormData(e.target).entries());
  const enrId = uid('ENR');
  c.enrolled = Number(c.enrolled || 0) + 1;
  db.courseEnrollments.unshift({
    id: enrId,
    courseId: c.id,
    courseTitle: c.title,
    institutionId: c.institutionId,
    institutionName: c.institutionName,
    learner: d.name.trim(),
    phone: d.phone.trim(),
    email: d.email.trim(),
    mode: d.mode,
    date: today()
  });
  persist(`Enrolled ${d.name} in ${c.title} (${enrId})`);
  modal(`
    <div style="text-align:center;padding:12px">
      <div style="font-size:44px;margin-bottom:8px">🎓</div>
      <h2>Enrollment Confirmed!</h2>
      <p class="muted">Enrollment ID: <b>${esc(enrId)}</b></p>
      <div class="panel" style="text-align:left;font-size:12px;line-height:1.8">
        <div><b>Course:</b> ${esc(c.title)}</div>
        <div><b>Institution:</b> ${esc(c.institutionName)}</div>
        <div><b>Learner:</b> ${esc(d.name)} (${esc(d.phone)})</div>
        <div><b>Delivery Mode:</b> ${esc(d.mode)}</div>
        <div><b>Class Schedule:</b> ${esc(c.schedule)}</div>
      </div>
      <button class="button" onclick="closeModal()">Back to Courses</button>
    </div>
  `);
  refresh();
}

function openOpportunityModal(oppId) {
  const o = by(db.opportunities, oppId);
  if (!o) return;
  modal(`
    <span class="verifiedBadge">${esc(o.type)}</span>
    <h2 style="margin-top:8px">${esc(o.title)}</h2>
    <p class="muted">${esc(o.institutionName)} · Deadline: <b>${esc(o.deadline)}</b></p>
    <div class="panel" style="font-size:12px;line-height:1.7">
      <div><b>Benefit / Award:</b> ${esc(o.benefit)}</div>
      <div><b>Eligibility:</b> ${esc(o.eligibility)}</div>
      <p style="margin:8px 0 0">${esc(o.summary)}</p>
    </div>
    <form onsubmit="submitOpportunityApplication(event,'${o.id}')">
      <div class="formgrid">
        <div class="field"><label>Applicant Name *</label><input name="name" required placeholder="Your full name"></div>
        <div class="field"><label>Phone Number *</label><input name="phone" required placeholder="017XXXXXXXX"></div>
        <div class="field wide"><label>Current Institution &amp; GPA / Qualification *</label><input name="qualification" required placeholder="e.g. HSC GPA 5.00, Dhaka Imperial College"></div>
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Cancel</button>
        <button class="button" type="submit">Submit Opportunity Application →</button>
      </footer>
    </form>
  `);
}

function submitOpportunityApplication(e, oppId) {
  e.preventDefault();
  const o = by(db.opportunities, oppId);
  const d = Object.fromEntries(new FormData(e.target).entries());
  const id = uid('OPP-APP');
  db.opportunityApplications.unshift({ id, oppId, title: o?.title, applicant: d.name, phone: d.phone, date: today() });
  persist(`Opportunity application ${id} submitted for ${o?.title}`);
  closeModal();
  notify('Application submitted for ' + (o?.title || 'Opportunity'));
}

function enrichTeacherProfileData(inst, rawT, idx = 0) {
  if (!rawT) return null;
  const nameLower = (rawT.name || '').toLowerCase();
  const isFemale = ['dr. salma', 'shabana', 'nusrat', 'farzana', 'tahmina', 'nasrin', 'fatema', 'ayesha', 'rubina', 'sharmin', 'begum', 'akhter', 'khatun', 'sultana', 'chowdhury'].some(k => nameLower.includes(k));

  const malePortraits = [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80'
  ];
  const femalePortraits = [
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=400&q=80',
    'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80'
  ];

  const initials = (rawT.name || 'ED').split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
  const fallbackSvg = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160">
      <defs>
        <linearGradient id="tg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#064d42"/>
          <stop offset="100%" stop-color="#087b5b"/>
        </linearGradient>
      </defs>
      <rect width="160" height="160" rx="28" fill="url(#tg)"/>
      <text x="80" y="94" text-anchor="middle" font-family="Manrope, Noto Sans Bengali, sans-serif" font-size="48" font-weight="800" fill="#ffffff">${initials}</text>
    </svg>`
  );

  const photo = rawT.photo || (isFemale
    ? femalePortraits[idx % femalePortraits.length]
    : malePortraits[idx % malePortraits.length]);

  const yearsNum = parseInt(String(rawT.exp || '8'), 10) || 8;
  let previousExperience = Array.isArray(rawT.previousExperience) ? rawT.previousExperience : null;

  if (!previousExperience) {
    if (yearsNum >= 10) {
      previousExperience = [
        {
          role: `Senior Lecturer (${rawT.dept || 'Academic Faculty'})`,
          institution: inst?.type === 'University' ? 'Dhaka University Affiliated Research Cell' : 'Notre Dame College / Residential Model Campus',
          period: '2017 – 2022 (5 Years)',
          highlights: `Coordinated curriculum modernization, mentored national olympiad finalists, and led faculty assessment committees in ${rawT.dept || 'core subjects'}.`
        },
        {
          role: `Subject Teacher & Academic Mentor`,
          institution: 'Ideal School & College, Motijheel',
          period: '2013 – 2017 (4 Years)',
          highlights: 'Delivered classroom and laboratory instruction, achieving a 99% board examination distinction rate.'
        }
      ];
    } else if (yearsNum >= 5) {
      previousExperience = [
        {
          role: `Lecturer / Instructor in ${rawT.dept || 'Academics'}`,
          institution: inst?.type === 'Training Center' ? 'BASIS Institute of Technology & Management (BITM)' : 'Viqarunnisa Noon School & College',
          period: '2019 – 2023 (4 Years)',
          highlights: `Designed interactive lesson modules, supervised student projects, and conducted board exam preparation workshops.`
        }
      ];
    } else {
      previousExperience = [];
    }
  }

  const specializations = Array.isArray(rawT.specializations) && rawT.specializations.length
    ? rawT.specializations
    : [
      `${rawT.dept || 'Core Subject'} Curriculum & Pedagogy`,
      'Board & Competitive Exam Mentorship',
      'Outcome-Based Assessment & Lab Research'
    ];

  const emailSlug = (rawT.name || 'faculty').toLowerCase().replace(/[^a-z0-9]+/g, '.').replace(/^\.|\.$|/g, '');
  const email = rawT.email || `${emailSlug}@${(inst?.website || 'education.bd').replace(/^https?:\/\//, '')}`;

  return {
    ...rawT,
    photo,
    fallbackSvg,
    email,
    specializations,
    previousExperience
  };
}

function openTeacherBioModal(instId, idx) {
  const inst = by(db.institutions, instId) || db.institutions[0];
  const rawT = inst?.teachers?.[idx];
  if (!rawT) return;
  const t = enrichTeacherProfileData(inst, rawT, idx);
  const relatedCourses = db.courses.filter(c => c.institutionId === instId && c.instructor === t.name);

  modal(`
    <div class="teacherModalHero">
      <img class="teacherModalPhoto" src="${esc(t.photo)}" alt="${esc(t.name)}" onerror="this.onerror=null;this.src='${t.fallbackSvg}'">
      <div class="teacherModalHeroInfo">
        <span class="verifiedBadge" style="background:rgba(255,255,255,0.2);color:#ffffff">✓ Education.bd Verified Educator</span>
        <h2>${esc(t.name)}</h2>
        <div class="teacherModalRoleLine">${esc(t.role)} · <b>${esc(inst.name)}</b></div>
        <div class="teacherModalHeroBadges">
          <span class="teacherHeroPill">🏛️ ${esc(t.dept)}</span>
          <span class="teacherHeroPill">⏳ ${esc(t.exp)} Teaching Experience</span>
          <span class="teacherHeroPill">✉️ ${esc(t.email)}</span>
        </div>
      </div>
    </div>

    <div class="teacherModalStatsGrid">
      <div class="teacherModalStatCard">
        <small>Department / Faculty</small>
        <strong>${esc(t.dept)}</strong>
      </div>
      <div class="teacherModalStatCard">
        <small>Academic Qualification</small>
        <strong>${esc(t.qualification)}</strong>
      </div>
      <div class="teacherModalStatCard">
        <small>Total Experience</small>
        <strong>${esc(t.exp)} (${(t.previousExperience || []).length + 1} Institutions)</strong>
      </div>
    </div>

    <div class="teacherModalSection">
      <h4>📖 Academic Biography &amp; Specializations</h4>
      <p style="font-size:12.5px;line-height:1.75;color:#2c4a3e;margin:0 0 10px">${esc(t.bio)}</p>
      <div class="instTags" style="margin:0">
        ${(t.specializations || []).map(s => `<span class="instTag">✓ ${esc(s)}</span>`).join('')}
      </div>
    </div>

    <div class="teacherModalSection">
      <h4>💼 Career &amp; Previous Teaching Experience</h4>
      <div class="teacherExpTimeline">
        <div class="teacherExpItem currentRole">
          <div class="teacherExpHeader">
            <b>${esc(t.role)} (${esc(t.dept)})</b>
            <span class="teacherExpPeriod">Present · Active Role</span>
          </div>
          <div class="teacherExpOrg">${iconFor[inst.type] || '🏫'} ${esc(inst.name)}</div>
          <p class="teacherExpDesc">${esc(t.bio)}</p>
        </div>

        ${(t.previousExperience || []).length ? t.previousExperience.map(exp => `
          <div class="teacherExpItem">
            <div class="teacherExpHeader">
              <b>${esc(exp.role)}</b>
              <span class="teacherExpPeriod">${esc(exp.period)}</span>
            </div>
            <div class="teacherExpOrg">🏛️ ${esc(exp.institution)}</div>
            <p class="teacherExpDesc">${esc(exp.highlights)}</p>
          </div>
        `).join('') : `
          <div class="muted" style="font-size:11.5px;padding:4px 0">No prior external institution experience listed (joined ${esc(inst.name)} directly).</div>
        `}
      </div>
    </div>

    ${relatedCourses.length ? `
      <div class="teacherModalSection" style="margin-bottom:0">
        <h4>💻 Courses Taught on Education.bd (${relatedCourses.length})</h4>
        <div class="notice-list">
          ${relatedCourses.map(c => `<article style="display:flex;justify-content:space-between;align-items:center;gap:10px">
            <div>
              <b>${esc(c.title)}</b>
              <div class="muted">${esc(c.mode)} Mode · ${money(c.fee)}</div>
            </div>
            <button class="table-button" onclick="openCourseDetailModal('${c.id}')">View Course →</button>
          </article>`).join('')}
        </div>
      </div>
    ` : ''}

    <footer style="margin-top:16px">
      <button class="button ghost" type="button" onclick="closeModal()">Close</button>
    </footer>
  `);
}

function openJoinInstitutionModal(instId) {
  const inst = by(db.institutions, instId) || db.institutions[0];
  modal(`
    <h2>Request to Join Institution</h2>
    <p class="muted">${iconFor[inst.type] || '🏫'} <b>${esc(inst.name)}</b></p>
    <form onsubmit="submitJoinInstitutionRequest(event,'${inst.id}')">
      <div class="formgrid">
        <div class="field">
          <label>Your Full Name *</label>
          <input name="name" required placeholder="Full name">
        </div>
        <div class="field">
          <label>Requested Role *</label>
          <select name="role" required>
            <option value="Student">Student</option>
            <option value="Teacher">Teacher</option>
            <option value="Parent / Guardian">Parent / Guardian</option>
            <option value="Staff">Staff</option>
          </select>
        </div>
        <div class="field">
          <label>Phone / Email *</label>
          <input name="contact" required placeholder="Email or mobile number">
        </div>
        <div class="field">
          <label>Student / Employee / Reference ID (if any)</label>
          <input name="refId" placeholder="Optional ID">
        </div>
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Cancel</button>
        <button class="button" type="submit">Send Membership Request →</button>
      </footer>
    </form>
  `);
}

function submitJoinInstitutionRequest(e, instId) {
  e.preventDefault();
  const inst = by(db.institutions, instId);
  const d = Object.fromEntries(new FormData(e.target).entries());
  const reqId = uid('REQ');
  db.joinRequests.unshift({
    id: reqId,
    institutionId: instId,
    institutionName: inst?.name || '',
    name: d.name,
    role: d.role,
    contact: d.contact,
    status: 'Pending',
    date: today()
  });
  persist(`Membership request (${d.role}) sent to ${inst?.name}`);
  closeModal();
  notify(`Membership request sent to ${inst?.name} as ${d.role}`);
}

function submitInstitutionReview(e, instId) {
  e.preventDefault();
  const inst = by(db.institutions, instId);
  if (!inst) return;
  const d = Object.fromEntries(new FormData(e.target).entries());
  if (!Array.isArray(inst.reviews)) inst.reviews = [];
  inst.reviews.unshift({
    author: d.author.trim(),
    role: d.role,
    rating: Number(d.rating || 5),
    date: today(),
    comment: d.comment.trim()
  });
  const avg = inst.reviews.reduce((s, r) => s + Number(r.rating), 0) / inst.reviews.length;
  inst.rating = Number(avg.toFixed(1));
  persist(`New review posted for ${inst.name}`);
  renderPublicProfile(instId);
  notify('Thank you! Your review has been published.');
}

// ==================== AUTH & EXISTING ADMIN DEMO (PRESERVED & INTEGRATED) ====================

function renderAuth() {
  const root = $('authPage');
  if (!root) return;
  const register = authMode === 'register';
  root.innerHTML = `<div class="login-box"><div class="brand" style="margin-bottom:15px"><i>✦</i>Education<span>.bd</span></div>
 <h2>${register ? 'Create account or institution' : 'Welcome back'}</h2>
 <p class="muted">${register ? 'Register your personal account or configure an institution to preview Education.bd.' : 'This is a demo. Click Log in to open the dashboard — no credentials are checked.'}</p>
 <form id="eduAuthForm" onsubmit="return authMode==='register'?submitAuth(event):demoAutoLogin(event)" onkeydown="if(authMode==='login' && event.key==='Enter'){event.preventDefault();demoAutoLogin(event)}" novalidate>
 ${register ? `<div class="field"><label>Your full name *</label><input name="name" type="text" required placeholder="Full name"></div>
 <div class="field"><label>Institution name (optional for personal account, or enter to register campus)</label><input name="school" type="text" placeholder="e.g. Dhaka Model School (or leave blank)"></div>
 <div class="field"><label>Institution category</label><select name="type">${types.map(t => `<option>${t}</option>`).join('')}</select></div>` : ''}
 <div class="field"><label>Email or username ${register ? '*' : '(optional)'}</label><input name="email" type="text" autocomplete="off" placeholder="Enter anything or leave blank" ${register ? 'required' : ''}></div>
 <div class="field"><label>Password ${register ? '*' : '(optional)'}</label><input name="password" type="password" autocomplete="off" placeholder="No password required for demo" ${register ? 'required' : ''}></div>
 <p id="eduAuthError" style="display:none;color:#b42318;background:#fff1f0;padding:10px;border-radius:8px;font-size:12px" role="alert"></p>
 <button class="button" type="${register ? 'submit' : 'button'}" ${register ? '' : 'onclick="demoAutoLogin(event)"'}>${register ? 'Create demo account →' : 'Log in to dashboard →'}</button></form>
 <p class="auth-note">Demo mode: no password is verified. Do not enter real credentials.</p>
 <div style="text-align:center;margin-top:18px"><button class="login-switch" onclick="openAuth('${register ? 'login' : 'register'}')">${register ? 'Already have an account? Log in' : 'New to Education.bd? Create an account'}</button></div>
 <button class="linkbtn" onclick="changePage('home')" style="display:block;margin:12px auto">← Back to public website</button></div>`;
}

function demoAutoLogin(e) {
  if (e && e.preventDefault) e.preventDefault();
  try {
    const form = document.getElementById('eduAuthForm');
    const emailField = form && form.elements && typeof form.elements.namedItem === 'function' ? form.elements.namedItem('email') : null;
    const name = emailField ? String(emailField.value || '').trim() : '';
    session = name || 'Demo Administrator';
    try { sessionStorage.setItem('edubd_session_v6', session); } catch (err) { }
    active = 'Overview'; subtab = ''; search = '';
    changePage('demo');
    notify('Welcome to the Education.bd demo dashboard');
  } catch (error) {
    console.error('Demo login problem', error);
    try {
      page = 'demo'; document.body.classList.add('admin-mode');
      ['homePage', 'authPage', 'directoryPage', 'coursesPage', 'profilePage', 'accountPage', 'studentPage'].forEach(id => document.getElementById(id)?.classList.add('hidden'));
      document.getElementById('demoPage')?.classList.remove('hidden');
      let msg = document.getElementById('eduAuthError'); if (msg) { msg.textContent = 'Unable to display dashboard: ' + error.message; msg.style.display = 'block'; }
    } catch (_) { }
  }
  return false;
}

function submitAuth(e) {
  if (e && e.preventDefault) e.preventDefault();
  if (authMode === 'login') return demoAutoLogin(e);
  const form = (e && e.target && e.target.tagName === 'FORM') ? e.target : $('eduAuthForm');
  if (!form) return false;
  const data = new FormData(form);
  const username = String(data.get('email') || '').trim();
  const password = String(data.get('password') || '').trim();
  const error = $('eduAuthError');
  function fail(msg) { if (error) { error.textContent = msg; error.style.display = 'block'; } else notify(msg); return false; }
  if (authMode === 'register' && (!username || !password)) return fail('Please enter a username and password to create the demo account.');
  if (authMode === 'register') {
    const instituteName = String(data.get('school') || '').trim();
    const adminName = String(data.get('name') || '').trim();
    if (!adminName) return fail('Please enter your full name.');
    if (instituteName) {
      const instType = String(data.get('type') || 'School');
      db.institute.name = instituteName;
      db.institute.type = instType;
      if (!db.institutions.some(i => i.name.toLowerCase() === instituteName.toLowerCase())) {
        db.institutions.unshift({
          id: uid('INST'),
          name: instituteName,
          type: instType,
          location: 'Dhaka',
          address: 'Dhaka, Bangladesh',
          eiin: 'NEW-2026',
          established: 2026,
          verified: true,
          rating: 5.0,
          studentsCount: 120,
          teachersCount: 12,
          admissionStatus: 'Admissions Open',
          session: '2026–2027',
          board: 'National Curriculum',
          phone: '+880 1700-000000',
          email: username,
          website: 'edu.bd',
          tagline: `${instType} managed on Education.bd Unified Platform.`,
          about: `${instituteName} is a newly registered ${instType} on Education.bd offering modern academic management and digital student services.`,
          facilities: ['Smart Classrooms', 'Digital Attendance', 'Online Fee Portal'],
          programs: [{ name: 'General Admission 2026–2027', seats: 50, fee: '৳ 3,000 / month', deadline: '2026-12-31', eligibility: 'Open for eligible applicants' }],
          teachers: [{ name: adminName, role: 'Principal / Administrator', dept: 'Administration', qualification: 'M.Ed. / Academic Leadership', exp: '10 years', bio: 'Founding administrator.' }],
          reviews: []
        });
      }
    }
    if (!db.users.some(u => u.email === username)) db.users.push({ name: adminName, email: username, role: 'Admin' });
    persist('Demo account created for ' + adminName);
  }
  session = username || 'Demo Administrator';
  try { sessionStorage.setItem('edubd_session_v6', session); } catch (err) { }
  active = authMode === 'register' ? 'Institute Settings' : 'Overview';
  try { changePage('demo'); notify('Signed in to demo dashboard'); } catch (err) {
    console.error('Education.bd dashboard error:', err);
    return fail('Dashboard could not open: ' + err.message);
  }
  return false;
}

function renderSide() {
  let isAdmin = page === 'demo';
  if ($('sidebarLinks')) {
    $('sidebarLinks').innerHTML = menu.map(m => `<div class="navitem ${active === m[1] && isAdmin ? 'active' : ''}" onclick="navigateModule('${m[1]}')"><span class="ico">${m[0]}</span>${esc(bnAdminModule(m[1]))}</div>`).join('');
  }
  if ($('instituteName')) $('instituteName').textContent = db.institute.name;
  if ($('instituteType')) $('instituteType').textContent = bnType(db.institute.type) + ' · ' + db.institute.campus;
  if ($('instituteIcon')) $('instituteIcon').textContent = iconFor[db.institute.type] || '🏫';
  if ($('dashInstitutionTitle')) $('dashInstitutionTitle').textContent = (iconFor[db.institute.type] || '🏫') + ' ' + db.institute.name + ' · ' + db.institute.campus;
}

function navigateModule(mod) {
  active = mod;
  subtab = '';
  search = '';
  showPage('demo');
  $('sidebar')?.classList.remove('open');
}

function beginInstitute(type) {
  openCreateInstitutionFlow(type);
}

function renderFeatures() {
  let chips = $('featureChips');
  if (!chips) return;
  const fcatLabels = { 'All': 'সকল', 'Academic': 'একাডেমিক', 'Administration': 'প্রশাসন', 'Finance': 'আর্থিক' };
  chips.innerHTML = ['All', 'Academic', 'Administration', 'Finance'].map(x => `<button class="chip ${x === window.fcat ? 'active' : ''}" onclick="window.fcat='${x}';renderFeatures()">${fcatLabels[x]}</button>`).join('');
  let names = menu.slice(1, 13).filter(m => !window.fcat || window.fcat === 'All' || (window.fcat === 'Finance' ? ['Fee Payment', 'Reports'].includes(m[1]) : window.fcat === 'Academic' ? ['Admissions', 'Students', 'Classes & Subjects', 'Attendance', 'Examinations', 'Academic Calendar', 'Homework & LMS'].includes(m[1]) : ['Parents', 'Staff'].includes(m[1])));
  $('featureGrid').innerHTML = names.map(m => `<div class="feature" onclick="navigateModule('${m[1]}')"><div class="ficon">${m[0]}</div><b>${esc(bnAdminModule(m[1]))}</b><p>ইন্টারেক্টিভ রেকর্ড, ফর্ম এবং সমন্বিত কার্যক্রম দেখুন।</p><a>মডিউল খুলুন →</a></div>`).join('');
  $('featureSeeAll').textContent = 'সব মডিউল দেখুন ↗';
}

function expandFeatures() {
  window.fcat = 'All';
  renderFeatures();
}

function renderPortals() {
  const el = $('portalCards');
  if (!el) return;
  const roles = [
    ['🌐', 'সাধারণ ভিজিটর', 'যাচাইকৃত শিক্ষা প্রতিষ্ঠান, কোর্স, বৃত্তি ও পাবলিক প্রোফাইল দেখুন।', "showPage('directory')", 'ডিরেক্টরি দেখুন →'],
    ['🎓', 'শিক্ষার্থী', 'ক্লাস, কোর্স, হোমওয়ার্ক, পরীক্ষা, ফলাফল ও সনদপত্র পরিচালনা করুন।', "openStudentDashboard('Overview')", 'শিক্ষার্থী পোর্টাল →'],
    ['👩‍🏫', 'শিক্ষক', 'নির্ধারিত ক্লাস, উপস্থিতি, হোমওয়ার্ক ও পরীক্ষার নম্বর এন্ট্রি করুন।', "openTeacherDashboard('Overview')", 'শিক্ষক পোর্টাল →'],
    ['👪', 'অভিভাবক', 'সন্তানের উপস্থিতি, রুটিন, ফলাফল ও ফি পরিশোধ নজরদারি করুন।', "openAuth('register')", 'অভিভাবক অ্যাক্সেস →'],
    ['💼', 'কর্মকর্তা / স্টাফ', 'হিসাব, লাইব্রেরি, ভর্তি ও অফিসিয়াল কাজের ভূমিকাভিত্তিক ওয়ার্কস্পেস।', "openAuth('register')", 'স্টাফ অ্যাক্সেস →'],
    ['🏛️', 'প্রতিষ্ঠান মালিক', 'Education.bd-এ এক বা একাধিক ক্যাম্পাস নিবন্ধন ও পরিচালনা করুন।', "openCreateInstitutionFlow()", 'প্রতিষ্ঠান তৈরি করুন →'],
    ['👔', 'প্রতিষ্ঠান অ্যাডমিন', 'ভর্তি, একাডেমিক, এইচআর ও আর্থিক হিসাবের সম্পূর্ণ ইআরপি ড্যাশবোর্ড।', "showPage('demo')", 'অ্যাডমিন ডেমো খুলুন →'],
    ['🛡️', 'Education.bd সুপার অ্যাডমিন', 'প্ল্যাটফর্মব্যাপী প্রতিষ্ঠান যাচাইকরণ, অনুমোদন ও বিশ্লেষণ।', "openAdminVerificationQueue()", 'যাচাইকরণ তালিকা →']
  ];
  el.innerHTML = roles.map(p => `<div class="feature" onclick="${p[3]}"><div class="ficon">${p[0]}</div><b>${p[1]}</b><p>${p[2]}</p><a>${p[4]}</a></div>`).join('');
}

function searchFeatures(v) {
  let r = $('searchResults');
  if (!r) return;
  const q = v.trim().toLowerCase();
  if (!q) {
    r.classList.add('hidden');
    return;
  }
  const instMatches = db.institutions.filter(i =>
    [i.name, i.type, bnType(i.type), i.location, bnLocation(i.location), i.eiin].join(' ').toLowerCase().includes(q)
  ).slice(0, 4);

  const courseMatches = db.courses.filter(c =>
    [c.title, c.institutionName, c.mode, bnMode(c.mode), c.category].join(' ').toLowerCase().includes(q)
  ).slice(0, 4);

  const modMatches = menu.filter(m => (m[1] + ' ' + bnAdminModule(m[1])).toLowerCase().includes(q)).slice(0, 4);

  let html = '';
  if (instMatches.length) {
    html += `<div class="searchGroupTitle">শিক্ষা প্রতিষ্ঠানসমূহ</div>` +
      instMatches.map(i => `<button onclick="$('globalSearch').value='';$('searchResults').classList.add('hidden');openPublicProfile('${i.id}')">${iconFor[i.type] || '🏫'} <b>${esc(i.name)}</b> <span class="muted">· ${esc(bnLocation(i.location))}</span></button>`).join('');
  }
  if (courseMatches.length) {
    html += `<div class="searchGroupTitle">কোর্স ও প্রোগ্রাম</div>` +
      courseMatches.map(c => `<button onclick="$('globalSearch').value='';$('searchResults').classList.add('hidden');openCourseDetailModal('${c.id}')">💻 <b>${esc(c.title)}</b> <span class="muted">· ${esc(bnMode(c.mode))}</span></button>`).join('');
  }
  if (modMatches.length) {
    html += `<div class="searchGroupTitle">ইআরপি ড্যাশবোর্ড মডিউল</div>` +
      modMatches.map(m => `<button onclick="$('globalSearch').value='';$('searchResults').classList.add('hidden');navigateModule('${m[1]}')">${m[0]} ${esc(bnAdminModule(m[1]))}</button>`).join('');
  }

  r.classList.remove('hidden');
  r.innerHTML = html || '<p class="muted" style="padding:12px 15px;margin:0">কোনো প্রতিষ্ঠান, কোর্স বা মডিউল পাওয়া যায়নি।</p>';
}

function scrollToId(id) {
  changePage('home');
  setTimeout(() => (document.getElementById(id) || document.body).scrollIntoView({ behavior: 'smooth' }), 60);
}

function openModal(mode) {
  if (mode === 'contact') {
    modal(`<h2>Request a product demo</h2><p class="muted">Frontend-only example form — nothing is sent to a server.</p><form onsubmit="event.preventDefault();closeModal();notify('Example request submitted locally')"><div class="field"><label>Name</label><input required></div><div class="field"><label>Email</label><input type="email" required></div><div class="field"><label>Institute</label><input required></div><button class="button">Submit preview request</button></form>`);
  } else if (mode === 'admit') navigateModule('Admissions');
  else openEditor(mode);
}

function openInstituteSetup() {
  navigateModule('Institute Settings');
}

function header(title, desc, act = '') {
  return `<div class="demoTitle"><div><div class="admin-crumb">Education.bd / ${esc(title)}</div><h2>${esc(title)}</h2><p>${desc}</p></div>${act}</div>`;
}

function table(headers, rows) {
  return `<div class="tableWrap"><table class="dash-table"><thead><tr>${headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.length ? rows.join('') : `<tr><td colspan="${headers.length}" class="empty-state">এখনো কোনো রেকর্ড নেই। শুরু করতে নতুন তথ্য যোগ করুন।</td></tr>`}</tbody></table></div>`;
}

function button(label, fn, cl = '') {
  return `<button class="button sm ${cl}" onclick="${fn}">${label}</button>`;
}

function small(label, fn) {
  return `<button class="table-button" onclick="${fn}">${label}</button>`;
}

function status(s) {
  return `<span class="pill ${esc(s)}">${esc(bnStatus(s))}</span>`;
}

function panel(title, content, right = '') {
  return `<div class="panel"><div class="panel-head"><h3>${title}</h3>${right}</div>${content}</div>`;
}

function nextSeq(p, arr) {
  let i = arr.length + 1;
  let id;
  do { id = p + '-' + String(i++).padStart(4, '0'); } while (arr.some(x => x.id === id));
  return id;
}

function filterBox(placeholder = 'তথ্য খুঁজুন...') {
  return `<div class="inputrow"><input placeholder="${placeholder}" value="${esc(search)}" oninput="search=this.value;renderDemo()" aria-label="তথ্য খুঁজুন"></div>`;
}

function matches(r) {
  return !search || Object.values(r).join(' ').toLowerCase().includes(search.toLowerCase());
}

function stat(label, value, sub = '') {
  return `<div class="stat"><small>${label}</small><strong>${value}</strong><span>${sub}</span></div>`;
}

function counts() {
  let billed = db.invoices.reduce((s, x) => s + Number(x.amount), 0),
    paid = db.payments.reduce((s, x) => s + Number(x.amount), 0),
    exp = db.expenses.reduce((s, x) => s + Number(x.amount), 0);
  return {
    billed,
    paid,
    exp,
    due: billed - paid,
    active: db.students.filter(x => x.status === 'Active').length,
    pending: db.admissions.filter(x => x.status === 'Pending' || x.status === 'Verified').length
  };
}

function viewOverview() {
  let c = counts(), date = today(), at = db.attendance.filter(x => x.date === date), present = at.filter(x => x.status === 'Present').length, percent = at.length ? Math.round(present / at.length * 100) + '%' : '—';
  const unverifiedInsts = (db.institutions || []).filter(i => !i.verified);
  const verifyAlert = unverifiedInsts.length
    ? `<div class="panel" style="margin-top:0;margin-bottom:14px;background:#fffbeb;border-color:#fde68a;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
        <div>
          <b style="color:#92400e">🛡️ ${toBnDigits(unverifiedInsts.length)}টি প্রতিষ্ঠান নিবন্ধন যাচাইয়ের অপেক্ষায় রয়েছে</b>
          <div class="muted" style="font-size:12px;margin-top:2px">তালিকাভুক্তি অনুমোদনের আগে আপলোডকৃত সনদপত্র ও মালিকের এনআইডি নথি পর্যালোচনা করুন।</div>
        </div>
        <button class="button sm" onclick="navigateModule('Verification Queue')">যাচাইকরণ তালিকা খুলুন →</button>
      </div>`
    : '';
  let s = verifyAlert + `<div class="stats-grid">${stat('Active students', c.active, 'Student directory')}${stat('Staff members', db.staff.length, 'Institute employees')}${stat('Pending admissions', c.pending, 'Needs action')}${stat('Outstanding fees', money(c.due), 'Invoices less payments')}</div><div class="two-col">${panel('Daily operations', `<div class="mini-cards"><div>Attendance today<b>${percent}</b></div><div>Collections<b>${money(c.paid)}</b></div><div>Expenses<b>${money(c.exp)}</b></div></div><div class="tabbar">${button('+ Application', "navigateModule('Admissions')")}${button('Mark attendance', "navigateModule('Attendance')", 'ghost')}${button('Collect fees', "navigateModule('Fee Payment')", 'ghost')}</div>`)}${panel('Admission pipeline', table(['Applicant', 'Class', 'Status', 'Next step'], db.admissions.slice(0, 5).map(x => `<tr><td>${esc(x.name)}</td><td>${esc(x.class)}</td><td>${status(x.status)}</td><td>${small('Open', `openAdmission('${x.id}')`)}</td></tr>`)))}</div>${panel('Recent activity', db.logs.length ? `<div class="notice-list">${db.logs.slice(0, 8).map(x => `<article><b>${esc(x.text)}</b><div class="muted">${esc(x.at)}</div></article>`).join('')}</div>` : '<p class="muted">No changes yet. Try creating a record.</p>')}`;
  return s;
}

function viewAdmissions() {
  let rows = db.admissions.filter(matches).map(x => `<tr><td><b>${esc(x.name)}</b><div class="muted">${esc(x.id)} · ${esc(x.phone)}</div></td><td>${esc(x.class)}</td><td>${esc(x.guardian)}</td><td>${status(x.status)}</td><td><div class="btnrow">${small('Manage', `openAdmission('${x.id}')`)}</div></td></tr>`);
  return filterBox() + panel('Applications', table(['Applicant', 'Class / Program', 'Guardian', 'Status', 'Actions'], rows), button('+ New application', "openEditor('admission')"));
}

function openAdmission(id) {
  let a = by(db.admissions, id); if (!a) return;
  let inv = by(db.invoices, a.invoiceId), paid = inv ? paidFor(inv.id) : 0;
  let buttons = '';
  if (a.status === 'Pending') buttons += button('Verify documents', `admissionStatus('${id}','Verified')`);
  if (a.status === 'Verified') buttons += button('Approve admission', `admissionStatus('${id}','Approved')`);
  if (a.status === 'Approved') buttons += button('Generate admission invoice', `admissionInvoice('${id}')`);
  if (a.status === 'Awaiting Payment' && inv) buttons += button('Record payment', `openPayment('${inv.id}')`);
  if (a.status === 'Awaiting Payment' && inv && paid >= Number(inv.amount)) buttons += button('Enroll student', `enrollAdmission('${id}')`);
  if (a.status === 'Enrolled') buttons += button('Open student', `openStudent('${a.studentId}')`);
  let html = `<h2>Admission · ${esc(a.name)}</h2><p>${esc(a.id)} · ${esc(a.class)} · ${status(a.status)}</p><div class="panel"><b>Applicant information</b><p class="muted">Guardian: ${esc(a.guardian)} | Contact: ${esc(a.phone)}</p><p class="muted">Document review and approval are simulated.</p></div>${inv ? `<div class="panel">Admission invoice: ${esc(inv.id)} · Total ${money(inv.amount)} · Paid ${money(paid)} · Due ${money(inv.amount - paid)}</div>` : ''}<div class="btnrow">${buttons}${a.status !== 'Rejected' && a.status !== 'Enrolled' ? small('Reject', `admissionStatus('${id}','Rejected')`) : ''}${small('Edit', `openEditor('admission','${id}')`)}</div>`;
  modal(html);
}

function admissionStatus(id, s) {
  let a = by(db.admissions, id); if (!a) return;
  a.status = s;
  persist('Admission ' + a.id + ' moved to ' + s);
  closeModal();
  refresh();
  openAdmission(id);
}

function admissionInvoice(id) {
  let a = by(db.admissions, id); if (!a) return;
  let inv = { id: uid('INV'), studentId: '', admissionId: id, title: 'Admission fee', amount: 2000, dueDate: today(), status: 'Unpaid' };
  db.invoices.push(inv);
  a.invoiceId = inv.id;
  a.status = 'Awaiting Payment';
  persist('Admission invoice ' + inv.id + ' generated');
  closeModal();
  refresh();
  openAdmission(id);
}

function enrollAdmission(id) {
  let a = by(db.admissions, id), inv = a && by(db.invoices, a.invoiceId);
  if (!a || !inv || paidFor(inv.id) < inv.amount) { notify('Complete admission fee before enrolling'); return; }
  let sid = nextSeq('STD', db.students);
  db.students.push({ id: sid, name: a.name, class: a.class, section: 'A', roll: String(db.students.length + 1), guardian: '', phone: a.phone, status: 'Active', admissionId: id });
  inv.studentId = sid;
  a.studentId = sid;
  a.status = 'Enrolled';
  persist(a.name + ' enrolled as ' + sid);
  closeModal();
  active = 'Students';
  refresh();
  notify('Student ' + sid + ' enrolled successfully');
}

function openStudent(id) {
  let r = by(db.students, id); if (!r) return;
  let tab = window.studentTab || 'Personal';
  let tabs = ['Personal', 'Academic', 'Attendance', 'Fees', 'Results', 'Documents'];
  let content = tab === 'Personal' ? `<p><b>Name:</b> ${esc(r.name)}<br><b>Phone:</b> ${esc(r.phone)}<br><b>Guardian:</b> ${esc(by(db.parents, r.guardian)?.name || 'Not linked')}<br><b>Status:</b> ${esc(r.status)}</p>` : tab === 'Academic' ? `<p>Class/Program: ${esc(r.class)} · Section: ${esc(r.section)} · Roll: ${esc(r.roll)}</p>` : tab === 'Attendance' ? table(['Date', 'Status'], db.attendance.filter(x => x.studentId === id).map(x => `<tr><td>${esc(x.date)}</td><td>${status(x.status)}</td></tr>`)) : tab === 'Fees' ? table(['Invoice', 'Total', 'Paid', 'Due'], db.invoices.filter(x => x.studentId === id).map(x => `<tr><td>${esc(x.title)}</td><td>${money(x.amount)}</td><td>${money(paidFor(x.id))}</td><td>${money(x.amount - paidFor(x.id))}</td></tr>`)) : tab === 'Results' ? table(['Exam', 'Score', 'Total'], db.marks.filter(x => x.studentId === id).map(x => `<tr><td>${esc(by(db.exams, x.examId)?.name)}</td><td>${esc(x.score)}</td><td>${esc(by(db.exams, x.examId)?.max)}</td></tr>`)) : '<p class="muted">Document list is a demo placeholder; upload requires a secure backend.</p>';
  modal(`<h2>${esc(r.name)}</h2><p>Student ID ${esc(r.id)}</p><div class="tabbar">${tabs.map(t => `<button class="${t === tab ? 'active' : ''}" onclick="window.studentTab='${t}';openStudent('${id}')">${t}</button>`).join('')}</div><div class="panel">${content}</div><div class="btnrow">${small('Edit profile', `closeModal();openEditor('student','${id}')`)}${small('Change status', `studentStatus('${id}')`)}${small('Promote / transfer', `promoteStudent('${id}')`)}</div>`);
}

function studentStatus(id) {
  let x = by(db.students, id);
  x.status = x.status === 'Active' ? 'Inactive' : 'Active';
  persist('Student ' + id + ' status changed');
  closeModal();
  refresh();
  openStudent(id);
}

function promoteStudent(id) {
  let x = by(db.students, id);
  let opts = [...new Set(db.classes.map(c => c.name))];
  modal(`<h2>Promotion / Transfer</h2><p class="muted">${esc(x.name)} — ${esc(x.class)}</p><form onsubmit="event.preventDefault();let d=new FormData(this);let a=by(db.students,'${id}');a.class=d.get('class');a.section=d.get('section');persist('Student '+a.id+' transferred');closeModal();refresh();openStudent('${id}')"><div class="field"><label>Destination class</label><select name="class">${opts.map(s => `<option>${esc(s)}</option>`).join('')}</select></div><div class="field"><label>Section</label><input name="section" value="${esc(x.section)}" required></div><button class="button">Save promotion / transfer</button></form>`);
}

function viewPeople(type) {
  let plural = type === 'student' ? 'students' : type === 'parent' ? 'parents' : 'staff', items = db[plural];
  let cols = type === 'student' ? ['Name / ID', 'Class / Section', 'Roll', 'Status', 'Actions'] : type === 'parent' ? ['Name / ID', 'Phone', 'Relationship', 'Status', 'Actions'] : ['Name / ID', 'Role / Department', 'Phone', 'Status', 'Actions'];
  let rows = items.filter(matches).map(x => `<tr><td><b>${esc(x.name)}</b><div class="muted">${esc(x.id)}</div></td><td>${esc(type === 'student' ? x.class + ' · ' + x.section : type === 'parent' ? x.phone : x.role)}</td><td>${esc(type === 'student' ? x.roll : type === 'parent' ? x.relation : x.phone)}</td><td>${status(x.status)}</td><td><div class="btnrow">${small(type === 'student' ? 'Profile' : 'Edit', type === 'student' ? `window.studentTab='Personal';openStudent('${x.id}')` : `openEditor('${type}','${x.id}')`)}${type === 'student' ? '' : small('Status', `toggleStatus('${plural}','${x.id}')`)}</div></td></tr>`);
  return filterBox() + panel(plural === 'parents' ? 'Guardian directory' : plural === 'staff' ? 'Staff directory' : 'Student directory', table(cols, rows), button('+ Add ' + type, `openEditor('${type}')`));
}

function toggleStatus(key, id) {
  let x = by(db[key], id);
  x.status = x.status === 'Active' ? 'Inactive' : 'Active';
  persist(key + ' ' + id + ' status updated');
  refresh();
}

function viewClasses() {
  let isSubjects = subtab === 'Subjects';
  let data = isSubjects ? db.subjects : db.classes;
  return `<div class="tabbar">${['Classes', 'Subjects'].map(t => `<button class="${(subtab || 'Classes') === t ? 'active' : ''}" onclick="subtab='${t}';renderDemo()">${t}</button>`).join('')}</div>${panel(isSubjects ? 'Subject catalog' : 'Classes and sections', table(isSubjects ? ['Code', 'Subject', 'Class', 'Actions'] : ['Class', 'Section', 'Assigned teacher', 'Actions'], data.map(x => `<tr>${isSubjects ? `<td>${esc(x.code)}</td><td>${esc(x.name)}</td><td>${esc(x.class)}</td>` : `<td>${esc(x.name)}</td><td>${esc(x.section)}</td><td>${esc(by(db.staff, x.teacher)?.name || 'Unassigned')}</td>`}<td>${small('Edit', `openEditor('${isSubjects ? 'subject' : 'class'}','${x.id}')`)}</td></tr>`)), button('+ Add ' + (isSubjects ? 'subject' : 'class'), `openEditor('${isSubjects ? 'subject' : 'class'}')`))}`;
}

function viewAttendance() {
  let cls = window.attClass || db.classes[0]?.name || '', date = window.attDate || today();
  let people = db.students.filter(x => x.class === cls && x.status === 'Active');
  return panel('Daily attendance', `<div class="inputrow"><label class="muted">Class <select onchange="window.attClass=this.value;renderDemo()">${[...new Set(db.classes.map(x => x.name))].map(x => `<option ${x === cls ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select></label><label class="muted">Date <input type="date" value="${date}" onchange="window.attDate=this.value;renderDemo()"></label></div>${table(['Student', 'Roll', 'Attendance'], people.map(x => { let prior = db.attendance.find(a => a.studentId === x.id && a.date === date); return `<tr><td>${esc(x.name)}</td><td>${esc(x.roll)}</td><td><select data-att-id="${x.id}" style="padding:8px;border:1px solid #ddd;border-radius:8px"><option ${prior?.status === 'Present' ? 'selected' : ''}>Present</option><option ${prior?.status === 'Absent' ? 'selected' : ''}>Absent</option><option ${prior?.status === 'Late' ? 'selected' : ''}>Late</option></select></td></tr>`; }))}<div style="margin-top:15px">${button('Save attendance', `saveAttendance('${date}')`)}</div><p class="muted">Attendance is saved per student and date in browser storage.</p>`);
}

function saveAttendance(date) {
  document.querySelectorAll('[data-att-id]').forEach(el => {
    let s = el.getAttribute('data-att-id'), old = db.attendance.find(x => x.studentId === s && x.date === date);
    if (old) old.status = el.value; else db.attendance.push({ studentId: s, date, status: el.value });
  });
  persist('Attendance saved for ' + date);
  notify('Attendance saved');
  renderDemo();
}

function paidFor(id) {
  return db.payments.filter(x => x.invoiceId === id).reduce((s, x) => s + Number(x.amount), 0);
}

function viewFees() {
  let c = counts();
  let rows = db.invoices.filter(matches).map(x => {
    let paid = paidFor(x.id), due = Math.max(0, x.amount - paid);
    return `<tr><td>${esc(x.id)}<div class="muted">${esc(x.title)}</div></td><td>${esc(by(db.students, x.studentId)?.name || by(db.admissions, x.admissionId)?.name || '—')}</td><td>${money(x.amount)}</td><td>${money(paid)}</td><td>${status(due === 0 ? 'Paid' : paid ? 'Partial' : 'Unpaid')}</td><td>${small(due ? 'Collect' : 'Receipt', due ? `openPayment('${x.id}')` : `showReceipt('${x.id}')`)}</td></tr>`;
  });
  return `<div class="stats-grid">${stat('Total invoiced', money(c.billed))}${stat('Collected', money(c.paid))}${stat('Outstanding', money(c.due))}${stat('Payments', db.payments.length)}</div>${filterBox() + panel('Invoices and payments', table(['Invoice', 'Student / Applicant', 'Amount', 'Paid', 'Status', 'Action'], rows), button('+ Create invoice', "openEditor('invoice')"))}`;
}

function openPayment(id) {
  let inv = by(db.invoices, id); if (!inv) return;
  let due = Number(inv.amount) - paidFor(id);
  if (due <= 0) { showReceipt(id); return; }
  modal(`<h2>Record payment</h2><p>${esc(inv.title)} · ${esc(inv.id)} · Remaining ${money(due)}</p><form onsubmit="payInvoice(event,'${id}')"><div class="field"><label>Payment amount (BDT)</label><input name="amount" type="number" min="0.01" max="${due}" step="0.01" value="${due}" required></div><div class="field"><label>Method</label><select name="method"><option>Cash</option><option>Bank transfer</option><option>bKash (demo)</option><option>Nagad (demo)</option></select></div><button class="button">Confirm demo payment</button></form><p class="muted">No real transaction or gateway is connected.</p>`);
}

function payInvoice(e, id) {
  e.preventDefault();
  let inv = by(db.invoices, id), d = Object.fromEntries(new FormData(e.target).entries()), due = inv.amount - paidFor(id), amt = Number(d.amount);
  if (!(amt > 0 && amt <= due)) return notify('Amount exceeds invoice balance');
  db.payments.push({ id: uid('PAY'), invoiceId: id, amount: amt, method: d.method, date: today() });
  inv.status = amt === due ? 'Paid' : 'Partial';
  persist(money(amt) + ' received for ' + id);
  closeModal();
  refresh();
  notify('Payment recorded and balances updated');
}

function showReceipt(id) {
  let inv = by(db.invoices, id); if (!inv) return;
  let pays = db.payments.filter(x => x.invoiceId === id);
  modal(`<h2>Demo payment receipt</h2><p>Invoice: ${esc(inv.id)}<br>Purpose: ${esc(inv.title)}<br>Total: ${money(inv.amount)}<br>Paid: ${money(paidFor(id))}<br>Balance: ${money(inv.amount - paidFor(id))}</p>${panel('Transactions', table(['Date', 'Method', 'Amount'], pays.map(p => `<tr><td>${p.date}</td><td>${esc(p.method)}</td><td>${money(p.amount)}</td></tr>`)))}${button('Print receipt', 'window.print()')}`);
}

function viewExams() {
  let rows = db.exams.map(x => `<tr><td>${esc(x.name)}</td><td>${esc(x.class)} · ${esc(x.subject)}</td><td>${esc(x.max)}</td><td>${status(x.status)}</td><td><div class="btnrow">${small('Marks', `openMarks('${x.id}')`)}${small('Edit', `openEditor('exam','${x.id}')`)}${small(x.status === 'Published' ? 'Unpublish' : 'Publish', `toggleExam('${x.id}')`)}</div></td></tr>`);
  return panel('Examinations', table(['Exam', 'Academic group', 'Maximum', 'Status', 'Actions'], rows), button('+ Create exam', "openEditor('exam')"));
}

function toggleExam(id) {
  let x = by(db.exams, id);
  x.status = x.status === 'Published' ? 'Draft' : 'Published';
  persist(x.name + ' ' + x.status);
  refresh();
}

function openMarks(id) {
  let ex = by(db.exams, id); if (!ex) return;
  let people = db.students.filter(x => x.class === ex.class);
  modal(`<h2>Marks entry</h2><p class="muted">${esc(ex.name)} · ${esc(ex.subject)} · Max ${esc(ex.max)}</p><form onsubmit="saveMarks(event,'${id}')">${table(['Student', 'Marks'], people.map(s => { let old = db.marks.find(x => x.examId === id && x.studentId === s.id); return `<tr><td>${esc(s.name)}</td><td><input data-mark="${s.id}" type="number" min="0" max="${ex.max}" step=".01" value="${old?.score ?? ''}" style="width:85px;padding:7px;border:1px solid #ddd;border-radius:8px"></td></tr>`; }))}<button class="button" style="margin-top:15px">Save marks</button></form>`);
}

function saveMarks(e, id) {
  e.preventDefault();
  document.querySelectorAll('[data-mark]').forEach(inp => {
    if (inp.value === '') return;
    let sid = inp.getAttribute('data-mark'), item = db.marks.find(x => x.examId === id && x.studentId === sid);
    if (item) item.score = Number(inp.value); else db.marks.push({ examId: id, studentId: sid, score: Number(inp.value) });
  });
  persist('Exam marks saved');
  closeModal();
  refresh();
  notify('Marks saved and available in Student Profile');
}

function viewCalendar() {
  return panel('Calendar events', table(['Date', 'Event', 'Type', 'Action'], [...db.events].sort((a, b) => a.date.localeCompare(b.date)).map(x => `<tr><td>${esc(x.date)}</td><td>${esc(x.title)}</td><td>${status(x.type)}</td><td>${small('Edit', `openEditor('event','${x.id}')`)}</td></tr>`)), button('+ Add event', "openEditor('event')"));
}

function viewHomework() {
  return panel('Homework diary and learning resources', table(['Class', 'Subject', 'Assignment', 'Due date', 'Action'], db.homework.map(x => `<tr><td>${esc(x.class)}</td><td>${esc(x.subject)}</td><td>${esc(x.title)}<div class="muted">${esc(x.details)}</div></td><td>${esc(x.due)}</td><td>${small('Edit', `openEditor('homework','${x.id}')`)}</td></tr>`)), button('+ Create homework', "openEditor('homework')"));
}

function viewFinance() {
  let c = counts();
  return `<div class="stats-grid">${stat('Fee revenue', money(c.paid))}${stat('Expenses', money(c.exp))}${stat('Cash balance (demo)', money(c.paid - c.exp))}${stat('Uncollected dues', money(c.due))}</div>${panel('Expense ledger', table(['Date', 'Description', 'Category', 'Amount', 'Action'], db.expenses.map(x => `<tr><td>${esc(x.date)}</td><td>${esc(x.title)}</td><td>${esc(x.category)}</td><td>${money(x.amount)}</td><td>${small('Edit', `openEditor('expense','${x.id}')`)}</td></tr>`)), button('+ Add expense', "openEditor('expense')"))}`;
}

function reportCSV(kind) {
  let rows = kind === 'Students' ? [['Student ID', 'Name', 'Class', 'Section', 'Status'], ...db.students.map(x => [x.id, x.name, x.class, x.section, x.status])] : kind === 'Admissions' ? [['Application ID', 'Name', 'Class', 'Status'], ...db.admissions.map(x => [x.id, x.name, x.class, x.status])] : kind === 'Attendance' ? [['Date', 'Student', 'Status'], ...db.attendance.map(x => [x.date, by(db.students, x.studentId)?.name || x.studentId, x.status])] : kind === 'Financial' ? [['Invoice', 'Description', 'Amount', 'Paid', 'Due'], ...db.invoices.map(x => [x.id, x.title, x.amount, paidFor(x.id), x.amount - paidFor(x.id)])] : [['Staff ID', 'Name', 'Role', 'Status'], ...db.staff.map(x => [x.id, x.name, x.role, x.status])];
  let csv = '\ufeff' + rows.map(row => row.map(c => '"' + String(c ?? '').replaceAll('"', '""') + '"').join(',')).join('\r\n');
  let blob = new Blob([csv], { type: 'text/csv;charset=utf-8' }), url = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = url;
  a.download = 'EduBD_' + kind + '_Report.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  notify(kind + ' report downloaded');
}

function viewReports() {
  let c = counts();
  return `${panel('Live operational reports', `<p class="muted">Downloads use the same browser records as the modules.</p><div class="notice-list">${['Students', 'Admissions', 'Staff', 'Attendance', 'Financial'].map(x => `<article style="display:flex;align-items:center;justify-content:space-between"><b>${x} report</b>${small('Download CSV', `reportCSV('${x}')`)}</article>`).join('')}</div>`)}<div class="stats-grid">${stat('Students', db.students.length)}${stat('Admissions', db.admissions.length)}${stat('Attendance entries', db.attendance.length)}${stat('Outstanding', money(c.due))}</div>`;
}

function viewVerificationQueue() {
  const filterTab = subtab || 'Unverified';
  const allInsts = db.institutions || [];
  const pendingList = allInsts.filter(i => !i.verified);
  const verifiedList = allInsts.filter(i => i.verified);
  const list = filterTab === 'Unverified' ? pendingList : filterTab === 'Verified' ? verifiedList : allInsts;

  const rows = list.filter(matches).map(inst => {
    const certCount = Array.isArray(inst.certifications) ? inst.certifications.length : (inst.validationCertificate ? 1 : 0);
    const ownerName = inst.owner?.fullName || inst.principalName || '—';
    const badge = inst.verified
      ? '<span class="verifiedBadge">✓ যাচাইকৃত / অনুমোদিত</span>'
      : `<span class="unverifiedBadge">⏳ ${esc(bnStatus(inst.approvalStatus || 'Pending / Unverified'))}</span>`;
    return `<tr>
      <td><b>${esc(inst.name)}</b><div class="muted">${esc(bnType(inst.type))}${inst.institutionCategory ? ' · ' + esc(inst.institutionCategory) : ''} · ${esc(bnLocation(inst.location || 'Dhaka'))}</div></td>
      <td>${esc(ownerName)}${inst.owner?.nidNumber ? `<div class="muted">এনআইডি: ${esc(toBnDigits(inst.owner.nidNumber))}</div>` : ''}</td>
      <td>${toBnDigits(certCount)}টি নথি</td>
      <td>${badge}</td>
      <td>
        <div class="btnrow">
          ${small('নথি দেখুন', `openInstitutionVerificationReview('${inst.id}')`)}
          ${!inst.verified ? button('অনুমোদন ✓', `setInstitutionVerificationDecision('${inst.id}', true)`) : small('বাতিল করুন', `setInstitutionVerificationDecision('${inst.id}', false)`)}
        </div>
      </td>
    </tr>`;
  });

  return `
    <div class="stats-grid">
      ${stat('অপেক্ষমাণ / অযাচাইকৃত', toBnDigits(pendingList.length), 'নথিপত্র পর্যালোচনার অপেক্ষায়')}
      ${stat('যাচাইকৃত / অনুমোদিত', toBnDigits(verifiedList.length), 'সক্রিয় যাচাইকৃত প্রতিষ্ঠান')}
      ${stat('মোট প্রতিষ্ঠান', toBnDigits(allInsts.length), 'প্ল্যাটফর্ম ডিরেক্টরি')}
      ${stat('জমাকৃত সনদপত্র', toBnDigits(allInsts.reduce((s, i) => s + (Array.isArray(i.certifications) ? i.certifications.length : 0), 0)), 'আপলোডকৃত সনদ ফাইল')}
    </div>
    <div class="tabbar">
      ${[['Unverified', `অপেক্ষমাণ / অযাচাইকৃত (${toBnDigits(pendingList.length)})`], ['Verified', `যাচাইকৃত / অনুমোদিত (${toBnDigits(verifiedList.length)})`], ['All', `সকল (${toBnDigits(allInsts.length)})`]].map(([k, lbl]) =>
        `<button class="${filterTab === k ? 'active' : ''}" onclick="subtab='${k}';renderDemo()">${lbl}</button>`
      ).join('')}
    </div>
    ${filterBox('প্রতিষ্ঠান, মালিক, এনআইডি বা ধরন লিখে খুঁজুন...')}
    ${panel('প্রতিষ্ঠান যাচাইকরণ ও নথিপত্র পর্যালোচনা তালিকা', table(['প্রতিষ্ঠান', 'মালিক ও এনআইডি', 'সনদপত্র', 'যাচাইকরণ অবস্থা', 'কার্যক্রম'], rows))}
  `;
}

function openInstitutionVerificationReview(instId) {
  const inst = by(db.institutions, instId);
  if (!inst) return;
  const certs = Array.isArray(inst.certifications) ? inst.certifications : [];
  const owner = inst.owner || {};
  const founders = Array.isArray(inst.founders) ? inst.founders : [];

  modal(`
    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px">
      <div>
        <span class="eyebrow">${esc(bnType(inst.type))}${inst.institutionCategory ? ' · ' + esc(inst.institutionCategory) : ''}</span>
        <h2 style="margin:3px 0 0">${esc(inst.name)}</h2>
      </div>
      ${inst.verified
        ? '<span class="verifiedBadge">✓ যাচাইকৃত / অনুমোদিত</span>'
        : `<span class="unverifiedBadge">⏳ ${esc(bnStatus(inst.approvalStatus || 'Pending / Unverified'))}</span>`}
    </div>
    ${inst.tagline ? `<p class="muted" style="margin:0 0 12px">${esc(inst.tagline)}</p>` : ''}

    <div class="panel" style="margin-top:8px">
      <h4 style="margin:0 0 8px;font-size:13px">১. মৌলিক পোর্টফোলিও</h4>
      <div style="font-size:12px;line-height:1.85;color:#27443c">
        <div><b>প্রতিষ্ঠানের ধরন:</b> ${esc(bnType(inst.type))} (${esc(inst.institutionCategory || inst.subType || 'সাধারণ')})</div>
        <div><b>প্রতিষ্ঠাকাল:</b> ${esc(inst.established ? toBnDigits(inst.established) : '—')}</div>
        <div><b>প্রতিষ্ঠাতাগণ:</b> ${founders.length ? esc(founders.join(', ')) : '—'}</div>
        <div><b>সুযোগ-সুবিধা (${toBnDigits((inst.facilities || []).length)}):</b> ${(inst.facilities || []).length ? esc(inst.facilities.join(', ')) : '—'}</div>
      </div>
      ${renderPublicAcademicStructureBlock(inst)}
    </div>

    <div class="panel">
      <h4 style="margin:0 0 8px;font-size:13px">২. আপলোডকৃত সনদপত্রসমূহ (${toBnDigits(certs.length)})</h4>
      ${certs.length ? table(
        ['সনদপত্রের ধরন / নাম', 'সনদপত্র নম্বর', 'নথি ফাইল', 'অবস্থা'],
        certs.map(c => `<tr>
          <td><b>${esc(c.name || c.type)}</b></td>
          <td>${esc(c.number || '—')}</td>
          <td>${c.fileName ? `📄 ${esc(c.fileName)} <span class="muted">(${esc(c.fileSize || 'আপলোডকৃত')})</span>` : '<span class="muted">ফাইল আপলোড করা হয়নি</span>'}</td>
          <td>${inst.verified ? '<span class="verifiedBadge">✓ যাচাইকৃত</span>' : '<span class="unverifiedBadge">পর্যালোচনার অপেক্ষায়</span>'}</td>
        </tr>`)
      ) : '<p class="muted" style="margin:0">কোনো সনদপত্র সংযুক্ত করা হয়নি।</p>'}
    </div>

    <div class="panel">
      <h4 style="margin:0 0 8px;font-size:13px">৩. মালিকের পরিচয় ও যোগাযোগ</h4>
      <div style="font-size:12px;line-height:1.85;color:#27443c">
        <div><b>পূর্ণ নাম:</b> ${esc(owner.fullName || inst.principalName || '—')}${owner.designation ? ` (${esc(owner.designation)})` : ''}</div>
        <div><b>মোবাইল:</b> ${esc(owner.phone || inst.phone || '—')} · <b>ইমেইল:</b> ${esc(owner.email || inst.email || '—')}</div>
        <div><b>এনআইডি নম্বর:</b> ${esc(owner.nidNumber || '—')}</div>
        <div><b>এনআইডি নথি:</b> ${owner.nidDocument?.name ? `🪪 ${esc(owner.nidDocument.name)} (${esc(owner.nidDocument.size || 'আপলোডকৃত')})` : 'আপলোড করা হয়নি'}</div>
      </div>
    </div>

    <div class="btnrow" style="justify-content:flex-end;margin-top:16px">
      <button class="button ghost sm" type="button" onclick="closeModal()">বন্ধ করুন</button>
      ${!inst.verified
        ? `<button class="button sm" type="button" onclick="setInstitutionVerificationDecision('${inst.id}', true);closeModal()">✓ অনুমোদন ও যাচাই করুন</button>`
        : `<button class="button ghost sm" type="button" onclick="setInstitutionVerificationDecision('${inst.id}', false);closeModal()">অযাচাইকৃত হিসেবে চিহ্নিত করুন</button>`}
    </div>
  `);
}

function setInstitutionVerificationDecision(instId, approve) {
  const inst = by(db.institutions, instId);
  if (!inst) return;
  inst.verified = Boolean(approve);
  inst.verificationStatus = approve ? 'Verified' : 'Unverified';
  inst.approvalStatus = approve ? 'Verified / Approved' : 'Pending / Unverified';
  inst.verifiedAt = approve ? today() : '';
  if (Array.isArray(inst.certifications)) {
    inst.certifications.forEach(c => {
      c.status = approve ? 'Verified' : 'Pending Review';
    });
  }
  (db.personalAccounts || []).forEach(acc => {
    (acc.memberships || []).forEach(m => {
      if (m.institutionId === inst.id && m.role === 'Institution Owner') {
        m.status = approve ? 'Approved' : 'Pending';
      }
    });
    if (acc.createdInstitutionId === inst.id && Array.isArray(acc.notifications)) {
      acc.notifications.unshift({
        id: uid('NTF'),
        title: approve ? `যাচাইকৃত / অনুমোদিত — ${inst.name}` : `যাচাইকরণ হালনাগাদ — ${inst.name}`,
        body: approve
          ? `আপনার সনদপত্রগুলো যাচাই সম্পন্ন হয়েছে এবং ${inst.name} এখন যাচাইকৃত / অনুমোদিত। এখন অ্যাডমিন ড্যাশবোর্ড থেকে ভর্তি ও ফি পরিচালনা করতে পারবেন।`
          : `${inst.name} পুনরায় অপেক্ষমাণ / অযাচাইকৃত অবস্থায় স্থানান্তর করা হয়েছে।`,
        date: today(),
        read: false
      });
    }
  });
  persist(`${inst.name} — ${bnStatus(inst.approvalStatus)}`);
  refresh();
  notify(approve ? `${inst.name} এখন যাচাইকৃত / অনুমোদিত!` : `${inst.name} অপেক্ষমাণ / অযাচাইকৃত অবস্থায় রাখা হয়েছে।`);
}

function viewSettings() {
  let i = db.institute;
  return panel('প্রতিষ্ঠান কনফিগারেশন', `<form onsubmit="saveSettings(event)"><div class="formgrid"><div class="field"><label>প্রতিষ্ঠানের নাম</label><input name="name" required value="${esc(i.name)}"></div><div class="field"><label>প্রতিষ্ঠানের ধরন</label><select name="type">${types.map(t => `<option value="${esc(t)}" ${i.type === t ? 'selected' : ''}>${esc(bnType(t))}</option>`).join('')}</select></div><div class="field"><label>ক্যাম্পাস</label><input name="campus" value="${esc(i.campus)}" required></div><div class="field"><label>শিক্ষাবর্ষ</label><input name="session" value="${esc(i.session)}"></div><div class="field"><label>বোর্ড / কর্তৃপক্ষ</label><input name="board" value="${esc(i.board)}"></div><div class="field"><label>EIIN / প্রতিষ্ঠান কোড (প্রযোজ্য হলে)</label><input name="eiin" value="${esc(i.eiin)}"></div><div class="field"><label>যোগাযোগের ফোন</label><input name="phone" value="${esc(i.phone)}"></div><div class="field"><label>গ্রেডিং পদ্ধতি</label><select name="grading"><option value="GPA 5.00" ${i.grading === 'GPA 5.00' ? 'selected' : ''}>জিপিএ ৫.০০ (GPA 5.00)</option><option value="CGPA 4.00" ${i.grading === 'CGPA 4.00' ? 'selected' : ''}>সিজিপিএ ৪.০০ (CGPA 4.00)</option><option value="Custom" ${i.grading === 'Custom' ? 'selected' : ''}>কাস্টম</option></select></div><div class="field wide"><label>ঠিকানা</label><input name="address" value="${esc(i.address)}"></div></div><button class="button">প্রতিষ্ঠানের সেটিংস সংরক্ষণ করুন</button></form><p class="muted">প্রতিষ্ঠানের ধরন অনুযায়ী লেবেল ও অপশন পরিবর্তিত হয়। একটি সমন্বিত সাইডবার অপরিবর্তিত থাকে।</p>`) + panel('ডেমো ডেটা টুলস', `<p class="muted">ব্রাউজারে সংরক্ষিত ডেমো ডেটা এক্সপোর্ট বা রিসেট করুন। রিসেট করলে পূর্বের তথ্য ফেরত আনা যাবে না।</p><div class="btnrow">${small('JSON ব্যাকআপ এক্সপোর্ট', 'exportBackup()')}${small('ডেমো ডেটা রিসেট', 'resetDemo()')}</div>`);
}

function saveSettings(e) {
  e.preventDefault();
  db.institute = { ...db.institute, ...Object.fromEntries(new FormData(e.target).entries()) };
  persist('প্রতিষ্ঠানের সেটিংস হালনাগাদ করা হয়েছে');
  refresh();
  notify('সেটিংস সংরক্ষিত হয়েছে');
}

function exportBackup() {
  let a = document.createElement('a'), u = URL.createObjectURL(new Blob([JSON.stringify(db, null, 2)], { type: 'application/json' }));
  a.href = u;
  a.download = 'EduBD_Demo_Backup.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(u), 1000);
}

function resetDemo() {
  if (!confirm(isEn() ? 'Reset all local demo records?' : 'সকল লোকাল ডেমো রেকর্ড কি রিসেট করতে চান?')) return;
  db = clone(SEED);
  if (typeof ensureStep2Data === 'function') ensureStep2Data();
  if (typeof ensureStep3Data === 'function') ensureStep3Data();
  persist('ডেমো রিসেট');
  refresh();
  notify('নমুনা ডেটা পুনরুদ্ধার করা হয়েছে');
}

const BN_RECORD_TYPE_MAP = {
  admission: 'ভর্তি আবেদন',
  student: 'শিক্ষার্থী',
  parent: 'অভিভাবক',
  staff: 'কর্মচারী / শিক্ষক',
  class: 'শ্রেণি / প্রোগ্রাম',
  subject: 'বিষয়',
  invoice: 'ইনভয়েস',
  exam: 'পরীক্ষা',
  event: 'ইভেন্ট',
  homework: 'হোমওয়ার্ক',
  expense: 'ব্যয়'
};

const definitions = {
  admission: { collection: 'admissions', prefix: 'APP', fields: [['name', 'আবেদনকারীর নাম', 'text', true], ['class', 'আবেদনকৃত শ্রেণি / প্রোগ্রাম', 'text', true], ['guardian', 'অভিভাবকের নাম', 'text', true], ['phone', 'মোবাইল নম্বর', 'text', true]] },
  student: { collection: 'students', prefix: 'STD', fields: [['name', 'শিক্ষার্থীর নাম', 'text', true], ['class', 'শ্রেণি / প্রোগ্রাম', 'text', true], ['section', 'শাখা / সেকশন', 'text', true], ['roll', 'রোল নম্বর', 'text', true], ['phone', 'ফোন নম্বর', 'text'], ['guardian', 'অভিভাবক', 'parent']] },
  parent: { collection: 'parents', prefix: 'PAR', fields: [['name', 'অভিভাবকের নাম', 'text', true], ['phone', 'ফোন নম্বর', 'text', true], ['relation', 'সম্পর্ক', 'text', true]] },
  staff: { collection: 'staff', prefix: 'EMP', fields: [['name', 'শিক্ষক / কর্মচারীর নাম', 'text', true], ['role', 'পদবি / বিভাগ', 'text', true], ['phone', 'ফোন নম্বর', 'text', true], ['salary', 'মাসিক বেতন (টাকা)', 'number']] },
  class: { collection: 'classes', prefix: 'CLS', fields: [['name', 'শ্রেণি / প্রোগ্রামের নাম', 'text', true], ['section', 'শাখা / সেকশন', 'text', true], ['teacher', 'নির্ধারিত শিক্ষক', 'staff']] },
  subject: { collection: 'subjects', prefix: 'SUB', fields: [['name', 'বিষয়ের নাম', 'text', true], ['class', 'শ্রেণি / প্রোগ্রাম', 'text', true], ['code', 'বিষয় কোড', 'text', true]] },
  invoice: { collection: 'invoices', prefix: 'INV', fields: [['studentId', 'শিক্ষার্থী', 'student', true], ['title', 'ফি-এর বিবরণ', 'text', true], ['amount', 'পরিমাণ (টাকা)', 'number', true], ['dueDate', 'পরিশোধের শেষ তারিখ', 'date', true]] },
  exam: { collection: 'exams', prefix: 'EX', fields: [['name', 'পরীক্ষার নাম', 'text', true], ['class', 'শ্রেণি / প্রোগ্রাম', 'text', true], ['subject', 'বিষয়', 'text', true], ['max', 'সর্বোচ্চ নম্বর', 'number', true]] },
  event: { collection: 'events', prefix: 'EV', fields: [['title', 'ইভেন্টের শিরোনাম', 'text', true], ['date', 'তারিখ', 'date', true], ['type', 'ইভেন্টের ধরন', 'text', true]] },
  homework: { collection: 'homework', prefix: 'HW', fields: [['class', 'শ্রেণি', 'text', true], ['subject', 'বিষয়', 'text', true], ['title', 'হোমওয়ার্কের শিরোনাম', 'text', true], ['details', 'নির্দেশনাবলী', 'textarea', true], ['due', 'জমাদানের শেষ তারিখ', 'date', true]] },
  expense: { collection: 'expenses', prefix: 'EXP', fields: [['title', 'ব্যয়ের বিবরণ', 'text', true], ['amount', 'পরিমাণ (টাকা)', 'number', true], ['date', 'ব্যয়ের তারিখ', 'date', true], ['category', 'ক্যাটাগরি', 'text', true]] }
};

function openEditor(type, id = '') {
  let spec = definitions[type]; if (!spec) return;
  let obj = id ? by(db[spec.collection], id) : {}; if (!obj) obj = {};
  const bnTypeName = BN_RECORD_TYPE_MAP[type] || type;
  let fields = spec.fields.map(([k, label, kind, required]) => {
    let v = obj[k] ?? (kind === 'date' ? today() : '');
    let attrs = `name="${k}" ${required ? 'required' : ''}`;
    let inp = kind === 'textarea' ? `<textarea ${attrs} rows="3">${esc(v)}</textarea>` : kind === 'student' || kind === 'parent' || kind === 'staff' ? `<select ${attrs}><option value="">নির্বাচন করুন...</option>${db[kind === 'student' ? 'students' : kind === 'parent' ? 'parents' : 'staff'].map(r => `<option value="${r.id}" ${v === r.id ? 'selected' : ''}>${esc(r.name)} (${esc(r.id)})</option>`).join('')}</select>` : `<input ${attrs} type="${kind}" value="${esc(v)}" ${kind === 'number' ? 'min="0" step="0.01"' : ''}>`;
    return `<div class="field ${kind === 'textarea' ? 'wide' : ''}"><label>${label}${required ? ' *' : ''}</label>${inp}</div>`;
  }).join('');
  modal(`<h2>${esc(bnTypeName)} ${id ? 'সম্পাদনা করুন' : 'যুক্ত করুন'}</h2><p class="muted">সংরক্ষণের পর সকল পরিবর্তন এই ডেমো অ্যাপ্লিকেশনে প্রতিফলিত হবে।</p><form onsubmit="saveRecord(event,'${type}','${id}')"><div class="formgrid">${fields}</div><footer><button class="button ghost" type="button" onclick="closeModal()">বাতিল</button><button class="button" type="submit">${esc(bnTypeName)} সংরক্ষণ করুন</button></footer></form>`);
}

function saveRecord(e, type, id) {
  e.preventDefault();
  let spec = definitions[type], d = Object.fromEntries(new FormData(e.target).entries()), coll = db[spec.collection];
  ['amount', 'salary', 'max'].forEach(k => { if (k in d) d[k] = Number(d[k]); });
  if (id) {
    let existing = by(coll, id);
    if (!existing) return notify('Record not found');
    if (type === 'invoice' && Number(d.amount) < paidFor(id)) return notify('Invoice total cannot be less than payments already received');
    Object.assign(existing, d);
  } else {
    let item = { id: nextSeq(spec.prefix, coll), ...d };
    if (['student', 'parent', 'staff'].includes(type)) item.status = 'Active';
    if (type === 'admission') item.status = 'Pending';
    if (type === 'invoice') item.status = 'Unpaid';
    if (type === 'exam') item.status = 'Draft';
    coll.unshift(item);
  }
  persist(type + ' ' + (id ? 'updated' : 'created'));
  closeModal();
  refresh();
  notify('Record saved successfully');
}

function renderDemo() {
  let pageTitle = active, desc = 'ইন্টারেক্টিভ শিক্ষা ব্যবস্থাপনা · ' + esc(db.institute.name) + ' · ' + esc(db.institute.session);
  let views = {
    'Overview': viewOverview,
    'Admissions': viewAdmissions,
    'Students': () => viewPeople('student'),
    'Parents': () => viewPeople('parent'),
    'Staff': () => viewPeople('staff'),
    'Classes & Subjects': viewClasses,
    'Attendance': viewAttendance,
    'Fee Payment': viewFees,
    'Examinations': viewExams,
    'Academic Calendar': viewCalendar,
    'Homework & LMS': viewHomework,
    'Reports': viewReports,
    'Finance': viewFinance,
    'Verification Queue': viewVerificationQueue,
    'Institute Settings': viewSettings
  };
  const demoEl = $('demoView');
  if (demoEl) {
    demoEl.innerHTML = `<div class="admin-header"><div><b>✦ Education.bd · ${esc(db.institute.name)}</b><div><small>${esc(bnType(db.institute.type))} · ${esc(db.institute.campus)} · ${isEn() ? 'Local Demo' : 'লোকাল ডেমো'}</small></div></div><div class="admin-actions"><button class="iconbtn hamb" onclick="$('sidebar').classList.toggle('open')">☰</button>${renderLangToggleButtonHtml()}${small('পাবলিক ওয়েবসাইট', "changePage('home')")}${small('প্রতিষ্ঠান ডিরেক্টরি', "changePage('directory')")}${small('লগআউট', 'logout()')}</div></div>` + header(bnAdminModule(pageTitle), desc) + ((views[pageTitle] || viewOverview)());
    if (typeof localizeDomToBangla === 'function') localizeDomToBangla(demoEl);
  }
  renderSide();
}

function init() {
  let auth = document.createElement('div');
  auth.id = 'authPage';
  auth.className = 'login-page hidden';
  const mainEl = document.querySelector('.main');
  const footerEl = $('publicFooter');
  if (mainEl && footerEl) {
    mainEl.insertBefore(auth, footerEl);
  } else if (mainEl) {
    mainEl.appendChild(auth);
  }
  let top = $('sidebar')?.querySelector('.instituteBadge');
  if (top) top.onclick = () => navigateModule('Institute Settings');
  let accountLinks = $('sidebar')?.querySelectorAll('.navitem') || [];
  accountLinks.forEach(x => { if (x.textContent.includes('Institute setup')) x.onclick = () => navigateModule('Institute Settings'); });
  renderHomepageDiscovery();
  renderFeatures();
  renderPortals();
  renderDirectory();
  renderCourseCatalog();
  renderAuth();
  changePage('home');
}

window.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
window.addEventListener('click', e => {
  const sr = $('searchResults');
  const sb = document.querySelector('.searchbar');
  if (sr && !sr.classList.contains('hidden') && sb && !sb.contains(e.target) && !sr.contains(e.target)) {
    sr.classList.add('hidden');
  }
});
init();

// ==================== STEP 02: UNIFIED PERSONAL ACCOUNT, AUTH WIZARD, JOIN & ROLE SWITCHING ====================

const ALL_PLATFORM_ROLES = [
  'Student',
  'Teacher',
  'Parent / Guardian',
  'Staff',
  'Institution Owner',
  'Institution Administrator',
  'Education.bd Super Administrator'
];

const ROLE_ICONS = {
  'Public Visitor': '🌐',
  'Student': '🎓',
  'Teacher': '👩‍🏫',
  'Parent / Guardian': '👪',
  'Staff': '💼',
  'Institution Owner': '🏛️',
  'Institution Administrator': '👔',
  'Education.bd Super Administrator': '🛡️'
};

const ROLE_PERMISSIONS = {
  'Student': ['ক্লাস ও রুটিন দেখা', 'হোমওয়ার্ক জমা দেওয়া', 'উপস্থিতি ও ফলাফল দেখা', 'ফি পরিশোধ ও সনদ ডাউনলোড'],
  'Teacher': ['নির্ধারিত ক্লাস পরিচালনা', 'শিক্ষার্থীদের উপস্থিতি গ্রহণ', 'হোমওয়ার্ক তৈরি ও মূল্যায়ন', 'পরীক্ষার নম্বর এন্ট্রি'],
  'Parent / Guardian': ['সন্তানদের প্রোফাইল পরিবর্তন', 'উপস্থিতি ও রুটিন পর্যবেক্ষণ', 'পরীক্ষার ফলাফল দেখা', 'শিক্ষার্থীর ফি পরিশোধ'],
  'Staff': ['ভূমিকাভিত্তিক কাজের ওয়ার্কস্পেস', 'কাজের সময়সূচি ও উপস্থিতি', 'ছুটির আবেদন', 'বিভাগীয় কার্যক্রম'],
  'Institution Owner': ['সম্পূর্ণ ক্যাম্পাস পরিচালনা', 'একাডেমিক ও আর্থিক তদারকি', 'স্টাফ ও অ্যাডমিন অনুমোদন', 'মাল্টি-ক্যাম্পাস সেটিংস'],
  'Institution Administrator': ['ভর্তি ও তালিকাভুক্তি', 'একাডেমিক কনফিগারেশন', 'ফি ও আর্থিক ব্যবস্থাপনা', 'স্টাফ ও ডিরেক্টরি নিয়ন্ত্রণ'],
  'Education.bd Super Administrator': ['প্রতিষ্ঠান যাচাই ও অনুমোদন', 'কোর্স ও রিভিউ মডারেশন', 'সাবস্ক্রিপশন ব্যবস্থাপনা', 'প্ল্যাটফর্ম বিশ্লেষণ']
};

const INITIAL_PERSONAL_ACCOUNTS = [
  {
    id: 'USR-1001',
    name: 'Dr. Rafiqul Islam',
    email: 'rafiq@edu.bd',
    phone: '01711-223344',
    password: 'demo123',
    dob: '1986-04-12',
    gender: 'Male',
    bloodGroup: 'O+',
    nid: '1986269123456',
    address: 'House 21, Road 7, Dhanmondi, Dhaka 1209',
    division: 'Dhaka',
    emergencyContact: '01711-998877 (Spouse)',
    avatar: '👨‍🏫',
    verificationStatus: 'Verified',
    idDocName: 'NID_Rafiqul_Islam_Verified.pdf',
    bio: 'Educator, postgraduate researcher, parent, and skill center founder holding multiple roles across Education.bd institutions.',
    createdAt: '2026-01-15',
    settings: { emailNotif: true, smsNotif: true, inAppNotif: true, twoFactor: true },
    activeMembershipId: 'MEM-101',
    memberships: [
      {
        id: 'MEM-101',
        institutionId: 'INST-101',
        institutionName: 'Green Valley Academy',
        institutionType: 'School',
        role: 'Teacher',
        title: 'Senior Mathematics Teacher (Grade 8–10)',
        referenceId: 'EMP-201',
        status: 'Approved',
        joinedAt: '2026-02-01'
      },
      {
        id: 'MEM-102',
        institutionId: 'INST-104',
        institutionName: 'Bengal University of Science & Technology (BUST)',
        institutionType: 'University',
        role: 'Student',
        title: 'M.Sc. in Data Science & AI (Evening Track)',
        referenceId: 'STD-BUST-884',
        status: 'Approved',
        joinedAt: '2026-03-10'
      },
      {
        id: 'MEM-103',
        institutionId: 'INST-101',
        institutionName: 'Green Valley Academy',
        institutionType: 'School',
        role: 'Parent / Guardian',
        title: 'Guardian of Ayesha Rahman (Grade 8, Sec A)',
        referenceId: 'PAR-501',
        status: 'Approved',
        joinedAt: '2026-02-05'
      },
      {
        id: 'MEM-104',
        institutionId: 'INST-105',
        institutionName: 'NextGen Skills & IT Training Center',
        institutionType: 'Training Center',
        role: 'Institution Owner',
        title: 'Founder & Managing Director',
        referenceId: 'OWN-01',
        status: 'Approved',
        joinedAt: '2026-01-20'
      },
      {
        id: 'MEM-105',
        institutionId: 'INST-101',
        institutionName: 'Green Valley Academy',
        institutionType: 'School',
        role: 'Institution Administrator',
        title: 'Academic ERP Administrator',
        referenceId: 'ADM-101',
        status: 'Approved',
        joinedAt: '2026-02-01'
      },
      {
        id: 'MEM-106',
        institutionId: 'INST-102',
        institutionName: 'Dhaka Imperial College',
        institutionType: 'College',
        role: 'Staff',
        title: 'Guest Examination Coordinator',
        referenceId: 'STF-309',
        status: 'Pending',
        joinedAt: '2026-11-20'
      }
    ],
    notifications: [
      { id: 'NTF-1', title: 'Multi-Role Account Active', body: 'You can switch between your Teacher, Student, Parent, Owner and Admin roles anytime from the top bar.', date: '2026-11-24', read: false },
      { id: 'NTF-2', title: 'Membership Approved — BUST', body: 'Bengal University of Science & Technology approved your Student membership for M.Sc. in Data Science.', date: '2026-11-21', read: false },
      { id: 'NTF-3', title: 'Pending Request — Dhaka Imperial College', body: 'Your Staff membership request is awaiting administrator verification.', date: '2026-11-20', read: true }
    ]
  },
  {
    id: 'USR-1002',
    name: 'Ayesha Rahman',
    email: 'ayesha@edu.bd',
    phone: '01711-000011',
    password: 'demo123',
    dob: '2012-08-19',
    gender: 'Female',
    bloodGroup: 'A+',
    nid: '2012269988776',
    address: 'Dhanmondi, Dhaka',
    division: 'Dhaka',
    emergencyContact: '01700-000001 (Khaled Rahman)',
    avatar: '👩‍🎓',
    verificationStatus: 'Verified',
    idDocName: 'Birth_Cert_Ayesha.pdf',
    bio: 'Grade 8 Student at Green Valley Academy and weekend coding trainee.',
    createdAt: '2026-02-10',
    settings: { emailNotif: true, smsNotif: false, inAppNotif: true, twoFactor: false },
    activeMembershipId: 'MEM-201',
    memberships: [
      {
        id: 'MEM-201',
        institutionId: 'INST-101',
        institutionName: 'Green Valley Academy',
        institutionType: 'School',
        role: 'Student',
        title: 'Grade 8 · Section A · Roll 12',
        referenceId: 'STD-1001',
        status: 'Approved',
        joinedAt: '2026-02-10'
      },
      {
        id: 'MEM-202',
        institutionId: 'INST-105',
        institutionName: 'NextGen Skills & IT Training Center',
        institutionType: 'Training Center',
        role: 'Student',
        title: 'UI/UX Product Design Track (Online Batch)',
        referenceId: 'TRN-412',
        status: 'Approved',
        joinedAt: '2026-09-01'
      }
    ],
    notifications: [
      { id: 'NTF-21', title: 'Welcome to Education.bd Student Account', body: 'Switch between Green Valley Academy and NextGen Skills Training Center seamlessly.', date: '2026-11-23', read: false }
    ]
  }
];

function ensureStep2Data() {
  if (!Array.isArray(db.personalAccounts) || !db.personalAccounts.length) {
    db.personalAccounts = clone(INITIAL_PERSONAL_ACCOUNTS);
  }
  if (!db.currentAccountId) {
    db.currentAccountId = session ? db.personalAccounts[0].id : '';
  }
}
ensureStep2Data();

let accountTab = 'Overview';
let joinFilterText = '';
let joinFilterType = 'All';
let joinSelectedInstId = 'INST-101';

// Multi-step Registration & Clean Onboarding Draft State
const ONBOARDING_DRAFT_KEY = 'edubd_onboarding_draft_v2';
let regWizardStep = 1;
let regDraft = {
  name: '',
  nameEn: '',
  dob: '',
  gender: '',
  bloodGroup: '',
  primaryInterest: 'Student',
  email: '',
  phone: '',
  address: '',
  division: 'Dhaka',
  district: '',
  upazila: '',
  postCode: '',
  emergencyContact: '',
  nid: '',
  idType: 'National ID (NID)',
  idDocName: 'Identity_Document_Verified.pdf',
  avatar: '🎓',
  avatarUrl: '',
  coverTheme: 'emerald',
  coverUrl: '',
  password: '',
  confirmPassword: '',
  onboardingPath: '', // '' (entry block selection) | 'institution' | 'student' | 'teacher'
  accountStepDone: false,
  instType: 'University', // 'School' | 'College' | 'University' | 'Polytechnic' | 'Kindergarten'
  instTypePicked: false,
  instActiveTab: 1, // 1..5 left-side tab navigation
  // Step 1: Basic Information (Portfolio)
  createInstName: '',
  instShortTitle: '',
  instEstYear: '',
  instGovernanceType: 'Public (Govt)',
  instFounders: [''],
  instLogoEmoji: '🏛️',
  instLogoUrl: '',
  // Step 2: University (Main Faculty Group -> Subgroup Department -> Degrees & System)
  uniSelectedFaculties: [],
  uniCustomFaculties: [],
  uniCustomDepartments: {},
  uniDepartmentConfigs: {},
  // Step 2: School / Kindergarten (Class Range & Session Start Info)
  classRangeFrom: 'Class 1',
  classRangeTo: 'Class 10',
  schoolSessionStartMonth: 'January',
  schoolSessionYear: '2026',
  schoolAdmissionWindow: 'November – December',
  schoolCurriculums: ['NCTB Bangla Medium'],
  schoolCustomCurriculums: [],
  schoolGroups: [],
  // Step 2: College / Polytechnic / Coaching / Training Center
  collegeSelectedGroups: [],
  collegeCustomGroups: [],
  collegeCustomSubgroups: {},
  collegeSubgroupConfigs: {},
  polySelectedGroups: [],
  polyCustomGroups: [],
  polyCustomTechs: {},
  polyTechConfigs: {},
  coachingSelectedGroups: [],
  coachingCustomGroups: [],
  coachingCustomPrograms: {},
  coachingProgramConfigs: {},
  coachingHighlights: ['সাপ্তাহিক ওএমআর (OMR) মডেল টেস্ট', 'প্রিন্টেড লেকচার শিট ও প্রশ্নব্যাংক'],
  coachingCustomHighlights: [],
  trainingSelectedGroups: [],
  trainingCustomGroups: [],
  trainingCustomCourses: {},
  trainingCourseConfigs: {},
  onboardingActiveMainGroup: '',
  instSubCategoryId: '',
  instSubCategoryLabel: '',
  onboardingOthersOpen: false,
  // Step 3: Campus Facilities
  instFacilities: [],
  instCustomFacilities: [],
  // Step 4: Contact Information (Phone, Email, Website & Address)
  instContactPhone: '',
  instContactAltPhone: '',
  instContactEmail: '',
  instWebsite: '',
  // Step 5: Certifications & Verification (Repeatable)
  instCertifications: [
    {
      id: 'CERT-1',
      type: 'ইউজিসি সনদপত্র (UGC Certificate)',
      customName: '',
      number: '',
      fileName: '',
      fileSize: '',
      fileType: '',
      uploadedAt: '',
      error: ''
    }
  ],
  // Step 5: Owner Information & Final Submission
  ownerFullName: '',
  ownerDesignation: 'প্রতিষ্ঠাতা / চেয়ারম্যান',
  ownerPhone: '',
  ownerEmail: '',
  ownerNidNumber: '',
  ownerNidDocName: '',
  ownerNidDocSize: '',
  ownerNidDocType: '',
  ownerNidDocUploadedAt: '',
  ownerNidDocError: '',
  declarationAccepted: false,
  // Personal onboarding legacy fields (kept for ?path=student/teacher compatibility)
  personalStep: 1,
  studentRole: 'শিক্ষার্থী',
  studentLevel: '',
  studentCurrentInst: '',
  studentInterests: [],
  teacherDesignation: '',
  teacherQualification: '',
  teacherExperience: '',
  teacherSubjects: [],
  draftUpdatedAt: ''
};
let lastRegisteredUser = null;

function getCurrentAccount() {
  ensureStep2Data();
  if (!session) return null;
  let acc = db.personalAccounts.find(a => a.id === db.currentAccountId || a.email.toLowerCase() === String(session).toLowerCase() || a.name.toLowerCase() === String(session).toLowerCase());
  if (!acc && session) {
    acc = db.personalAccounts[0];
    db.currentAccountId = acc.id;
  }
  return acc || null;
}

function getActiveMembership(acc) {
  if (!acc || !Array.isArray(acc.memberships)) return null;
  const approved = acc.memberships.filter(m => m.status === 'Approved');
  let activeMem = approved.find(m => m.id === acc.activeMembershipId);
  if (!activeMem && approved.length) {
    activeMem = approved[0];
    acc.activeMembershipId = activeMem.id;
  }
  return activeMem || null;
}

function syncActiveInstitutionToDemo(mem) {
  if (!mem) return;
  const inst = by(db.institutions, mem.institutionId);
  if (inst) {
    db.institute.name = inst.name;
    db.institute.type = inst.type;
    db.institute.campus = inst.location + ' Campus';
    db.institute.session = inst.session || '2026–2027';
    db.institute.board = inst.board || 'Dhaka';
    db.institute.eiin = inst.eiin || '';
    db.institute.phone = inst.phone || '';
    db.institute.address = inst.address || '';
  }
}

function toggleMyAccountDropdown(e) {
  if (e && e.stopPropagation) e.stopPropagation();
  const menuEl = $('myAccountDropdownMenu');
  if (menuEl) menuEl.classList.toggle('hidden');
}

function closeMyAccountDropdown() {
  const menuEl = $('myAccountDropdownMenu');
  if (menuEl) menuEl.classList.add('hidden');
}

window.addEventListener('click', e => {
  const wrap = $('myAccountDropdownWrap');
  if (wrap && !wrap.contains(e.target)) {
    closeMyAccountDropdown();
  }
});

function syncBdSidebarToggleButtonState() {
  const hambBtn = document.querySelector?.('.top .hamb');
  if (!hambBtn) return;
  const isMobile = typeof window !== 'undefined' && window.innerWidth && window.innerWidth <= 980;
  const isExpanded = isMobile
    ? document.body.classList.contains('bd-sidebar-mobile-open')
    : !document.body.classList.contains('bd-sidebar-collapsed');
  hambBtn.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
  hambBtn.setAttribute('title', isEn() ? (isExpanded ? 'Collapse sidebar (icons only)' : 'Expand sidebar (labels & icons)') : (isExpanded ? 'সাইডবার সংকুচিত করুন (শুধু আইকন)' : 'সাইডবার প্রসারিত করুন (লেখা ও আইকন)'));
  hambBtn.setAttribute('aria-label', isEn() ? (isExpanded ? 'Collapse sidebar' : 'Expand sidebar') : (isExpanded ? 'সাইডবার সংকুচিত করুন' : 'সাইডবার প্রসারিত করুন'));
}

function toggleBdLeftSidebar() {
  if (window.innerWidth && window.innerWidth <= 980) {
    document.body.classList.toggle('bd-sidebar-mobile-open');
  } else {
    document.body.classList.toggle('bd-sidebar-collapsed');
    try {
      sessionStorage.setItem('edubd_sidebar_collapsed', document.body.classList.contains('bd-sidebar-collapsed') ? '1' : '0');
    } catch (e) { }
  }
  syncBdSidebarToggleButtonState();
}

(function restoreBdSidebarState() {
  try {
    if (sessionStorage.getItem('edubd_sidebar_collapsed') === '1') {
      document.body?.classList?.add('bd-sidebar-collapsed');
    }
  } catch (e) { }
})();

function handleNavOmniCategoryChange(val) {
  if (!val || val === 'All') return;
  if (val === 'Courses') {
    showPage('courses');
    return;
  }
  filterDirectoryByType(val);
}

function runNavOmniboxSearch() {
  const q = ($('globalSearch')?.value || '').trim();
  const cat = $('navOmniCategory')?.value || 'All';
  const area = $('navOmniArea')?.value || 'All';
  if (cat === 'Courses') {
    showPage('courses');
    if ($('courseSearchInput')) $('courseSearchInput').value = q;
    renderCourseCatalog();
    return;
  }
  if (typeof saveMultiPageNavState === 'function') {
    saveMultiPageNavState({ dirSearch: q, dirType: cat, dirLocation: area });
  }
  showPage('directory');
  if ($('dirSearch')) $('dirSearch').value = q;
  if ($('dirTypeFilter')) $('dirTypeFilter').value = cat;
  if ($('dirLocationFilter')) $('dirLocationFilter').value = area;
  renderDirectory();
}

function ensureBdLeftSidebarDOM() {
  const mainEl = document.querySelector?.('.main');
  if (!mainEl) return null;
  let side = $('bdLeftSidebar');
  if (!side && document.createElement) {
    side = document.createElement('aside');
    side.id = 'bdLeftSidebar';
    side.className = 'bdLeftSidebar';
    const topHeader = mainEl.querySelector?.('.top');
    if (topHeader && topHeader.nextSibling && mainEl.insertBefore) {
      mainEl.insertBefore(side, topHeader.nextSibling);
    } else if (mainEl.appendChild) {
      mainEl.appendChild(side);
    }
  }
  return side;
}

function renderTopHeaderAuthAndContextBar() {
  const acc = getCurrentAccount();
  const topRight = $('topRightActions');
  const mobActions = $('mobPublicActions');
  const bar = $('contextSwitcherBar');
  const currentCat = $('dirTypeFilter')?.value || 'All';

  // Wire the top-left hamburger button to toggle the persistent left category sidebar
  const hambBtn = document.querySelector?.('.top .hamb');
  if (hambBtn) {
    hambBtn.onclick = () => toggleBdLeftSidebar();
    syncBdSidebarToggleButtonState();
  }

  if (!acc) {
    if (topRight) {
      topRight.innerHTML = `
        <button class="button ghost sm navCreateInstBtn" onclick="openCreateInstitutionFlow()">+ প্রতিষ্ঠান তৈরি করুন</button>
        <button class="button sm navLoginBtn" onclick="openAuth('login')">লগইন →</button>
      `;
    }
    if (mobActions) {
      mobActions.innerHTML = `
        <button class="button sm" onclick="closeMobileMenu();openAuth('login')">লগইন →</button>
        <button class="button ghost sm" onclick="closeMobileMenu();openCreateInstitutionFlow()">+ প্রতিষ্ঠান তৈরি করুন</button>
      `;
    }
  } else {
    const unreadCount = (acc.notifications || []).filter(n => !n.read).length;
    const activeMem = getActiveMembership(acc);

    if (topRight) {
      topRight.innerHTML = `
        <button class="button ghost sm navCreateInstBtn" onclick="openCreateInstitutionFlow()">+ প্রতিষ্ঠান তৈরি করুন</button>
        <button class="navNotifBtn" onclick="accountTab='Notifications';openPersonalAccountDashboard()" title="বিজ্ঞপ্তি">
          🔔 ${unreadCount ? `<span class="notifBadge">${toBnDigits(unreadCount)}</span>` : ''}
        </button>

        <button type="button" class="myAccountTriggerBtn" onclick="accountTab='Overview';openPersonalAccountDashboard()" title="আমার অ্যাকাউন্ট খুলুন">
          <span class="myAccountTriggerAvatar">${esc(acc.avatar || '👤')}</span>
          <span class="myAccountTriggerText">
            <b>${esc(acc.name.split(' ')[0])}</b>
            <small>${activeMem ? esc(bnRole(activeMem.role)) : 'আমার অ্যাকাউন্ট'}</small>
          </span>
        </button>

        <button type="button" class="navSignOutBtn" onclick="logout()" title="লগআউট">লগআউট</button>
      `;
    }

    if (mobActions) {
      mobActions.innerHTML = `
        <button class="button light sm" onclick="closeMobileMenu();accountTab='Overview';openPersonalAccountDashboard()">👤 আমার অ্যাকাউন্ট হাব</button>
        <button class="button light sm" onclick="closeMobileMenu();openStudentDashboard('Overview')">🎓 শিক্ষার্থী পোর্টাল</button>
        <button class="button light sm" onclick="closeMobileMenu();openTeacherDashboard('Overview')">👩‍🏫 শিক্ষক পোর্টাল</button>
        <button class="button dark sm" onclick="closeMobileMenu();showPage('demo')">👔 অ্যাডমিন ডেমো</button>
        <button class="button ghost sm" style="grid-column:1/-1" onclick="closeMobileMenu();logout()">🚪 লগআউট</button>
      `;
    }
  }

  const leftSide = ensureBdLeftSidebarDOM();
  if (leftSide) {
    const countByType = t => (db.institutions || []).filter(i => i.type === t).length;
    const sideCategories = [
      ['🏛️', 'বিশ্ববিদ্যালয়', 'University', '#eef6ff', countByType('University')],
      ['🎓', 'কলেজ', 'College', '#fff8e6', countByType('College')],
      ['🏫', 'উচ্চ বিদ্যালয়', 'High School', '#fdf2f8', countByType('High School') || 1],
      ['📘', 'স্কুল', 'School', '#eef2ff', countByType('School')],
      ['🎯', 'কোচিং', 'Coaching', '#fff7ed', countByType('Coaching')],
      ['🎨', 'কিন্ডারগার্টেন', 'Kindergarten', '#fff1f2', countByType('Kindergarten')],
      ['🕌', 'মাদ্রাসা', 'Madrasah', '#ecfdf5', countByType('Madrasah')],
      ['⚙️', 'পলিটেকনিক', 'Polytechnic', '#f5f3ff', countByType('Polytechnic') || 1],
      ['💻', 'প্রশিক্ষণ কেন্দ্র', 'Training Center', '#f0fdfa', countByType('Training Center')]
    ];

    leftSide.innerHTML = `
      <div class="bdSideNavGroup">
        <div class="bdSideSectionLabel">
          <span>ক্যাটাগরি</span>
          <span>${toBnDigits((db.institutions || []).length)}</span>
        </div>

        <button type="button" class="bdSideItem ${page === 'home' ? 'active' : ''}" title="হোমপেজ" aria-label="হোমপেজ" onclick="document.body.classList.remove('bd-sidebar-mobile-open');showPage('home')">
          <span class="bdSideItemLeft">
            <span class="bdSideIcon" style="background:#e9f8f0">🏠</span>
            <span class="bdSideLabel">হোমপেজ</span>
          </span>
        </button>

        ${sideCategories.map(([ico, label, typeKey, bg, cnt]) => `
          <button type="button" class="bdSideItem ${page === 'directory' && currentCat === typeKey ? 'active' : ''}" title="${esc(label)} (${toBnDigits(cnt)})" aria-label="${esc(label)}" onclick="document.body.classList.remove('bd-sidebar-mobile-open');filterDirectoryByType('${typeKey}')">
            <span class="bdSideItemLeft">
              <span class="bdSideIcon" style="background:${bg}">${ico}</span>
              <span class="bdSideLabel">${esc(label)}</span>
            </span>
            <span class="bdSideBadge">${toBnDigits(cnt)}</span>
          </button>
        `).join('')}

        <button type="button" class="bdSideItem ${page === 'courses' ? 'active' : ''}" title="কোর্স ও দক্ষতা" aria-label="কোর্স ও দক্ষতা" onclick="document.body.classList.remove('bd-sidebar-mobile-open');showPage('courses')">
          <span class="bdSideItemLeft">
            <span class="bdSideIcon" style="background:#fff4e6">📚</span>
            <span class="bdSideLabel">কোর্স ও দক্ষতা</span>
          </span>
          <span class="bdSideBadge">${toBnDigits((db.courses || []).length)}</span>
        </button>

        <button type="button" class="bdSideItem" title="বৃত্তি ও সুযোগ" aria-label="বৃত্তি ও সুযোগ" onclick="document.body.classList.remove('bd-sidebar-mobile-open');showPage('home');setTimeout(()=>scrollToId('opportunities'),80)">
          <span class="bdSideItemLeft">
            <span class="bdSideIcon" style="background:#fdf4ff">🎁</span>
            <span class="bdSideLabel">বৃত্তি ও সুযোগ</span>
          </span>
          <span class="bdSideBadge">${toBnDigits((db.opportunities || []).length)}</span>
        </button>

        <button type="button" class="bdSideItem ${page === 'directory' && currentCat === 'All' ? 'active' : ''}" title="সব প্রতিষ্ঠান" aria-label="সব প্রতিষ্ঠান" onclick="document.body.classList.remove('bd-sidebar-mobile-open');resetDirectoryFilters();showPage('directory')">
          <span class="bdSideItemLeft">
            <span class="bdSideIcon" style="background:#e6f6ee">⊞</span>
            <span class="bdSideLabel">সব প্রতিষ্ঠান</span>
          </span>
          <span class="bdSideBadge">সব</span>
        </button>

        <div class="bdSideDivider"></div>
        <div class="bdSideSectionLabel">
          <span>ওয়ার্কস্পেস</span>
        </div>

        <button type="button" class="bdSideItem ${page === 'student' ? 'active' : ''}" title="শিক্ষার্থী পোর্টাল" aria-label="শিক্ষার্থী পোর্টাল" onclick="document.body.classList.remove('bd-sidebar-mobile-open');openStudentDashboard('Overview')">
          <span class="bdSideItemLeft">
            <span class="bdSideIcon" style="background:#e0f2fe">🧑‍🎓</span>
            <span class="bdSideLabel">শিক্ষার্থী পোর্টাল</span>
          </span>
          <span class="bdSideBadge">›</span>
        </button>

        <button type="button" class="bdSideItem ${page === 'teacher' ? 'active' : ''}" title="শিক্ষক পোর্টাল" aria-label="শিক্ষক পোর্টাল" onclick="document.body.classList.remove('bd-sidebar-mobile-open');openTeacherDashboard('Overview')">
          <span class="bdSideItemLeft">
            <span class="bdSideIcon" style="background:#fef9c3">👩‍🏫</span>
            <span class="bdSideLabel">শিক্ষক পোর্টাল</span>
          </span>
          <span class="bdSideBadge">›</span>
        </button>

        <button type="button" class="bdSideItem ${page === 'account' ? 'active' : ''}" title="আমার অ্যাকাউন্ট" aria-label="আমার অ্যাকাউন্ট" onclick="document.body.classList.remove('bd-sidebar-mobile-open');accountTab='Overview';openPersonalAccountDashboard()">
          <span class="bdSideItemLeft">
            <span class="bdSideIcon" style="background:#dcfce7">👤</span>
            <span class="bdSideLabel">আমার অ্যাকাউন্ট</span>
          </span>
          <span class="bdSideBadge">›</span>
        </button>

        <button type="button" class="bdSideItem ${page === 'demo' ? 'active' : ''}" title="অ্যাডমিন ইআরপি ডেমো" aria-label="অ্যাডমিন ইআরপি ডেমো" onclick="document.body.classList.remove('bd-sidebar-mobile-open');showPage('demo')">
          <span class="bdSideItemLeft">
            <span class="bdSideIcon" style="background:#ede9fe">👔</span>
            <span class="bdSideLabel">অ্যাডমিন ইআরপি ডেমো</span>
          </span>
          <span class="bdSideBadge">›</span>
        </button>
      </div>

      <div class="bdSidePromoCard" title="ক্যাম্পাস নিবন্ধন — নতুন প্রতিষ্ঠান তৈরি করুন">
        <div class="bdSidePromoText">
          <b>🏫 ক্যাম্পাস নিবন্ধন</b>
          <small>আপনার স্কুল, কলেজ, বিশ্ববিদ্যালয়, পলিটেকনিক বা কিন্ডারগার্টেন Education.bd-এ যুক্ত করুন</small>
        </div>
        <button type="button" class="bdSidePromoBtn" title="নতুন প্রতিষ্ঠান তৈরি করুন" aria-label="নতুন প্রতিষ্ঠান তৈরি করুন" onclick="document.body.classList.remove('bd-sidebar-mobile-open');openCreateInstitutionFlow()">
          <span class="bdSidePromoIcon">🏫</span>
          <span class="bdSidePromoBtnLabel">+ প্রতিষ্ঠান তৈরি করুন →</span>
        </button>
      </div>
    `;
  }

  if (bar) {
    bar.classList.add('hidden');
    bar.innerHTML = '';
  }
}

function switchActiveInstitution(instId) {
  const acc = getCurrentAccount();
  if (!acc) return;
  const approved = (acc.memberships || []).filter(m => m.institutionId === instId && m.status === 'Approved');
  // If user is currently on the Student Dashboard, prefer a Student membership at that institution if available
  let mem = (page === 'student' ? approved.find(m => m.role === 'Student') : null) || approved[0];
  if (mem) {
    acc.activeMembershipId = mem.id;
    syncActiveInstitutionToDemo(mem);
    persist(`Switched active institution to ${mem.institutionName} (${mem.role})`);
    refresh();
    notify(`Active context: ${mem.institutionName} · Role: ${mem.role}`);
  }
}

function switchActiveMembership(memId) {
  const acc = getCurrentAccount();
  if (!acc) return;
  const mem = (acc.memberships || []).find(m => m.id === memId && m.status === 'Approved');
  if (!mem) {
    notify('Only Approved memberships can be activated');
    return;
  }
  acc.activeMembershipId = mem.id;
  syncActiveInstitutionToDemo(mem);
  persist(`Switched role to ${mem.role} at ${mem.institutionName}`);
  if (page === 'student' && mem.role !== 'Student') {
    // Route smoothly to the new role's workspace when switching away from a Student role while inside #studentPage
    launchActiveRoleWorkspace();
    return;
  }
  refresh();
  notify(`Switched active role to ${mem.role} at ${mem.institutionName}`);
}

function launchActiveRoleWorkspace() {
  const acc = getCurrentAccount();
  if (!acc) {
    openAuth('login');
    return;
  }
  const mem = getActiveMembership(acc);
  if (!mem) {
    openPersonalAccountDashboard();
    notify('You do not have an active institution role selected — showing Personal Account');
    return;
  }
  syncActiveInstitutionToDemo(mem);
  if (mem.role === 'Institution Administrator' || mem.role === 'Institution Owner') {
    active = 'Overview';
    changePage('demo');
    notify(`Opened ${mem.institutionName} Management Dashboard as ${mem.role}`);
  } else {
    accountTab = 'Workspace';
    openPersonalAccountDashboard();
    notify(`Viewing ${mem.role} Role Workspace for ${mem.institutionName}`);
  }
}

function openPersonalAccountDashboard(tab) {
  if (tab) accountTab = tab;
  if (!session) {
    openAuth('login');
    notify('Please sign in or create a personal account first');
    return;
  }
  changePage('account');
}

// Override changePage & refresh hooks seamlessly to support #accountPage and header switcher bar
const _step1ChangePage = changePage;
changePage = function (next) {
  page = next;
  closeMobileMenu();
  document.body.classList.toggle('admin-mode', next === 'demo');
  $('homePage')?.classList.toggle('hidden', next !== 'home');
  $('directoryPage')?.classList.toggle('hidden', next !== 'directory');
  $('coursesPage')?.classList.toggle('hidden', next !== 'courses');
  $('profilePage')?.classList.toggle('hidden', next !== 'profile');
  $('accountPage')?.classList.toggle('hidden', next !== 'account');
  $('demoPage')?.classList.toggle('hidden', next !== 'demo');
  const auth = $('authPage');
  if (auth) auth.classList.toggle('hidden', next !== 'auth');
  const pubFooter = $('publicFooter');
  if (pubFooter) pubFooter.classList.toggle('hidden', next === 'demo' || next === 'auth');

  updateTopNavHighlight(next);
  renderTopHeaderAuthAndContextBar();
  renderSide();
  if (next === 'home') renderHomepageDiscovery();
  if (next === 'directory') renderDirectory();
  if (next === 'courses') renderCourseCatalog();
  if (next === 'profile') renderPublicProfile(currentProfileId);
  if (next === 'account') renderPersonalAccountDashboard();
  if (next === 'demo') renderDemo();
  window.scrollTo(0, 0);
};

refresh = function () {
  renderTopHeaderAuthAndContextBar();
  renderSide();
  renderHomepageDiscovery();
  if (page === 'directory') renderDirectory();
  if (page === 'courses') renderCourseCatalog();
  if (page === 'profile') renderPublicProfile(currentProfileId);
  if (page === 'account') renderPersonalAccountDashboard();
  if (page === 'demo') renderDemo();
};

// ==================== STEP 2: MULTI-STEP REGISTRATION WIZARD, SIGN IN & FORGOT PASSWORD ====================

function renderEducationAuthLeftPanel(mode) {
  const tileFallback = (iconName, bg, stroke = '#0b4f3d') => {
    const inner = REG_FLOW_ICON_PATHS[iconName] || REG_FLOW_ICON_PATHS['graduation-cap'];
    return `this.onerror=null;this.src='data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" fill="${bg}"/><g transform="translate(32,32) scale(2.33)" fill="none" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${inner}</g></svg>`)}'`;
  };

  const bullets = mode === 'register'
    ? [
      'যাচাইকৃত স্কুল, কলেজ, মাদ্রাসা ও বিশ্ববিদ্যালয়ের সাথে যুক্ত হোন',
      'একই অ্যাকাউন্টে শিক্ষার্থী, শিক্ষক, অভিভাবক বা অ্যাডমিন ভূমিকা পরিচালনা করুন',
      'বিনামূল্যে ভর্তি আবেদন ও কোর্সে এনরোল করুন'
    ]
    : [
      'বাংলাদেশের যাচাইকৃত শিক্ষা প্রতিষ্ঠান ও শিক্ষকমণ্ডলী',
      'আপনার ব্যক্তিগত মোবাইল নম্বর ও তথ্য সম্পূর্ণ সুরক্ষিত থাকে',
      'একটি ব্যক্তিগত অ্যাকাউন্ট দিয়েই সব ক্যাম্পাস ও ভূমিকা পরিচালনা করুন'
    ];

  return `
    <div class="authLeftPanel">
      <div class="eduCollageWrap">
        <div class="eduCollageGrid" aria-label="Bangladeshi students, teachers and education ecosystem">
          <div class="collageTile t1">
            <img src="https://images.unsplash.com/photo-1544717305-2782549b5136?w=240&q=80" alt="School Teacher" onerror="${tileFallback('teacher', '#fde68a', '#92400e')}">
          </div>
          <div class="collageTile t2">
            <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=360&q=80" alt="University Student" onerror="${tileFallback('graduation-cap', '#86efac', '#065f46')}">
          </div>
          <div class="collageTile t3">
            <img src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=240&q=80" alt="Science Lab Student" onerror="${tileFallback('microscope', '#fef08a', '#854d0e')}">
          </div>
          <div class="collageTile t4">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=240&q=80" alt="Professor" onerror="${tileFallback('teacher', '#fbcfe8', '#9d174d')}">
          </div>
          <div class="collageTile t5">
            <img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=240&q=80" alt="Classroom Learner" onerror="${tileFallback('book-open', '#ddd6fe', '#5b21b6')}">
          </div>
          <div class="collageTile t6">
            <img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?w=260&q=80" alt="Academic Mentor" onerror="${tileFallback('book-open', '#fef9c3', '#854d0e')}">
          </div>
          <div class="collageTile t7">
            <img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=240&q=80" alt="Coding Trainee" onerror="${tileFallback('laptop', '#6ee7b7', '#065f46')}">
          </div>
          <div class="collageTile t8">
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=260&q=80" alt="Digital Learning" onerror="${tileFallback('laptop', '#e2f2ea', '#0b4f3d')}">
          </div>
          <div class="collageTile t9">
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=360&q=80" alt="Educator & Graduate" onerror="${tileFallback('graduation-cap', '#4ade80', '#064e3b')}">
          </div>
          <div class="collageTile t10">
            <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=240&q=80" alt="Smart Classroom" onerror="${tileFallback('school', '#bae6fd', '#075985')}">
          </div>
        </div>
      </div>

      <div class="authCheckList">
        ${bullets.map(b => `
          <div class="authCheckItem">
            <span class="authCheckIcon">${regIcon('check', 13)}</span>
            <span>${esc(b)}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function toggleAuthPasswordVisibility(inputId, btnEl) {
  const inp = $(inputId);
  if (!inp) return;
  const showing = inp.type === 'password';
  inp.type = showing ? 'text' : 'password';
  if (btnEl) {
    btnEl.innerHTML = regIcon(showing ? 'eye-off' : 'eye', 17);
  }
}

renderAuth = function () {
  const root = $('authPage');
  if (!root) return;
  ensureStep2Data();

  if (authMode === 'forgot') {
    root.innerHTML = `
      <div class="authSplitCard">
        ${renderEducationAuthLeftPanel('login')}
        <div class="authRightPanel">
          <button type="button" class="authCloseBtn" onclick="changePage('home')" aria-label="বন্ধ করুন">×</button>
          <h2 class="authWelcomeTitle">${isEn() ? 'Welcome to <span class="eduGreen">Education</span><span class="eduPink">.bd</span>' : '<span class="eduGreen">Education</span><span class="eduPink">.bd</span>-এ স্বাগতম'}</h2>
          <div class="authTopTabs">
            <button type="button" class="authTopTab active" onclick="openAuth('login')">লগইন</button>
            <button type="button" class="authTopTab" onclick="regWizardStep=1;openAuth('register')">নতুন অ্যাকাউন্ট</button>
          </div>
          <h3 style="font-size:16px;margin:0 0 6px">পাসওয়ার্ড রিসেট করুন</h3>
          <p class="muted" style="margin-bottom:14px">ওটিপি যাচাইয়ের জন্য আপনার নিবন্ধিত মোবাইল নম্বর বা ইমেইল দিন।</p>
          <form onsubmit="submitForgotPasswordSim(event)">
            <div class="authModernField">
              <label>মোবাইল নম্বর অথবা ইমেইল</label>
              <input class="authModernInput" name="identifier" type="text" required placeholder="01XXXXXXXXX অথবা rafiq@edu.bd" value="rafiq@edu.bd">
            </div>
            <div class="authModernField">
              <label>৬ সংখ্যার ওটিপি কোড (ডেমো)</label>
              <input class="authModernInput" name="otp" type="text" value="482910" required>
            </div>
            <div class="authModernField">
              <label>নতুন পাসওয়ার্ড</label>
              <div class="authPassWrap">
                <input id="forgotPassInput" name="newPass" type="password" value="demo123" required>
                <button type="button" class="authEyeBtn" onclick="toggleAuthPasswordVisibility('forgotPassInput', this)" aria-label="পাসওয়ার্ড দেখুন">${regIcon('eye', 17)}</button>
              </div>
            </div>
            <button class="authPillSubmit" type="submit">পাসওয়ার্ড রিসেট ও লগইন করুন</button>
          </form>
          <div style="text-align:center;margin-top:14px">
            <button class="login-switch" onclick="openAuth('login')">← লগইন পেজে ফিরুন</button>
          </div>
        </div>
      </div>
    `;
    return;
  }

  if (authMode === 'register-success' && lastRegisteredUser) {
    const u = lastRegisteredUser;
    const createdInst = u.createdInstitutionId ? by(db.institutions, u.createdInstitutionId) : null;
    root.innerHTML = `
      <div class="authSplitCard wideWizard">
        ${renderEducationAuthLeftPanel('register')}
        <div class="authRightPanel" style="text-align:center">
          <button type="button" class="authCloseBtn" onclick="changePage('home')" aria-label="বন্ধ করুন">×</button>
          <div class="authSuccessOrb">${regIcon('check-circle', 30)}</div>
          <span class="verifiedBadge">${regIcon('check', 13)}<span>অ্যাকাউন্ট ও নিবন্ধন সম্পন্ন হয়েছে</span></span>
          <h2 class="authWelcomeTitle" style="margin:8px 0 4px">${isEn() ? `Welcome to <span class="eduGreen">Education</span><span class="eduPink">.bd</span>, ${esc(u.name)}!` : `<span class="eduGreen">Education</span><span class="eduPink">.bd</span>-এ স্বাগতম, ${esc(u.name)}!`}</h2>
          <p class="muted" style="margin-bottom:10px">অ্যাকাউন্ট আইডি: <b>${esc(u.id)}</b> · যোগাযোগ: <b>${esc(u.phone || u.email)}</b></p>
          ${createdInst ? `
            <div class="panel" style="text-align:left;font-size:12px;line-height:1.85;margin:10px 0 14px;padding:14px 16px">
              <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px;padding-bottom:8px;border-bottom:1px solid var(--line)">
                <div class="regLogoPreviewBox" style="width:46px;height:46px;font-size:24px">
                  ${createdInst.logoUrl ? `<img src="${esc(createdInst.logoUrl)}" alt="লোগো">` : regInstIcon(createdInst.type, 24)}
                </div>
                <div>
                  <b style="font-size:14.5px;color:var(--deep)">${esc(createdInst.name)}</b>
                  <div class="muted">${esc(bnType(createdInst.type))} · <b>${esc(createdInst.institutionCategory || createdInst.subType || '')}</b> · ${esc(bnStatus(createdInst.approvalStatus || 'Pending / Unverified'))}</div>
                </div>
              </div>
              <div><b>যাচাইকরণ অবস্থা:</b> <span class="unverifiedBadge">${regIcon('clock', 12)}<span>${esc(bnStatus(createdInst.approvalStatus || 'Pending / Unverified'))}</span></span></div>
            </div>
            <div class="btnrow" style="justify-content:center;gap:8px;flex-wrap:wrap">
              <button class="button" onclick="openAdminVerificationQueue()">অ্যাডমিন যাচাইকরণ তালিকা →</button>
              <button class="button light" onclick="openPublicProfile('${createdInst.id}')">প্রতিষ্ঠান প্রোফাইল দেখুন</button>
              <button class="button ghost" onclick="openUserPersonalProfile()">আমার ব্যক্তিগত প্রোফাইল</button>
            </div>
          ` : `
            <div class="btnrow" style="justify-content:center;gap:10px;margin-top:14px">
              <button class="button" onclick="openUserPersonalProfile()">পরবর্তী: আমার ব্যক্তিগত প্রোফাইল →</button>
              <button class="button ghost" onclick="showPage('directory')">প্রতিষ্ঠান ডিরেক্টরি দেখুন</button>
            </div>
          `}
        </div>
      </div>
    `;
    return;
  }

  if (authMode === 'login') {
    root.innerHTML = `
      <div class="authSplitCard">
        ${renderEducationAuthLeftPanel('login')}
        <div class="authRightPanel">
          <button type="button" class="authCloseBtn" onclick="changePage('home')" aria-label="বন্ধ করুন">×</button>
          <h2 class="authWelcomeTitle">${isEn() ? 'Welcome to <span class="eduGreen">Education</span><span class="eduPink">.bd</span>' : '<span class="eduGreen">Education</span><span class="eduPink">.bd</span>-এ স্বাগতম'}</h2>

          <div class="authTopTabs">
            <button type="button" class="authTopTab active" onclick="openAuth('login')">লগইন</button>
            <button type="button" class="authTopTab" onclick="regWizardStep=1;openAuth('register')">নতুন অ্যাকাউন্ট</button>
          </div>

          <form id="eduAuthForm" onsubmit="return submitPersonalSignIn(event)" novalidate>
            <div class="authModernField">
              <label>মোবাইল নম্বর অথবা ইমেইল</label>
              <input class="authModernInput" name="email" type="text" value="rafiq@edu.bd" placeholder="01XXXXXXXXX অথবা ইমেইল ঠিকানা">
            </div>

            <div class="authModernField">
              <label>পাসওয়ার্ড</label>
              <div class="authPassWrap">
                <input id="loginPassInput" name="password" type="password" value="demo123" placeholder="আপনার পাসওয়ার্ড লিখুন">
                <button type="button" class="authEyeBtn" onclick="toggleAuthPasswordVisibility('loginPassInput', this)" aria-label="পাসওয়ার্ড দেখুন বা লুকান" title="পাসওয়ার্ড দেখুন / লুকান">${regIcon('eye', 17)}</button>
              </div>
            </div>

            <div>
              <button type="button" class="authForgotLink" onclick="openAuth('forgot')">পাসওয়ার্ড ভুলে গেছেন?</button>
            </div>

            <p id="eduAuthError" style="display:none;color:#b42318;background:#fff1f0;padding:10px;border-radius:8px;font-size:12px" role="alert"></p>
            <button class="authPillSubmit" type="submit">লগইন করুন</button>
          </form>

          <div style="margin-top:20px;padding-top:14px;border-top:1px solid var(--line)">
            <small style="font-size:10px;font-weight:800;color:var(--muted);letter-spacing:.4px">১-ক্লিকে ডেমো অ্যাকাউন্ট লগইন</small>
            <div class="personaQuickGrid">
              <button type="button" class="personaBtn" onclick="quickPersonaSignIn('USR-1001')">
                <b class="obInlineRow">${regIcon('teacher', 14, 'obAccentIcon')}<span>ড. রফিকুল ইসলাম</span></b>
                <div class="muted" style="font-size:10px;margin-top:2px">শিক্ষক, শিক্ষার্থী, অভিভাবক, মালিক ও অ্যাডমিন</div>
              </button>
              <button type="button" class="personaBtn" onclick="quickPersonaSignIn('USR-1002')">
                <b class="obInlineRow">${regIcon('graduation-cap', 14, 'obAccentIcon')}<span>আয়েশা রহমান</span></b>
                <div class="muted" style="font-size:10px;margin-top:2px">স্কুল ও আইটি প্রশিক্ষণ কেন্দ্রের শিক্ষার্থী</div>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
    return;
  }

  // ==================== STAGE 1 ACCOUNT REGISTRATION IN LOGIN/REGISTER SPLIT POPUP ====================
  ensureRegOnboardingState();
  const defaultIdentifier = regDraft.phone || regDraft.email || '';

  root.innerHTML = `
    <div class="authSplitCard">
      ${renderEducationAuthLeftPanel('register')}
      <div class="authRightPanel">
        <button type="button" class="authCloseBtn" onclick="changePage('home')" aria-label="বন্ধ করুন">×</button>
        <h2 class="authWelcomeTitle">${isEn() ? 'Welcome to <span class="eduGreen">Education</span><span class="eduPink">.bd</span>' : '<span class="eduGreen">Education</span><span class="eduPink">.bd</span>-এ স্বাগতম'}</h2>

        <div class="authTopTabs">
          <button type="button" class="authTopTab" onclick="openAuth('login')">লগইন</button>
          <button type="button" class="authTopTab active" onclick="openAuth('register')">নতুন অ্যাকাউন্ট</button>
        </div>

        <form id="eduRegisterForm" onsubmit="submitRegStep1Account(event)">
          <div class="authModernField">
            <label>পূর্ণ নাম</label>
            <input class="authModernInput" name="name" type="text" required value="${esc(regDraft.name)}" placeholder="যেমন: সাদিয়া রহমান">
          </div>

          <div class="authModernField">
            <label>মোবাইল নম্বর অথবা ইমেইল</label>
            <input class="authModernInput" name="identifier" type="text" required value="${esc(defaultIdentifier)}" placeholder="01XXXXXXXXX অথবা ইমেইল ঠিকানা">
          </div>

          <div class="authPassTwoCol">
            <div class="authModernField">
              <label>পাসওয়ার্ড</label>
              <div class="authPassWrap">
                <input id="regPassInput" name="password" type="password" required value="${esc(regDraft.password)}" placeholder="পাসওয়ার্ড লিখুন">
                <button type="button" class="authEyeBtn" onclick="toggleAuthPasswordVisibility('regPassInput', this)" aria-label="পাসওয়ার্ড দেখুন বা লুকান" title="পাসওয়ার্ড দেখুন / লুকান">${regIcon('eye', 17)}</button>
              </div>
            </div>

            <div class="authModernField">
              <label>পাসওয়ার্ড নিশ্চিত করুন</label>
              <div class="authPassWrap">
                <input id="regConfirmPassInput" name="confirmPassword" type="password" required value="${esc(regDraft.confirmPassword)}" placeholder="পুনরায় পাসওয়ার্ড লিখুন">
                <button type="button" class="authEyeBtn" onclick="toggleAuthPasswordVisibility('regConfirmPassInput', this)" aria-label="নিশ্চিতকরণ পাসওয়ার্ড দেখুন বা লুকান" title="পাসওয়ার্ড দেখুন / লুকান">${regIcon('eye', 17)}</button>
              </div>
            </div>
          </div>

          <label class="authTermsRow">
            <input type="checkbox" name="agreeTerms" checked required>
            ${isEn() ? `<span>I agree to the <a href="#" onclick="event.preventDefault();notify('Education.bd Terms of Service')">Terms of Service</a> and <a href="#" onclick="event.preventDefault();notify('Education.bd Privacy Policy')">Privacy Policy</a></span>` : `<span>আমি <a href="#" onclick="event.preventDefault();notify('Education.bd শর্তাবলী')">শর্তাবলী</a> এবং <a href="#" onclick="event.preventDefault();notify('Education.bd গোপনীয়তা নীতি')">গোপনীয়তা নীতিতে</a> সম্মত আছি</span>`}
          </label>

          <p id="eduRegError" style="display:none;color:#b42318;background:#fff1f0;padding:10px;border-radius:8px;font-size:12px;margin:0 0 12px" role="alert"></p>

          <button type="submit" class="authPillSubmit">অ্যাকাউন্ট তৈরি করুন</button>
        </form>
      </div>
    </div>
  `;
};

const INSTITUTION_ONBOARDING_PROFILES = {
  'University': {
    icon: '🏛️',
    sampleName: 'Bengal University of Science & Technology (BUST)',
    codeLabel: 'UGC / University Charter Code',
    certLabel: 'Validation Certificate (UGC / Charter)',
    boards: ['University Grants Commission (UGC) Bangladesh', 'National University (NU) Bangladesh', 'Islamic Arabic University', 'Ministry of Education / Autonomous Charter'],
    subTypes: ['Public University', 'Private University', 'National University Affiliated', 'Engineering & Technology (ETU)', 'Medical University', 'Agricultural University', 'International / Autonomous'],
    categories: ['UGC Approved', 'Undergraduate (Honours)', 'Postgraduate (Masters / PhD)', 'Trimester / Semester System', 'OBE Credit Transfer', 'Evening / Executive Track', 'Research & Innovation Labs', 'Residential Hall Facility'],
    groupLabel: 'Faculties / Academic Schools',
    groups: [
      'Faculty of Engineering & Computing',
      'Faculty of Business & Economics',
      'Faculty of Pure & Applied Sciences',
      'Faculty of Arts, Humanities & Social Sciences',
      'Faculty of Law & Legal Studies',
      'Faculty of Pharmacy & Life Sciences'
    ],
    step4BtnLabel: 'Departments & Courses',
    step4Title: 'Faculties, Departments & Course Setup',
    levelLabel: 'Departments & Degree Programs',
    levelsByGroup: {
      'Faculty of Engineering & Computing': ['B.Sc. in CSE (Computer Science & Engineering)', 'B.Sc. in EEE (Electrical & Electronic Eng.)', 'B.Sc. in Civil Engineering', 'B.Sc. in Software Eng. & Data Science'],
      'Faculty of Business & Economics': ['BBA (Finance, Accounting, Marketing, HRM)', 'MBA (Regular & Executive)', 'B.S.S. in Economics'],
      'Faculty of Pure & Applied Sciences': ['B.Sc. (Hons) in Physics', 'B.Sc. (Hons) in Chemistry', 'B.Sc. (Hons) in Mathematics & Statistics'],
      'Faculty of Arts, Humanities & Social Sciences': ['B.A. (Hons) in English Literature & ELT', 'B.S.S. in Sociology & Public Admin', 'Media, Communication & Journalism'],
      'Faculty of Law & Legal Studies': ['LL.B. (Honours)', 'LL.M. (Master of Laws)'],
      'Faculty of Pharmacy & Life Sciences': ['B.Pharm. (Professional)', 'B.Sc. in Microbiology & Biochemistry']
    },
    subjectLabel: 'Core Departmental Courses & Credits',
    subjectsByGroup: {
      'Common': ['Academic English & Communication', 'Bangladesh Studies & Ethics', 'Research Methodology & Statistics'],
      'Faculty of Engineering & Computing': ['Structured Programming & Data Structures', 'Algorithms & Artificial Intelligence', 'Database Management Systems', 'Digital Logic & Microprocessors', 'Differential & Integral Calculus'],
      'Faculty of Business & Economics': ['Principles of Financial Accounting', 'Micro & Macroeconomics', 'Business Finance & Corporate Banking', 'Organizational Behavior & HRM', 'Strategic Marketing Management'],
      'Faculty of Pure & Applied Sciences': ['Quantum & Classical Mechanics', 'Organic & Physical Chemistry', 'Linear Algebra & Applied Statistics'],
      'Faculty of Arts, Humanities & Social Sciences': ['History of English Literature', 'Linguistics & Phonetics', 'Development Studies & Governance'],
      'Faculty of Law & Legal Studies': ['Constitutional Law of Bangladesh', 'Jurisprudence & Civil Procedure'],
      'Faculty of Pharmacy & Life Sciences': ['Pharmaceutical Chemistry', 'Human Physiology & Pharmacology']
    }
  },
  'College': {
    icon: '🎓',
    sampleName: 'Dhaka Imperial Govt. / Model College',
    codeLabel: 'College EIIN / NU Code',
    certLabel: 'Validation Certificate (EIIN / NU)',
    boards: ['Dhaka Education Board', 'Chattogram Education Board', 'Rajshahi Education Board', 'Sylhet Education Board', 'Khulna / Jashore Education Board', 'Comilla Education Board', 'National University (Degree/Honours)'],
    subTypes: ['Govt. College', 'Private College', "Girls' College", "Boys' College", 'Cadet / Cantt. Public College', 'Degree & Honours College', 'University College'],
    categories: ['Bangla Medium (NCTB)', 'English Version', 'Co-Educational', 'Girls Only Campus', 'Boys Only Campus', 'Morning Shift', 'Day Shift', 'Hostel / Residential Facility'],
    groupLabel: 'Available Academic Groups / Streams',
    groups: ['Science Group', 'Business Studies / Commerce Group', 'Humanities / Arts Group', 'HSC (BM / Vocational) Group'],
    step4BtnLabel: 'HSC Years, Groups & Subjects',
    step4Title: 'College Classes, Groups & Subject Setup',
    levelLabel: 'College Levels, Years & Sections',
    levelsByGroup: {
      'Common': ['HSC 1st Year (Class 11) — Section A', 'HSC 1st Year (Class 11) — Section B', 'HSC 2nd Year (Class 12) — Section A', 'HSC 2nd Year (Class 12) — Section B', 'Degree (Pass) B.A. / B.S.S. / B.B.S.', 'Honours (Affiliated Departments)']
    },
    subjectLabel: 'HSC & College Subjects by Selected Group',
    subjectsByGroup: {
      'Common': ['Bangla (1st & 2nd Paper)', 'English (1st & 2nd Paper)', 'Information & Communication Technology (ICT)'],
      'Science Group': ['Physics (1st & 2nd Paper)', 'Chemistry (1st & 2nd Paper)', 'Biology (1st & 2nd Paper)', 'Higher Mathematics (1st & 2nd Paper)', 'Statistics'],
      'Business Studies / Commerce Group': ['Accounting (1st & 2nd Paper)', 'Business Organization & Management', 'Finance, Banking & Insurance', 'Production Management & Marketing'],
      'Humanities / Arts Group': ['Economics', 'Civics & Good Governance', 'Logic', 'Islamic History & Culture', 'Sociology / Social Work', 'Geography'],
      'HSC (BM / Vocational) Group': ['Computer Office Application', 'Entrepreneurship Development', 'Business English & Communication']
    }
  },
  'High School': {
    icon: '🏫',
    sampleName: 'Uttara Model High School',
    codeLabel: 'High School EIIN Number',
    certLabel: 'Validation Certificate (Board / EIIN)',
    boards: ['Dhaka Education Board', 'Chattogram Education Board', 'Rajshahi Education Board', 'Sylhet Education Board', 'Jashore Education Board', 'Comilla Education Board', 'Barishal / Dinajpur / Mymensingh Board'],
    subTypes: ['Govt. High School', 'Non-Govt. / MPO High School', 'Private High School', "Girls' High School", "Boys' High School", 'Cantonment Public High School'],
    categories: ['Bangla Medium (NCTB)', 'English Version', 'Co-Educational', 'Girls Only', 'Boys Only', 'Morning Shift', 'Day Shift', 'Digital Smart Classrooms'],
    groupLabel: 'SSC (Class 9–10) Academic Groups Available',
    groups: ['Science Group', 'Humanities / Arts Group', 'Business Studies / Commerce Group', 'SSC (Vocational) Technical Group'],
    step4BtnLabel: 'Classes, Groups & Subjects',
    step4Title: 'High School Class, Group & Subject Setup',
    levelLabel: 'High School Classes & Sections',
    levelsByGroup: {
      'Common': ['Class 6 (Section A & B)', 'Class 7 (Section A & B)', 'Class 8 / JSC (Section A & B)', 'Class 9 (SSC Batch)', 'Class 10 (SSC Examinee Batch)']
    },
    subjectLabel: 'High School Subjects (Compulsory + Group Subjects)',
    subjectsByGroup: {
      'Common': ['Bangla 1st & 2nd Paper', 'English 1st & 2nd Paper', 'General Mathematics', 'Information & Communication Technology (ICT)', 'Religion & Moral Education', 'Bangladesh & Global Studies'],
      'Science Group': ['Physics', 'Chemistry', 'Biology', 'Higher Mathematics'],
      'Humanities / Arts Group': ['History of Bangladesh & World Civilization', 'Geography & Environment', 'Civics & Citizenship', 'General Science', 'Economics'],
      'Business Studies / Commerce Group': ['Accounting', 'Finance & Banking', 'Business Entrepreneurship', 'General Science'],
      'SSC (Vocational) Technical Group': ['Trade-1 & Trade-2 Lab', 'Engineering Drawing', 'Computer Application']
    }
  },
  'School': {
    icon: '📘',
    sampleName: 'Green Valley School & Academy',
    codeLabel: 'School EIIN / Reg. Code',
    certLabel: 'Validation Certificate (Reg. / EIIN)',
    boards: ['Dhaka Education Board', 'Directorate of Primary Education (DPE)', 'Cambridge / Pearson Edexcel International', 'Chattogram Education Board', 'Rajshahi / Sylhet / Khulna Board'],
    subTypes: ['Primary & Secondary School (Play–Class 10)', 'Govt. Primary School', 'Private Kindergarten & Elementary', 'English Medium International School', "Girls' School", "Boys' School"],
    categories: ['Bangla Medium (NCTB)', 'English Version', 'English Medium (O/A Level)', 'Co-Educational', 'Morning Shift', 'Day Shift', 'School Transport', 'Safe CCTV Campus'],
    groupLabel: 'Available Academic Groups / Streams',
    groups: ['General Core Curriculum (Primary–Junior)', 'Science Group (Secondary)', 'Humanities / Arts Group (Secondary)', 'Business Studies Group (Secondary)'],
    step4BtnLabel: 'Classes, Sections & Subjects',
    step4Title: 'School Classes, Groups & Subject Setup',
    levelLabel: 'Available Classes / Grades',
    levelsByGroup: {
      'Common': ['Playgroup & Nursery', 'Kindergarten (KG)', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5 (Primary)', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10 (SSC)']
    },
    subjectLabel: 'School Subjects by Selected Group',
    subjectsByGroup: {
      'Common': ['Bangla', 'English', 'Elementary / General Mathematics', 'General Science', 'Bangladesh & Global Studies', 'Religion & Moral Studies', 'ICT & Digital Literacy', 'Arts, Crafts & Physical Education'],
      'General Core Curriculum (Primary–Junior)': ['Spoken English & Phonics', 'Handwriting & Creative Drawing'],
      'Science Group (Secondary)': ['Physics', 'Chemistry', 'Biology', 'Higher Mathematics'],
      'Humanities / Arts Group (Secondary)': ['History & Civilization', 'Geography & Environment', 'Civics & Citizenship'],
      'Business Studies Group (Secondary)': ['Accounting', 'Finance & Banking', 'Business Entrepreneurship']
    }
  },
  'Madrasah': {
    icon: '🕌',
    sampleName: 'Al-Noor Model Kamil / Fazil Madrasah',
    codeLabel: 'Madrasah EIIN / Befaq Code',
    certLabel: 'Validation Certificate (BMEB / Befaq)',
    boards: ['Bangladesh Madrasah Education Board (BMEB)', 'Islamic Arabic University (Fazil/Kamil)', 'Befaqul Madarisil Arabia Bangladesh (Qawmi)', 'Al-Haiatul Ulya Lil-Jamiatil Qawmia'],
    subTypes: ['Alia Madrasah (Ebtedayee–Kamil)', 'Dakhil & Alim Madrasah', 'Qawmi Madrasah', 'Govt. Madrasah', "Girls' (Mohila) Madrasah", 'Hifzul Quran & Noorani Madrasah'],
    categories: ['Arabic & General Stream', 'Madrasah Science Stream', 'Hifz & Tajweed Wing', 'Boys Campus', 'Girls (Mohila) Campus', 'Residential Boarding / Lillah'],
    groupLabel: 'Madrasah Streams / Groups Available',
    groups: ['General / Mujabbid Stream', 'Madrasah Science Group', 'Hifzul Quran & Qira’at Department', 'Tafsir, Hadith & Fiqh (Higher Islamic)'],
    step4BtnLabel: 'Marhala, Groups & Kitab',
    step4Title: 'Madrasah Levels (Marhala) & Kitab/Subject Setup',
    levelLabel: 'Madrasah Levels / Marhala Offered',
    levelsByGroup: {
      'Common': ['Noorani & Nazera Wing', 'Ebtedayee (Class 1 – Class 5)', 'Dakhil (Class 6 – Class 10)', 'Alim (Class 11 – Class 12)', 'Fazil (3-Year Degree)', 'Kamil (2-Year Masters)', 'Hifzul Quran Residential Batch']
    },
    subjectLabel: 'Islamic Kitab & General Curriculum Subjects',
    subjectsByGroup: {
      'Common': ['Quran Mazid & Tajweed', 'Hadith Sharif', 'Al-Fiqh & Usul al-Fiqh', 'Arabic 1st & 2nd Paper (Nahw & Sarf)', 'Aqaid & Islamic History', 'Bangla', 'English', 'General Mathematics', 'ICT'],
      'General / Mujabbid Stream': ['Balagat & Mantiq', 'Faraid & Islamic Economics'],
      'Madrasah Science Group': ['Physics', 'Chemistry', 'Biology', 'Higher Mathematics'],
      'Hifzul Quran & Qira’at Department': ['Hifzul Quran (30 Para)', 'Ilmut Tajweed & Qira’at'],
      'Tafsir, Hadith & Fiqh (Higher Islamic)': ['Tafsirul Quran', 'Sahih Al-Bukhari & Muslim Studies']
    }
  },
  'Polytechnic': {
    icon: '⚙️',
    sampleName: 'Dhaka Central Polytechnic & Engineering Institute',
    codeLabel: 'BTEB Institute Code / EIIN',
    certLabel: 'Validation Certificate (BTEB)',
    boards: ['Bangladesh Technical Education Board (BTEB)', 'Directorate of Technical Education (DTE)', 'National Skills Development Authority (NSDA)'],
    subTypes: ['Govt. Polytechnic Institute', 'Private Polytechnic Institute', 'Monotechnic (Textile / Marine / Survey)', "Mahila (Women's) Polytechnic", 'Technical School & College (TSC)'],
    categories: ['BTEB Affiliated', '4-Year Diploma-in-Engineering', '1st Shift (Morning)', '2nd Shift (Day)', 'Modern Engineering Labs', 'Industrial Attachment Partner'],
    groupLabel: 'Engineering & Technical Programs',
    groups: ['4-Year Diploma-in-Engineering (8 Semesters)', 'HSC (Vocational / BMT)', 'Short Technical Trade Courses (360 Hours)'],
    step4BtnLabel: 'Technologies & Lab Modules',
    step4Title: 'Polytechnic Technologies, Semesters & Lab Setup',
    levelLabel: 'Engineering Technologies / Departments',
    levelsByGroup: {
      'Common': [
        'Computer Science & Technology (CST)',
        'Electrical Technology (ET)',
        'Civil Technology (CT)',
        'Mechanical Technology (MT)',
        'Electronics Technology (ENT)',
        'Automobile & Power Technology',
        'Architecture & Interior Design',
        'Textile & Garments Technology'
      ]
    },
    subjectLabel: 'Core Technical & Laboratory Subjects',
    subjectsByGroup: {
      'Common': ['Engineering Drawing & AutoCAD', 'Engineering Mathematics & Physics', 'Technical English & Communication', 'Industrial Management & Accounting'],
      '4-Year Diploma-in-Engineering (8 Semesters)': ['Programming in Python & Java', 'Electrical Circuits & Machines', 'Structural Mechanics & Surveying', 'Workshop & Machine Practice', 'Microprocessor & PLC Automation'],
      'HSC (Vocational / BMT)': ['Computer Operation & Networking', 'General Electrical Works', 'Machine Tools Operation'],
      'Short Technical Trade Courses (360 Hours)': ['Electrical House Wiring', 'Graphic Design & IT Support', 'Refrigeration & Air Conditioning']
    }
  },
  'Training Center': {
    icon: '💻',
    sampleName: 'NextGen IT & Professional Skills Academy',
    codeLabel: 'BTEB / NSDA / Trade Reg. Code',
    certLabel: 'Validation Certificate (BTEB / NSDA)',
    boards: ['Bangladesh Technical Education Board (BTEB - RTO)', 'National Skills Development Authority (NSDA)', 'BASIS / Industry Certified Academy', 'British Council / IDP Partner Center'],
    subTypes: ['IT & Software Training Institute', 'Govt. / BTEB Skill Development Center', 'Language & IELTS Center', 'Vocational & Trade Training Center', 'Corporate & Job Prep Academy'],
    categories: ['Offline Lab Batches', 'Online Live Batches', 'Hybrid Learning Mode', 'Morning & Day Batches', 'Evening & Weekend Batches', 'Freelancing & Job Placement Cell'],
    groupLabel: 'Training Tracks & Departments',
    groups: ['Software, Web & AI Track', 'Creative Design, UI/UX & Multimedia', 'Digital Marketing & Freelancing', 'Spoken English, IELTS & Corporate Skills'],
    step4BtnLabel: 'Batches & Skill Courses',
    step4Title: 'Training Tracks, Delivery Modes & Courses Setup',
    levelLabel: 'Batch Schedules & Delivery Modes',
    levelsByGroup: {
      'Common': [
        'Offline Campus Lab — Morning Batch',
        'Offline Campus Lab — Evening Batch',
        'Online Live Interactive — Evening Batch',
        'Hybrid Track — Weekend (Fri–Sat) Batch',
        '3-Month Intensive Certificate Track',
        '6-Month Professional Diploma Track'
      ]
    },
    subjectLabel: 'Courses & Skill Modules Offered',
    subjectsByGroup: {
      'Common': ['Career Readiness & Freelancing Marketplace Lab'],
      'Software, Web & AI Track': ['Full-Stack Web Development (MERN)', 'Python, Data Science & AI', 'Mobile App Development (Flutter)', 'Cyber Security & Cloud Networking'],
      'Creative Design, UI/UX & Multimedia': ['UI/UX Product Design (Figma)', 'Professional Graphic Design', 'Motion Graphics & Video Editing'],
      'Digital Marketing & Freelancing': ['Digital Marketing & SEO Mastery', 'Social Media & E-Commerce Growth'],
      'Spoken English, IELTS & Corporate Skills': ['IELTS Academic & General Training', 'Spoken English & Phonetics', 'Computer Office Application (BTEB)']
    }
  },
  'Kindergarten': {
    icon: '🎨',
    sampleName: 'Little Sprouts Kindergarten & Early Academy',
    codeLabel: 'Kindergarten Reg. Code',
    certLabel: 'Validation Certificate (Trade / DPE)',
    boards: ['Directorate of Primary Education (DPE)', 'Private Early Childhood Curriculum', 'Montessori / International'],
    subTypes: ['Private', 'Public (Govt)', 'Montessori / International'],
    categories: ['Early Childhood Learning', 'Playgroup to Class 5', 'Safe Kids Play Zone', 'Morning Shift', 'Day Shift'],
    groupLabel: 'Early Learning Tracks',
    groups: ['Pre-Primary (Playgroup – KG)', 'Primary Foundation (Class 1 – Class 5)'],
    step4BtnLabel: 'Class Range & Session',
    step4Title: 'Kindergarten Class Range & Session Info',
    levelLabel: 'Classes Offered',
    levelsByGroup: {
      'Common': ['Playgroup', 'Nursery', 'KG-1', 'KG-2', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5']
    },
    subjectLabel: 'Foundational Subjects',
    subjectsByGroup: {
      'Common': ['Bangla', 'English & Phonics', 'Elementary Mathematics', 'General Knowledge', 'Drawing & Creative Play']
    }
  }
};

// ==================== 2-LEVEL BANGLADESH INSTITUTION CATEGORY & SUB-CATEGORY TAXONOMY ====================

const ONBOARDING_INST_BLOCKS = [
  {
    id: 'School',
    label: 'স্কুল',
    icon: '🏫',
    badge: '১৩টি ধরন',
    desc: 'প্রাইমারি, নিম্ন মাধ্যমিক, হাই স্কুল, ইংলিশ মিডিয়াম এবং ইবতেদায়ী, দাখিল, আলিম, ফাজিল, কামিল ও কওমি মাদ্রাসা।',
    isGroup: true
  },
  {
    id: 'College',
    label: 'কলেজ',
    icon: '🎓',
    badge: '৯টি ধরন',
    desc: 'উচ্চ মাধ্যমিক (এইচএসসি), সরকারি, ডিগ্রি, অনার্স-মাস্টার্স, মহিলা, ক্যাডেট, মেডিকেল, ইঞ্জিনিয়ারিং ও কারিগরি কলেজ।',
    isGroup: true
  },
  {
    id: 'University',
    label: 'বিশ্ববিদ্যালয়',
    icon: '🏛️',
    badge: '৯টি ধরন',
    desc: 'সরকারি সাধারণ, বেসরকারি, প্রকৌশল, বিজ্ঞান ও প্রযুক্তি, কৃষি, মেডিকেল, জাতীয়, উন্মুক্ত ও আন্তর্জাতিক বিশ্ববিদ্যালয়।',
    isGroup: true
  },
  {
    id: 'Others',
    label: 'অন্যান্য',
    icon: '📂',
    badge: '৩টি ধরন',
    desc: 'কিন্ডারগার্টেন (প্লে–৫ম শ্রেণি), পলিটেকনিক ইনস্টিটিউট এবং আইটি বা কারিগরি প্রশিক্ষণ কেন্দ্র।',
    isGroup: true
  }
];

const ONBOARDING_MAIN_CATEGORY_META = {
  School: {
    eyebrow: 'স্কুল ও মাদ্রাসা শিক্ষা ধারা',
    title: 'স্কুলের ধরন নির্বাচন করুন',
    subtitle: 'বাংলাদেশের প্রাথমিক, মাধ্যমিক, ইংলিশ মিডিয়াম, ভোকেশনাল ও আলিয়া/কওমি মাদ্রাসার মধ্য থেকে আপনার প্রতিষ্ঠানের সঠিক ধরন বেছে নিন।'
  },
  College: {
    eyebrow: 'কলেজ ও উচ্চ মাধ্যমিক শিক্ষা ধারা',
    title: 'কলেজের ধরন নির্বাচন করুন',
    subtitle: 'এইচএসসি, ডিগ্রি, অনার্স-মাস্টার্স, মেডিকেল, ইঞ্জিনিয়ারিং বা বিশেষায়িত কলেজের ধরন নির্বাচন করে নিবন্ধন শুরু করুন।'
  },
  University: {
    eyebrow: 'উচ্চশিক্ষা ও বিশ্ববিদ্যালয় (ইউজিসি)',
    title: 'বিশ্ববিদ্যালয়ের ধরন নির্বাচন করুন',
    subtitle: 'সরকারি, বেসরকারি, প্রকৌশল, বিজ্ঞান ও প্রযুক্তি, কৃষি, মেডিকেল, জাতীয় বা উন্মুক্ত বিশ্ববিদ্যালয়ের ধরন নির্বাচন করুন।'
  },
  Others: {
    eyebrow: 'অন্যান্য শিক্ষা প্রতিষ্ঠান',
    title: 'অন্যান্য প্রতিষ্ঠানের ধরন নির্বাচন করুন',
    subtitle: 'কিন্ডারগার্টেন, পলিটেকনিক ইনস্টিটিউট অথবা প্রশিক্ষণ কেন্দ্র নির্বাচন করে নিবন্ধন শুরু করুন।'
  }
};

const ONBOARDING_SUB_CATEGORIES = {
  School: [
    // সাধারণ বিদ্যালয় ধারা (General Schools)
    {
      id: 'primary_school',
      section: 'সাধারণ বিদ্যালয় ধারা',
      label: 'প্রাথমিক বিদ্যালয় (Primary)',
      iconName: 'school',
      badge: '১ম–৫ম শ্রেণি',
      desc: 'সরকারি, বেসরকারি ও রেজিস্টার্ড প্রাথমিক বিদ্যালয় (১ম থেকে ৫ম শ্রেণি)।',
      mapsToType: 'School',
      defaultRangeFrom: '১ম শ্রেণি',
      defaultRangeTo: '৫ম শ্রেণি',
      defaultGovernance: 'সরকারি (পাবলিক)'
    },
    {
      id: 'junior_high_school',
      section: 'সাধারণ বিদ্যালয় ধারা',
      label: 'নিম্ন মাধ্যমিক বিদ্যালয় (Junior High)',
      iconName: 'book-open',
      badge: '৬ষ্ঠ–৮ম শ্রেণি',
      desc: 'নিম্ন মাধ্যমিক বা জুনিয়র হাই স্কুল (৬ষ্ঠ থেকে ৮ম শ্রেণি)।',
      mapsToType: 'School',
      defaultRangeFrom: '৬ষ্ঠ শ্রেণি',
      defaultRangeTo: '৮ম শ্রেণি',
      defaultGovernance: 'বেসরকারি (প্রাইভেট)'
    },
    {
      id: 'high_school',
      section: 'সাধারণ বিদ্যালয় ধারা',
      label: 'উচ্চ বিদ্যালয় (High School)',
      iconName: 'school',
      badge: '৬ষ্ঠ–১০ম শ্রেণি',
      desc: 'মাধ্যমিক উচ্চ বিদ্যালয় (৬ষ্ঠ থেকে ১০ম শ্রেণি — এসএসসি বিজ্ঞান, ব্যবসায় শিক্ষা ও মানবিক)।',
      mapsToType: 'School',
      defaultRangeFrom: '৬ষ্ঠ শ্রেণি',
      defaultRangeTo: '১০ম শ্রেণি',
      defaultGovernance: 'এমপিওভুক্ত / বেসরকারি'
    },
    {
      id: 'combined_school',
      section: 'সাধারণ বিদ্যালয় ধারা',
      label: 'সমন্বিত প্রাথমিক ও মাধ্যমিক স্কুল',
      iconName: 'building',
      badge: '১ম–১০ম শ্রেণি',
      desc: '১ম শ্রেণি থেকে ১০ম শ্রেণি (এসএসসি) পর্যন্ত পূর্ণাঙ্গ সাধারণ বিদ্যালয়।',
      mapsToType: 'School',
      defaultRangeFrom: '১ম শ্রেণি',
      defaultRangeTo: '১০ম শ্রেণি',
      defaultGovernance: 'বেসরকারি (প্রাইভেট)'
    },
    {
      id: 'school_and_college',
      section: 'সাধারণ বিদ্যালয় ধারা',
      label: 'স্কুল অ্যান্ড কলেজ',
      iconName: 'graduation-cap',
      badge: '১ম–১২শ শ্রেণি',
      desc: 'প্রাথমিক/মাধ্যমিক ও উচ্চ মাধ্যমিক (এসএসসি ও এইচএসসি) সমন্বিত শিক্ষা প্রতিষ্ঠান।',
      mapsToType: 'School',
      defaultRangeFrom: '১ম শ্রেণি',
      defaultRangeTo: '১০ম শ্রেণি',
      defaultGovernance: 'বেসরকারি (প্রাইভেট)'
    },
    {
      id: 'english_medium_school',
      section: 'সাধারণ বিদ্যালয় ধারা',
      label: 'ইংলিশ মিডিয়াম স্কুল',
      iconName: 'globe',
      badge: 'ও-লেভেল / এ-লেভেল',
      desc: 'ক্যামব্রিজ (CAIE), এডএক্সেল ও আইবি পাঠ্যক্রমের আন্তর্জাতিক ইংলিশ মিডিয়াম স্কুল।',
      mapsToType: 'School',
      defaultRangeFrom: '১ম শ্রেণি',
      defaultRangeTo: '১০ম শ্রেণি',
      defaultGovernance: 'আন্তর্জাতিক / ইংলিশ মিডিয়াম',
      defaultCurriculum: 'ইংলিশ মিডিয়াম (ক্যামব্রিজ / এডএক্সেল)'
    },
    {
      id: 'cadet_cantt_school',
      section: 'সাধারণ বিদ্যালয় ধারা',
      label: 'ক্যাডেট ও ক্যান্টনমেন্ট পাবলিক স্কুল',
      iconName: 'shield-check',
      badge: 'আবাসিক / ক্যান্টনমেন্ট',
      desc: 'ক্যাডেট কলেজ ও ক্যান্টনমেন্ট পাবলিক আবাসিক মাধ্যমিক বিদ্যালয়।',
      mapsToType: 'School',
      defaultRangeFrom: '৬ষ্ঠ শ্রেণি',
      defaultRangeTo: '১০ম শ্রেণি',
      defaultGovernance: 'সরকারি (পাবলিক)'
    },
    {
      id: 'vocational_school',
      section: 'সাধারণ বিদ্যালয় ধারা',
      label: 'কারিগরি / এসএসসি ভোকেশনাল স্কুল',
      iconName: 'cog',
      badge: '৯ম–১০ম ভোকেশনাল',
      desc: 'বিটিইবি অধিভুক্ত এসএসসি (ভোকেশনাল) ও টেকনিক্যাল স্কুল।',
      mapsToType: 'School',
      defaultRangeFrom: '৯ম শ্রেণি',
      defaultRangeTo: '১০ম শ্রেণি',
      defaultGovernance: 'সরকারি (পাবলিক)'
    },
    // মাদ্রাসা শিক্ষা ধারা (Alia & Qawmi Madrasah)
    {
      id: 'ebtedayee_madrasah',
      section: 'মাদ্রাসা শিক্ষা ধারা (আলিয়া ও কওমি)',
      label: 'ইবতেদায়ী মাদ্রাসা (Ebtedayee)',
      iconName: 'mosque',
      badge: '১ম–৫ম শ্রেণি',
      desc: 'প্রাথমিক স্তরের আলিয়া মাদ্রাসা — ইবতেদায়ী ১ম থেকে ৫ম শ্রেণি।',
      mapsToType: 'Madrasah',
      defaultRangeFrom: 'ইবতেদায়ী ১ম',
      defaultRangeTo: 'ইবতেদায়ী ৫ম',
      defaultGovernance: 'আলিয়া (বোর্ড অনুমোদিত)'
    },
    {
      id: 'dakhil_madrasah',
      section: 'মাদ্রাসা শিক্ষা ধারা (আলিয়া ও কওমি)',
      label: 'দাখিল মাদ্রাসা (Dakhil)',
      iconName: 'mosque',
      badge: '৬ষ্ঠ–১০ম শ্রেণি',
      desc: 'মাধ্যমিক (এসএসসি সমমান) স্তরের আলিয়া মাদ্রাসা — দাখিল ৬ষ্ঠ থেকে ১০ম শ্রেণি।',
      mapsToType: 'Madrasah',
      defaultRangeFrom: 'দাখিল ৬ষ্ঠ',
      defaultRangeTo: 'দাখিল ১০ম',
      defaultGovernance: 'আলিয়া (বোর্ড অনুমোদিত)'
    },
    {
      id: 'alim_madrasah',
      section: 'মাদ্রাসা শিক্ষা ধারা (আলিয়া ও কওমি)',
      label: 'আলিম মাদ্রাসা (Alim)',
      iconName: 'mosque',
      badge: 'দাখিল–আলিম (১১–১২)',
      desc: 'উচ্চ মাধ্যমিক (এইচএসসি সমমান) স্তরের আলিয়া মাদ্রাসা (দাখিল ও আলিম)।',
      mapsToType: 'Madrasah',
      defaultRangeFrom: 'দাখিল ৬ষ্ঠ',
      defaultRangeTo: 'আলিম (১১–১২)',
      defaultGovernance: 'আলিয়া (বোর্ড অনুমোদিত)'
    },
    {
      id: 'fazil_kamil_madrasah',
      section: 'মাদ্রাসা শিক্ষা ধারা (আলিয়া ও কওমি)',
      label: 'ফাজিল ও কামিল মাদ্রাসা',
      iconName: 'mosque',
      badge: 'আলিম, ফাজিল ও কামিল',
      desc: 'ইসলামী আরবি বিশ্ববিদ্যালয় অধিভুক্ত উচ্চতর মাদ্রাসা — আলিম, ফাজিল (স্নাতক) ও কামিল (স্নাতকোত্তর)।',
      mapsToType: 'Madrasah',
      defaultRangeFrom: 'ইবতেদায়ী ১ম',
      defaultRangeTo: 'কামিল',
      defaultGovernance: 'আলিয়া (বোর্ড অনুমোদিত)'
    },
    {
      id: 'qawmi_hifz_madrasah',
      section: 'মাদ্রাসা শিক্ষা ধারা (আলিয়া ও কওমি)',
      label: 'কওমি ও হিফজুল কুরআন মাদ্রাসা',
      iconName: 'book-open',
      badge: 'নূরানী–দাওরায়ে হাদিস',
      desc: 'আল-হাইআতুল উলয়া ও বেফাক অধিভুক্ত কওমি, নূরানী, নাজেরা ও হিফজ মাদ্রাসা।',
      mapsToType: 'Madrasah',
      defaultRangeFrom: 'নূরানী / প্লে',
      defaultRangeTo: 'দাখিল ১০ম',
      defaultGovernance: 'কওমি মাদ্রাসা'
    }
  ],
  College: [
    {
      id: 'hsc_college',
      section: 'সাধারণ ও উচ্চ মাধ্যমিক কলেজ',
      label: 'উচ্চ মাধ্যমিক কলেজ (HSC College)',
      iconName: 'graduation-cap',
      badge: 'একাদশ–দ্বাদশ শ্রেণি',
      desc: 'বেসরকারি ও এমপিওভুক্ত উচ্চ মাধ্যমিক কলেজ (বিজ্ঞান, ব্যবসায় শিক্ষা ও মানবিক)।',
      mapsToType: 'College',
      defaultGovernance: 'বেসরকারি (প্রাইভেট)'
    },
    {
      id: 'govt_college',
      section: 'সাধারণ ও উচ্চ মাধ্যমিক কলেজ',
      label: 'সরকারি কলেজ (Govt. College)',
      iconName: 'landmark',
      badge: 'সরকারি · এইচএসসি–ডিগ্রি',
      desc: 'শিক্ষা মন্ত্রণালয় ও মাউশি পরিচালিত সরকারি উচ্চ মাধ্যমিক ও স্নাতক কলেজ।',
      mapsToType: 'College',
      defaultGovernance: 'সরকারি (পাবলিক)'
    },
    {
      id: 'degree_pass_college',
      section: 'স্নাতক, অনার্স ও মাস্টার্স কলেজ',
      label: 'ডিগ্রি (পাস) কলেজ',
      iconName: 'book-open',
      badge: 'বি.এ. / বি.এস.এস. / বি.এস.সি.',
      desc: 'জাতীয় বিশ্ববিদ্যালয় অধিভুক্ত ৩ বছর মেয়াদি ডিগ্রি (পাস) ও এইচএসসি কলেজ।',
      mapsToType: 'College',
      defaultGovernance: 'জাতীয় বিশ্ববিদ্যালয় অধিভুক্ত'
    },
    {
      id: 'honours_masters_college',
      section: 'স্নাতক, অনার্স ও মাস্টার্স কলেজ',
      label: 'অনার্স ও মাস্টার্স বিশ্ববিদ্যালয় কলেজ',
      iconName: 'award',
      badge: 'অনার্স ও মাস্টার্স',
      desc: 'জাতীয় বিশ্ববিদ্যালয় বা ঢাকা বিশ্ববিদ্যালয় অধিভুক্ত পূর্ণাঙ্গ অনার্স ও মাস্টার্স কলেজ।',
      mapsToType: 'College',
      defaultGovernance: 'জাতীয় বিশ্ববিদ্যালয় অধিভুক্ত'
    },
    {
      id: 'womens_college',
      section: 'সাধারণ ও উচ্চ মাধ্যমিক কলেজ',
      label: 'মহিলা কলেজ (Women\'s College)',
      iconName: 'users',
      badge: 'শুধু ছাত্রীদের জন্য',
      desc: 'সরকারি ও বেসরকারি মহিলা উচ্চ মাধ্যমিক, ডিগ্রি ও অনার্স কলেজ।',
      mapsToType: 'College',
      defaultGovernance: 'সরকারি (পাবলিক)'
    },
    {
      id: 'cadet_cantt_college',
      section: 'বিশেষায়িত ও পেশাগত কলেজ',
      label: 'ক্যাডেট ও ক্যান্টনমেন্ট কলেজ',
      iconName: 'shield-check',
      badge: 'আবাসিক / বিশেষায়িত',
      desc: 'সেনাবাহিনী পরিচালিত ক্যাডেট কলেজ ও ক্যান্টনমেন্ট পাবলিক কলেজ।',
      mapsToType: 'College',
      defaultGovernance: 'ক্যাডেট / ক্যান্টনমেন্ট'
    },
    {
      id: 'medical_dental_college',
      section: 'বিশেষায়িত ও পেশাগত কলেজ',
      label: 'মেডিকেল, ডেন্টাল ও নার্সিং কলেজ',
      iconName: 'microscope',
      badge: 'এমবিবিএস / বিডিএস / বি.এসসি.',
      desc: 'বিএমডিসি ও বিএনএমসি অনুমোদিত সরকারি ও বেসরকারি মেডিকেল, ডেন্টাল ও নার্সিং কলেজ।',
      mapsToType: 'College',
      defaultGovernance: 'সরকারি (পাবলিক)'
    },
    {
      id: 'engineering_textile_college',
      section: 'বিশেষায়িত ও পেশাগত কলেজ',
      label: 'ইঞ্জিনিয়ারিং ও টেক্সটাইল কলেজ',
      iconName: 'cog',
      badge: 'বি.এসসি. ইঞ্জিনিয়ারিং',
      desc: 'সরকারি ও অধিভুক্ত ইঞ্জিনিয়ারিং, টেক্সটাইল ও মেরিন সায়েন্স কলেজ।',
      mapsToType: 'College',
      defaultGovernance: 'সরকারি (পাবলিক)'
    },
    {
      id: 'bmt_law_ttc_college',
      section: 'বিশেষায়িত ও পেশাগত কলেজ',
      label: 'বিএমটি, আইন ও টিচার্স ট্রেনিং কলেজ',
      iconName: 'file-text',
      badge: 'বিটিইবি / এলএলবি / বি.এড.',
      desc: 'এইচএসসি (বিএমটি) কারিগরি, আইন (ল\' কলেজ), টিচার্স ট্রেনিং (টিটিসি) ও গার্হস্থ্য অর্থনীতি কলেজ।',
      mapsToType: 'College',
      defaultGovernance: 'বেসরকারি (প্রাইভেট)'
    }
  ],
  University: [
    {
      id: 'public_general_uni',
      section: 'সরকারি ও স্বায়ত্তশাসিত বিশ্ববিদ্যালয়',
      label: 'সরকারি সাধারণ বিশ্ববিদ্যালয় (Public)',
      iconName: 'landmark',
      badge: 'সরকারি · ইউজিসি',
      desc: 'ঢাকা, রাজশাহী, চট্টগ্রাম, জাহাঙ্গীরনগরসহ সরকারি সাধারণ ও স্বায়ত্তশাসিত বিশ্ববিদ্যালয়।',
      mapsToType: 'University',
      defaultGovernance: 'সরকারি (পাবলিক)'
    },
    {
      id: 'engineering_uni',
      section: 'সরকারি ও স্বায়ত্তশাসিত বিশ্ববিদ্যালয়',
      label: 'প্রকৌশল ও প্রযুক্তি বিশ্ববিদ্যালয় (Engineering)',
      iconName: 'cog',
      badge: 'ইঞ্জিনিয়ারিং (BUET/CKRUET)',
      desc: 'বুয়েট, চুয়েট, রুয়েট, কুয়েট, ডুয়েটসহ বিশেষায়িত প্রকৌশল ও প্রযুক্তি বিশ্ববিদ্যালয়।',
      mapsToType: 'University',
      defaultGovernance: 'সরকারি (পাবলিক)'
    },
    {
      id: 'science_tech_uni',
      section: 'সরকারি ও স্বায়ত্তশাসিত বিশ্ববিদ্যালয়',
      label: 'বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়',
      iconName: 'microscope',
      badge: 'বিজ্ঞান ও প্রযুক্তি',
      desc: 'শাবিপ্রবি (SUST), যবিপ্রবি, হাজী দানেশসহ বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়।',
      mapsToType: 'University',
      defaultGovernance: 'সরকারি (পাবলিক)'
    },
    {
      id: 'agricultural_uni',
      section: 'সরকারি ও স্বায়ত্তশাসিত বিশ্ববিদ্যালয়',
      label: 'কৃষি ও ভেটেরিনারি বিশ্ববিদ্যালয়',
      iconName: 'sparkles',
      badge: 'কৃষি ও মৎস্য',
      desc: 'বাকৃবি, শেকৃবি, সিভাসুসহ কৃষি, মৎস্য ও পশুচিকিৎসা বিশ্ববিদ্যালয়।',
      mapsToType: 'University',
      defaultGovernance: 'সরকারি (পাবলিক)'
    },
    {
      id: 'medical_uni',
      section: 'সরকারি ও স্বায়ত্তশাসিত বিশ্ববিদ্যালয়',
      label: 'মেডিকেল বিশ্ববিদ্যালয়',
      iconName: 'shield-check',
      badge: 'উচ্চতর চিকিৎসা',
      desc: 'বিএসএমএমইউ, চট্টগ্রাম, রাজশাহী ও সিলেট মেডিকেল বিশ্ববিদ্যালয়।',
      mapsToType: 'University',
      defaultGovernance: 'সরকারি (পাবলিক)'
    },
    {
      id: 'private_uni',
      section: 'বেসরকারি, জাতীয়, উন্মুক্ত ও আন্তর্জাতিক',
      label: 'বেসরকারি বিশ্ববিদ্যালয় (Private)',
      iconName: 'building',
      badge: 'বেসরকারি · ইউজিসি',
      desc: 'ইউজিসি অনুমোদিত বেসরকারি বিশ্ববিদ্যালয় — প্রকৌশল, ব্যবসায়, আইন, বিজ্ঞান ও কলা।',
      mapsToType: 'University',
      defaultGovernance: 'বেসরকারি (প্রাইভেট)'
    },
    {
      id: 'national_uni',
      section: 'বেসরকারি, জাতীয়, উন্মুক্ত ও আন্তর্জাতিক',
      label: 'জাতীয় বিশ্ববিদ্যালয় (National)',
      iconName: 'graduation-cap',
      badge: 'জাতীয় (ন্যাশনাল)',
      desc: 'জাতীয় বিশ্ববিদ্যালয় ও এর অধিভুক্ত স্নাতক/স্নাতকোত্তর প্রোগ্রাম পরিচালনা।',
      mapsToType: 'University',
      defaultGovernance: 'জাতীয় (ন্যাশনাল)'
    },
    {
      id: 'open_uni',
      section: 'বেসরকারি, জাতীয়, উন্মুক্ত ও আন্তর্জাতিক',
      label: 'উন্মুক্ত বিশ্ববিদ্যালয় (Open)',
      iconName: 'globe',
      badge: 'উন্মুক্ত · দূরশিক্ষণ',
      desc: 'বাংলাদেশ উন্মুক্ত বিশ্ববিদ্যালয় (বাউবি) ও দূরশিক্ষণ/অনলাইন ডিগ্রি কার্যক্রম।',
      mapsToType: 'University',
      defaultGovernance: 'উন্মুক্ত (ওপেন)'
    },
    {
      id: 'specialized_intl_uni',
      section: 'বেসরকারি, জাতীয়, উন্মুক্ত ও আন্তর্জাতিক',
      label: 'বিশেষায়িত ও আন্তর্জাতিক বিশ্ববিদ্যালয়',
      iconName: 'award',
      badge: 'আন্তর্জাতিক / বিশেষায়িত',
      desc: 'টেক্সটাইল, মেরিটাইম, এভিয়েশন, ইসলামী আরবি ও আন্তর্জাতিক বিশ্ববিদ্যালয় (IUT, AUW)।',
      mapsToType: 'University',
      defaultGovernance: 'সরকারি (পাবলিক)'
    }
  ],
  Others: [
    {
      id: 'kindergarten',
      section: 'অন্যান্য বিশেষায়িত প্রতিষ্ঠান',
      label: 'কিন্ডারগার্টেন',
      iconName: 'palette',
      badge: 'প্লে–৫ম শ্রেণি',
      desc: 'প্রাক-প্রাথমিক ও কিন্ডারগার্টেন — প্লে-গ্রুপ, নার্সারি, কেজি থেকে ৫ম শ্রেণি ও শিক্ষাবর্ষের তথ্য।',
      mapsToType: 'Kindergarten',
      defaultRangeFrom: '১ম শ্রেণি',
      defaultRangeTo: '৫ম শ্রেণি'
    },
    {
      id: 'polytechnic',
      section: 'অন্যান্য বিশেষায়িত প্রতিষ্ঠান',
      label: 'পলিটেকনিক',
      iconName: 'cog',
      badge: 'ডিপ্লোমা টেক',
      desc: 'কারিগরি ও ডিপ্লোমা ইনস্টিটিউটের ৪ বছর মেয়াদি ইঞ্জিনিয়ারিং টেকনোলজি এবং বিটিইবি যাচাইকরণ।',
      mapsToType: 'Polytechnic'
    },
    {
      id: 'training_center',
      section: 'অন্যান্য বিশেষায়িত প্রতিষ্ঠান',
      label: 'প্রশিক্ষণ কেন্দ্র',
      iconName: 'laptop',
      badge: 'আইটি ও ভোকেশনাল',
      desc: 'আইটি, ফ্রিল্যান্সিং, ভাষা, কারিগরি ও পেশাগত দক্ষতা উন্নয়ন প্রশিক্ষণ কেন্দ্র।',
      mapsToType: 'Training Center'
    }
  ]
};

const ONBOARDING_OTHERS_BLOCKS = ONBOARDING_SUB_CATEGORIES.Others.map(s => ({
  id: s.mapsToType,
  subId: s.id,
  label: s.label,
  icon: iconFor[s.mapsToType] || '🏫',
  badge: s.badge,
  desc: s.desc
}));

const ONBOARDING_COACHING_HIGHLIGHTS = [
  'সাপ্তাহিক ওএমআর (OMR) মডেল টেস্ট',
  'প্রিন্টেড লেকচার শিট ও প্রশ্নব্যাংক',
  'এসএমএস-এ উপস্থিতি ও ফলাফল আপডেট',
  'রেকর্ডেড ব্যাকআপ ক্লাস',
  '১-টু-১ ডাউট সলভিং সাপোর্ট',
  'অভিভাবক প্রোগ্রেস রিপোর্ট'
];

const ONBOARDING_FLOW_CONFIG = {
  University: {
    icon: '🏛️',
    labelBn: 'বিশ্ববিদ্যালয়',
    namePlaceholder: 'যেমন: বেঙ্গল বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়',
    shortTitlePlaceholder: 'যেমন: গবেষণা, উদ্ভাবন ও উচ্চশিক্ষায় উৎকর্ষ',
    governanceLabel: 'বিশ্ববিদ্যালয়ের ধরন',
    institutionTypes: ['সরকারি (পাবলিক)', 'বেসরকারি (প্রাইভেট)', 'জাতীয় (ন্যাশনাল)', 'উন্মুক্ত (ওপেন)'],
    defaultCertType: 'ইউজিসি সনদপত্র (UGC)',
    step2TabTitle: 'অনুষদ ও একাডেমিক কাঠামো',
    step2TabSub: 'অনুষদ, বিভাগ ও ডিগ্রি',
    facultyCatalog: {
      'প্রকৌশল (ইঞ্জিনিয়ারিং)': ['কম্পিউটার সায়েন্স', 'মেকানিক্যাল', 'ইলেকট্রিক্যাল', 'সিভিল ইঞ্জিনিয়ারিং', 'সফটওয়্যার ইঞ্জিনিয়ারিং', 'আর্কিটেকচার'],
      'ব্যবসায় শিক্ষা': ['ব্যবসায় প্রশাসন (বিবিএ/এমবিএ)', 'অ্যাকাউন্টিং ও ফিন্যান্স', 'মার্কেটিং', 'ম্যানেজমেন্ট ও এইচআরএম', 'ব্যাংকিং ও ইনস্যুরেন্স'],
      'বিজ্ঞান': ['পদার্থবিজ্ঞান', 'রসায়ন', 'গণিত', 'পরিসংখ্যান', 'মাইক্রোবায়োলজি', 'বায়োকেমিস্ট্রি'],
      'কলা ও মানবিক': ['ইংরেজি', 'বাংলা', 'ইতিহাস', 'দর্শন', 'ইসলামিক স্টাডিজ', 'চারুকলা'],
      'সামাজিক বিজ্ঞান': ['অর্থনীতি', 'সমাজবিজ্ঞান', 'রাষ্ট্রবিজ্ঞান', 'লোকপ্রশাসন', 'সাংবাদিকতা ও গণযোগাযোগ'],
      'আইন': ['আইন ও বিচার', 'ভূমি ব্যবস্থাপনা ও আইন'],
      'স্বাস্থ্য ও জীবনবিজ্ঞান': ['ফার্মেসি', 'পাবলিক হেলথ', 'জেনেটিক ইঞ্জিনিয়ারিং ও বায়োটেকনোলজি']
    },
    degreeTypes: ['Bachelor', 'Masters', 'PhD'],
    degreePlaceholders: {
      Bachelor: { 'Semester-wise': 'যেমন: ১২ সেমিস্টার', 'Year-wise': 'যেমন: ৪ বছর' },
      Masters: { 'Semester-wise': 'যেমন: ৪ সেমিস্টার', 'Year-wise': 'যেমন: ২ বছর' },
      PhD: { 'Semester-wise': 'যেমন: ৬ সেমিস্টার', 'Year-wise': 'যেমন: ৩ বছর' }
    }
  },
  School: {
    icon: '🏫',
    labelBn: 'স্কুল',
    namePlaceholder: 'যেমন: গ্রিন ভ্যালি মডেল স্কুল',
    shortTitlePlaceholder: 'যেমন: এনসিটিবি পাঠ্যক্রমে মানসম্মত প্রাথমিক ও মাধ্যমিক শিক্ষা',
    governanceLabel: 'স্কুলের ধরন',
    institutionTypes: ['সরকারি (পাবলিক)', 'বেসরকারি (প্রাইভেট)', 'এমপিওভুক্ত / বেসরকারি', 'আন্তর্জাতিক / ইংলিশ মিডিয়াম'],
    defaultCertType: 'শিক্ষা বোর্ড / EIIN অনুমোদন',
    step2TabTitle: 'শ্রেণি ও শিক্ষাবর্ষ',
    step2TabSub: 'শ্রেণি পরিসর ও সেশন শুরু',
    classList: ['প্লে-গ্রুপ', 'নার্সারি', 'কেজি', '১ম শ্রেণি', '২য় শ্রেণি', '৩য় শ্রেণি', '৪র্থ শ্রেণি', '৫ম শ্রেণি', '৬ষ্ঠ শ্রেণি', '৭ম শ্রেণি', '৮ম শ্রেণি', '৯ম শ্রেণি', '১০ম শ্রেণি'],
    defaultRangeFrom: '১ম শ্রেণি',
    defaultRangeTo: '১০ম শ্রেণি',
    curriculums: ['এনসিটিবি বাংলা মাধ্যম', 'ইংলিশ ভার্সন', 'ইংলিশ মিডিয়াম (ক্যামব্রিজ / এডএক্সেল)', 'মাদ্রাসা / সাধারণ ধারা'],
    secondaryGroups: ['বিজ্ঞান', 'ব্যবসায় শিক্ষা', 'মানবিক']
  },
  Kindergarten: {
    icon: '🎨',
    labelBn: 'কিন্ডারগার্টেন',
    namePlaceholder: 'যেমন: লিটল স্প্রাউটস কিন্ডারগার্টেন',
    shortTitlePlaceholder: 'যেমন: আনন্দঘন প্রাক-প্রাথমিক ও ভিত্তিমূলক শিক্ষা',
    governanceLabel: 'কিন্ডারগার্টেনের ধরন',
    institutionTypes: ['বেসরকারি (প্রাইভেট)', 'সরকারি (পাবলিক)', 'মন্টেসরি / আন্তর্জাতিক'],
    defaultCertType: 'ট্রেড লাইসেন্স',
    step2TabTitle: 'শ্রেণি পরিসর ও সেশন',
    step2TabSub: '১ম–৫ম শ্রেণি ও সেশন তথ্য',
    classList: ['প্লে-গ্রুপ', 'নার্সারি', 'কেজি-১', 'কেজি-২', '১ম শ্রেণি', '২য় শ্রেণি', '৩য় শ্রেণি', '৪র্থ শ্রেণি', '৫ম শ্রেণি'],
    defaultRangeFrom: '১ম শ্রেণি',
    defaultRangeTo: '৫ম শ্রেণি',
    curriculums: ['বাংলা মাধ্যম', 'ইংলিশ ভার্সন', 'মন্টেসরি / খেলাভিত্তিক', 'ইংলিশ মিডিয়াম'],
    secondaryGroups: []
  },
  College: {
    icon: '🎓',
    labelBn: 'কলেজ',
    namePlaceholder: 'যেমন: ঢাকা ইম্পেরিয়াল কলেজ',
    shortTitlePlaceholder: 'যেমন: উচ্চ মাধ্যমিক ও ডিগ্রি শিক্ষায় উৎকর্ষ',
    governanceLabel: 'কলেজের ধরন',
    institutionTypes: ['সরকারি (পাবলিক)', 'বেসরকারি (প্রাইভেট)', 'জাতীয় বিশ্ববিদ্যালয় অধিভুক্ত', 'ক্যাডেট / ক্যান্টনমেন্ট'],
    defaultCertType: 'শিক্ষা বোর্ড / EIIN অনুমোদন',
    step2TabTitle: 'একাডেমিক গ্রুপ',
    step2TabSub: 'গ্রুপ, শাখা ও সিস্টেম',
    groupCatalog: {
      'বিজ্ঞান': ['এইচএসসি বিজ্ঞান (একাদশ–দ্বাদশ)', 'পদার্থ, রসায়ন ও উচ্চতর গণিত', 'জীববিজ্ঞান ও মেডিকেল প্রস্তুতি', 'আইসিটি ও কম্পিউটিং'],
      'ব্যবসায় শিক্ষা': ['এইচএসসি ব্যবসায় শিক্ষা (একাদশ–দ্বাদশ)', 'হিসাববিজ্ঞান ও ফিন্যান্স', 'ব্যবসায় সংগঠন ও ব্যবস্থাপনা', 'মার্কেটিং ও ব্যাংকিং'],
      'মানবিক / কলা': ['এইচএসসি মানবিক (একাদশ–দ্বাদশ)', 'অর্থনীতি ও পৌরনীতি', 'ইতিহাস ও ইসলামের ইতিহাস', 'সমাজবিজ্ঞান ও ভূগোল'],
      'এইচএসসি (বিএম / কারিগরি)': ['কম্পিউটার অপারেশন ও অফিস অ্যাপ', 'অ্যাকাউন্টিং ও উদ্যোক্তা উন্নয়ন', 'ব্যাংকিং ও সেক্রেটারিয়াল সায়েন্স'],
      'ডিগ্রি ও অনার্স (জাতীয় বিশ্ববিদ্যালয়)': ['বি.এ. / বি.এস.এস. (পাস / অনার্স)', 'বি.বি.এস. / বিবিএ (অনার্স)', 'বি.এস.সি. (পাস / অনার্স)']
    }
  },
  Polytechnic: {
    icon: '⚙️',
    labelBn: 'পলিটেকনিক',
    namePlaceholder: 'যেমন: ঢাকা সেন্ট্রাল পলিটেকনিক ইনস্টিটিউট',
    shortTitlePlaceholder: 'যেমন: ব্যবহারিক ডিপ্লোমা-ইন-ইঞ্জিনিয়ারিং ও কারিগরি শিক্ষা',
    governanceLabel: 'পলিটেকনিকের ধরন',
    institutionTypes: ['সরকারি (পাবলিক)', 'বেসরকারি (প্রাইভেট)', 'মনোটেকনিক / বিশেষায়িত'],
    defaultCertType: 'বিটিইবি (BTEB) সনদপত্র',
    step2TabTitle: 'টেকনোলজি ও প্রোগ্রাম',
    step2TabSub: 'ডিপ্লোমা গ্রুপ ও টেকনোলজি',
    groupCatalog: {
      'ইঞ্জিনিয়ারিং টেকনোলজি': ['কম্পিউটার সায়েন্স অ্যান্ড টেকনোলজি (সিএসটি)', 'ইলেকট্রিক্যাল টেকনোলজি', 'সিভিল টেকনোলজি', 'মেকানিক্যাল টেকনোলজি', 'ইলেকট্রনিক্স টেকনোলজি', 'আর্কিটেকচার টেকনোলজি'],
      'আইটি ও কম্পিউটিং': ['ডাটা টেলিকমিউনিকেশন ও নেটওয়ার্কিং', 'গ্রাফিক ডিজাইন ও মাল্টিমিডিয়া', 'সফটওয়্যার ও ওয়েব টেকনোলজি'],
      'টেক্সটাইল ও অ্যাপারেল': ['টেক্সটাইল ইঞ্জিনিয়ারিং টেকনোলজি', 'অ্যাপারেল ম্যানুফ্যাকচারিং টেকনোলজি', 'ওয়েট প্রসেসিং টেকনোলজি'],
      'অটোমোবাইল ও পাওয়ার': ['অটোমোবাইল টেকনোলজি', 'পাওয়ার টেকনোলজি', 'রেফ্রিজারেশন ও এয়ার কন্ডিশনিং (আরএসি)'],
      'মেরিন ও সার্ভেয়িং': ['মেরিন টেকনোলজি', 'শিপবিল্ডিং টেকনোলজি', 'সার্ভেয়িং টেকনোলজি']
    }
  },
  Coaching: {
    icon: '🎯',
    labelBn: 'কোচিং',
    namePlaceholder: 'যেমন: উদ্ভাস একাডেমিক অ্যান্ড অ্যাডমিশন কেয়ার',
    shortTitlePlaceholder: 'যেমন: একাডেমিক ও ভর্তি প্রস্তুতিতে নির্ভরযোগ্য দিকনির্দেশনা',
    governanceLabel: 'কোচিংয়ের ধরন',
    institutionTypes: [
      'একাডেমিক কোচিং (স্কুল / কলেজ)',
      'বিশ্ববিদ্যালয় / মেডিকেল / ইঞ্জিনিয়ারিং ভর্তি কোচিং',
      'বিসিএস ও চাকরি প্রস্তুতি কোচিং',
      'আইইএলটিএস / ভাষা ও স্কিল কোচিং'
    ],
    defaultCertType: 'ট্রেড লাইসেন্স',
    step2TabTitle: 'প্রোগ্রাম ও ব্যাচ',
    step2TabSub: 'কোর্স, ব্যাচ ও ক্লাস মাধ্যম',
    groupCatalog: {
      'একাডেমিক কোচিং (৬ষ্ঠ–১২শ)': ['এসএসসি বিজ্ঞান ব্যাচ', 'এসএসসি ব্যবসায় শিক্ষা ও মানবিক', 'এইচএসসি বিজ্ঞান (পদার্থ, রসায়ন, গণিত, জীববিজ্ঞান)', 'এইচএসসি আইসিটি ও ইংরেজি', 'বোর্ড মডেল টেস্ট ও সল্ভ ক্লাস'],
      'বিশ্ববিদ্যালয় ও মেডিকেল ভর্তি': ['ইঞ্জিনিয়ারিং ভর্তি (BUET / CKRUET)', 'মেডিকেল ও ডেন্টাল ভর্তি প্রস্তুতি', 'ঢাকা বিশ্ববিদ্যালয় (ক, খ, গ ইউনিট)', 'গুচ্ছ (GST) ও কৃষি বিশ্ববিদ্যালয় ভর্তি', 'আইবিএ (IBA) ও প্রাইভেট ইউনিভার্সিটি'],
      'বিসিএস ও চাকরি প্রস্তুতি': ['বিসিএস প্রিলিমিনারি ও লিখিত', 'ব্যাংক জব প্রিপারেশন', 'প্রাথমিক শিক্ষক ও এনটিআরসিএ নিয়োগ', 'ভাইভা ও মডেল টেস্ট ব্যাচ'],
      'আইইএলটিএস, ভাষা ও স্কিল': ['আইইএলটিএস (IELTS Academic / GT)', 'স্পোকেন ইংলিশ ও ফোনেটিক্স', 'ইংলিশ গ্রামার ও রাইটিং কেয়ার', 'কম্পিউটার অফিস ও বেসিক আইসিটি']
    }
  },
  Madrasah: {
    icon: '🕌',
    labelBn: 'মাদ্রাসা',
    namePlaceholder: 'যেমন: আল-নূর মডেল কামিল মাদ্রাসা',
    shortTitlePlaceholder: 'যেমন: দ্বীনি ও আধুনিক বিজ্ঞানের সমন্বিত শিক্ষা',
    governanceLabel: 'মাদ্রাসার ধরন',
    institutionTypes: ['আলিয়া (বোর্ড অনুমোদিত)', 'কওমি মাদ্রাসা', 'হিফজুল কুরআন ও নূরানী', 'সরকারি / এমপিওভুক্ত মাদ্রাসা'],
    defaultCertType: 'শিক্ষা বোর্ড / EIIN অনুমোদন',
    step2TabTitle: 'শ্রেণি ও শিক্ষাবর্ষ',
    step2TabSub: 'ইবতেদায়ী থেকে কামিল / কওমি',
    classList: ['নূরানী / প্লে', 'ইবতেদায়ী ১ম', 'ইবতেদায়ী ২য়', 'ইবতেদায়ী ৩য়', 'ইবতেদায়ী ৪র্থ', 'ইবতেদায়ী ৫ম', 'দাখিল ৬ষ্ঠ', 'দাখিল ৭ম', 'দাখিল ৮ম', 'দাখিল ৯ম', 'দাখিল ১০ম', 'আলিম (১১–১২)', 'ফাজিল', 'কামিল'],
    defaultRangeFrom: 'ইবতেদায়ী ১ম',
    defaultRangeTo: 'দাখিল ১০ম',
    curriculums: ['বাংলাদেশ মাদ্রাসা শিক্ষা বোর্ড (আলিয়া)', 'কওমি (বেফাক / আল-হাইআতুল উলয়া)', 'হিফজ ও তাজবীদ বিভাগ', 'সমন্বিত আধুনিক ও ইসলামী ধারা'],
    secondaryGroups: ['সাধারণ বিভাগ', 'বিজ্ঞান বিভাগ', 'মুজাব্বিদ / হিফজ']
  },
  'Training Center': {
    icon: '💻',
    labelBn: 'প্রশিক্ষণ কেন্দ্র',
    namePlaceholder: 'যেমন: নেক্সটজেন স্কিলস অ্যান্ড আইটি ট্রেনিং সেন্টার',
    shortTitlePlaceholder: 'যেমন: কর্মমুখী আইটি, ফ্রিল্যান্সিং ও পেশাগত দক্ষতা উন্নয়ন',
    governanceLabel: 'প্রশিক্ষণ কেন্দ্রের ধরন',
    institutionTypes: ['আইটি ও ফ্রিল্যান্সিং ইনস্টিটিউট', 'বিটিইবি / এনএসডিএ অনুমোদিত', 'কারিগরি ও ভোকেশনাল সেন্টার', 'কর্পোরেট ও ভাষা প্রশিক্ষণ কেন্দ্র'],
    defaultCertType: 'ট্রেড লাইসেন্স',
    step2TabTitle: 'প্রশিক্ষণ ট্র্যাক ও কোর্স',
    step2TabSub: 'ক্যাটাগরি ও দক্ষতা কোর্স',
    groupCatalog: {
      'সফটওয়্যার ও ওয়েব ডেভেলপমেন্ট': ['ফুল-স্ট্যাক ওয়েব ডেভেলপমেন্ট', 'পাইথন ও ডেটা সায়েন্স', 'মোবাইল অ্যাপ ডেভেলপমেন্ট (Flutter)', 'সফটওয়্যার কিউএ ও টেস্টিং'],
      'ডিজাইন ও মাল্টিমিডিয়া': ['ইউআই/ইউএক্স ডিজাইন (Figma)', 'গ্রাফিক ডিজাইন ও ব্র্যান্ডিং', 'ভিডিও এডিটিং ও মোশন গ্রাফিক্স'],
      'ডিজিটাল মার্কেটিং ও ফ্রিল্যান্সিং': ['ডিজিটাল মার্কেটিং ও এসইও', 'সোশ্যাল মিডিয়া ও অ্যাডস ম্যানেজমেন্ট', 'কম্পিউটার অফিস অ্যাপ্লিকেশন'],
      'কারিগরি ও ভোকেশনাল ট্রেড': ['ইলেকট্রিক্যাল হাউস ওয়্যারিং ও পিএলসি', 'অটোক্যাড ২ডি/৩ডি ডিজাইন', 'রেফ্রিজারেশন ও এসি সার্ভিসিং']
    }
  }
};

const ONBOARDING_FACILITIES_CATALOG = {
  common: [
    'কেন্দ্রীয় লাইব্রেরি',
    'কম্পিউটার ও আইটি ল্যাব',
    'বিজ্ঞান ও গবেষণা ল্যাব',
    'স্মার্ট / মাল্টিমিডিয়া শ্রেণিকক্ষ',
    'উচ্চগতির ক্যাম্পাস ওয়াই-ফাই',
    'অডিটোরিয়াম ও সেমিনার হল',
    'শিক্ষার্থী হোস্টেল / আবাসিক হল',
    'ক্যাম্পাস পরিবহন / বাস সার্ভিস',
    'ক্যাফেটেরিয়া ও ডাইনিং হল',
    'মেডিকেল ও প্রাথমিক চিকিৎসা কেন্দ্র',
    'খেলার মাঠ ও জিমনেসিয়াম',
    '২৪/৭ সিসিটিভি ও ক্যাম্পাস নিরাপত্তা',
    'নামাজের স্থান / মসজিদ',
    'হুইলচেয়ার ও বিশেষ চাহিদা সুবিধা'
  ],
  School: ['নিরাপদ শিশু খেলার জোন', 'চারুকলা, সংগীত ও সৃজনশীল কক্ষ', 'অভিভাবক ড্রপ-অফ ও পিকআপ জোন'],
  Kindergarten: ['নিরাপদ শিশু খেলার জোন', 'চারুকলা, সংগীত ও সৃজনশীল কক্ষ', 'ডে-কেয়ার ও বিশ্রাম কক্ষ', 'অভিভাবক ড্রপ-অফ ও পিকআপ জোন'],
  Polytechnic: ['ইঞ্জিনিয়ারিং ওয়ার্কশপ ও মেশিনারি ল্যাব', 'ইন্ডাস্ট্রিয়াল অ্যাটাচমেন্ট ও প্লেসমেন্ট সেল'],
  College: ['বিতর্ক ও সাংস্কৃতিক ক্লাব কক্ষ', 'ক্যারিয়ার ও বিশ্ববিদ্যালয় ভর্তি পরামর্শ সেল'],
  University: ['উদ্ভাবন ও স্টার্টআপ ইনকিউবেটর', 'ক্যারিয়ার ও জব প্লেসমেন্ট সেল', 'আন্তর্জাতিক শিক্ষার্থী অফিস'],
  Coaching: ['শীতাতপ নিয়ন্ত্রিত শ্রেণিকক্ষ', 'ওএমআর (OMR) মডেল টেস্ট হল', 'অনলাইন স্টুডেন্ট পোর্টাল ও অ্যাপ', 'অভিভাবক ওয়েটিং রুম', 'প্রিন্টেড লেকচার শিট ও রিডিং রুম'],
  Madrasah: ['আবাসিক ছাত্রাবাস ও এতিমখানা', 'মসজিদ ও ইসলামী কুতুবখানা', 'হিফজ ও কিরাত অনুশীলন কক্ষ'],
  'Training Center': ['হাই-কনফিগারেশন কম্পিউটার ল্যাব', 'ফ্রিল্যান্সিং ও জব প্লেসমেন্ট সাপোর্ট', 'স্টুডিও ও প্র্যাকটিক্যাল ওয়ার্কশপ']
};

const ONBOARDING_CERT_TYPES = [
  'ইউজিসি সনদপত্র (UGC)',
  'ট্রেড লাইসেন্স',
  'ফায়ার সার্ভিস সনদপত্র',
  'জমি / সম্পত্তির দলিল',
  'সরকারি লাইসেন্স / অনুমোদনপত্র',
  'শিক্ষা বোর্ড / EIIN অনুমোদন',
  'বিটিইবি (BTEB) সনদপত্র',
  'Custom'
];

const ONBOARDING_MONTHS = [
  'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
  'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'
];

const INSTITUTION_HIERARCHY_TABS = [...ONBOARDING_INST_BLOCKS.filter(b => !b.isGroup), ...ONBOARDING_OTHERS_BLOCKS].map(b => ({
  id: b.id,
  label: b.label,
  icon: b.icon,
  tagline: b.desc,
  subSectionTitle: `${b.label}-এর ধরন নির্বাচন করুন`,
  subCategories: (ONBOARDING_FLOW_CONFIG[b.id]?.institutionTypes || ['বেসরকারি (প্রাইভেট)']).map(t => ({
    id: t,
    label: t,
    icon: b.icon,
    desc: `${t} ${b.label}`,
    mapsToType: b.id
  }))
}));

function normalizeOnboardingBlockType(rawType) {
  if (ONBOARDING_FLOW_CONFIG[rawType]) return rawType;
  if (rawType === 'High School') return 'School';
  return 'University';
}

function getMainCategoryForInstType(instType) {
  return normalizeOnboardingBlockType(instType);
}

function getHierarchyTabById(tabId) {
  return INSTITUTION_HIERARCHY_TABS.find(t => t.id === tabId) || INSTITUTION_HIERARCHY_TABS[2];
}

function getOnboardingConfig(instType) {
  return ONBOARDING_FLOW_CONFIG[normalizeOnboardingBlockType(instType)] || ONBOARDING_FLOW_CONFIG.University;
}

function createDefaultCertRow(instType, idx = 1) {
  const cfg = getOnboardingConfig(instType);
  return {
    id: 'CERT-' + Date.now() + '-' + idx,
    type: cfg.defaultCertType || 'Trade License',
    customName: '',
    number: '',
    fileName: '',
    fileSize: '',
    fileType: '',
    uploadedAt: '',
    error: ''
  };
}

function ensureRegOnboardingState() {
  regDraft.instType = normalizeOnboardingBlockType(regDraft.instType);
  const cfg = getOnboardingConfig(regDraft.instType);
  regDraft.instActiveTab = Math.max(1, Math.min(5, Number(regDraft.instActiveTab) || 1));

  if (!cfg.institutionTypes.includes(regDraft.instGovernanceType)) {
    regDraft.instGovernanceType = cfg.institutionTypes[0];
  }
  if (!Array.isArray(regDraft.instFounders) || !regDraft.instFounders.length) {
    regDraft.instFounders = [''];
  }
  if (!regDraft.instLogoEmoji) regDraft.instLogoEmoji = cfg.icon;

  // University academic state
  if (!Array.isArray(regDraft.uniSelectedFaculties)) regDraft.uniSelectedFaculties = [];
  if (!Array.isArray(regDraft.uniCustomFaculties)) regDraft.uniCustomFaculties = [];
  if (!regDraft.uniCustomDepartments || typeof regDraft.uniCustomDepartments !== 'object') regDraft.uniCustomDepartments = {};
  if (!regDraft.uniDepartmentConfigs || typeof regDraft.uniDepartmentConfigs !== 'object') regDraft.uniDepartmentConfigs = {};

  // School / Kindergarten state
  if (cfg.classList) {
    if (!cfg.classList.includes(regDraft.classRangeFrom)) regDraft.classRangeFrom = cfg.defaultRangeFrom;
    if (!cfg.classList.includes(regDraft.classRangeTo)) regDraft.classRangeTo = cfg.defaultRangeTo;
  }
  if (!regDraft.schoolSessionStartMonth || !ONBOARDING_MONTHS.includes(regDraft.schoolSessionStartMonth)) regDraft.schoolSessionStartMonth = 'জানুয়ারি';
  if (!regDraft.schoolSessionYear) regDraft.schoolSessionYear = '2026';
  if (!Array.isArray(regDraft.schoolCurriculums)) regDraft.schoolCurriculums = cfg.curriculums ? [cfg.curriculums[0]] : [];
  if (!Array.isArray(regDraft.schoolCustomCurriculums)) regDraft.schoolCustomCurriculums = [];
  if (!Array.isArray(regDraft.schoolGroups)) regDraft.schoolGroups = [];

  // College state
  if (!Array.isArray(regDraft.collegeSelectedGroups)) regDraft.collegeSelectedGroups = [];
  if (!Array.isArray(regDraft.collegeCustomGroups)) regDraft.collegeCustomGroups = [];
  if (!regDraft.collegeCustomSubgroups || typeof regDraft.collegeCustomSubgroups !== 'object') regDraft.collegeCustomSubgroups = {};
  if (!regDraft.collegeSubgroupConfigs || typeof regDraft.collegeSubgroupConfigs !== 'object') regDraft.collegeSubgroupConfigs = {};

  // Polytechnic state
  if (!Array.isArray(regDraft.polySelectedGroups)) regDraft.polySelectedGroups = [];
  if (!Array.isArray(regDraft.polyCustomGroups)) regDraft.polyCustomGroups = [];
  if (!regDraft.polyCustomTechs || typeof regDraft.polyCustomTechs !== 'object') regDraft.polyCustomTechs = {};
  if (!regDraft.polyTechConfigs || typeof regDraft.polyTechConfigs !== 'object') regDraft.polyTechConfigs = {};

  // Coaching state
  if (!Array.isArray(regDraft.coachingSelectedGroups)) regDraft.coachingSelectedGroups = [];
  if (!Array.isArray(regDraft.coachingCustomGroups)) regDraft.coachingCustomGroups = [];
  if (!regDraft.coachingCustomPrograms || typeof regDraft.coachingCustomPrograms !== 'object') regDraft.coachingCustomPrograms = {};
  if (!regDraft.coachingProgramConfigs || typeof regDraft.coachingProgramConfigs !== 'object') regDraft.coachingProgramConfigs = {};
  if (!Array.isArray(regDraft.coachingHighlights)) regDraft.coachingHighlights = ['সাপ্তাহিক ওএমআর (OMR) মডেল টেস্ট', 'প্রিন্টেড লেকচার শিট ও প্রশ্নব্যাংক'];
  if (!Array.isArray(regDraft.coachingCustomHighlights)) regDraft.coachingCustomHighlights = [];

  // Training Center state
  if (!Array.isArray(regDraft.trainingSelectedGroups)) regDraft.trainingSelectedGroups = [];
  if (!Array.isArray(regDraft.trainingCustomGroups)) regDraft.trainingCustomGroups = [];
  if (!regDraft.trainingCustomCourses || typeof regDraft.trainingCustomCourses !== 'object') regDraft.trainingCustomCourses = {};
  if (!regDraft.trainingCourseConfigs || typeof regDraft.trainingCourseConfigs !== 'object') regDraft.trainingCourseConfigs = {};

  // Step 3: Facilities
  if (!Array.isArray(regDraft.instFacilities)) regDraft.instFacilities = [];
  if (!Array.isArray(regDraft.instCustomFacilities)) regDraft.instCustomFacilities = [];

  // Step 4: Certifications
  if (!Array.isArray(regDraft.instCertifications) || !regDraft.instCertifications.length) {
    regDraft.instCertifications = [createDefaultCertRow(regDraft.instType, 1)];
  }

  // Step 5: Owner prefill from logged-in account or Step 1 registration if empty
  const acc = getCurrentAccount();
  if (!regDraft.ownerFullName) regDraft.ownerFullName = (regDraft.name || acc?.name || '').trim();
  if (!regDraft.ownerPhone) regDraft.ownerPhone = (regDraft.phone || acc?.phone || '').trim();
  if (!regDraft.ownerEmail) regDraft.ownerEmail = (regDraft.email || acc?.email || '').trim();
  if (!regDraft.ownerNidNumber && (regDraft.nid || acc?.nid)) regDraft.ownerNidNumber = regDraft.nid || acc?.nid || '';
}

function selectRegMainCategory(mainCatId) {
  const tab = getHierarchyTabById(mainCatId);
  if (!tab) return;
  const changed = regDraft.instMainCategory !== tab.id;
  regDraft.instMainCategory = tab.id;
  if (changed) {
    const firstSub = tab.subCategories[0];
    regDraft.instSubType = firstSub.id;
    regDraft.instType = firstSub.mapsToType;
    const p = INSTITUTION_ONBOARDING_PROFILES[regDraft.instType];
    if (p) {
      regDraft.instGroups = p.groups.slice(0, 3);
      regDraft.instCategories = p.categories.slice(0, 4);
      regDraft.instBoard = p.boards[0];
      regDraft.instLogoEmoji = firstSub.icon || p.icon;
      regDraft.customLevels = [];
      regDraft.customSubjects = [];
      regDraft.instLevels = getAvailableLevelsForDraft().slice(0, 6);
      regDraft.instSubjects = getAvailableSubjectsForDraft().slice(0, 8);
    }
  }
  regDraft.instSubStep = 2;
  if (typeof saveMultiPageNavState === 'function') {
    saveMultiPageNavState({ regInstType: regDraft.instType, regDraft });
  }
  refreshInstitutionSetupOrAuth();
}

function handleRegInstImageUpload(e) {
  const file = e?.target?.files?.[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    notify('অনুগ্রহ করে একটি বৈধ ছবি ফাইল নির্বাচন করুন (PNG, JPG, WebP, SVG)।');
    return;
  }
  const reader = new FileReader();
  reader.onload = function (ev) {
    regDraft.instLogoUrl = String(ev.target?.result || '');
    if (typeof saveMultiPageNavState === 'function') {
      saveMultiPageNavState({ regInstType: regDraft.instType, regDraft });
    }
    refreshInstitutionSetupOrAuth();
    notify('প্রতিষ্ঠানের ছবি সফলভাবে আপলোড হয়েছে!');
  };
  reader.readAsDataURL(file);
}

function selectRegSubCategory(mainCatId, subId) {
  const tab = getHierarchyTabById(mainCatId);
  if (!tab) return;
  const sub = tab.subCategories.find(s => s.id === subId) || tab.subCategories[0];
  const prevType = regDraft.instType;
  regDraft.instMainCategory = tab.id;
  regDraft.instSubType = sub.id;
  regDraft.instType = sub.mapsToType;
  const p = INSTITUTION_ONBOARDING_PROFILES[regDraft.instType];
  if (p && prevType !== regDraft.instType) {
    regDraft.instGroups = p.groups.slice(0, 3);
    regDraft.instCategories = p.categories.slice(0, 4);
    regDraft.instBoard = p.boards[0];
    regDraft.instLogoEmoji = sub.icon || p.icon;
    regDraft.customLevels = [];
    regDraft.customSubjects = [];
    regDraft.instLevels = getAvailableLevelsForDraft().slice(0, 6);
    regDraft.instSubjects = getAvailableSubjectsForDraft().slice(0, 8);
  } else if (sub.icon) {
    regDraft.instLogoEmoji = sub.icon;
  }
  regDraft.instSubStep = 2;
  regWizardStep = 3;
  if (typeof saveMultiPageNavState === 'function') {
    saveMultiPageNavState({ regWizardStep: 3, regInstType: regDraft.instType, regDraft });
  }
  refreshInstitutionSetupOrAuth();
}

function setRegInstSubStep(stepNum) {
  regDraft.instSubStep = stepNum;
  if (typeof saveMultiPageNavState === 'function') {
    saveMultiPageNavState({ regInstType: regDraft.instType, regDraft });
  }
  refreshInstitutionSetupOrAuth();
}

function renderHierarchicalInstStep2Form(instProfile, backActionJs) {
  const subStep = [1, 2, 3].includes(regDraft.instSubStep) ? regDraft.instSubStep : 1;
  const activeTab = getHierarchyTabById(regDraft.instMainCategory);
  const activeSub = activeTab.subCategories.find(s => s.id === regDraft.instSubType) || activeTab.subCategories[0];

  if (subStep === 1) {
    return `
      <div class="instProgStage">
        <div class="instProgHead">
          <h3>আপনার প্রতিষ্ঠানের ধরন নির্বাচন করুন</h3>
          <p>পরবর্তী ধাপে যেতে যেকোনো একটি ক্যাটাগরি বেছে নিন।</p>
        </div>

        <div class="instHeroTypeGrid">
          ${INSTITUTION_HIERARCHY_TABS.map(tab => `
            <button type="button" class="instHeroTypeCard" onclick="selectRegMainCategory('${esc(tab.id)}')">
              <div class="instHeroTypeIcon">${regInstIcon(tab.id, 24)}</div>
              <div class="instHeroTypeContent">
                <strong>${esc(tab.label)}</strong>
                <span>${esc(tab.tagline)}</span>
              </div>
              <span class="instHeroTypeArrow">→</span>
            </button>
          `).join('')}
        </div>

        <div class="instProgFooter">
          <button type="button" class="regBackBtn" onclick="${backActionJs}">← পিছনে</button>
          <button type="button" class="regSkipLinkBtn" onclick="regDraft.skipInstitution=true;completePersonalAccountRegistration(event)">এখনই এড়িয়ে যান (শুধু ব্যক্তিগত অ্যাকাউন্ট)</button>
        </div>
      </div>
    `;
  }

  if (subStep === 2) {
    return `
      <div class="instProgStage">
        <div class="instProgBreadcrumb">
          <button type="button" class="instCrumbBtn" onclick="setRegInstSubStep(1)">← সব ধরন</button>
          <span class="instCrumbSep">/</span>
          <span class="instCrumbCurrent obInlineRow">${regInstIcon(activeTab.id, 14)}<span>${esc(activeTab.label)}</span></span>
        </div>

        <div class="instProgHead">
          <h3>${esc(activeTab.subSectionTitle)}</h3>
          <p>${isEn() ? `Select the exact sub-type under <b>${esc(localizeTextToEnglish(activeTab.label))}</b>.` : `<b>${esc(activeTab.label)}</b>-এর অধীনে সঠিক উপ-ধরনটি নির্বাচন করুন।`}</p>
        </div>

        <div class="instSubSelectGrid">
          ${activeTab.subCategories.map(sub => {
      const isChosen = activeSub.id === sub.id;
      return `
              <button type="button" class="instSubSelectCard ${isChosen ? 'selected' : ''}"
                onclick="selectRegSubCategory('${esc(activeTab.id)}', '${esc(sub.id).replace(/'/g, "\\'")}')">
                <div class="instSubSelectIcon">${regInstIcon(sub.mapsToType || activeTab.id, 20)}</div>
                <div class="instSubSelectBody">
                  <div class="instSubSelectTitleRow">
                    <strong>${esc(sub.label)}</strong>
                    ${sub.badge ? `<span class="instSubBadge ${sub.badge === 'মাদ্রাসা' ? 'madrasah' : ''}">${esc(sub.badge)}</span>` : ''}
                  </div>
                  <span>${esc(sub.desc)}</span>
                </div>
                <span class="instSubSelectArrow">→</span>
              </button>
            `;
    }).join('')}
        </div>

        <div class="instProgFooter">
          <button type="button" class="regBackBtn" onclick="setRegInstSubStep(1)">← পিছনে</button>
          <button type="button" class="regSkipLinkBtn" onclick="regDraft.skipInstitution=true;completePersonalAccountRegistration(event)">এখনই এড়িয়ে যান</button>
        </div>
      </div>
    `;
  }

  // Sub-step 3: Focused Streams & Campus Features + Proceed to About Institution
  return `
    <form onsubmit="submitRegStep2Type(event)" class="instProgStage">
      <div class="instProgBreadcrumb">
        <button type="button" class="instCrumbBtn obInlineRow" onclick="setRegInstSubStep(1)">${regInstIcon(activeTab.id, 14)}<span>${esc(activeTab.label)}</span></button>
        <span class="instCrumbSep">/</span>
        <button type="button" class="instCrumbBtn active obInlineRow" onclick="setRegInstSubStep(2)">${regInstIcon(activeSub.mapsToType || activeTab.id, 14)}<span>${esc(activeSub.label)}</span></button>
      </div>

      <div class="instProgHead">
        <h3>Customize ${esc(activeSub.label)}</h3>
        <p>Select applicable streams and campus features.</p>
      </div>

      <div class="instRefineCard">
        <div class="instChipGroup">
          <div class="instChipGroupHead">
            <label>${esc(instProfile.groupLabel)} *</label>
            <small>${regDraft.instGroups.length} selected</small>
          </div>
          <div class="instChipGrid">
            ${instProfile.groups.map((g, idx) => {
    const checked = regDraft.instGroups.includes(g);
    return `
                <button type="button" class="instSelectChip ${checked ? 'active' : ''}"
                  onclick="toggleRegMultiItem('instGroups', ${idx}, 'groups')">
                  <span class="chipMark">${checked ? '✓' : '+'}</span>
                  <span>${esc(g)}</span>
                </button>
              `;
  }).join('')}
          </div>
        </div>

        <div class="instChipDivider"></div>

        <div class="instChipGroup">
          <div class="instChipGroupHead">
            <label>Campus Features, Medium &amp; Shift</label>
            <small>${regDraft.instCategories.length} selected</small>
          </div>
          <div class="instChipGrid">
            ${instProfile.categories.map((cat, idx) => {
    const checked = regDraft.instCategories.includes(cat);
    return `
                <button type="button" class="instSelectChip soft ${checked ? 'active' : ''}"
                  onclick="toggleRegMultiItem('instCategories', ${idx}, 'categories')">
                  <span class="chipMark">${checked ? '✓' : '+'}</span>
                  <span>${esc(cat)}</span>
                </button>
              `;
  }).join('')}
          </div>
        </div>
      </div>

      <div class="regActionRow">
        <button type="button" class="regBackBtn" onclick="setRegInstSubStep(2)">← Back</button>
        <button type="submit" class="authPillSubmit" style="flex:1;height:46px">Next: About Institution →</button>
      </div>
    </form>
  `;
}

function getAvailableLevelsForDraft() {
  const p = INSTITUTION_ONBOARDING_PROFILES[regDraft.instType] || INSTITUTION_ONBOARDING_PROFILES['School'];
  const set = new Set(p.levelsByGroup['Common'] || []);
  (regDraft.instGroups || []).forEach(g => {
    (p.levelsByGroup[g] || []).forEach(x => set.add(x));
  });
  (regDraft.customLevels || []).forEach(x => set.add(x));
  return [...set];
}

function getAvailableSubjectsForDraft() {
  const p = INSTITUTION_ONBOARDING_PROFILES[regDraft.instType] || INSTITUTION_ONBOARDING_PROFILES['School'];
  const set = new Set(p.subjectsByGroup['Common'] || []);
  (regDraft.instGroups || []).forEach(g => {
    (p.subjectsByGroup[g] || []).forEach(x => set.add(x));
  });
  (regDraft.customSubjects || []).forEach(x => set.add(x));
  return [...set];
}

function refreshInstitutionSetupOrAuth() {
  if (typeof renderInstitutionSetupPage === 'function' && (page === 'inst-setup' || $('instSetupContainer'))) {
    renderInstitutionSetupPage();
  }
  if ($('authPage') && page === 'auth') {
    renderAuth();
  }
}

function submitRegStep1Account(e) {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target).entries());
  Object.assign(regDraft, d);

  if (d.password && d.confirmPassword && d.password !== d.confirmPassword) {
    const errEl = $('eduRegError');
    if (errEl) {
      errEl.textContent = 'পাসওয়ার্ড দুটি মেলেনি। অনুগ্রহ করে একই পাসওয়ার্ড পুনরায় লিখুন।';
      errEl.style.display = 'block';
    } else {
      notify('পাসওয়ার্ড দুটি মেলেনি।');
    }
    return;
  }

  const rawId = (d.identifier || d.email || d.phone || '').trim();
  if (rawId) {
    if (rawId.includes('@')) {
      regDraft.email = rawId;
      if (!regDraft.phone) regDraft.phone = '01711000000';
    } else {
      regDraft.phone = rawId;
      const slug = (regDraft.name || 'user').toLowerCase().replace(/[^a-z0-9]+/g, '.') || 'user';
      if (!regDraft.email) regDraft.email = `${slug}@education.bd`;
    }
  }

  regDraft.accountStepDone = true;
  regDraft.skipInstitution = false;
  if (regDraft.name) regDraft.ownerFullName = regDraft.name;
  if (regDraft.phone) regDraft.ownerPhone = regDraft.phone;
  if (regDraft.email) regDraft.ownerEmail = regDraft.email;
  if (!regDraft.preselectedInstFlow) {
    regDraft.onboardingPath = '';
    regDraft.instTypePicked = false;
  }
  regDraft.preselectedInstFlow = false;
  regDraft.instActiveTab = 1;
  regWizardStep = 2;
  if (typeof saveOnboardingDraft === 'function') saveOnboardingDraft();
  if (typeof saveMultiPageNavState === 'function') {
    saveMultiPageNavState({ regWizardStep: 2, regDraft });
  }
  changePage('inst-setup');
}

function selectRegInstitutionType(typeName) {
  const p = INSTITUTION_ONBOARDING_PROFILES[typeName];
  if (!p) return;
  regDraft.instType = typeName;
  regDraft.instMainCategory = getMainCategoryForInstType(typeName);
  const tab = getHierarchyTabById(regDraft.instMainCategory);
  const matchedSub = tab.subCategories.find(s => s.mapsToType === typeName) || tab.subCategories[0];
  regDraft.instSubType = matchedSub ? matchedSub.id : p.subTypes[0];
  regDraft.instGroups = p.groups.slice(0, 3);
  regDraft.instCategories = p.categories.slice(0, 4);
  regDraft.instBoard = p.boards[0];
  regDraft.instLogoEmoji = matchedSub?.icon || p.icon;
  regDraft.customLevels = [];
  regDraft.customSubjects = [];
  regDraft.instLevels = getAvailableLevelsForDraft().slice(0, 6);
  regDraft.instSubjects = getAvailableSubjectsForDraft().slice(0, 8);
  refreshInstitutionSetupOrAuth();
}

function selectRegInstSubType(subTypeOrIdx) {
  const p = INSTITUTION_ONBOARDING_PROFILES[regDraft.instType];
  if (typeof subTypeOrIdx === 'number' && p?.subTypes?.[subTypeOrIdx]) {
    regDraft.instSubType = p.subTypes[subTypeOrIdx];
  } else {
    regDraft.instSubType = String(subTypeOrIdx || '');
  }
  refreshInstitutionSetupOrAuth();
}

function toggleRegStep2Dropdown(which) {
  regDraft.openStep2Dropdown = regDraft.openStep2Dropdown === which ? '' : which;
  refreshInstitutionSetupOrAuth();
}

function toggleRegStep4Dropdown(which) {
  regDraft.openStep4Dropdown = regDraft.openStep4Dropdown === which ? '' : which;
  refreshInstitutionSetupOrAuth();
}

function toggleRegMultiItem(draftKey, itemIdx, profileArrayKey, syncLevelsAndSubjects = false) {
  const p = INSTITUTION_ONBOARDING_PROFILES[regDraft.instType];
  if (!p) return;
  const item = p[profileArrayKey]?.[itemIdx];
  if (!item) return;
  if (!Array.isArray(regDraft[draftKey])) regDraft[draftKey] = [];
  const pos = regDraft[draftKey].indexOf(item);
  if (pos >= 0) {
    if (regDraft[draftKey].length > 1) regDraft[draftKey].splice(pos, 1);
  } else {
    regDraft[draftKey].push(item);
  }
  if (syncLevelsAndSubjects || draftKey === 'instGroups') {
    regDraft.instLevels = getAvailableLevelsForDraft();
    regDraft.instSubjects = getAvailableSubjectsForDraft();
  }
  refreshInstitutionSetupOrAuth();
}

function toggleRegDynamicValue(draftKey, itemIdx, mode) {
  const list = mode === 'levels' ? getAvailableLevelsForDraft() : getAvailableSubjectsForDraft();
  const val = list[itemIdx];
  if (!val) return;
  if (!Array.isArray(regDraft[draftKey])) regDraft[draftKey] = [];
  const pos = regDraft[draftKey].indexOf(val);
  if (pos >= 0) {
    regDraft[draftKey].splice(pos, 1);
  } else {
    regDraft[draftKey].push(val);
  }
  refreshInstitutionSetupOrAuth();
}

function getAvailableGroupsForDraft() {
  const p = INSTITUTION_ONBOARDING_PROFILES[regDraft.instType] || INSTITUTION_ONBOARDING_PROFILES['School'];
  const set = new Set(p.groups || []);
  (regDraft.customGroups || []).forEach(x => set.add(x));
  return [...set];
}

function toggleRegGroupValue(itemIdx) {
  const list = getAvailableGroupsForDraft();
  const val = list[itemIdx];
  if (!val) return;
  if (!Array.isArray(regDraft.instGroups)) regDraft.instGroups = [];
  const pos = regDraft.instGroups.indexOf(val);
  if (pos >= 0) {
    if (regDraft.instGroups.length > 1) regDraft.instGroups.splice(pos, 1);
  } else {
    regDraft.instGroups.push(val);
  }
  regDraft.instLevels = getAvailableLevelsForDraft();
  regDraft.instSubjects = getAvailableSubjectsForDraft();
  refreshInstitutionSetupOrAuth();
}

function addCustomRegGroup() {
  const inp = $('customRegGroupInput');
  const val = (inp?.value || '').trim();
  if (!val) {
    notify('প্রথমে নতুন অনুষদ, বিভাগ বা শাখার নাম লিখুন');
    return;
  }
  if (!Array.isArray(regDraft.customGroups)) regDraft.customGroups = [];
  if (!Array.isArray(regDraft.instGroups)) regDraft.instGroups = [];
  if (!regDraft.customGroups.includes(val)) regDraft.customGroups.push(val);
  if (!regDraft.instGroups.includes(val)) regDraft.instGroups.push(val);
  if (typeof saveMultiPageNavState === 'function') {
    saveMultiPageNavState({ regInstType: regDraft.instType, regDraft });
  }
  notify(`"${val}" সফলভাবে যুক্ত করা হয়েছে`);
  refreshInstitutionSetupOrAuth();
}

function toggleRegArrayOption(draftKey, value) {
  if (!Array.isArray(regDraft[draftKey])) regDraft[draftKey] = [];
  const idx = regDraft[draftKey].indexOf(value);
  if (idx >= 0) {
    if (regDraft[draftKey].length > 1) regDraft[draftKey].splice(idx, 1);
  } else {
    regDraft[draftKey].push(value);
  }
  refreshInstitutionSetupOrAuth();
}

function addCustomRegLevelOrSubject(kind) {
  const inp = $('customRegItemInput');
  const val = (inp?.value || '').trim();
  if (!val) {
    notify('Type a custom department, class, or subject name first');
    return;
  }
  if (kind === 'level') {
    if (!regDraft.customLevels.includes(val)) regDraft.customLevels.push(val);
    if (!regDraft.instLevels.includes(val)) regDraft.instLevels.push(val);
    notify(`Added "${val}" to ${regDraft.instType} setup`);
  } else {
    if (!regDraft.customSubjects.includes(val)) regDraft.customSubjects.push(val);
    if (!regDraft.instSubjects.includes(val)) regDraft.instSubjects.push(val);
    notify(`Added subject "${val}"`);
  }
  refreshInstitutionSetupOrAuth();
}

function submitRegStep2Type(e) {
  e.preventDefault();
  regWizardStep = 3;
  if (typeof saveMultiPageNavState === 'function') saveMultiPageNavState({ regWizardStep: 3, regDraft });
  refreshInstitutionSetupOrAuth();
}

function selectRegInstLogoEmoji(em) {
  regDraft.instLogoEmoji = em;
  regDraft.instLogoUrl = '';
  refreshInstitutionSetupOrAuth();
}

function simulateRegInstLogoUpload() {
  const iconPaths = REG_FLOW_ICON_PATHS[getRegInstIconName(regDraft.instType)] || REG_FLOW_ICON_PATHS['landmark'];
  const svgCrest = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#064d42"/>
          <stop offset="100%" stop-color="#087b5b"/>
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="24" fill="url(#lg)"/>
      <circle cx="60" cy="60" r="42" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-dasharray="5 3" opacity="0.85"/>
      <g transform="translate(36,36) scale(2)" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${iconPaths}</g>
    </svg>`
  );
  regDraft.instLogoUrl = svgCrest;
  refreshInstitutionSetupOrAuth();
  notify('Official institution logo crest attached!');
}

function renderRegCertUploadField(instProfile) {
  const hasFile = Boolean(regDraft.instCertName);
  const hasErr = Boolean(regDraft.instCertError);
  return `
    <div class="regFieldGroup">
      <div class="regFieldLabelRow">
        <label>অনুমোদন সনদপত্র (EIIN / UGC / বোর্ড) <span style="font-weight:500;color:#6b8278">(ঐচ্ছিক)</span></label>
      </div>
      <label class="regCertUploadBox ${hasFile ? 'hasFile' : ''} ${hasErr ? 'hasError' : ''}" title="${hasFile ? esc(regDraft.instCertName) : 'অফিসিয়াল অনুমোদন সনদপত্র আপলোড করুন (PDF, JPG, PNG)'}">
        <input type="file" name="instCertFile" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" onchange="handleRegCertUpload(this)">
        <span class="regCertIcon">${hasFile ? regIcon('check', 15) : regIcon('file-text', 15)}</span>
        <span class="regCertUploadContent">
          ${hasFile
      ? `<span class="regCertFileName">${esc(regDraft.instCertName)}</span><span class="regCertFileMeta">${esc(regDraft.instCertSize || 'আপলোড সম্পন্ন')} · যাচাইয়ের জন্য প্রস্তুত</span>`
      : `<span class="regCertPlaceholder">সনদপত্র আপলোড করুন</span><span class="regCertFileMeta">PDF, JPG বা PNG (সর্বোচ্চ ৫MB)</span>`}
        </span>
        ${hasFile
      ? `<button type="button" class="regCertClearBtn" onclick="event.preventDefault();event.stopPropagation();clearRegCertUpload(this)" aria-label="সনদপত্র মুছুন" title="ফাইল মুছুন">×</button>`
      : `<span class="regCertBrowseTag">ব্রাউজ</span>`}
      </label>
      ${hasErr ? `<div class="regCertErrorText">${esc(regDraft.instCertError)}</div>` : ''}
    </div>
  `;
}

function syncRegStep3FormToDraft(el) {
  const form = el?.closest ? el.closest('form') : null;
  if (!form) return;
  const fd = new FormData(form);
  for (const [k, v] of fd.entries()) {
    if (k !== 'instCertFile' && typeof v === 'string') {
      regDraft[k] = v;
    }
  }
}

function formatRegFileSize(bytes) {
  if (!bytes || bytes < 1024) return `${bytes || 0} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function handleRegCertUpload(input) {
  syncRegStep3FormToDraft(input);
  const file = input?.files?.[0];
  if (!file) return;
  const allowedExts = /\.(pdf|jpe?g|png)$/i;
  const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png'];
  if (!allowedTypes.includes(file.type) && !allowedExts.test(file.name)) {
    regDraft.instCertError = 'Please upload a PDF, JPG, or PNG certificate file.';
    input.value = '';
    refreshInstitutionSetupOrAuth();
    notify('Unsupported file type. Upload PDF, JPG, or PNG.');
    return;
  }
  if (file.size > 5 * 1024 * 1024) {
    regDraft.instCertError = 'File exceeds 5MB limit. Please choose a smaller file.';
    input.value = '';
    refreshInstitutionSetupOrAuth();
    notify('Certificate file must be 5MB or smaller.');
    return;
  }
  regDraft.instCertName = file.name;
  regDraft.instCertSize = formatRegFileSize(file.size);
  regDraft.instCertType = file.type || (file.name.split('.').pop() || '').toUpperCase();
  regDraft.instCertUploadedAt = new Date().toISOString();
  regDraft.instCertError = '';
  if (typeof saveMultiPageNavState === 'function') saveMultiPageNavState({ regWizardStep, regDraft });
  refreshInstitutionSetupOrAuth();
  notify(`Certificate "${file.name}" uploaded for validation.`);
}

function clearRegCertUpload(btn) {
  syncRegStep3FormToDraft(btn);
  regDraft.instCertName = '';
  regDraft.instCertSize = '';
  regDraft.instCertType = '';
  regDraft.instCertUploadedAt = '';
  regDraft.instCertError = '';
  if (typeof saveMultiPageNavState === 'function') saveMultiPageNavState({ regWizardStep, regDraft });
  refreshInstitutionSetupOrAuth();
}

function submitRegStep3About(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const d = {};
  for (const [k, v] of fd.entries()) {
    if (k !== 'instCertFile' && typeof v === 'string') d[k] = v;
  }
  Object.assign(regDraft, d);
  regDraft.instCertError = '';
  regWizardStep = 4;
  if (typeof saveMultiPageNavState === 'function') saveMultiPageNavState({ regWizardStep: 4, regDraft });
  refreshInstitutionSetupOrAuth();
}

function buildSubmittedAcademicStructure(instType) {
  const cfg = getOnboardingConfig(instType);

  if (instType === 'University') {
    const faculties = (regDraft.uniSelectedFaculties || []).map(facName => {
      const deptEntries = Object.values(regDraft.uniDepartmentConfigs || {})
        .filter(d => d && d.faculty === facName)
        .map(d => ({
          name: d.department,
          degrees: Object.entries(d.degrees || {})
            .filter(([, meta]) => meta && meta.enabled)
            .map(([degName, meta]) => ({
              degree: degName,
              system: meta.system || 'Semester-wise',
              count: String(meta.count || '').trim(),
              subCategories: Array.isArray(meta.subCategories) ? meta.subCategories.map(sc => ({
                name: sc.name,
                system: sc.system || meta.system || 'Semester-wise',
                count: String(sc.count || '').trim(),
                credits: String(sc.credits || '').trim()
              })) : []
            }))
        }));
      return { name: facName, departments: deptEntries };
    });
    const levels = faculties.flatMap(f => f.departments.map(d => d.name));
    return {
      kind: 'university',
      faculties,
      groups: faculties.map(f => f.name),
      levels
    };
  }

  if (instType === 'School' || instType === 'Kindergarten' || instType === 'Madrasah') {
    const classList = cfg.classList || [];
    const fromIdx = Math.max(0, classList.indexOf(regDraft.classRangeFrom));
    const toIdx = Math.max(fromIdx, classList.indexOf(regDraft.classRangeTo));
    const levels = classList.slice(fromIdx, toIdx + 1);
    return {
      kind: 'school_kg',
      classRangeFrom: regDraft.classRangeFrom || cfg.defaultRangeFrom,
      classRangeTo: regDraft.classRangeTo || cfg.defaultRangeTo,
      sessionStartMonth: regDraft.schoolSessionStartMonth || 'জানুয়ারি',
      sessionYear: regDraft.schoolSessionYear || '2026',
      admissionWindow: regDraft.schoolAdmissionWindow || '',
      curriculums: Array.isArray(regDraft.schoolCurriculums) ? [...regDraft.schoolCurriculums] : [],
      groups: Array.isArray(regDraft.schoolGroups) ? [...regDraft.schoolGroups] : [],
      levels
    };
  }

  if (instType === 'Coaching') {
    const groups = (regDraft.coachingSelectedGroups || []).map(grpName => {
      const items = Object.values(regDraft.coachingProgramConfigs || {})
        .filter(x => x && x.group === grpName)
        .map(x => ({
          name: x.program,
          modes: Array.isArray(x.modes) && x.modes.length ? [...x.modes] : ['Offline'],
          duration: String(x.duration || '').trim()
        }));
      return { name: grpName, items };
    });
    const levels = groups.flatMap(g => g.items.map(it => it.name));
    return {
      kind: 'coaching',
      groups,
      groupNames: groups.map(g => g.name),
      highlights: Array.isArray(regDraft.coachingHighlights) ? [...regDraft.coachingHighlights] : [],
      levels
    };
  }

  if (instType === 'College') {
    const groups = (regDraft.collegeSelectedGroups || []).map(grpName => {
      const items = Object.values(regDraft.collegeSubgroupConfigs || {})
        .filter(x => x && x.group === grpName)
        .map(x => ({
          name: x.subgroup,
          system: x.system || 'Year-wise',
          count: String(x.count || '').trim()
        }));
      return { name: grpName, items };
    });
    const levels = groups.flatMap(g => g.items.map(it => it.name));
    return {
      kind: 'college',
      groups,
      groupNames: groups.map(g => g.name),
      levels
    };
  }

  if (instType === 'Training Center') {
    const groups = (regDraft.trainingSelectedGroups || []).map(grpName => {
      const items = Object.values(regDraft.trainingCourseConfigs || {})
        .filter(x => x && x.group === grpName)
        .map(x => ({
          name: x.course,
          system: x.system || 'Semester-wise',
          count: String(x.count || '').trim()
        }));
      return { name: grpName, items };
    });
    const levels = groups.flatMap(g => g.items.map(it => it.name));
    return {
      kind: 'training',
      groups,
      groupNames: groups.map(g => g.name),
      levels
    };
  }

  // Polytechnic
  const groups = (regDraft.polySelectedGroups || []).map(grpName => {
    const items = Object.values(regDraft.polyTechConfigs || {})
      .filter(x => x && x.group === grpName)
      .map(x => ({
        name: x.technology,
        programLevel: x.programLevel || '4-Year Diploma-in-Engineering',
        system: x.system || 'Semester-wise',
        count: String(x.count || '').trim()
      }));
    return { name: grpName, items };
  });
  const levels = groups.flatMap(g => g.items.map(it => it.name));
  return {
    kind: 'polytechnic',
    groups,
    groupNames: groups.map(g => g.name),
    levels
  };
}

function completePersonalAccountRegistration(e) {
  if (e && e.preventDefault) e.preventDefault();
  ensureRegOnboardingState();
  ensureStep2Data();

  const path = regDraft.onboardingPath || (regDraft.skipInstitution ? 'student' : 'institution');
  const isInstitutionFlow = path === 'institution' && !regDraft.skipInstitution;

  let createdInstitutionId = '';
  let newInstObj = null;

  if (isInstitutionFlow) {
    const instName = (regDraft.createInstName || '').trim();
    if (!instName) {
      regDraft.instActiveTab = 1;
      saveOnboardingDraft();
      renderInstitutionSetupPage();
      notify('ধাপ ১ (মৌলিক তথ্য)-এ প্রতিষ্ঠানের নাম লেখা বাধ্যতামূলক।');
      return;
    }

    const ownerName = (regDraft.ownerFullName || '').trim();
    const ownerPhone = (regDraft.ownerPhone || '').trim();
    const ownerEmail = (regDraft.ownerEmail || '').trim();
    const ownerNid = (regDraft.ownerNidNumber || '').trim();

    if (!ownerName) {
      notify('জমা দেওয়ার আগে মালিকের পূর্ণ নাম লিখুন।');
      return;
    }
    if (!ownerPhone && !ownerEmail) {
      notify('মালিকের কমপক্ষে মোবাইল নম্বর অথবা ইমেইল ঠিকানা দিন।');
      return;
    }
    if (!ownerNid) {
      notify('জমা দেওয়ার আগে মালিকের জাতীয় পরিচয়পত্র (NID) নম্বর লিখুন।');
      return;
    }
    if (!regDraft.declarationAccepted) {
      notify('নিবন্ধন জমা দিতে তথ্যের সত্যতা ঘোষণা চেকবক্সে টিক দিন।');
      return;
    }

    const instId = uid('INST');
    createdInstitutionId = instId;
    const instType = normalizeOnboardingBlockType(regDraft.instType);
    const cfg = getOnboardingConfig(instType);
    const govType = regDraft.instGovernanceType || cfg.institutionTypes[0];
    const founders = (regDraft.instFounders || []).map(f => String(f || '').trim()).filter(Boolean);
    const academicStructure = buildSubmittedAcademicStructure(instType);
    const facilities = Array.isArray(regDraft.instFacilities) ? [...regDraft.instFacilities] : [];
    const certifications = (regDraft.instCertifications || [])
      .map(c => ({
        id: c.id || uid('CRT'),
        type: c.type || 'Custom',
        name: c.type === 'Custom' ? ((c.customName || '').trim() || 'Custom Certificate') : (c.type || 'Certificate'),
        number: String(c.number || '').trim(),
        fileName: c.fileName || '',
        fileSize: c.fileSize || '',
        fileType: c.fileType || '',
        uploadedAt: c.uploadedAt || '',
        status: 'Pending Review'
      }))
      .filter(c => c.number || c.fileName || (c.type === 'Custom' && c.name !== 'Custom Certificate'));

    const primaryCert = certifications[0] || null;
    const fullAddr = [regDraft.address, regDraft.district, regDraft.division].filter(Boolean).join(', ') || 'Bangladesh';
    const shortTitle = (regDraft.instShortTitle || '').trim();
    const sessionLabel = (instType === 'School' || instType === 'Kindergarten' || instType === 'Madrasah')
      ? `${regDraft.schoolSessionStartMonth || 'জানুয়ারি'} ${regDraft.schoolSessionYear || '2026'}`
      : 'অনুমোদনের পর নির্ধারিত';

    // Keep advanced details (admission schedules, detailed fees) out of initial onboarding
    const summaryPrograms = (academicStructure.levels || []).slice(0, 6).map(lvl => ({
      name: lvl,
      seats: 'Post-Approval',
      fee: 'Managed in Admin Dashboard',
      deadline: 'Post-Approval',
      eligibility: `${govType} ${instType}`
    }));

    newInstObj = {
      id: instId,
      name: instName,
      type: instType,
      subType: regDraft.instSubCategoryLabel || govType,
      institutionCategory: govType,
      institutionSubCategory: regDraft.instSubCategoryLabel || '',
      tagline: shortTitle || `${govType} ${instType}`,
      established: regDraft.instEstYear ? Number(regDraft.instEstYear) : '',
      founders,
      academicStructure,
      academicGroups: academicStructure.groups || academicStructure.groupNames || [],
      academicLevels: academicStructure.levels || [],
      facilities,
      certifications,
      validationCertificate: primaryCert ? {
        name: primaryCert.fileName || primaryCert.name,
        size: primaryCert.fileSize || '',
        type: primaryCert.fileType || '',
        number: primaryCert.number || '',
        status: 'Pending Admin Review',
        uploadedAt: primaryCert.uploadedAt || new Date().toISOString()
      } : null,
      owner: {
        fullName: ownerName,
        designation: (regDraft.ownerDesignation || 'Founder / Owner').trim(),
        phone: ownerPhone,
        email: ownerEmail,
        nidNumber: ownerNid,
        nidDocument: regDraft.ownerNidDocName ? {
          name: regDraft.ownerNidDocName,
          size: regDraft.ownerNidDocSize || '',
          type: regDraft.ownerNidDocType || '',
          uploadedAt: regDraft.ownerNidDocUploadedAt || new Date().toISOString()
        } : null
      },
      // Strict verification logic: default every newly submitted institution to Unverified
      verified: false,
      verificationStatus: 'Unverified',
      approvalStatus: 'Pending / Unverified',
      submittedAt: new Date().toISOString(),
      logoEmoji: regDraft.instLogoEmoji || cfg.icon || iconFor[instType] || '🏛️',
      logoUrl: regDraft.instLogoUrl || '',
      location: regDraft.district || regDraft.division || 'Dhaka',
      address: fullAddr,
      eiin: primaryCert?.number || '',
      board: instType === 'University' ? 'Pending UGC / Admin Verification' : (instType === 'Polytechnic' ? 'Pending BTEB / Admin Verification' : 'Pending Board / Admin Verification'),
      session: sessionLabel,
      admissionStatus: 'Pending Approval',
      phone: (regDraft.instContactPhone || '').trim() || ownerPhone || '',
      altPhone: (regDraft.instContactAltPhone || '').trim() || '',
      email: (regDraft.instContactEmail || '').trim() || ownerEmail || '',
      website: (regDraft.instWebsite || '').trim() || '',
      contact: {
        phone: (regDraft.instContactPhone || '').trim() || ownerPhone || '',
        altPhone: (regDraft.instContactAltPhone || '').trim() || '',
        email: (regDraft.instContactEmail || '').trim() || ownerEmail || '',
        website: (regDraft.instWebsite || '').trim() || '',
        division: regDraft.division || 'Dhaka',
        district: regDraft.district || '',
        address: fullAddr
      },
      rating: 0,
      studentsCount: 0,
      teachersCount: 0,
      principalName: ownerName,
      principalRole: (regDraft.ownerDesignation || 'Founder / Owner').trim(),
      principalPhone: ownerPhone,
      about: shortTitle
        ? `${instName} — ${shortTitle}. Registered as a ${govType} ${instType}${regDraft.instEstYear ? ` (Est. ${regDraft.instEstYear})` : ''}. Currently pending document verification by Education.bd Admin.`
        : `${instName} is a ${govType} ${instType}${regDraft.instEstYear ? ` established in ${regDraft.instEstYear}` : ''}. Currently pending document verification by Education.bd Admin.`,
      programs: summaryPrograms,
      teachers: [
        {
          name: ownerName,
          role: (regDraft.ownerDesignation || 'Founder / Owner').trim(),
          dept: 'Administration',
          qualification: 'Institution Owner',
          exp: '—',
          bio: `Registered owner of ${instName}.`
        }
      ],
      reviews: []
    };

    db.institutions.unshift(newInstObj);

    db.institute.name = newInstObj.name;
    db.institute.type = newInstObj.type;
    db.institute.campus = newInstObj.institutionCategory + ' · ' + newInstObj.location;
    db.institute.session = newInstObj.session;
    db.institute.board = newInstObj.board;
    db.institute.eiin = newInstObj.eiin;
    db.institute.phone = newInstObj.phone;
    db.institute.address = newInstObj.address;
  }

  const newMembership = isInstitutionFlow && newInstObj ? {
    id: uid('MEM'),
    institutionId: createdInstitutionId,
    institutionName: newInstObj.name,
    institutionType: newInstObj.type,
    role: 'Institution Owner',
    title: `${newInstObj.owner.designation || 'Owner'} (${newInstObj.institutionCategory})`,
    referenceId: 'OWN-' + Math.floor(100 + Math.random() * 900),
    status: 'Pending',
    joinedAt: today()
  } : null;

  const existingAcc = getCurrentAccount();
  let finalUser = existingAcc;

  if (existingAcc && isInstitutionFlow) {
    if (!Array.isArray(existingAcc.memberships)) existingAcc.memberships = [];
    if (newMembership) existingAcc.memberships.unshift(newMembership);
    existingAcc.createdInstitutionId = createdInstitutionId;
    if (!existingAcc.nid && regDraft.ownerNidNumber) existingAcc.nid = regDraft.ownerNidNumber;
    if (!Array.isArray(existingAcc.notifications)) existingAcc.notifications = [];
    existingAcc.notifications.unshift({
      id: uid('NTF'),
      title: `Submitted for Verification — ${newInstObj.name}`,
      body: 'Your institution listing is saved as Pending / Unverified. Admin will review your certification documents & NID.',
      date: today(),
      read: false
    });
    finalUser = existingAcc;
  } else {
    const newUserId = uid('USR');
    const fullUserAddress = [regDraft.address, regDraft.upazila, regDraft.district, regDraft.division].filter(Boolean).join(', ') || 'Dhaka, Bangladesh';
    const resolvedName = (isInstitutionFlow ? regDraft.ownerFullName : regDraft.name) || regDraft.name || 'New User';
    const resolvedPhone = (isInstitutionFlow ? regDraft.ownerPhone : regDraft.phone) || regDraft.phone || '';
    const resolvedEmail = (isInstitutionFlow ? regDraft.ownerEmail : regDraft.email) || regDraft.email || `${resolvedName.toLowerCase().replace(/[^a-z0-9]+/g, '.') || 'owner'}@education.bd`;

    const newUser = {
      id: newUserId,
      name: resolvedName.trim(),
      nameEn: (regDraft.nameEn || '').trim(),
      onboardingPath: path,
      email: resolvedEmail.trim(),
      phone: resolvedPhone.trim(),
      password: regDraft.password || 'demo123',
      dob: regDraft.dob || '',
      gender: regDraft.gender || '',
      bloodGroup: regDraft.bloodGroup || '',
      nid: (isInstitutionFlow ? regDraft.ownerNidNumber : regDraft.nid) || '',
      address: fullUserAddress,
      division: regDraft.division || 'Dhaka',
      district: regDraft.district || '',
      upazila: regDraft.upazila || '',
      emergencyContact: regDraft.emergencyContact || '',
      studentLevel: regDraft.studentLevel || '',
      studentCurrentInst: regDraft.studentCurrentInst || '',
      studentInterests: Array.isArray(regDraft.studentInterests) ? [...regDraft.studentInterests] : [],
      teacherDesignation: regDraft.teacherDesignation || '',
      teacherQualification: regDraft.teacherQualification || '',
      teacherExperience: regDraft.teacherExperience || '',
      teacherSubjects: Array.isArray(regDraft.teacherSubjects) ? [...regDraft.teacherSubjects] : [],
      avatar: regDraft.avatarUrl ? '👤' : (path === 'teacher' ? '👨‍🏫' : (isInstitutionFlow ? (regDraft.instLogoEmoji || '🏛️') : '🎓')),
      avatarUrl: regDraft.avatarUrl || '',
      coverTheme: regDraft.coverTheme || 'emerald',
      coverUrl: regDraft.coverUrl || '',
      verificationStatus: isInstitutionFlow ? 'Pending Review' : 'Verified',
      idDocName: isInstitutionFlow ? (regDraft.ownerNidDocName || 'Pending NID Document') : regDraft.idDocName,
      bio: isInstitutionFlow && newInstObj
        ? `${newInstObj.owner.designation || 'Owner'} — ${newInstObj.name}`
        : (path === 'teacher' ? (regDraft.teacherDesignation || 'Educator') : (regDraft.studentRole || 'Student')),
      createdAt: today(),
      createdInstitutionId,
      settings: { emailNotif: true, smsNotif: true, inAppNotif: true, twoFactor: false },
      activeMembershipId: newMembership?.id || '',
      memberships: newMembership ? [newMembership] : [],
      notifications: [
        {
          id: uid('NTF'),
          title: isInstitutionFlow && newInstObj ? `Submitted for Verification — ${newInstObj.name}` : 'Account Profile Ready',
          body: isInstitutionFlow
            ? 'Your institution listing is saved as Pending / Unverified until admin review of uploaded certification documents.'
            : 'Welcome to Education.bd! Your profile is now active.',
          date: today(),
          read: false
        }
      ]
    };
    db.personalAccounts.unshift(newUser);
    db.currentAccountId = newUser.id;
    session = newUser.email;
    try { sessionStorage.setItem('edubd_session_v6', session); } catch (err) { }
    finalUser = newUser;
  }

  lastRegisteredUser = finalUser;
  regWizardStep = 5;
  if (typeof clearOnboardingDraft === 'function') clearOnboardingDraft(true);
  persist(isInstitutionFlow && newInstObj ? `Submitted institution ${newInstObj.name} (Pending / Unverified)` : `Created account ${finalUser.name} (${path})`);
  authMode = 'register-success';
  renderTopHeaderAuthAndContextBar();
  refreshInstitutionSetupOrAuth();
  notify(isInstitutionFlow ? 'প্রতিষ্ঠানটি অপেক্ষমাণ / অযাচাইকৃত হিসেবে অ্যাডমিন যাচাইয়ের জন্য জমা দেওয়া হয়েছে!' : 'আপনার প্রোফাইল সফলভাবে তৈরি হয়েছে!');
}

function submitPersonalSignIn(e) {
  if (e && e.preventDefault) e.preventDefault();
  ensureStep2Data();
  const form = $('eduAuthForm');
  const identifier = form ? String((form.elements.namedItem('email') || {}).value || '').trim().toLowerCase() : '';
  let found = db.personalAccounts.find(a =>
    a.email.toLowerCase() === identifier ||
    a.phone.replace(/\D/g, '') === identifier.replace(/\D/g, '') ||
    a.name.toLowerCase().includes(identifier)
  );
  if (!found) found = db.personalAccounts[0];
  db.currentAccountId = found.id;
  session = found.email;
  try { sessionStorage.setItem('edubd_session_v6', session); } catch (err) { }
  const activeMem = getActiveMembership(found);
  if (activeMem) syncActiveInstitutionToDemo(activeMem);
  accountTab = 'Overview';
  changePage('account');
  notify(`Welcome back, ${found.name}!`);
  return false;
}

function quickPersonaSignIn(accountId) {
  ensureStep2Data();
  const found = db.personalAccounts.find(a => a.id === accountId) || db.personalAccounts[0];
  db.currentAccountId = found.id;
  session = found.email;
  try { sessionStorage.setItem('edubd_session_v6', session); } catch (err) { }
  const activeMem = getActiveMembership(found);
  if (activeMem) syncActiveInstitutionToDemo(activeMem);
  accountTab = 'Overview';
  changePage('account');
  notify(`Signed in as ${found.name} (${(found.memberships || []).length} institution memberships)`);
}

function submitForgotPasswordSim(e) {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target).entries());
  ensureStep2Data();
  let found = db.personalAccounts.find(a => a.email.toLowerCase() === d.identifier.trim().toLowerCase()) || db.personalAccounts[0];
  found.password = d.newPass;
  db.currentAccountId = found.id;
  session = found.email;
  try { sessionStorage.setItem('edubd_session_v6', session); } catch (err) { }
  persist(`Password reset completed for ${found.email}`);
  accountTab = 'Overview';
  changePage('account');
  notify('Password reset successful — signed in to your account');
}

// ==================== STEP 2: PERSONAL ACCOUNT DASHBOARD & ROLE / INSTITUTION SWITCHING ====================

function renderPersonalAccountDashboard() {
  const root = $('personalAccountContainer');
  if (!root) return;
  const acc = getCurrentAccount();
  if (!acc) {
    openAuth('login');
    return;
  }

  const memberships = acc.memberships || [];
  const approved = memberships.filter(m => m.status === 'Approved');
  const pending = memberships.filter(m => m.status === 'Pending');
  const rejected = memberships.filter(m => m.status === 'Rejected');
  const activeMem = getActiveMembership(acc);
  const unreadCount = (acc.notifications || []).filter(n => !n.read).length;

  const navItems = [
    ['Overview', '📊 অ্যাকাউন্ট ও ভূমিকা সারসংক্ষেপ', ''],
    ['Workspace', '🚀 সক্রিয় ভূমিকা ওয়ার্কস্পেস', activeMem ? bnRole(activeMem.role) : 'কোনোটি নয়'],
    ['Memberships', '🏛️ আমার প্রতিষ্ঠান ও ভূমিকা', toBnDigits(memberships.length)],
    ['Join', '➕ প্রতিষ্ঠানে যুক্ত হোন', ''],
    ['Profile', '🪪 ব্যক্তিগত প্রোফাইল ও পরিচয়', bnStatus(acc.verificationStatus)],
    ['Notifications', '🔔 নোটিফিকেশন', unreadCount ? toBnDigits(unreadCount) : ''],
    ['Settings', '⚙️ অ্যাকাউন্ট সেটিংস', '']
  ];

  let mainContent = '';

  if (accountTab === 'Overview') {
    mainContent = `
      ${activeMem ? `
        <div class="roleWorkspacePreview">
          <div>
            <span class="eyebrow">ACTIVE INSTITUTION &amp; ROLE CONTEXT</span>
            <h2 style="margin:6px 0 4px">${ROLE_ICONS[activeMem.role] || '🏛️'} ${esc(activeMem.role)} at ${esc(activeMem.institutionName)}</h2>
            <p class="muted" style="margin:0">${esc(activeMem.title)} · ID: <b>${esc(activeMem.referenceId)}</b> · Category: <b>${esc(activeMem.institutionType)}</b></p>
            <div class="instTags" style="margin:10px 0 0">
              ${(ROLE_PERMISSIONS[activeMem.role] || []).map(p => `<span class="instTag">✓ ${esc(p)}</span>`).join('')}
            </div>
          </div>
          <div class="btnrow">
            <button class="button" onclick="launchActiveRoleWorkspace()">Launch ${esc(activeMem.role)} Workspace ↗</button>
            <button class="button ghost sm" onclick="openPublicProfile('${activeMem.institutionId}')">Public Profile</button>
          </div>
        </div>
      ` : `
        <div class="roleWorkspacePreview">
          <div>
            <span class="eyebrow">INDEPENDENT PERSONAL ACCOUNT</span>
            <h2 style="margin:6px 0 4px">Welcome, ${esc(acc.name)}</h2>
            <p class="muted" style="margin:0">You haven't activated an institution membership yet. Join an institution or register a new campus below.</p>
          </div>
          <div class="btnrow">
            <button class="button" onclick="accountTab='Join';renderPersonalAccountDashboard()">+ Join an Institution →</button>
            <button class="button ghost" onclick="openCreateInstitutionFlow()">+ Create Institution</button>
          </div>
        </div>
      `}

      <div class="stats-grid">
        ${stat('Approved Memberships', approved.length, 'Active institutions & roles')}
        ${stat('Pending Requests', pending.length, 'Awaiting approval')}
        ${stat('Enrolled Courses', db.courseEnrollments.length, 'Online, Offline & Hybrid')}
        ${stat('Identity Status', acc.verificationStatus, acc.idDocName || 'NID Verified')}
      </div>

      <div class="panel">
        <div class="panel-head">
          <div>
            <h3>Quick Institution &amp; Role Switcher</h3>
            <p class="muted" style="margin:3px 0 0">One personal account can hold different roles across multiple institutions. Click any approved membership to switch immediately.</p>
          </div>
          <button class="button sm" onclick="accountTab='Join';renderPersonalAccountDashboard()">+ Join Another Institution</button>
        </div>
        <div class="membershipGrid">
          ${memberships.map(m => renderMembershipCardHTML(m, activeMem && activeMem.id === m.id)).join('')}
        </div>
      </div>

      <div class="two-col">
        <div class="panel">
          <div class="panel-head">
            <h3>Switch Demo Persona Account</h3>
            <span class="verifiedBadge">Multi-User Test</span>
          </div>
          <p class="muted">Test how different individuals experience Education.bd with their own institution memberships.</p>
          <div class="notice-list">
            ${db.personalAccounts.map(u => `
              <article style="display:flex;justify-content:space-between;align-items:center;gap:10px">
                <div>
                  <b>${esc(u.avatar || '👤')} ${esc(u.name)}</b> ${u.id === acc.id ? '<span class="pill">Current</span>' : ''}
                  <div class="muted">${esc(u.email)} · ${(u.memberships || []).length} memberships</div>
                </div>
                ${u.id !== acc.id ? `<button class="table-button" onclick="quickPersonaSignIn('${u.id}')">Switch User</button>` : ''}
              </article>
            `).join('')}
          </div>
        </div>

        <div class="panel">
          <div class="panel-head">
            <h3>Recent Account Notifications</h3>
            <button class="linkbtn" onclick="accountTab='Notifications';renderPersonalAccountDashboard()">View all →</button>
          </div>
          <div class="notice-list">
            ${(acc.notifications || []).slice(0, 3).map(n => `
              <article>
                <b>${esc(n.title)}</b>
                <p>${esc(n.body)}</p>
                <small class="muted">${esc(n.date)}</small>
              </article>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  } else if (accountTab === 'Workspace') {
    if (!activeMem) {
      mainContent = `<div class="panel"><div class="empty-state"><h3>No Active Institution Role Selected</h3><p class="muted">Join an institution or approve a pending membership first.</p><button class="button sm" onclick="accountTab='Join';renderPersonalAccountDashboard()">+ Join an Institution</button></div></div>`;
    } else {
      const perms = ROLE_PERMISSIONS[activeMem.role] || [];
      mainContent = `
        <div class="panel" style="margin-top:0">
          <div class="panel-head">
            <div>
              <span class="eyebrow">ROLE-BASED WORKSPACE PREVIEW · ${esc(activeMem.institutionType.toUpperCase())}</span>
              <h2 style="margin:6px 0 4px">${ROLE_ICONS[activeMem.role] || '🚀'} ${esc(activeMem.role)} Dashboard — ${esc(activeMem.institutionName)}</h2>
              <p class="muted" style="margin:0">${esc(activeMem.title)} · Reference ID: <b>${esc(activeMem.referenceId)}</b></p>
            </div>
            <div class="btnrow">
              ${(activeMem.role === 'Institution Administrator' || activeMem.role === 'Institution Owner')
          ? `<button class="button" onclick="previewInstitutionInAdminDemo('${activeMem.institutionId}')">Open Full ERP Dashboard ↗</button>`
          : `<button class="button ghost sm" onclick="openPublicProfile('${activeMem.institutionId}')">View Campus Profile</button>`}
            </div>
          </div>

          <p style="font-size:12px;color:#3d5b50;line-height:1.7">
            Your navigation and permissions automatically adapt to your approved <b>${esc(activeMem.role)}</b> role at <b>${esc(activeMem.institutionName)}</b>. Switch to another institution or role from the top bar at any time.
          </p>

          <h4 style="font-size:13px;margin:16px 0 10px">Authorized Modules &amp; Capabilities for ${esc(activeMem.role)}</h4>
          <div class="features" style="grid-template-columns:repeat(2,minmax(0,1fr))">
            ${perms.map(p => `
              <div class="feature" style="min-height:110px" onclick="${(activeMem.role === 'Institution Administrator' || activeMem.role === 'Institution Owner') ? `previewInstitutionInAdminDemo('${activeMem.institutionId}')` : `notify('Dedicated ${activeMem.role} module (${p}) will expand in the next dashboard step')`}">
                <b>${ROLE_ICONS[activeMem.role] || '✦'} ${esc(p)}</b>
                <p>Scoped to ${esc(activeMem.institutionName)} (${esc(activeMem.referenceId)}).</p>
                <a>Open ${esc(p)} →</a>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }
  } else if (accountTab === 'Memberships') {
    mainContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>My Institution Memberships &amp; Roles (${memberships.length})</h3>
            <p class="muted" style="margin:4px 0 0">Manage your Approved, Pending, and Rejected memberships across schools, colleges, madrasahs, universities and training centers.</p>
          </div>
          <div class="btnrow">
            <button class="button sm" onclick="accountTab='Join';renderPersonalAccountDashboard()">+ Join an Institution</button>
            <button class="button ghost sm" onclick="openQuickAddInstitutionModal()">+ Create New Institution</button>
          </div>
        </div>

        <h4 style="font-size:13px;margin:14px 0 10px;color:var(--green)">✓ Approved Memberships (${approved.length})</h4>
        ${approved.length ? `<div class="membershipGrid">${approved.map(m => renderMembershipCardHTML(m, activeMem && activeMem.id === m.id)).join('')}</div>` : '<p class="muted">No approved memberships yet.</p>'}

        <h4 style="font-size:13px;margin:22px 0 10px;color:#9b6405">⏳ Pending Membership Requests (${pending.length})</h4>
        ${pending.length ? `<div class="membershipGrid">${pending.map(m => renderMembershipCardHTML(m, false)).join('')}</div>` : '<p class="muted">No pending membership requests.</p>'}

        ${rejected.length ? `
          <h4 style="font-size:13px;margin:22px 0 10px;color:#ad3251">✕ Rejected Requests (${rejected.length})</h4>
          <div class="membershipGrid">${rejected.map(m => renderMembershipCardHTML(m, false)).join('')}</div>
        ` : ''}
      </div>
    `;
  } else if (accountTab === 'Join') {
    const filteredInsts = db.institutions.filter(i => {
      const mType = joinFilterType === 'All' || i.type === joinFilterType;
      const mText = !joinFilterText || [i.name, i.location, i.eiin, i.type].join(' ').toLowerCase().includes(joinFilterText.toLowerCase());
      return mType && mText;
    });
    const selectedInst = by(db.institutions, joinSelectedInstId) || filteredInsts[0] || db.institutions[0];

    mainContent = `
      <div class="panel" style="margin-top:0">
        <h3>Join an Institution</h3>
        <p class="muted">Search for your school, college, madrasah, university or training center and submit a role membership request.</p>

        <div class="inputrow">
          <input placeholder="Search institution by name, location or EIIN..." value="${esc(joinFilterText)}" oninput="joinFilterText=this.value;renderPersonalAccountDashboard()">
          <select onchange="joinFilterType=this.value;renderPersonalAccountDashboard()">
            <option value="All">All Categories</option>
            ${types.map(t => `<option value="${t}" ${joinFilterType === t ? 'selected' : ''}>${t}</option>`).join('')}
          </select>
        </div>

        <form onsubmit="submitAccountJoinMembership(event)">
          <div class="formgrid">
            <div class="field wide">
              <label>1. Select Target Institution (${filteredInsts.length} matches) *</label>
              <select name="institutionId" required onchange="joinSelectedInstId=this.value">
                ${filteredInsts.map(i => `<option value="${i.id}" ${selectedInst && i.id === selectedInst.id ? 'selected' : ''}>${iconFor[i.type] || '🏫'} ${esc(i.name)} — ${esc(i.location)} (${esc(i.type)} · EIIN: ${esc(i.eiin)})</option>`).join('')}
              </select>
            </div>
            <div class="field">
              <label>2. Select Requested Role *</label>
              <select name="role" required>
                <option value="Student">🎓 Student</option>
                <option value="Teacher">👩‍🏫 Teacher / Faculty</option>
                <option value="Parent / Guardian">👪 Parent / Guardian</option>
                <option value="Staff">💼 Staff (Accounts / Library / Office)</option>
                <option value="Institution Administrator">👔 Institution Administrator</option>
              </select>
            </div>
            <div class="field">
              <label>3. Class / Department / Designation / Child Info *</label>
              <input name="title" required placeholder="e.g. Grade 9 Sec A / Lecturer in Physics / Guardian of STD-1001">
            </div>
            <div class="field">
              <label>Student / Employee / Guardian Reference ID (Optional)</label>
              <input name="referenceId" placeholder="e.g. STD-1005 or EMP-210">
            </div>
            <div class="field">
              <label>Verification Note for Institution Admin</label>
              <input name="note" placeholder="Optional note or roll number">
            </div>
          </div>
          <div style="margin-top:10px;display:flex;gap:10px;flex-wrap:wrap">
            <button class="button" type="submit">Submit Membership Request →</button>
          </div>
        </form>
      </div>
    `;
  } else if (accountTab === 'Profile') {
    const avatars = ['🎓', '👨‍🏫', '👩‍🏫', '👩‍🎓', '👨‍🎓', '👪', '💼', '🏛️'];
    mainContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Personal Profile, Contact &amp; Identity Verification</h3>
            <p class="muted" style="margin:4px 0 0">Your unified personal identity across all connected institutions on Education.bd.</p>
          </div>
          <span class="verifiedBadge">✓ ${esc(acc.verificationStatus)} Identity</span>
        </div>

        <form onsubmit="savePersonalProfileUpdate(event)">
          <div class="field">
            <label>Profile Photo / Avatar</label>
            <div class="avatarPickerGrid">
              ${avatars.map(av => `<button type="button" class="avatarOption ${acc.avatar === av ? 'selected' : ''}" onclick="updateAccountAvatar('${av}')">${av}</button>`).join('')}
            </div>
          </div>
          <div class="formgrid">
            <div class="field">
              <label>Full Name *</label>
              <input name="name" required value="${esc(acc.name)}">
            </div>
            <div class="field">
              <label>Date of Birth *</label>
              <input name="dob" type="date" required value="${esc(acc.dob)}">
            </div>
            <div class="field">
              <label>Gender</label>
              <select name="gender">
                ${['Male', 'Female', 'Other'].map(g => `<option ${acc.gender === g ? 'selected' : ''}>${g}</option>`).join('')}
              </select>
            </div>
            <div class="field">
              <label>Blood Group</label>
              <select name="bloodGroup">
                ${['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map(b => `<option ${acc.bloodGroup === b ? 'selected' : ''}>${b}</option>`).join('')}
              </select>
            </div>
            <div class="field">
              <label>Email Address *</label>
              <input name="email" type="email" required value="${esc(acc.email)}">
            </div>
            <div class="field">
              <label>Mobile Phone *</label>
              <input name="phone" required value="${esc(acc.phone)}">
            </div>
            <div class="field">
              <label>NID / Birth Certificate Number *</label>
              <input name="nid" required value="${esc(acc.nid)}">
            </div>
            <div class="field">
              <label>Emergency Contact</label>
              <input name="emergencyContact" value="${esc(acc.emergencyContact || '')}">
            </div>
            <div class="field wide">
              <label>Present Address</label>
              <input name="address" value="${esc(acc.address)}">
            </div>
            <div class="field wide">
              <label>Personal Bio</label>
              <textarea name="bio" rows="2">${esc(acc.bio || '')}</textarea>
            </div>
          </div>
          <button class="button" type="submit">Save Personal Profile ✓</button>
        </form>
      </div>
    `;
  } else if (accountTab === 'Notifications') {
    const list = acc.notifications || [];
    mainContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <h3>Personal Notifications (${list.length})</h3>
          <button class="button ghost sm" onclick="markAllPersonalNotifsRead()">Mark all as read ✓</button>
        </div>
        <div class="notice-list">
          ${list.length ? list.map(n => `
            <article style="background:${n.read ? '#fff' : '#f2fbf6'};border-color:${n.read ? 'var(--line)' : '#a9dec3'}">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <b>${n.read ? '' : '🟢 '}${esc(n.title)}</b>
                <small class="muted">${esc(n.date)}</small>
              </div>
              <p>${esc(n.body)}</p>
            </article>
          `).join('') : '<div class="empty-state">No notifications yet.</div>'}
        </div>
      </div>
    `;
  } else if (accountTab === 'Settings') {
    const s = acc.settings || {};
    mainContent = `
      <div class="panel" style="margin-top:0">
        <h3>Account Security &amp; Preferences</h3>
        <form onsubmit="savePersonalAccountSettings(event)" style="margin-top:14px">
          <div class="formgrid">
            <div class="field">
              <label><input type="checkbox" name="emailNotif" ${s.emailNotif ? 'checked' : ''} style="width:auto;margin-right:6px"> Email Notifications</label>
            </div>
            <div class="field">
              <label><input type="checkbox" name="smsNotif" ${s.smsNotif ? 'checked' : ''} style="width:auto;margin-right:6px"> SMS Alerts (Attendance, Fees &amp; Results)</label>
            </div>
            <div class="field">
              <label><input type="checkbox" name="inAppNotif" ${s.inAppNotif ? 'checked' : ''} style="width:auto;margin-right:6px"> In-App Dashboard Notifications</label>
            </div>
            <div class="field">
              <label><input type="checkbox" name="twoFactor" ${s.twoFactor ? 'checked' : ''} style="width:auto;margin-right:6px"> Two-Factor Authentication (2FA Simulation)</label>
            </div>
            <div class="field">
              <label>Update Password</label>
              <input name="newPassword" type="password" placeholder="Leave blank to keep current password">
            </div>
          </div>
          <div class="btnrow" style="margin-top:12px">
            <button class="button" type="submit">Save Account Settings</button>
            <button class="button ghost" type="button" onclick="logout()">Sign Out of Personal Account</button>
          </div>
        </form>
      </div>
    `;
  }

  root.innerHTML = `
    <div class="subPageHeader">
      <div>
        <div class="admin-crumb"><a href="#" onclick="event.preventDefault();showPage('home')">Home</a> / Unified Personal Account</div>
        <h1>Personal Account &amp; Role Hub</h1>
        <p>Manage your personal identity, join multiple institutions, and switch between your authorized roles.</p>
      </div>
      <div class="btnrow">
        <button class="button ghost sm" onclick="openQuickAddInstitutionModal()">+ Create New Institution</button>
        <button class="button sm" onclick="accountTab='Join';renderPersonalAccountDashboard()">+ Join an Institution</button>
      </div>
    </div>

    <div class="accountShell">
      <aside class="accountSidebar">
        <div class="accountUserCard">
          <div class="accountBigAvatar">${esc(acc.avatar || '👤')}</div>
          <b style="font-size:16px;display:block">${esc(acc.name)}</b>
          <div class="muted" style="margin:3px 0 8px">${esc(acc.email)}</div>
          <span class="verifiedBadge">✓ ${esc(acc.verificationStatus)} Account</span>
        </div>
        ${navItems.map(([key, label, badge]) => `
          <button class="accountNavBtn ${accountTab === key ? 'active' : ''}" onclick="accountTab='${key}';renderPersonalAccountDashboard()">
            <span>${label}</span>
            ${badge !== '' ? `<span class="pill">${esc(badge)}</span>` : ''}
          </button>
        `).join('')}
        <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--line)">
          <button class="button ghost sm" style="width:100%" onclick="logout()">লগআউট</button>
        </div>
      </aside>

      <div>
        ${mainContent}
      </div>
    </div>
  `;
  if (typeof localizeDomToBangla === 'function') localizeDomToBangla(root);
}

function renderMembershipCardHTML(m, isCurrent) {
  const pillClass = m.status === 'Approved' ? '' : m.status === 'Pending' ? 'Pending' : 'Rejected';
  return `
    <div class="membershipCard ${isCurrent ? 'activeContext' : ''}">
      <div>
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:8px">
          <span class="eyebrow">${iconFor[m.institutionType] || '🏫'} ${esc(m.institutionType.toUpperCase())}</span>
          <div style="display:flex;gap:6px;align-items:center">
            ${isCurrent ? '<span class="verifiedBadge">● Active Role</span>' : ''}
            <span class="pill ${pillClass}">${esc(m.status)}</span>
          </div>
        </div>
        <h4 style="font-size:15px;margin:0 0 4px">${ROLE_ICONS[m.role] || '🎭'} ${esc(m.role)}</h4>
        <div class="courseInstLink" onclick="openPublicProfile('${m.institutionId}')" style="margin-bottom:4px">${esc(m.institutionName)} ↗</div>
        <div class="muted" style="font-size:11px">${esc(m.title)} · ID: <b>${esc(m.referenceId)}</b></div>
      </div>
      <div class="btnrow" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--line)">
        ${m.status === 'Approved' ? `
          ${!isCurrent ? `<button class="button sm" onclick="switchActiveMembership('${m.id}')">Switch to this Role</button>` : `<button class="button sm" onclick="launchActiveRoleWorkspace()">Open Workspace ↗</button>`}
          <button class="table-button" onclick="openPublicProfile('${m.institutionId}')">Institution</button>
        ` : m.status === 'Pending' ? `
          <button class="button sm" onclick="simulateMembershipDecision('${m.id}','Approved')">✓ Simulate Admin Approval</button>
          <button class="table-button" onclick="simulateMembershipDecision('${m.id}','Rejected')">Reject</button>
        ` : `
          <button class="table-button" onclick="simulateMembershipDecision('${m.id}','Pending')">Re-apply</button>
        `}
      </div>
    </div>
  `;
}

function simulateMembershipDecision(memId, newStatus) {
  const acc = getCurrentAccount();
  if (!acc) return;
  const mem = (acc.memberships || []).find(m => m.id === memId);
  if (!mem) return;
  mem.status = newStatus;
  if (newStatus === 'Approved') {
    acc.activeMembershipId = mem.id;
    syncActiveInstitutionToDemo(mem);
  }
  acc.notifications.unshift({
    id: uid('NTF'),
    title: `Membership ${newStatus} — ${mem.institutionName}`,
    body: `Your ${mem.role} membership request at ${mem.institutionName} has been ${newStatus.toLowerCase()}.`,
    date: today(),
    read: false
  });
  persist(`Membership ${mem.id} (${mem.role} at ${mem.institutionName}) marked as ${newStatus}`);
  refresh();
  notify(`Membership ${newStatus}: ${mem.role} at ${mem.institutionName}`);
}

function submitAccountJoinMembership(e) {
  e.preventDefault();
  const acc = getCurrentAccount();
  if (!acc) return;
  const d = Object.fromEntries(new FormData(e.target).entries());
  const inst = by(db.institutions, d.institutionId) || db.institutions[0];
  if (!inst) return;

  const newMem = {
    id: uid('MEM'),
    institutionId: inst.id,
    institutionName: inst.name,
    institutionType: inst.type,
    role: d.role,
    title: d.title.trim(),
    referenceId: (d.referenceId || '').trim() || uid(d.role.slice(0, 3).toUpperCase()),
    status: 'Pending',
    joinedAt: today()
  };

  acc.memberships.unshift(newMem);
  db.joinRequests.unshift({
    id: newMem.id,
    institutionId: inst.id,
    institutionName: inst.name,
    name: acc.name,
    role: d.role,
    contact: acc.phone || acc.email,
    status: 'Pending',
    date: today()
  });
  acc.notifications.unshift({
    id: uid('NTF'),
    title: `Join Request Sent — ${inst.name}`,
    body: `Requested ${d.role} membership (${d.title}). You can simulate admin approval under My Institutions & Roles.`,
    date: today(),
    read: false
  });
  persist(`Submitted ${d.role} join request to ${inst.name}`);
  accountTab = 'Memberships';
  refresh();
  notify(`Join request sent to ${inst.name} for role: ${d.role}`);
}

function openQuickAddInstitutionModal() {
  modal(`
    <h2>Create &amp; Own an Institution</h2>
    <p class="muted">Register a new school, college, madrasah, university or training center under your personal account.</p>
    <form onsubmit="submitQuickCreateInstitution(event)">
      <div class="formgrid">
        <div class="field wide">
          <label>Institution Name *</label>
          <input name="name" required placeholder="e.g. Sunrise International School">
        </div>
        <div class="field">
          <label>Institution Type *</label>
          <select name="type" required>
            ${types.map(t => `<option value="${esc(t)}">${esc(bnType(t))}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>City / Division *</label>
          <select name="location">
            ${['Dhaka', 'Chattogram', 'Rajshahi', 'Sylhet', 'Khulna', 'Barishal', 'Rangpur', 'Mymensingh'].map(d => `<option value="${esc(d)}">${esc(bnLocation(d))}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>EIIN / Institution Code</label>
          <input name="eiin" value="EIIN-2026" required>
        </div>
        <div class="field">
          <label>Contact Phone *</label>
          <input name="phone" required placeholder="017XXXXXXXX">
        </div>
        <div class="field wide">
          <label>Campus Address *</label>
          <input name="address" required placeholder="Road, Area, District">
        </div>
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Cancel</button>
        <button class="button" type="submit">Create Institution &amp; Assign Owner Role →</button>
      </footer>
    </form>
  `);
}

function submitQuickCreateInstitution(e) {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target).entries());
  const acc = getCurrentAccount();
  const instId = uid('INST');
  const newInst = {
    id: instId,
    name: d.name.trim(),
    type: d.type,
    location: d.location,
    address: d.address.trim(),
    eiin: d.eiin.trim(),
    established: 2026,
    verified: true,
    rating: 5.0,
    studentsCount: 1,
    teachersCount: 1,
    admissionStatus: 'Admissions Open',
    session: '2026–2027',
    board: 'National Curriculum',
    phone: d.phone.trim(),
    email: acc?.email || 'info@edu.bd',
    website: 'edu.bd',
    tagline: `${d.type} created on Education.bd.`,
    about: `${d.name} is an educational institution managed on Education.bd.`,
    facilities: ['Smart Classrooms', 'Digital Attendance'],
    programs: [{ name: 'General Admission 2026–2027', seats: 60, fee: '৳ 3,000 / month', deadline: '2026-12-31', eligibility: 'Open' }],
    teachers: [{ name: acc?.name || 'Administrator', role: 'Founder & Principal', dept: 'Administration', qualification: 'Academic Leadership', exp: '10 years', bio: 'Founding Owner.' }],
    reviews: []
  };
  db.institutions.unshift(newInst);

  if (acc) {
    const newMem = {
      id: uid('MEM'),
      institutionId: instId,
      institutionName: newInst.name,
      institutionType: newInst.type,
      role: 'Institution Owner',
      title: 'Founder & Institution Owner',
      referenceId: 'OWN-' + instId.slice(-3),
      status: 'Approved',
      joinedAt: today()
    };
    acc.memberships.unshift(newMem);
    acc.activeMembershipId = newMem.id;
    syncActiveInstitutionToDemo(newMem);
  }
  persist(`Created institution ${newInst.name} and assigned Institution Owner role`);
  closeModal();
  accountTab = 'Memberships';
  refresh();
  notify(`Created ${newInst.name} — You are now active as Institution Owner`);
}

function updateAccountAvatar(av) {
  const acc = getCurrentAccount();
  if (!acc) return;
  acc.avatar = av;
  persist('Updated personal profile avatar');
  refresh();
}

function savePersonalProfileUpdate(e) {
  e.preventDefault();
  const acc = getCurrentAccount();
  if (!acc) return;
  const d = Object.fromEntries(new FormData(e.target).entries());
  Object.assign(acc, d);
  persist('Updated personal account profile');
  refresh();
  notify('Personal profile and identity information saved');
}

function markAllPersonalNotifsRead() {
  const acc = getCurrentAccount();
  if (!acc) return;
  (acc.notifications || []).forEach(n => { n.read = true; });
  persist('Marked all personal notifications as read');
  refresh();
  notify('All notifications marked as read');
}

function savePersonalAccountSettings(e) {
  e.preventDefault();
  const acc = getCurrentAccount();
  if (!acc) return;
  const form = e.target;
  acc.settings = {
    emailNotif: form.elements.namedItem('emailNotif')?.checked || false,
    smsNotif: form.elements.namedItem('smsNotif')?.checked || false,
    inAppNotif: form.elements.namedItem('inAppNotif')?.checked || false,
    twoFactor: form.elements.namedItem('twoFactor')?.checked || false
  };
  const newPass = form.elements.namedItem('newPassword')?.value?.trim();
  if (newPass) acc.password = newPass;
  persist('Updated personal account settings');
  refresh();
  notify('Account settings and notification preferences saved');
}

// Also connect public profile's "Join Institution" modal to the signed-in user's memberships!
const _step1SubmitJoin = submitJoinInstitutionRequest;
submitJoinInstitutionRequest = function (e, instId) {
  e.preventDefault();
  const inst = by(db.institutions, instId);
  const d = Object.fromEntries(new FormData(e.target).entries());
  const acc = getCurrentAccount();
  const reqId = uid('MEM');
  if (acc) {
    acc.memberships.unshift({
      id: reqId,
      institutionId: instId,
      institutionName: inst?.name || '',
      institutionType: inst?.type || 'School',
      role: d.role,
      title: `${d.role} Applicant`,
      referenceId: d.refId || reqId,
      status: 'Pending',
      joinedAt: today()
    });
  }
  db.joinRequests.unshift({
    id: reqId,
    institutionId: instId,
    institutionName: inst?.name || '',
    name: d.name || acc?.name || 'Applicant',
    role: d.role,
    contact: d.contact || acc?.phone || '',
    status: 'Pending',
    date: today()
  });
  persist(`Membership request (${d.role}) sent to ${inst?.name}`);
  closeModal();
  refresh();
  notify(`Membership request sent to ${inst?.name} as ${d.role}`);
};

renderTopHeaderAuthAndContextBar();

// ==================== STEP 03: INDEPENDENT STUDENT DASHBOARD (18 MODULES) ====================

const STUDENT_MODULES = [
  ['📊', 'Overview', 'DAILY SUMMARY'],
  ['🏛️', 'My Institutions', 'DAILY SUMMARY'],
  ['🎟️', 'Admissions', 'DAILY SUMMARY'],
  ['📚', 'My Classes', 'ACADEMICS & LEARNING'],
  ['💻', 'My Courses', 'ACADEMICS & LEARNING'],
  ['🗓️', 'Class Routine', 'ACADEMICS & LEARNING'],
  ['✅', 'Attendance', 'ACADEMICS & LEARNING'],
  ['📝', 'Homework', 'ACADEMICS & LEARNING'],
  ['📂', 'Learning Materials', 'ACADEMICS & LEARNING'],
  ['🧪', 'Examinations', 'ASSESSMENT & RECORDS'],
  ['🏆', 'Results', 'ASSESSMENT & RECORDS'],
  ['📜', 'Certificates', 'ASSESSMENT & RECORDS'],
  ['🎓', 'Academic History', 'ASSESSMENT & RECORDS'],
  ['📅', 'Academic Calendar', 'CAMPUS & FINANCE'],
  ['💳', 'Fees and Payments', 'CAMPUS & FINANCE'],
  ['💬', 'Teacher Communication', 'CAMPUS & FINANCE'],
  ['🔔', 'Notifications', 'ACCOUNT'],
  ['🪪', 'Personal Profile', 'ACCOUNT']
];

const INITIAL_STUDENT_PORTAL_DATA = {
  // Scoped by institutionId so switching institutions changes displayed records cleanly
  byInstitution: {
    'INST-101': {
      institutionId: 'INST-101',
      institutionName: 'Green Valley Academy',
      institutionType: 'School',
      studentId: 'STD-1001',
      programLabel: 'Grade 8 · Section A · Roll 12',
      session: '2026–2027',
      advisor: 'Farhana Ahmed (Class Teacher)',
      gpaLabel: 'GPA 4.92 / 5.00',
      attendanceSummary: { present: 44, absent: 2, late: 1, rate: '93.6%' },
      classes: [
        { code: 'MAT-801', name: 'General Mathematics', section: 'Section A', teacher: 'Farhana Ahmed', schedule: 'Sun, Tue, Thu · 09:00 AM', room: 'Room 302', mode: 'Offline', attendance: '96%' },
        { code: 'ENG-802', name: 'English First & Second Paper', section: 'Section A', teacher: 'Sabrina Chowdhury', schedule: 'Sun, Mon, Wed · 10:00 AM', room: 'Room 302', mode: 'Offline', attendance: '94%' },
        { code: 'SCI-803', name: 'General Science & Lab', section: 'Section A', teacher: 'Ashraful Alam', schedule: 'Mon, Wed · 11:15 AM', room: 'Science Lab 2', mode: 'Offline', attendance: '92%' },
        { code: 'ICT-804', name: 'Information & Communication Technology', section: 'Section A', teacher: 'Farhana Ahmed', schedule: 'Tue, Thu · 12:15 PM', room: 'ICT Lab / Zoom', mode: 'Hybrid', attendance: '95%' },
        { code: 'BNG-805', name: 'Bangla Literature & Grammar', section: 'Section A', teacher: 'Sabrina Chowdhury', schedule: 'Sun, Tue · 01:30 PM', room: 'Room 302', mode: 'Offline', attendance: '91%' }
      ],
      routine: [
        { day: 'Sunday', time: '09:00 AM – 09:50 AM', subject: 'General Mathematics', teacher: 'Farhana Ahmed', room: 'Room 302', mode: 'Offline' },
        { day: 'Sunday', time: '10:00 AM – 10:50 AM', subject: 'English First Paper', teacher: 'Sabrina Chowdhury', room: 'Room 302', mode: 'Offline' },
        { day: 'Sunday', time: '01:30 PM – 02:20 PM', subject: 'Bangla Literature', teacher: 'Sabrina Chowdhury', room: 'Room 302', mode: 'Offline' },
        { day: 'Monday', time: '10:00 AM – 10:50 AM', subject: 'English Grammar', teacher: 'Sabrina Chowdhury', room: 'Room 302', mode: 'Offline' },
        { day: 'Monday', time: '11:15 AM – 12:30 PM', subject: 'General Science Practical', teacher: 'Ashraful Alam', room: 'Science Lab 2', mode: 'Offline' },
        { day: 'Tuesday', time: '09:00 AM – 09:50 AM', subject: 'General Mathematics (Geometry)', teacher: 'Farhana Ahmed', room: 'Room 302', mode: 'Offline' },
        { day: 'Tuesday', time: '12:15 PM – 01:05 PM', subject: 'ICT & Coding Lab', teacher: 'Farhana Ahmed', room: 'ICT Lab + Live Stream', mode: 'Hybrid' },
        { day: 'Wednesday', time: '11:15 AM – 12:05 PM', subject: 'General Science Theory', teacher: 'Ashraful Alam', room: 'Room 302', mode: 'Offline' },
        { day: 'Thursday', time: '09:00 AM – 09:50 AM', subject: 'Mathematics Weekly Quiz', teacher: 'Farhana Ahmed', room: 'Room 302', mode: 'Offline' },
        { day: 'Thursday', time: '12:15 PM – 01:05 PM', subject: 'ICT Digital Citizenship', teacher: 'Farhana Ahmed', room: 'Online Live Class', mode: 'Online' }
      ],
      attendanceLogs: [
        { date: '2026-11-24', subject: 'General Mathematics', status: 'Present', remark: 'On time (08:55 AM)' },
        { date: '2026-11-23', subject: 'English First Paper', status: 'Present', remark: 'On time' },
        { date: '2026-11-22', subject: 'General Science & Lab', status: 'Present', remark: 'Lab completed' },
        { date: '2026-11-19', subject: 'ICT & Coding Lab', status: 'Late', remark: 'Joined 8 mins late' },
        { date: '2026-11-18', subject: 'General Mathematics', status: 'Present', remark: 'On time' },
        { date: '2026-11-17', subject: 'Bangla Literature', status: 'Absent', remark: 'Medical leave approved' }
      ],
      homework: [
        { id: 'SHW-101', subject: 'General Mathematics', title: 'Chapter 8: Circle Theorems & Riders (Ex 8.2)', assignedBy: 'Farhana Ahmed', dueDate: '2026-11-28', status: 'Pending', maxMarks: 20, marksObtained: null, instructions: 'Solve questions 1 to 6 with neat geometric diagrams and upload a clear scan or text proof.', submissionText: '', submissionFile: '', submittedAt: '', feedback: '' },
        { id: 'SHW-102', subject: 'General Science & Lab', title: 'Lab Report: Verification of Ohm’s Law Circuit', assignedBy: 'Ashraful Alam', dueDate: '2026-11-26', status: 'Submitted', maxMarks: 25, marksObtained: null, instructions: 'Include voltage-current observation table and resistance graph.', submissionText: 'Attached observation table for 5 resistor readings.', submissionFile: 'Ayesha_OhmsLaw_LabReport.pdf', submittedAt: '2026-11-23', feedback: 'Awaiting teacher evaluation' },
        { id: 'SHW-103', subject: 'English First Paper', title: 'Paragraph & Summary Writing: Renewable Energy in Bangladesh', assignedBy: 'Sabrina Chowdhury', dueDate: '2026-11-18', status: 'Evaluated', maxMarks: 20, marksObtained: 19, instructions: 'Write a 250-word analytical essay on solar and wind energy prospects.', submissionText: 'Submitted essay on solar home systems in rural Bangladesh.', submissionFile: 'Renewable_Energy_Essay.pdf', submittedAt: '2026-11-17', feedback: 'Excellent structure and vocabulary! (19/20)' }
      ],
      materials: [
        { id: 'MAT-1', title: 'Grade 8 Geometry Theorem Formula Sheet (PDF)', subject: 'General Mathematics', type: 'PDF Note', teacher: 'Farhana Ahmed', date: '2026-11-20', size: '1.8 MB', summary: 'Complete visual summary of circle theorems, congruency rules, and algebraic identities.' },
        { id: 'MAT-2', title: 'Chemical Reaction & Atomic Structure Lecture Slides', subject: 'General Science & Lab', type: 'Slide Deck', teacher: 'Ashraful Alam', date: '2026-11-18', size: '4.2 MB', summary: 'Illustrated slides covering valency, periodic table basics, and balancing equations.' },
        { id: 'MAT-3', title: 'Recorded Class: Introduction to HTML & Web Tables', subject: 'Information & Communication Technology', type: 'Video Lecture', teacher: 'Farhana Ahmed', date: '2026-11-15', size: '38 mins', summary: 'Step-by-step walkthrough of creating structured HTML pages.' }
      ],
      exams: [
        { id: 'SEX-101', name: 'Annual Final Examination 2026', subject: 'General Mathematics', date: '2026-12-05', time: '10:00 AM – 01:00 PM', room: 'Hall Room B (Seat 12)', maxMarks: 100, status: 'Upcoming', syllabus: 'Chapters 4, 5, 7, 8, 9 & Practical Geometry' },
        { id: 'SEX-102', name: 'Annual Final Examination 2026', subject: 'General Science', date: '2026-12-08', time: '10:00 AM – 01:00 PM', room: 'Hall Room B (Seat 12)', maxMarks: 100, status: 'Upcoming', syllabus: 'Chapters 3, 6, 8, 10 & Lab Practical' },
        { id: 'SEX-103', name: 'Half-Yearly Examination 2026', subject: 'All Core Subjects (5 Papers)', date: '2026-07-20', time: 'Completed', room: 'Hall Room A', maxMarks: 500, status: 'Published', syllabus: 'First Term Syllabus' }
      ],
      results: [
        {
          id: 'RES-101',
          examName: 'Half-Yearly Examination 2026',
          term: 'Mid-Term 2026',
          publishedDate: '2026-08-10',
          gpa: '4.92',
          grade: 'A+',
          position: '3rd in Section A',
          Breakdown: [
            { code: 'MAT-801', subject: 'General Mathematics', written: 76, mcq: 20, total: 96, max: 100, letter: 'A+', gp: '5.00' },
            { code: 'ENG-802', subject: 'English First & Second Paper', written: 88, mcq: 0, total: 88, max: 100, letter: 'A+', gp: '5.00' },
            { code: 'SCI-803', subject: 'General Science & Lab', written: 65, mcq: 26, total: 91, max: 100, letter: 'A+', gp: '5.00' },
            { code: 'ICT-804', subject: 'Information & Communication Technology', written: 46, mcq: 48, total: 94, max: 100, letter: 'A+', gp: '5.00' },
            { code: 'BNG-805', subject: 'Bangla Literature & Grammar', written: 56, mcq: 22, total: 78, max: 100, letter: 'A', gp: '4.60' }
          ]
        }
      ],
      fees: [
        { id: 'SINV-101', title: 'December 2026 Monthly Tuition & Lab Fee', category: 'Monthly Tuition', dueDate: '2026-12-10', amount: 4200, paid: 0, status: 'Unpaid', method: '', paidDate: '' },
        { id: 'SINV-102', title: 'Annual Final Examination & Sports Fee 2026', category: 'Examination Fee', dueDate: '2026-11-30', amount: 2500, paid: 1000, status: 'Partial', method: 'bKash (demo)', paidDate: '2026-11-15' },
        { id: 'SINV-103', title: 'November 2026 Monthly Tuition Fee', category: 'Monthly Tuition', dueDate: '2026-11-10', amount: 4200, paid: 4200, status: 'Paid', method: 'bKash (demo)', paidDate: '2026-11-06' },
        { id: 'SINV-104', title: 'October 2026 Monthly Tuition Fee', category: 'Monthly Tuition', dueDate: '2026-10-10', amount: 4200, paid: 4200, status: 'Paid', method: 'Bank transfer', paidDate: '2026-10-08' }
      ],
      certificates: [
        { id: 'CERT-101', title: 'Academic Excellence & Merit Scholarship Certificate', type: 'Merit Award', issueDate: '2026-08-18', serialNo: 'GVA-2026-M089', description: 'Awarded for securing 96% in Mathematics and Top 3 merit position in the Half-Yearly Examination 2026.', signatory: 'Principal, Green Valley Academy' },
        { id: 'CERT-102', title: 'Inter-House Science Fair 1st Runner-Up Certificate', type: 'Co-Curricular', issueDate: '2026-09-25', serialNo: 'GVA-2026-SF14', description: 'Awarded for the Smart Solar Irrigation Prototype exhibited at the Annual Science Fair.', signatory: 'Head of Science, Green Valley Academy' }
      ],
      calendar: [
        { date: '2026-11-28', title: 'Mathematics Circle Theorem Homework Submission Deadline', type: 'Academic' },
        { date: '2026-12-05', title: 'Annual Final Examination Commences', type: 'Examination' },
        { date: '2026-12-10', title: 'Annual Sports Day & Prize Distribution', type: 'Event' },
        { date: '2026-12-16', title: 'Victory Day National Holiday & Cultural Program', type: 'Holiday' }
      ],
      messages: [
        {
          id: 'MSG-101',
          teacher: 'Farhana Ahmed',
          role: 'Senior Mathematics Teacher',
          subject: 'Question on Circle Theorem Exercise 8.2 Rider #4',
          updatedAt: '2026-11-23 04:15 PM',
          thread: [
            { sender: 'student', author: 'Student', text: 'Assalamu Alaikum Madam, for Rider #4 in Ex 8.2, should we prove the cyclic quadrilateral property first?', time: '2026-11-23 03:40 PM' },
            { sender: 'teacher', author: 'Farhana Ahmed', text: 'Wa Alaikum Assalam! Yes, prove that opposite angles sum to 180° first, then apply the chord theorem.', time: '2026-11-23 04:15 PM' }
          ]
        },
        {
          id: 'MSG-102',
          teacher: 'Ashraful Alam',
          role: 'Head of Science',
          subject: 'Ohm’s Law Lab Graph Scale',
          updatedAt: '2026-11-22 11:20 AM',
          thread: [
            { sender: 'student', author: 'Student', text: 'Sir, I have uploaded the Ohm’s Law lab report PDF. Please let me know if the V-I graph scale is alright.', time: '2026-11-22 11:20 AM' }
          ]
        }
      ]
    },

    'INST-104': {
      institutionId: 'INST-104',
      institutionName: 'Bengal University of Science & Technology (BUST)',
      institutionType: 'University',
      studentId: 'STD-BUST-884',
      programLabel: 'M.Sc. in Data Science & AI · Semester 2 (12 Credits)',
      session: 'Fall 2026 – Spring 2027',
      advisor: 'Dr. Tareq Aziz Chowdhury (Faculty Advisor)',
      gpaLabel: 'CGPA 3.94 / 4.00',
      attendanceSummary: { present: 26, absent: 1, late: 0, rate: '96.3%' },
      classes: [
        { code: 'CSE-5101', name: 'Advanced Machine Learning & Deep Neural Networks', section: 'Sec 1 (3.0 Cr)', teacher: 'Dr. Tareq Aziz Chowdhury', schedule: 'Mon, Wed · 06:00 PM', room: 'AI Lab 402', mode: 'Hybrid', attendance: '97%' },
        { code: 'CSE-5103', name: 'Natural Language Processing for Bangla', section: 'Sec 1 (3.0 Cr)', teacher: 'Dr. Tareq Aziz Chowdhury', schedule: 'Tue, Thu · 06:30 PM', room: 'Room 508 / Online', mode: 'Online', attendance: '96%' },
        { code: 'BUS-5204', name: 'FinTech & Quantitative Business Analytics', section: 'Sec 2 (3.0 Cr)', teacher: 'Dr. Naila Karim', schedule: 'Sat · 03:00 PM', room: 'Lecture Theater 2', mode: 'Offline', attendance: '95%' }
      ],
      routine: [
        { day: 'Monday', time: '06:00 PM – 07:30 PM', subject: 'CSE-5101: Advanced Machine Learning', teacher: 'Dr. Tareq Aziz Chowdhury', room: 'AI Lab 402', mode: 'Hybrid' },
        { day: 'Tuesday', time: '06:30 PM – 08:00 PM', subject: 'CSE-5103: Bangla NLP Seminar', teacher: 'Dr. Tareq Aziz Chowdhury', room: 'Virtual Classroom', mode: 'Online' },
        { day: 'Wednesday', time: '06:00 PM – 07:30 PM', subject: 'CSE-5101: Deep Learning Lab', teacher: 'Dr. Tareq Aziz Chowdhury', room: 'AI Lab 402', mode: 'Hybrid' },
        { day: 'Saturday', time: '03:00 PM – 05:30 PM', subject: 'BUS-5204: Quantitative Analytics', teacher: 'Dr. Naila Karim', room: 'Lecture Theater 2', mode: 'Offline' }
      ],
      attendanceLogs: [
        { date: '2026-11-23', subject: 'CSE-5101: Advanced Machine Learning', status: 'Present', remark: 'Smart card check-in' },
        { date: '2026-11-21', subject: 'BUS-5204: Quantitative Analytics', status: 'Present', remark: 'Lecture Theater 2' },
        { date: '2026-11-19', subject: 'CSE-5103: Bangla NLP Seminar', status: 'Present', remark: 'Online session attended' }
      ],
      homework: [
        { id: 'SHW-401', subject: 'CSE-5101: Advanced Machine Learning', title: 'Term Paper & PyTorch Notebook: Transformer Attention Visualization', assignedBy: 'Dr. Tareq Aziz Chowdhury', dueDate: '2026-11-30', status: 'Pending', maxMarks: 30, marksObtained: null, instructions: 'Submit Jupyter Notebook (.ipynb) and 4-page IEEE format summary PDF.', submissionText: '', submissionFile: '', submittedAt: '', feedback: '' },
        { id: 'SHW-402', subject: 'BUS-5204: Quantitative Analytics', title: 'Case Study: Mobile Financial Services Growth in Bangladesh', assignedBy: 'Dr. Naila Karim', dueDate: '2026-11-15', status: 'Evaluated', maxMarks: 20, marksObtained: 19.5, instructions: 'Econometric regression model on MFS adoption.', submissionText: 'Submitted panel regression model.', submissionFile: 'MFS_Econometrics_BUST.pdf', submittedAt: '2026-11-14', feedback: 'Publication-grade dataset analysis! (19.5/20)' }
      ],
      materials: [
        { id: 'MAT-401', title: 'Transformer Architectures & Bangla Tokenization Dataset', subject: 'CSE-5103: Bangla NLP', type: 'Dataset & PDF', teacher: 'Dr. Tareq Aziz Chowdhury', date: '2026-11-21', size: '14.5 MB', summary: 'Pre-processed Bangla corpus and lecture notes on BPE tokenization.' },
        { id: 'MAT-402', title: 'Time-Series Forecasting in Python & R', subject: 'BUS-5204: Quantitative Analytics', type: 'Code Notebook', teacher: 'Dr. Naila Karim', date: '2026-11-16', size: '2.1 MB', summary: 'ARIMA and Prophet forecasting notebooks.' }
      ],
      exams: [
        { id: 'SEX-401', name: 'Fall 2026 Semester Final Examination', subject: 'CSE-5101: Advanced Machine Learning', date: '2026-12-14', time: '06:00 PM – 08:30 PM', room: 'Academic Block C · Room 405', maxMarks: 100, status: 'Upcoming', syllabus: 'CNNs, Transformers, Reinforcement Learning & Model Evaluation' }
      ],
      results: [
        {
          id: 'RES-401',
          examName: 'Spring 2026 Semester Transcript (12 Credits)',
          term: 'Semester 1',
          publishedDate: '2026-06-30',
          gpa: '3.94',
          grade: 'A (Distinction)',
          position: 'Dean’s Honor List',
          Breakdown: [
            { code: 'CSE-5001', subject: 'Statistical Foundations for Data Science (3.0 Cr)', written: 68, mcq: 26, total: 94, max: 100, letter: 'A', gp: '4.00' },
            { code: 'CSE-5002', subject: 'Algorithms for Big Data (3.0 Cr)', written: 66, mcq: 25, total: 91, max: 100, letter: 'A', gp: '4.00' },
            { code: 'CSE-5005', subject: 'Research Methodology & AI Ethics (3.0 Cr)', written: 62, mcq: 26, total: 88, max: 100, letter: 'A-', gp: '3.75' }
          ]
        }
      ],
      fees: [
        { id: 'SINV-401', title: 'Fall 2026 Semester Tuition Installment 2 (4 Credits)', category: 'Semester Credit Fee', dueDate: '2026-12-05', amount: 24000, paid: 0, status: 'Unpaid', method: '', paidDate: '' },
        { id: 'SINV-402', title: 'Fall 2026 Semester Tuition Installment 1 & Lab Fee', category: 'Semester Credit Fee', dueDate: '2026-09-15', amount: 24000, paid: 24000, status: 'Paid', method: 'Bank transfer', paidDate: '2026-09-10' }
      ],
      certificates: [
        { id: 'CERT-401', title: 'Dean’s Merit Honour Certificate — Spring 2026', type: 'University Honour', issueDate: '2026-07-15', serialNo: 'BUST-DEAN-2026-884', description: 'Awarded for achieving CGPA 3.94 / 4.00 in the M.Sc. in Data Science & AI program.', signatory: 'Vice Chancellor, BUST' }
      ],
      calendar: [
        { date: '2026-11-30', title: 'Graduate Term Paper Submission Deadline', type: 'Academic' },
        { date: '2026-12-14', title: 'Fall 2026 Semester Final Examinations Begin', type: 'Examination' },
        { date: '2026-12-28', title: 'Spring 2027 Course Advising & Credit Registration', type: 'Registration' }
      ],
      messages: [
        {
          id: 'MSG-401',
          teacher: 'Dr. Tareq Aziz Chowdhury',
          role: 'Professor & Chair, Dept. of CSE',
          subject: 'Thesis Dataset Approval for Bangla Educational NLP',
          updatedAt: '2026-11-21 08:10 PM',
          thread: [
            { sender: 'student', author: 'Student', text: 'Dear Professor, I have prepared the 25,000-sentence Bangla STEM question dataset for our attention visualization paper.', time: '2026-11-21 07:30 PM' },
            { sender: 'teacher', author: 'Dr. Tareq Aziz Chowdhury', text: 'Great progress! Bring the validation split metrics to Wednesday’s lab meeting.', time: '2026-11-21 08:10 PM' }
          ]
        }
      ]
    },

    'INST-105': {
      institutionId: 'INST-105',
      institutionName: 'NextGen Skills & IT Training Center',
      institutionType: 'Training Center',
      studentId: 'TRN-412',
      programLabel: 'UI/UX Product Design & Full-Stack Web Bootcamp · Batch 24',
      session: 'Winter 2026 Batch',
      advisor: 'Sadia Afrin (Lead UI/UX Mentor)',
      gpaLabel: '96% Project Score',
      attendanceSummary: { present: 22, absent: 0, late: 1, rate: '95.7%' },
      classes: [
        { code: 'UX-101', name: 'UI/UX Product Design & Figma Design Systems', section: 'Batch 24 (Online)', teacher: 'Sadia Afrin', schedule: 'Sat, Mon, Wed · 08:00 PM', room: 'Live Zoom Studio', mode: 'Online', attendance: '100%' },
        { code: 'WEB-201', name: 'Full-Stack JavaScript & React Bootcamp', section: 'Batch 24 (Hybrid)', teacher: 'Arafat Hossain', schedule: 'Sun, Tue, Thu · 07:00 PM', room: 'Lab 2 / Online', mode: 'Hybrid', attendance: '93%' }
      ],
      routine: [
        { day: 'Saturday', time: '08:00 PM – 10:00 PM', subject: 'UX-101: Figma Auto-Layout & Design Tokens', teacher: 'Sadia Afrin', room: 'Online LMS Live', mode: 'Online' },
        { day: 'Sunday', time: '07:00 PM – 09:00 PM', subject: 'WEB-201: Modern JavaScript DOM & Fetch API', teacher: 'Arafat Hossain', room: 'Sylhet Lab 2 / Hybrid', mode: 'Hybrid' },
        { day: 'Monday', time: '08:00 PM – 10:00 PM', subject: 'UX-101: Interactive Prototyping Critique', teacher: 'Sadia Afrin', room: 'Online LMS Live', mode: 'Online' },
        { day: 'Wednesday', time: '08:00 PM – 10:00 PM', subject: 'UX-101: Design Handoff & Usability Testing', teacher: 'Sadia Afrin', room: 'Online LMS Live', mode: 'Online' }
      ],
      attendanceLogs: [
        { date: '2026-11-23', subject: 'UX-101: Interactive Prototyping Critique', status: 'Present', remark: 'Full 120 mins attended' },
        { date: '2026-11-22', subject: 'WEB-201: Modern JavaScript DOM', status: 'Present', remark: 'Hybrid session' }
      ],
      homework: [
        { id: 'SHW-501', subject: 'UX-101: UI/UX Product Design', title: 'Capstone Assignment: Clickable EdTech Mobile App Prototype in Figma', assignedBy: 'Sadia Afrin', dueDate: '2026-11-29', status: 'Pending', maxMarks: 50, marksObtained: null, instructions: 'Design 12 responsive screens with a reusable component library and share your Figma link.', submissionText: '', submissionFile: '', submittedAt: '', feedback: '' }
      ],
      materials: [
        { id: 'MAT-501', title: 'Education.bd Green & White Design Token Kit (.fig)', subject: 'UX-101: UI/UX Product Design', type: 'Figma UI Kit', teacher: 'Sadia Afrin', date: '2026-11-19', size: '6.4 MB', summary: 'Complete typography, color variables, and responsive card components.' }
      ],
      exams: [
        { id: 'SEX-501', name: 'BTEB & NextGen Portfolio Defense Assessment', subject: 'UI/UX Product Design Track', date: '2026-12-12', time: '07:30 PM – 09:30 PM', room: 'Online Jury Panel', maxMarks: 100, status: 'Upcoming', syllabus: 'Live presentation of 2 end-to-end UX case studies' }
      ],
      results: [
        {
          id: 'RES-501',
          examName: 'Module 1 & 2 Practical Skill Assessment',
          term: 'Batch 24 Mid-Review',
          publishedDate: '2026-11-05',
          gpa: '96%',
          grade: 'Competent (Distinction)',
          position: 'Top 5% of Batch 24',
          Breakdown: [
            { code: 'UX-M1', subject: 'User Research & Wireframing Architecture', written: 48, mcq: 48, total: 96, max: 100, letter: 'A+', gp: '5.00' },
            { code: 'UX-M2', subject: 'Visual Hierarchy, Accessibility & Design Systems', written: 49, mcq: 47, total: 96, max: 100, letter: 'A+', gp: '5.00' }
          ]
        }
      ],
      fees: [
        { id: 'SINV-501', title: 'UI/UX Product Design Professional Track Full Course Fee', category: 'Course Fee', dueDate: '2026-09-05', amount: 8500, paid: 8500, status: 'Paid', method: 'Nagad (demo)', paidDate: '2026-09-02' }
      ],
      certificates: [
        { id: 'CERT-501', title: 'BTEB-Aligned UI/UX Foundation Competency Certificate', type: 'Skill Certificate', issueDate: '2026-11-08', serialNo: 'NG-UX-2026-412', description: 'Certified competent in User Research, Wireframing and Design Systems.', signatory: 'Director, NextGen Skills & IT Training Center' }
      ],
      calendar: [
        { date: '2026-11-29', title: 'Figma Capstone Prototype Submission', type: 'Academic' },
        { date: '2026-12-12', title: 'Final Portfolio Defense & Freelancing Career Night', type: 'Examination' }
      ],
      messages: [
        {
          id: 'MSG-501',
          teacher: 'Sadia Afrin',
          role: 'Principal UI/UX Mentor',
          subject: 'Feedback on Mobile Navigation Drawer Auto-Layout',
          updatedAt: '2026-11-20 09:45 PM',
          thread: [
            { sender: 'student', author: 'Student', text: 'Apu, I shared my responsive auto-layout cards for the student dashboard.', time: '2026-11-20 09:15 PM' },
            { sender: 'teacher', author: 'Sadia Afrin', text: 'Checked! Your spacing tokens and contrast ratios look super clean and accessible.', time: '2026-11-20 09:45 PM' }
          ]
        }
      ]
    }
  },
  // Multi-institution academic history across the user's personal account
  academicHistory: [
    { period: '2026 – Present', institution: 'Green Valley Academy', type: 'School', program: 'Grade 8 (Section A)', result: 'GPA 4.92 / 5.00 (Mid-Term)', status: 'Active Student' },
    { period: '2026 – Present', institution: 'NextGen Skills & IT Training Center', type: 'Training Center', program: 'UI/UX Product Design Track (Batch 24)', result: '96% Distinction', status: 'Active Trainee' },
    { period: '2026 – Present', institution: 'Bengal University of Science & Technology (BUST)', type: 'University', program: 'M.Sc. in Data Science & AI', result: 'CGPA 3.94 / 4.00', status: 'Active Graduate Student' },
    { period: '2025', institution: 'Green Valley Academy', type: 'School', program: 'Grade 7 (Section A)', result: 'GPA 5.00 / 5.00 (Promoted with Merit)', status: 'Completed' },
    { period: '2024', institution: 'Green Valley Academy', type: 'School', program: 'Grade 6 (Section A)', result: 'GPA 4.88 / 5.00', status: 'Completed' }
  ]
};

let studentModule = 'Overview';
let studentRoutineDay = 'All';
let studentMaterialFilter = 'All';

function ensureStep3Data() {
  ensureStep2Data();
  if (!db.studentPortal || !db.studentPortal.byInstitution) {
    db.studentPortal = clone(INITIAL_STUDENT_PORTAL_DATA);
  }
  // Ensure USR-1001 also has INST-101 & INST-105 student access or USR-1002 has multiple student memberships so switching institutions in Student Dashboard always has 2+ institutions ready
  const u2 = db.personalAccounts.find(a => a.id === 'USR-1002');
  if (u2 && !u2.memberships.some(m => m.institutionId === 'INST-104' && m.role === 'Student')) {
    u2.memberships.push({
      id: 'MEM-203',
      institutionId: 'INST-104',
      institutionName: 'Bengal University of Science & Technology (BUST)',
      institutionType: 'University',
      role: 'Student',
      title: 'Junior Science Olympiad Youth Fellow',
      referenceId: 'STD-BUST-884',
      status: 'Approved',
      joinedAt: '2026-05-12'
    });
  }
  const u1 = db.personalAccounts.find(a => a.id === 'USR-1001');
  if (u1 && !u1.memberships.some(m => m.institutionId === 'INST-105' && m.role === 'Student')) {
    u1.memberships.push({
      id: 'MEM-107',
      institutionId: 'INST-105',
      institutionName: 'NextGen Skills & IT Training Center',
      institutionType: 'Training Center',
      role: 'Student',
      title: 'Executive UI/UX & Product Design Cohort',
      referenceId: 'TRN-412',
      status: 'Approved',
      joinedAt: '2026-08-15'
    });
  }
}
ensureStep3Data();

function getStudentMembershipsForAccount(acc) {
  if (!acc) return [];
  return (acc.memberships || []).filter(m => m.role === 'Student' && m.status === 'Approved');
}

function getActiveStudentContext() {
  ensureStep3Data();
  let acc = getCurrentAccount();
  if (!acc) {
    // Auto-select the student persona Ayesha Rahman if visitor opens Student Dashboard directly
    acc = db.personalAccounts.find(a => a.id === 'USR-1002') || db.personalAccounts[0];
    db.currentAccountId = acc.id;
    session = acc.email;
    try { sessionStorage.setItem('edubd_session_v6', session); } catch (e) { }
  }
  const studentMems = getStudentMembershipsForAccount(acc);
  let activeMem = studentMems.find(m => m.id === acc.activeMembershipId);
  if (!activeMem && studentMems.length) {
    activeMem = studentMems[0];
    acc.activeMembershipId = activeMem.id;
  }
  const instId = activeMem ? activeMem.institutionId : 'INST-101';
  if (!db.studentPortal.byInstitution[instId]) {
    const instObj = by(db.institutions, instId) || db.institutions[0];
    const template = clone(INITIAL_STUDENT_PORTAL_DATA.byInstitution['INST-101']);
    template.institutionId = instId;
    template.institutionName = instObj.name;
    template.institutionType = instObj.type;
    template.programLabel = activeMem?.title || 'Enrolled Student';
    template.studentId = activeMem?.referenceId || 'STD-1099';
    db.studentPortal.byInstitution[instId] = template;
  }
  return {
    account: acc,
    studentMemberships: studentMems,
    activeMembership: activeMem,
    portalData: db.studentPortal.byInstitution[instId]
  };
}

function openStudentDashboard(modName) {
  ensureStep3Data();
  if (modName) studentModule = modName;
  let acc = getCurrentAccount();
  if (!acc) {
    // Sign in as Student persona Ayesha Rahman so all student interactions work immediately
    const studentAcc = db.personalAccounts.find(a => a.id === 'USR-1002') || db.personalAccounts[0];
    db.currentAccountId = studentAcc.id;
    session = studentAcc.email;
    try { sessionStorage.setItem('edubd_session_v6', session); } catch (e) { }
    acc = studentAcc;
  }
  const studentMems = getStudentMembershipsForAccount(acc);
  if (studentMems.length && !studentMems.some(m => m.id === acc.activeMembershipId)) {
    acc.activeMembershipId = studentMems[0].id;
  }
  changePage('student');
}

function switchStudentInstitution(memIdOrInstId) {
  const ctx = getActiveStudentContext();
  const acc = ctx.account;
  const targetMem = ctx.studentMemberships.find(m => m.id === memIdOrInstId || m.institutionId === memIdOrInstId);
  if (targetMem) {
    acc.activeMembershipId = targetMem.id;
    syncActiveInstitutionToDemo(targetMem);
    persist(`Student switched active institution to ${targetMem.institutionName}`);
    refresh();
    notify(`Switched Student Dashboard to ${targetMem.institutionName}`);
  }
}

function navigateStudentModule(modName) {
  studentModule = modName;
  renderStudentDashboard();
  window.scrollTo(0, 0);
}

// Hook changePage & refresh & launchActiveRoleWorkspace & renderPortals for Step 3
const _step2ChangePage = changePage;
changePage = function (next) {
  page = next;
  closeMobileMenu();
  document.body.classList.toggle('admin-mode', next === 'demo');
  $('homePage')?.classList.toggle('hidden', next !== 'home');
  $('directoryPage')?.classList.toggle('hidden', next !== 'directory');
  $('coursesPage')?.classList.toggle('hidden', next !== 'courses');
  $('profilePage')?.classList.toggle('hidden', next !== 'profile');
  $('accountPage')?.classList.toggle('hidden', next !== 'account');
  $('studentPage')?.classList.toggle('hidden', next !== 'student');
  $('demoPage')?.classList.toggle('hidden', next !== 'demo');
  const auth = $('authPage');
  if (auth) auth.classList.toggle('hidden', next !== 'auth');
  const pubFooter = $('publicFooter');
  if (pubFooter) pubFooter.classList.toggle('hidden', next === 'demo' || next === 'auth');

  updateTopNavHighlight(next);
  renderTopHeaderAuthAndContextBar();
  renderSide();
  if (next === 'home') renderHomepageDiscovery();
  if (next === 'directory') renderDirectory();
  if (next === 'courses') renderCourseCatalog();
  if (next === 'profile') renderPublicProfile(currentProfileId);
  if (next === 'account') renderPersonalAccountDashboard();
  if (next === 'student') renderStudentDashboard();
  if (next === 'demo') renderDemo();
  window.scrollTo(0, 0);
};

refresh = function () {
  renderTopHeaderAuthAndContextBar();
  renderSide();
  renderHomepageDiscovery();
  if (page === 'directory') renderDirectory();
  if (page === 'courses') renderCourseCatalog();
  if (page === 'profile') renderPublicProfile(currentProfileId);
  if (page === 'account') renderPersonalAccountDashboard();
  if (page === 'student') renderStudentDashboard();
  if (page === 'demo') renderDemo();
};

const _step2LaunchWorkspace = launchActiveRoleWorkspace;
launchActiveRoleWorkspace = function () {
  const acc = getCurrentAccount();
  if (!acc) {
    openAuth('login');
    return;
  }
  const mem = getActiveMembership(acc);
  if (mem && mem.role === 'Student') {
    openStudentDashboard('Overview');
    notify(`Opened Student Dashboard for ${mem.institutionName}`);
    return;
  }
  _step2LaunchWorkspace();
};

const _step1RenderPortals = renderPortals;
renderPortals = function () {
  const el = $('portalCards');
  if (!el) return;
  const roles = [
    ['🌐', 'সাধারণ ভিজিটর', 'যাচাইকৃত শিক্ষা প্রতিষ্ঠান, কোর্স, বৃত্তি ও পাবলিক প্রোফাইল দেখুন।', "showPage('directory')", 'ডিরেক্টরি দেখুন →'],
    ['🎓', 'শিক্ষার্থী', 'ক্লাস, কোর্স, রুটিন, উপস্থিতি, হোমওয়ার্ক, পরীক্ষা, ফলাফল ও ফি পরিচালনা করুন।', "openStudentDashboard('Overview')", 'শিক্ষার্থী ড্যাশবোর্ড →'],
    ['👩‍🏫', 'শিক্ষক', 'নির্ধারিত ক্লাস, উপস্থিতি, হোমওয়ার্ক, অ্যাসাইনমেন্ট ও নম্বর এন্ট্রি করুন।', "openTeacherDashboard('Overview')", 'শিক্ষক ড্যাশবোর্ড →'],
    ['👪', 'অভিভাবক', 'সন্তানের উপস্থিতি, রুটিন, ফলাফল ও ফি পরিশোধ নজরদারি করুন।', "openAuth('login')", 'অভিভাবক অ্যাক্সেস →'],
    ['💼', 'কর্মকর্তা / স্টাফ', 'হিসাব, লাইব্রেরি, ভর্তি ও অফিসিয়াল কাজের ভূমিকাভিত্তিক ওয়ার্কস্পেস।', "openAuth('login')", 'স্টাফ অ্যাক্সেস →'],
    ['🏛️', 'প্রতিষ্ঠান মালিক', 'Education.bd-এ এক বা একাধিক ক্যাম্পাস নিবন্ধন ও পরিচালনা করুন।', "openCreateInstitutionFlow()", 'প্রতিষ্ঠান তৈরি করুন →'],
    ['👔', 'প্রতিষ্ঠান অ্যাডমিন', 'ভর্তি, একাডেমিক, এইচআর ও আর্থিক হিসাবের সম্পূর্ণ ইআরপি ড্যাশবোর্ড।', "showPage('demo')", 'অ্যাডমিন ডেমো খুলুন →'],
    ['🛡️', 'Education.bd সুপার অ্যাডমিন', 'প্ল্যাটফর্মব্যাপী প্রতিষ্ঠান যাচাইকরণ, অনুমোদন ও বিশ্লেষণ।', "openAdminVerificationQueue()", 'যাচাইকরণ তালিকা →']
  ];
  el.innerHTML = roles.map(p => `<div class="feature" onclick="${p[3]}"><div class="ficon">${p[0]}</div><b>${p[1]}</b><p>${p[2]}</p><a>${p[4]}</a></div>`).join('');
};

// ==================== RENDER STUDENT DASHBOARD & ALL 18 MODULES ====================

function renderStudentDashboard() {
  const root = $('studentDashboardContainer');
  if (!root) return;
  const ctx = getActiveStudentContext();
  const acc = ctx.account;
  const mems = ctx.studentMemberships;
  const activeMem = ctx.activeMembership;
  const p = ctx.portalData;

  const pendingHwCount = (p.homework || []).filter(h => h.status === 'Pending').length;
  const unpaidFees = (p.fees || []).reduce((sum, f) => sum + Math.max(0, Number(f.amount) - Number(f.paid)), 0);
  const unreadNotifs = (acc.notifications || []).filter(n => !n.read).length;

  // Build grouped sidebar items
  const groups = ['DAILY SUMMARY', 'ACADEMICS & LEARNING', 'ASSESSMENT & RECORDS', 'CAMPUS & FINANCE', 'ACCOUNT'];
  const sidebarHTML = groups.map(grp => {
    const items = STUDENT_MODULES.filter(m => m[2] === grp);
    return `<small>${esc(bnSidebarGroup(grp))}</small>` + items.map(([ico, label]) => {
      let badge = '';
      if (label === 'My Institutions') badge = toBnDigits(mems.length);
      if (label === 'Homework' && pendingHwCount) badge = toBnDigits(pendingHwCount);
      if (label === 'Notifications' && unreadNotifs) badge = toBnDigits(unreadNotifs);
      return `
        <button class="studentNavBtn ${studentModule === label ? 'active' : ''}" onclick="navigateStudentModule('${label}')">
          <span style="display:flex;align-items:center"><span class="sico">${ico}</span>${esc(bnStudentModule(label))}</span>
          ${badge !== '' ? `<span class="pill ${label === 'Homework' ? 'Pending' : ''}">${esc(badge)}</span>` : ''}
        </button>
      `;
    }).join('');
  }).join('');

  let modContent = '';

  if (studentModule === 'Overview') {
    modContent = `
      <div class="stats-grid">
        ${stat('Attendance Rate', p.attendanceSummary.rate, `${p.attendanceSummary.present} Present · ${p.attendanceSummary.absent} Absent`)}
        ${stat('Enrolled Subjects', (p.classes || []).length, p.programLabel)}
        ${stat('Pending Homework', pendingHwCount, `${(p.homework || []).length} total assignments`)}
        ${stat('Outstanding Fees', money(unpaidFees), unpaidFees === 0 ? 'All cleared' : 'Payable online')}
      </div>

      <div class="two-col" style="margin-top:14px">
        <div class="panel" style="margin:0">
          <div class="panel-head">
            <h3>🗓️ Upcoming Classes &amp; Routine</h3>
            <button class="linkbtn" onclick="navigateStudentModule('Class Routine')">Full routine →</button>
          </div>
          ${table(
      ['Day & Time', 'Subject / Course', 'Mode', 'Action'],
      (p.routine || []).slice(0, 4).map(r => `<tr>
              <td><b>${esc(r.day)}</b><div class="muted">${esc(r.time)}</div></td>
              <td><b>${esc(r.subject)}</b><div class="muted">${esc(r.teacher)} · ${esc(r.room)}</div></td>
              <td><span class="modeBadge ${esc(r.mode)}">${esc(r.mode)}</span></td>
              <td>${r.mode !== 'Offline' ? `<button class="table-button" onclick="openLiveClassSimModal('${esc(r.subject)}','${esc(r.teacher)}','${esc(r.mode)}')">Join Live</button>` : `<span class="muted">On Campus</span>`}</td>
            </tr>`)
    )}
        </div>

        <div class="panel" style="margin:0">
          <div class="panel-head">
            <h3>📝 Pending &amp; Recent Homework</h3>
            <button class="linkbtn" onclick="navigateStudentModule('Homework')">All homework →</button>
          </div>
          ${table(
      ['Subject', 'Assignment', 'Due', 'Status', 'Action'],
      (p.homework || []).slice(0, 4).map(h => `<tr>
              <td><b>${esc(h.subject)}</b></td>
              <td>${esc(h.title)}</td>
              <td>${esc(h.dueDate)}</td>
              <td>${status(h.status)}</td>
              <td><button class="table-button" onclick="openStudentHomeworkModal('${h.id}')">${h.status === 'Pending' ? 'Submit' : 'View'}</button></td>
            </tr>`)
    )}
        </div>
      </div>

      <div class="two-col" style="margin-top:14px">
        <div class="panel" style="margin:0">
          <div class="panel-head">
            <h3>🏆 Academic Performance (${esc(p.gpaLabel)})</h3>
            <button class="linkbtn" onclick="navigateStudentModule('Results')">View transcript →</button>
          </div>
          ${(p.results || []).length ? `
            <div style="font-size:12px;line-height:1.8">
              <div><b>Latest Term:</b> ${esc(p.results[0].examName)}</div>
              <div><b>GPA / Score:</b> <span class="pill">${esc(p.results[0].gpa)} (${esc(p.results[0].grade)})</span> · <b>Standing:</b> ${esc(p.results[0].position)}</div>
            </div>
            <div class="btnrow" style="margin-top:12px">
              <button class="button sm" onclick="openStudentReportCardModal('${p.results[0].id}')">Preview Report Card ↗</button>
              <button class="button ghost sm" onclick="navigateStudentModule('Certificates')">My Certificates (${(p.certificates || []).length})</button>
            </div>
          ` : '<p class="muted">No published results yet.</p>'}
        </div>

        <div class="panel" style="margin:0">
          <div class="panel-head">
            <h3>⚡ Quick Student Actions</h3>
          </div>
          <div class="btnrow">
            <button class="button sm" onclick="navigateStudentModule('Homework')">📤 Submit Homework</button>
            <button class="button ghost sm" onclick="navigateStudentModule('Learning Materials')">📂 Study Materials</button>
            <button class="button ghost sm" onclick="navigateStudentModule('Fees and Payments')">💳 Pay Due Fees</button>
            <button class="button ghost sm" onclick="navigateStudentModule('Teacher Communication')">💬 Message Teacher</button>
            <button class="button ghost sm" onclick="navigateStudentModule('My Institutions')">🏛️ Switch Institution</button>
          </div>
        </div>
      </div>
    `;
  } else if (studentModule === 'My Institutions') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>My Enrolled Institutions (${mems.length})</h3>
            <p class="muted" style="margin:4px 0 0">Switch between the schools, colleges, madrasahs, universities and training centers where you study under one personal account.</p>
          </div>
          <div class="btnrow">
            <button class="button sm" onclick="showPage('directory')">+ Apply to Another Institution</button>
            <button class="button ghost sm" onclick="accountTab='Join';openPersonalAccountDashboard()">+ Join with Student ID</button>
          </div>
        </div>
        <div class="membershipGrid">
          ${mems.map(m => {
      const isCurrent = activeMem && activeMem.id === m.id;
      const instPortal = db.studentPortal.byInstitution[m.institutionId];
      return `
              <div class="membershipCard ${isCurrent ? 'activeContext' : ''}">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
                    <span class="eyebrow">${iconFor[m.institutionType] || '🏫'} ${esc(m.institutionType.toUpperCase())}</span>
                    ${isCurrent ? '<span class="verifiedBadge">● Active Student Context</span>' : '<span class="pill">Approved</span>'}
                  </div>
                  <h3 style="font-size:16px;margin:0 0 5px">${esc(m.institutionName)}</h3>
                  <div class="muted" style="font-size:12px;margin-bottom:8px">${esc(m.title)} · Student ID: <b>${esc(m.referenceId)}</b></div>
                  ${instPortal ? `
                    <div class="instTags">
                      <span class="instTag">📚 ${(instPortal.classes || []).length} Classes</span>
                      <span class="instTag">✅ ${esc(instPortal.attendanceSummary.rate)} Attendance</span>
                      <span class="instTag">🏆 ${esc(instPortal.gpaLabel)}</span>
                    </div>
                  ` : ''}
                </div>
                <div class="btnrow" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--line)">
                  ${!isCurrent
          ? `<button class="button sm" onclick="switchStudentInstitution('${m.id}')">Switch to ${esc(m.institutionName)} →</button>`
          : `<button class="button sm" onclick="navigateStudentModule('Overview')">Viewing Dashboard ✓</button>`}
                  <button class="table-button" onclick="openPublicProfile('${m.institutionId}')">Public Profile</button>
                </div>
              </div>
            `;
    }).join('')}
        </div>
      </div>
    `;
  } else if (studentModule === 'Admissions') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>My Admission Applications (${db.admissions.length})</h3>
            <p class="muted" style="margin:4px 0 0">Track online admission applications submitted across institutions on Education.bd.</p>
          </div>
          <button class="button sm" onclick="openPublicAdmissionModal('${p.institutionId}')">+ Submit New Admission Application</button>
        </div>
        ${table(
      ['Application ID', 'Applicant Name', 'Institution', 'Program / Class', 'Status', 'Action'],
      db.admissions.map(a => `<tr>
            <td><b>${esc(a.id)}</b></td>
            <td>${esc(a.name)}</td>
            <td>${esc(a.institutionName || p.institutionName)}</td>
            <td>${esc(a.class)}</td>
            <td>${status(a.status)}</td>
            <td><button class="table-button" onclick="openStudentAdmissionTrackModal('${a.id}')">Track Status</button></td>
          </tr>`)
    )}
      </div>
    `;
  } else if (studentModule === 'My Classes') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Enrolled Academic Classes &amp; Subjects — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">${esc(p.programLabel)} · Session ${esc(p.session)} · Advisor: ${esc(p.advisor)}</p>
          </div>
          <button class="button ghost sm" onclick="navigateStudentModule('Class Routine')">View Class Routine →</button>
        </div>
        ${table(
      ['Code', 'Subject / Course Title', 'Section / Credits', 'Instructor', 'Schedule & Room', 'Mode', 'Attendance'],
      (p.classes || []).map(c => `<tr>
            <td><b>${esc(c.code)}</b></td>
            <td><b>${esc(c.name)}</b></td>
            <td>${esc(c.section)}</td>
            <td>${esc(c.teacher)}</td>
            <td>${esc(c.schedule)}<div class="muted">${esc(c.room)}</div></td>
            <td><span class="modeBadge ${esc(c.mode)}">${esc(c.mode)}</span></td>
            <td><span class="pill">${esc(c.attendance)}</span></td>
          </tr>`)
    )}
      </div>
    `;
  } else if (studentModule === 'My Courses') {
    const instCourses = db.courses.filter(c => c.institutionId === p.institutionId);
    const enrolledList = db.courseEnrollments;
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>My Skill &amp; Special Courses</h3>
            <p class="muted" style="margin:4px 0 0">Online, Offline, and Hybrid courses offered by ${esc(p.institutionName)} or enrolled via Course Discovery.</p>
          </div>
          <button class="button sm" onclick="showPage('courses')">+ Discover More Courses</button>
        </div>
        <div class="courseGrid">
          ${instCourses.map(c => `
            <div class="courseCard">
              <div>
                <div class="courseCardTop">
                  <span class="modeBadge ${esc(c.mode)}">● ${esc(c.mode)}</span>
                  <span class="pill">Active Track</span>
                </div>
                <h3>${esc(c.title)}</h3>
                <div class="muted" style="font-size:11px;margin-bottom:8px">👩‍🏫 ${esc(c.instructor)} · 🗓️ ${esc(c.schedule)}</div>
                <div style="font-size:11px;font-weight:700;color:var(--deep)">Course Progress: 75%</div>
                <div class="progressTrack"><div class="progressFill" style="width:75%"></div></div>
                <p class="muted" style="font-size:11px;margin:8px 0">${esc(c.summary)}</p>
              </div>
              <div class="btnrow" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--line)">
                <button class="button sm" onclick="openLiveClassSimModal('${esc(c.title)}','${esc(c.instructor)}','${esc(c.mode)}')">▶ Launch Lesson</button>
                <button class="button ghost sm" onclick="openCourseDetailModal('${c.id}')">Syllabus</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      ${enrolledList.length ? `
        <div class="panel">
          <h3>Recently Enrolled Courses (${enrolledList.length})</h3>
          ${table(
      ['Enrollment ID', 'Course Title', 'Institution', 'Mode', 'Enrolled Date'],
      enrolledList.map(e => `<tr>
              <td><b>${esc(e.id)}</b></td>
              <td><b>${esc(e.courseTitle)}</b></td>
              <td>${esc(e.institutionName)}</td>
              <td><span class="modeBadge ${esc(e.mode)}">${esc(e.mode)}</span></td>
              <td>${esc(e.date)}</td>
            </tr>`)
    )}
        </div>
      ` : ''}
    `;
  } else if (studentModule === 'Class Routine') {
    const days = ['All', 'Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'];
    const filteredRoutine = (p.routine || []).filter(r => studentRoutineDay === 'All' || r.day === studentRoutineDay);
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Weekly Class Routine — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">${esc(p.programLabel)} · Filter by day or join online/hybrid sessions directly.</p>
          </div>
        </div>
        <div class="routineDayTabs">
          ${days.map(d => `<button class="chip ${studentRoutineDay === d ? 'active' : ''}" onclick="studentRoutineDay='${d}';renderStudentDashboard()">${d}</button>`).join('')}
        </div>
        ${table(
      ['Day', 'Time Slot', 'Subject / Course', 'Teacher / Instructor', 'Room / Venue', 'Mode', 'Action'],
      filteredRoutine.map(r => `<tr>
            <td><b>${esc(r.day)}</b></td>
            <td>${esc(r.time)}</td>
            <td><b>${esc(r.subject)}</b></td>
            <td>${esc(r.teacher)}</td>
            <td>${esc(r.room)}</td>
            <td><span class="modeBadge ${esc(r.mode)}">${esc(r.mode)}</span></td>
            <td>${r.mode !== 'Offline'
          ? `<button class="button sm" onclick="openLiveClassSimModal('${esc(r.subject)}','${esc(r.teacher)}','${esc(r.mode)}')">Join Class ↗</button>`
          : `<span class="pill">In-Person</span>`}</td>
          </tr>`)
    )}
      </div>
    `;
  } else if (studentModule === 'Attendance') {
    const a = p.attendanceSummary;
    modContent = `
      <div class="stats-grid">
        ${stat('Overall Attendance', a.rate, p.institutionName)}
        ${stat('Days Present', a.present, 'Verified attendance')}
        ${stat('Days Absent', a.absent, 'Excused / medical')}
        ${stat('Late Arrivals', a.late, 'Recorded check-ins')}
      </div>
      <div class="panel">
        <h3>Subject-wise Attendance Summary</h3>
        ${table(
      ['Code', 'Subject / Course', 'Instructor', 'Mode', 'Attendance %'],
      (p.classes || []).map(c => `<tr>
            <td><b>${esc(c.code)}</b></td>
            <td><b>${esc(c.name)}</b></td>
            <td>${esc(c.teacher)}</td>
            <td><span class="modeBadge ${esc(c.mode)}">${esc(c.mode)}</span></td>
            <td><span class="pill">${esc(c.attendance)}</span></td>
          </tr>`)
    )}
      </div>
      <div class="panel">
        <h3>Recent Daily Attendance Log</h3>
        ${table(
      ['Date', 'Subject / Session', 'Status', 'Remarks'],
      (p.attendanceLogs || []).map(l => `<tr>
            <td><b>${esc(l.date)}</b></td>
            <td>${esc(l.subject)}</td>
            <td>${status(l.status)}</td>
            <td class="muted">${esc(l.remark)}</td>
          </tr>`)
    )}
      </div>
    `;
  } else if (studentModule === 'Homework') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Homework &amp; Assignments — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">View teacher instructions, submit your homework files/answers, and check evaluation feedback.</p>
          </div>
        </div>
        ${table(
      ['Subject', 'Assignment Title', 'Assigned By', 'Due Date', 'Status', 'Score / Max', 'Action'],
      (p.homework || []).map(h => `<tr>
            <td><b>${esc(h.subject)}</b></td>
            <td>
              <b>${esc(h.title)}</b>
              <div class="muted">${esc(h.instructions)}</div>
              ${h.feedback ? `<div style="font-size:11px;color:var(--green);margin-top:3px">💬 <b>Teacher Feedback:</b> ${esc(h.feedback)}</div>` : ''}
            </td>
            <td>${esc(h.assignedBy)}</td>
            <td>${esc(h.dueDate)}</td>
            <td>${status(h.status)}</td>
            <td><b>${h.marksObtained !== null ? `${h.marksObtained} / ${h.maxMarks}` : `— / ${h.maxMarks}`}</b></td>
            <td>
              <button class="${h.status === 'Pending' ? 'button sm' : 'table-button'}" onclick="openStudentHomeworkModal('${h.id}')">
                ${h.status === 'Pending' ? '📤 Submit Now' : 'View / Update'}
              </button>
            </td>
          </tr>`)
    )}
      </div>
    `;
  } else if (studentModule === 'Learning Materials') {
    const subjects = ['All', ...new Set((p.materials || []).map(m => m.subject))];
    const list = (p.materials || []).filter(m => studentMaterialFilter === 'All' || m.subject === studentMaterialFilter);
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Learning Materials &amp; Resources — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Lecture notes, PDFs, slides, datasets and recorded video lessons shared by your teachers.</p>
          </div>
        </div>
        <div class="chips" style="margin:0 0 16px">
          ${subjects.map(s => `<button class="chip ${studentMaterialFilter === s ? 'active' : ''}" onclick="studentMaterialFilter='${s}';renderStudentDashboard()">${esc(s)}</button>`).join('')}
        </div>
        ${table(
      ['Title', 'Subject', 'Format', 'Shared By', 'Date & Size', 'Action'],
      list.map(m => `<tr>
            <td><b>${esc(m.title)}</b><div class="muted">${esc(m.summary)}</div></td>
            <td>${esc(m.subject)}</td>
            <td><span class="verifiedBadge">${esc(m.type)}</span></td>
            <td>${esc(m.teacher)}</td>
            <td>${esc(m.date)} · ${esc(m.size)}</td>
            <td><button class="button sm" onclick="openMaterialPreviewModal('${m.id}')">Preview / Download</button></td>
          </tr>`)
    )}
      </div>
    `;
  } else if (studentModule === 'Examinations') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Examinations &amp; Admit Cards — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Upcoming examination routine, exam hall allocation, syllabus and digital admit card.</p>
          </div>
          <button class="button sm" onclick="openStudentAdmitCardModal()">🪪 Preview &amp; Print Admit Card</button>
        </div>
        ${table(
      ['Examination', 'Subject / Course', 'Date & Time', 'Venue / Seat', 'Syllabus', 'Max Marks', 'Status'],
      (p.exams || []).map(x => `<tr>
            <td><b>${esc(x.name)}</b></td>
            <td><b>${esc(x.subject)}</b></td>
            <td>${esc(x.date)}<div class="muted">${esc(x.time)}</div></td>
            <td>${esc(x.room)}</td>
            <td class="muted">${esc(x.syllabus)}</td>
            <td>${esc(x.maxMarks)}</td>
            <td>${status(x.status)}</td>
          </tr>`)
    )}
      </div>
    `;
  } else if (studentModule === 'Results') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Published Academic Results &amp; Transcripts — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Cumulative Standing: <b>${esc(p.gpaLabel)}</b> · View subject-wise marks and print official report cards.</p>
          </div>
        </div>
        ${(p.results || []).map(res => `
          <div class="panel" style="background:#f9fdfb">
            <div class="panel-head">
              <div>
                <h4>🏆 ${esc(res.examName)} (${esc(res.term)})</h4>
                <div class="muted">Published: ${esc(res.publishedDate)} · Merit Position: <b>${esc(res.position)}</b></div>
              </div>
              <div class="btnrow">
                <span class="ratingPill" style="font-size:13px">GPA / Score: ${esc(res.gpa)} (${esc(res.grade)})</span>
                <button class="button sm" onclick="openStudentReportCardModal('${res.id}')">🖨️ View &amp; Print Report Card</button>
              </div>
            </div>
            ${table(
      ['Code', 'Subject / Course', 'Written / Theory', 'MCQ / Lab', 'Total Marks', 'Grade', 'Grade Point'],
      (res.Breakdown || []).map(b => `<tr>
                <td><b>${esc(b.code)}</b></td>
                <td><b>${esc(b.subject)}</b></td>
                <td>${esc(b.written)}</td>
                <td>${esc(b.mcq)}</td>
                <td><b>${esc(b.total)} / ${esc(b.max)}</b></td>
                <td><span class="pill">${esc(b.letter)}</span></td>
                <td><b>${esc(b.gp)}</b></td>
              </tr>`)
    )}
          </div>
        `).join('')}
      </div>
    `;
  } else if (studentModule === 'Certificates') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Issued Certificates &amp; Achievements — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Digital verifiable certificates issued to your personal academic record.</p>
          </div>
        </div>
        <div class="membershipGrid">
          ${(p.certificates || []).map(c => `
            <div class="certCard">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
                  <span class="verifiedBadge">📜 ${esc(c.type)}</span>
                  <small class="muted">Serial: <b>${esc(c.serialNo)}</b></small>
                </div>
                <h3 style="font-size:16px;margin:0 0 6px">${esc(c.title)}</h3>
                <p class="muted" style="line-height:1.6;margin:0 0 8px">${esc(c.description)}</p>
                <div class="muted" style="font-size:11px">Issued: <b>${esc(c.issueDate)}</b> · Signed by: <b>${esc(c.signatory)}</b></div>
              </div>
              <div class="btnrow">
                <button class="button sm" onclick="openCertificatePreviewModal('${c.id}')">Preview &amp; Download Certificate ↗</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else if (studentModule === 'Academic History') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Multi-Institution Academic History</h3>
            <p class="muted" style="margin:4px 0 0">Complete lifelong academic timeline linked to your Unified Personal Account (${esc(acc.name)}).</p>
          </div>
        </div>
        ${table(
      ['Academic Period', 'Institution Name', 'Category', 'Class / Degree / Program', 'GPA / Result', 'Status'],
      (db.studentPortal.academicHistory || []).map(h => `<tr>
            <td><b>${esc(h.period)}</b></td>
            <td><b>${esc(h.institution)}</b></td>
            <td><span class="verifiedBadge">${iconFor[h.type] || '🏫'} ${esc(h.type)}</span></td>
            <td>${esc(h.program)}</td>
            <td><b>${esc(h.result)}</b></td>
            <td><span class="pill">${esc(h.status)}</span></td>
          </tr>`)
    )}
      </div>
    `;
  } else if (studentModule === 'Academic Calendar') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Academic Calendar &amp; Institutional Events — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Upcoming examination dates, assignment deadlines, holidays and campus events.</p>
          </div>
        </div>
        ${table(
      ['Date', 'Event / Milestone Title', 'Category'],
      (p.calendar || []).map(ev => `<tr>
            <td><b>${esc(ev.date)}</b></td>
            <td><b>${esc(ev.title)}</b></td>
            <td><span class="pill">${esc(ev.type)}</span></td>
          </tr>`)
    )}
      </div>
    `;
  } else if (studentModule === 'Fees and Payments') {
    const totalBilled = (p.fees || []).reduce((s, f) => s + Number(f.amount), 0);
    const totalPaid = (p.fees || []).reduce((s, f) => s + Number(f.paid), 0);
    const totalDue = Math.max(0, totalBilled - totalPaid);

    modContent = `
      <div class="stats-grid">
        ${stat('Total Assigned Fees', money(totalBilled), p.institutionName)}
        ${stat('Total Paid', money(totalPaid), 'Verified receipts')}
        ${stat('Current Due Balance', money(totalDue), totalDue ? 'Action required' : 'No dues')}
        ${stat('Invoices', (p.fees || []).length, 'Academic session ' + p.session)}
      </div>
      <div class="panel">
        <div class="panel-head">
          <h3>Student Fee Invoices &amp; Payment History</h3>
        </div>
        ${table(
      ['Invoice ID', 'Fee Description', 'Category', 'Due Date', 'Total', 'Paid', 'Due', 'Status', 'Action'],
      (p.fees || []).map(f => {
        const due = Math.max(0, Number(f.amount) - Number(f.paid));
        return `<tr>
              <td><b>${esc(f.id)}</b></td>
              <td><b>${esc(f.title)}</b>${f.paidDate ? `<div class="muted">Paid via ${esc(f.method)} on ${esc(f.paidDate)}</div>` : ''}</td>
              <td>${esc(f.category)}</td>
              <td>${esc(f.dueDate)}</td>
              <td>${money(f.amount)}</td>
              <td>${money(f.paid)}</td>
              <td><b>${money(due)}</b></td>
              <td>${status(f.status)}</td>
              <td>
                ${due > 0
            ? `<button class="button sm" onclick="openStudentFeePayModal('${f.id}')">Pay ${money(due)}</button>`
            : `<button class="table-button" onclick="openStudentFeeReceiptModal('${f.id}')">Receipt</button>`}
              </td>
            </tr>`;
      })
    )}
      </div>
    `;
  } else if (studentModule === 'Teacher Communication') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Teacher &amp; Instructor Communication — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Ask academic questions, clarify homework instructions, or message your course teachers directly.</p>
          </div>
          <button class="button sm" onclick="openNewTeacherMessageModal()">+ New Message to Teacher</button>
        </div>
        ${(p.messages || []).map(m => `
          <div class="msgThreadBox">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
              <div>
                <b style="font-size:14px">${esc(m.subject)}</b>
                <div class="muted">With <b>${esc(m.teacher)}</b> (${esc(m.role)})</div>
              </div>
              <small class="muted">Updated: ${esc(m.updatedAt)}</small>
            </div>
            <div>
              ${(m.thread || []).map(t => `
                <div class="msgBubble ${t.sender === 'student' ? 'student' : 'teacher'}">
                  <b>${esc(t.author)}:</b> ${esc(t.text)}
                  <div class="muted" style="font-size:10px;margin-top:3px">${esc(t.time)}</div>
                </div>
              `).join('')}
            </div>
            <form onsubmit="submitStudentMessageReply(event,'${m.id}')" style="display:flex;gap:8px;margin-top:10px">
              <input name="replyText" required placeholder="Write a reply to ${esc(m.teacher)}..." style="flex:1;padding:9px 12px;border:1px solid var(--line);border-radius:9px;font-size:12px">
              <button class="button sm" type="submit">Send Reply</button>
            </form>
          </div>
        `).join('')}
      </div>
    `;
  } else if (studentModule === 'Notifications') {
    const list = acc.notifications || [];
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <h3>Student Notifications (${list.length})</h3>
          <button class="button ghost sm" onclick="markAllPersonalNotifsRead()">Mark all as read ✓</button>
        </div>
        <div class="notice-list">
          ${list.map(n => `
            <article style="background:${n.read ? '#fff' : '#f2fbf6'}">
              <div style="display:flex;justify-content:space-between">
                <b>${n.read ? '' : '🟢 '}${esc(n.title)}</b>
                <small class="muted">${esc(n.date)}</small>
              </div>
              <p>${esc(n.body)}</p>
            </article>
          `).join('')}
        </div>
      </div>
    `;
  } else if (studentModule === 'Personal Profile') {
    const avatars = ['🎓', '👩‍🎓', '👨‍🎓', '👨‍🏫', '👩‍🏫', '👪', '💼', '🏛️'];
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Student Personal &amp; Academic Profile</h3>
            <p class="muted" style="margin:4px 0 0">Connected to your Unified Personal Account (${esc(acc.id)}). Changes saved here update your personal account across Education.bd.</p>
          </div>
          <button class="button ghost sm" onclick="accountTab='Profile';openPersonalAccountDashboard()">Open Personal Account Hub ↗</button>
        </div>
        <div class="two-col">
          <div class="panel" style="margin:0">
            <h4>Edit Personal Identity &amp; Contact</h4>
            <form onsubmit="savePersonalProfileUpdate(event)">
              <div class="field">
                <label>Avatar</label>
                <div class="avatarPickerGrid">
                  ${avatars.map(av => `<button type="button" class="avatarOption ${acc.avatar === av ? 'selected' : ''}" onclick="updateAccountAvatar('${av}')">${av}</button>`).join('')}
                </div>
              </div>
              <div class="formgrid">
                <div class="field"><label>Full Name *</label><input name="name" required value="${esc(acc.name)}"></div>
                <div class="field"><label>Date of Birth *</label><input name="dob" type="date" required value="${esc(acc.dob)}"></div>
                <div class="field"><label>Email *</label><input name="email" type="email" required value="${esc(acc.email)}"></div>
                <div class="field"><label>Mobile Phone *</label><input name="phone" required value="${esc(acc.phone)}"></div>
                <div class="field"><label>Blood Group</label><input name="bloodGroup" value="${esc(acc.bloodGroup || 'A+')}"></div>
                <div class="field"><label>Guardian / Emergency Contact</label><input name="emergencyContact" value="${esc(acc.emergencyContact || '')}"></div>
                <div class="field wide"><label>Present Address</label><input name="address" value="${esc(acc.address)}"></div>
              </div>
              <button class="button sm" type="submit">Save Profile Changes ✓</button>
            </form>
          </div>
          <div class="panel" style="margin:0">
            <h4>Current Institution Academic Profile</h4>
            <div style="font-size:12px;line-height:2.1">
              <div><b>Active Institution:</b> ${esc(p.institutionName)} (${esc(p.institutionType)})</div>
              <div><b>Student ID:</b> ${esc(p.studentId)}</div>
              <div><b>Program / Class:</b> ${esc(p.programLabel)}</div>
              <div><b>Academic Session:</b> ${esc(p.session)}</div>
              <div><b>Advisor / Class Teacher:</b> ${esc(p.advisor)}</div>
              <div><b>Current Standing:</b> <span class="pill">${esc(p.gpaLabel)}</span></div>
              <div><b>Identity Verification:</b> <span class="verifiedBadge">✓ ${esc(acc.verificationStatus)}</span></div>
              <div><b>Total Enrolled Institutions:</b> ${mems.length} campuses</div>
            </div>
            <div class="btnrow" style="margin-top:14px">
              <button class="button ghost sm" onclick="navigateStudentModule('Academic History')">View Academic History</button>
              <button class="button ghost sm" onclick="navigateStudentModule('Certificates')">View Certificates</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  root.innerHTML = `
    <div class="studentHeroBar">
      <div class="studentHeroIdentity">
        <div class="studentHeroAvatar">${esc(acc.avatar || '👩‍🎓')}</div>
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <span class="verifiedBadge" style="background:#ffffff24;color:#fff">🎓 STUDENT DASHBOARD</span>
            <span class="verifiedBadge">ID: ${esc(p.studentId)}</span>
            <span class="verifiedBadge" style="background:#fff4d6;color:#8c5800">★ ${esc(p.gpaLabel)}</span>
          </div>
          <h1 style="font-size:22px;margin:5px 0 3px">${esc(acc.name)} — ${esc(p.institutionName)}</h1>
          <div style="font-size:12px;color:#d6f5e7">${esc(p.programLabel)} · Session ${esc(p.session)} · ${esc(p.advisor)}</div>
        </div>
      </div>

      <div class="studentInstSwitcherBox">
        <div>
          <label style="display:block">Switch Student Institution (${mems.length})</label>
          <select onchange="switchStudentInstitution(this.value)" aria-label="Switch Student Institution">
            ${mems.map(m => `<option value="${esc(m.id)}" ${activeMem && m.id === activeMem.id ? 'selected' : ''}>${iconFor[m.institutionType] || '🏫'} ${esc(m.institutionName)} (${esc(m.institutionType)})</option>`).join('')}
          </select>
        </div>
        <button class="button light sm" onclick="openPersonalAccountDashboard()">👤 Personal Account</button>
      </div>
    </div>

    <div class="studentShell">
      <aside class="studentSidebar">
        ${sidebarHTML}
      </aside>
      <div>
        <div class="demoTitle" style="margin-bottom:14px">
          <div>
            <div class="admin-crumb">শিক্ষার্থী পোর্টাল / ${esc(p.institutionName)} / ${esc(bnStudentModule(studentModule))}</div>
            <h2>${esc(bnStudentModule(studentModule))}</h2>
          </div>
          <div class="btnrow">
            <button class="button ghost sm" onclick="openPublicProfile('${p.institutionId}')">🏛️ ক্যাম্পাস প্রোফাইল</button>
            <button class="button ghost sm" onclick="navigateStudentModule('My Institutions')">🔄 প্রতিষ্ঠান পরিবর্তন</button>
          </div>
        </div>
        ${modContent}
      </div>
    </div>
  `;
  if (typeof localizeDomToBangla === 'function') localizeDomToBangla(root);
}

// ==================== STEP 3 INTERACTIVE STUDENT WORKFLOW MODALS ====================

function openStudentHomeworkModal(hwId) {
  const ctx = getActiveStudentContext();
  const p = ctx.portalData;
  const h = (p.homework || []).find(x => x.id === hwId);
  if (!h) return;

  modal(`
    <span class="pill ${esc(h.status)}">${esc(h.status)}</span>
    <h2 style="margin-top:8px">${esc(h.title)}</h2>
    <p class="muted">${esc(h.subject)} · Assigned by <b>${esc(h.assignedBy)}</b> · Due: <b>${esc(h.dueDate)}</b> · Max Marks: <b>${esc(h.maxMarks)}</b></p>
    <div class="panel" style="font-size:12px;line-height:1.7">
      <b>Teacher Instructions:</b><br>${esc(h.instructions)}
      ${h.feedback ? `<div style="margin-top:8px;color:var(--green)"><b>Evaluation Feedback:</b> ${esc(h.feedback)}</div>` : ''}
    </div>
    <form onsubmit="submitStudentHomeworkForm(event,'${h.id}')">
      <div class="field">
        <label>Your Written Answer / Submission Notes *</label>
        <textarea name="submissionText" rows="3" required placeholder="Type your solution summary, link, or notes for ${esc(h.assignedBy)}...">${esc(h.submissionText || '')}</textarea>
      </div>
      <div class="field">
        <label>Attach Assignment File (PDF / Image / ZIP Simulation) *</label>
        <input name="submissionFile" required value="${esc(h.submissionFile || (h.id + '_Solution_Upload.pdf'))}">
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Cancel</button>
        <button class="button" type="submit">📤 Submit Homework to Teacher →</button>
      </footer>
    </form>
  `);
}

function submitStudentHomeworkForm(e, hwId) {
  e.preventDefault();
  const ctx = getActiveStudentContext();
  const p = ctx.portalData;
  const h = (p.homework || []).find(x => x.id === hwId);
  if (!h) return;
  const d = Object.fromEntries(new FormData(e.target).entries());
  h.submissionText = d.submissionText.trim();
  h.submissionFile = d.submissionFile.trim();
  h.submittedAt = today();
  if (h.status === 'Pending') {
    h.status = 'Submitted';
    h.feedback = 'Submitted on ' + h.submittedAt + ' — awaiting teacher grading.';
  }
  persist(`Homework "${h.title}" submitted by student at ${p.institutionName}`);
  closeModal();
  refresh();
  notify('Homework submitted successfully!');
}

function openLiveClassSimModal(subject, teacher, mode) {
  modal(`
    <div style="text-align:center;padding:10px">
      <span class="modeBadge ${esc(mode)}">● ${esc(mode)} Live Classroom</span>
      <h2 style="margin:10px 0 4px">${esc(subject)}</h2>
      <p class="muted">Instructor: <b>${esc(teacher)}</b> · Interactive Virtual Classroom Simulation</p>
      <div class="panel" style="background:#0a362e;color:#fff;padding:28px;border-radius:14px;margin:14px 0">
        <div style="font-size:38px;margin-bottom:8px">🎥</div>
        <b>Live Stream Active · Screen Sharing Enabled</b>
        <div style="font-size:11px;color:#b2dfd0;margin-top:6px">Audio: Connected · Attendance: Automatically Recorded ✓</div>
      </div>
      <div class="btnrow" style="justify-content:center">
        <button class="button ghost" onclick="notify('Hand raised in live session')">✋ Raise Hand</button>
        <button class="button" onclick="closeModal();notify('Attendance logged for live session')">Leave Classroom</button>
      </div>
    </div>
  `);
}

function openMaterialPreviewModal(matId) {
  const ctx = getActiveStudentContext();
  const m = (ctx.portalData.materials || []).find(x => x.id === matId);
  if (!m) return;
  modal(`
    <span class="verifiedBadge">${esc(m.type)}</span>
    <h2 style="margin-top:8px">${esc(m.title)}</h2>
    <p class="muted">${esc(m.subject)} · Uploaded by <b>${esc(m.teacher)}</b> · ${esc(m.date)} (${esc(m.size)})</p>
    <div class="panel" style="font-size:12px;line-height:1.75">
      <b>Resource Summary:</b><br>${esc(m.summary)}
      <div style="margin-top:12px;padding:12px;background:#f4faf7;border-radius:10px;border:1px solid var(--line)">
        📄 <b>Preview Ready:</b> Full study resource is available for offline reading in this demo.
      </div>
    </div>
    <footer>
      <button class="button ghost" onclick="closeModal()">Close</button>
      <button class="button" onclick="closeModal();notify('Downloaded ' + '${esc(m.title)}')">⬇ Download Resource (${esc(m.size)})</button>
    </footer>
  `);
}

function openStudentAdmitCardModal() {
  const ctx = getActiveStudentContext();
  const acc = ctx.account;
  const p = ctx.portalData;
  modal(`
    <div class="certPreviewFrame" style="text-align:left">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid var(--green);padding-bottom:10px;margin-bottom:12px">
        <div>
          <b style="font-size:17px;color:var(--deep)">${iconFor[p.institutionType] || '🏫'} ${esc(p.institutionName)}</b>
          <div class="muted">EXAMINATION ADMIT CARD · SESSION ${esc(p.session)}</div>
        </div>
        <span class="verifiedBadge">✓ Cleared for Exam</span>
      </div>
      <div class="formgrid" style="font-size:12px;line-height:1.8">
        <div><b>Examinee Name:</b> ${esc(acc.name)}</div>
        <div><b>Student ID:</b> ${esc(p.studentId)}</div>
        <div><b>Program / Class:</b> ${esc(p.programLabel)}</div>
        <div><b>Personal Account ID:</b> ${esc(acc.id)}</div>
      </div>
      <h4 style="font-size:12px;margin:12px 0 6px">Registered Examination Papers</h4>
      ${table(
    ['Subject / Paper', 'Date & Time', 'Venue / Seat'],
    (p.exams || []).map(x => `<tr><td><b>${esc(x.subject)}</b></td><td>${esc(x.date)} · ${esc(x.time)}</td><td>${esc(x.room)}</td></tr>`)
  )}
    </div>
    <footer>
      <button class="button ghost" onclick="closeModal()">Close</button>
      <button class="button" onclick="window.print()">🖨️ Print Admit Card</button>
    </footer>
  `);
}

function openStudentReportCardModal(resId) {
  const ctx = getActiveStudentContext();
  const acc = ctx.account;
  const p = ctx.portalData;
  const res = (p.results || []).find(r => r.id === resId) || p.results?.[0];
  if (!res) return;
  modal(`
    <div class="certPreviewFrame" style="text-align:left">
      <div style="text-align:center;border-bottom:2px solid var(--green);padding-bottom:10px;margin-bottom:12px">
        <b style="font-size:18px;color:var(--deep)">${iconFor[p.institutionType] || '🏫'} ${esc(p.institutionName)}</b>
        <div class="muted">OFFICIAL ACADEMIC REPORT CARD / TRANSCRIPT · ${esc(res.examName)}</div>
      </div>
      <div class="formgrid" style="font-size:12px;margin-bottom:10px">
        <div><b>Student:</b> ${esc(acc.name)} (${esc(p.studentId)})</div>
        <div><b>Program:</b> ${esc(p.programLabel)}</div>
        <div><b>GPA / Result:</b> <b>${esc(res.gpa)} (${esc(res.grade)})</b></div>
        <div><b>Merit Standing:</b> ${esc(res.position)}</div>
      </div>
      ${table(
    ['Code', 'Subject', 'Total Marks', 'Letter Grade', 'GP'],
    (res.Breakdown || []).map(b => `<tr><td>${esc(b.code)}</td><td><b>${esc(b.subject)}</b></td><td>${esc(b.total)} / ${esc(b.max)}</td><td>${esc(b.letter)}</td><td><b>${esc(b.gp)}</b></td></tr>`)
  )}
    </div>
    <footer>
      <button class="button ghost" onclick="closeModal()">Close</button>
      <button class="button" onclick="window.print()">🖨️ Print Transcript</button>
    </footer>
  `);
}

function openCertificatePreviewModal(certId) {
  const ctx = getActiveStudentContext();
  const acc = ctx.account;
  const p = ctx.portalData;
  const c = (p.certificates || []).find(x => x.id === certId);
  if (!c) return;
  modal(`
    <div class="certPreviewFrame">
      <div style="font-size:36px;margin-bottom:6px">🏅</div>
      <span class="eyebrow">EDUCATION.BD VERIFIED ACADEMIC CREDENTIAL</span>
      <h2 style="color:var(--deep);margin:8px 0 4px">${esc(p.institutionName)}</h2>
      <div class="muted" style="margin-bottom:14px">Serial No: <b>${esc(c.serialNo)}</b> · Issued: ${esc(c.issueDate)}</div>
      <p style="font-size:12px">This is to certify that</p>
      <h3 style="font-size:22px;color:var(--green);margin:6px 0">${esc(acc.name)}</h3>
      <p style="font-size:12px;color:#395449;max-width:460px;margin:8px auto 16px;line-height:1.7">${esc(c.description)}</p>
      <div style="border-top:1px solid var(--line);padding-top:10px;font-size:11px;color:var(--muted)">
        Authorized Signatory: <b>${esc(c.signatory)}</b>
      </div>
    </div>
    <footer>
      <button class="button ghost" onclick="closeModal()">Close</button>
      <button class="button" onclick="window.print()">🖨️ Download / Print Certificate</button>
    </footer>
  `);
}

function openStudentFeePayModal(feeId) {
  const ctx = getActiveStudentContext();
  const p = ctx.portalData;
  const f = (p.fees || []).find(x => x.id === feeId);
  if (!f) return;
  const due = Math.max(0, Number(f.amount) - Number(f.paid));

  modal(`
    <h2>Pay Student Fee Online (Simulated)</h2>
    <p class="muted">${esc(p.institutionName)} · Invoice <b>${esc(f.id)}</b></p>
    <div class="panel" style="font-size:12px;line-height:1.8">
      <div><b>Fee Head:</b> ${esc(f.title)}</div>
      <div><b>Total Amount:</b> ${money(f.amount)} · <b>Already Paid:</b> ${money(f.paid)}</div>
      <div><b>Remaining Due:</b> <b style="color:var(--green)">${money(due)}</b></div>
    </div>
    <form onsubmit="submitStudentFeePayment(event,'${f.id}')">
      <div class="formgrid">
        <div class="field">
          <label>Payment Amount (BDT) *</label>
          <input name="amount" type="number" min="1" max="${due}" value="${due}" required>
        </div>
        <div class="field">
          <label>Simulated Payment Method *</label>
          <select name="method">
            <option>bKash (demo)</option>
            <option>Nagad (demo)</option>
            <option>Bank Transfer / Card (demo)</option>
          </select>
        </div>
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Cancel</button>
        <button class="button" type="submit">Confirm Simulated Payment (${money(due)}) →</button>
      </footer>
    </form>
  `);
}

function submitStudentFeePayment(e, feeId) {
  e.preventDefault();
  const ctx = getActiveStudentContext();
  const p = ctx.portalData;
  const f = (p.fees || []).find(x => x.id === feeId);
  if (!f) return;
  const d = Object.fromEntries(new FormData(e.target).entries());
  const amt = Number(d.amount || 0);
  f.paid = Math.min(Number(f.amount), Number(f.paid) + amt);
  f.status = f.paid >= Number(f.amount) ? 'Paid' : 'Partial';
  f.method = d.method;
  f.paidDate = today();

  // Also record in shared db.payments for cross-dashboard consistency
  db.payments.unshift({
    id: uid('PAY'),
    invoiceId: f.id,
    amount: amt,
    method: d.method,
    date: today()
  });

  persist(`Student paid ${money(amt)} for ${f.title} (${f.id}) at ${p.institutionName}`);
  closeModal();
  refresh();
  notify(`Payment of ${money(amt)} confirmed! Receipt generated.`);
}

function openStudentFeeReceiptModal(feeId) {
  const ctx = getActiveStudentContext();
  const acc = ctx.account;
  const p = ctx.portalData;
  const f = (p.fees || []).find(x => x.id === feeId);
  if (!f) return;
  modal(`
    <h2>Student Payment Receipt</h2>
    <p class="muted">${esc(p.institutionName)} · Official Digital Receipt</p>
    <div class="panel" style="font-size:12px;line-height:1.9">
      <div><b>Invoice ID:</b> ${esc(f.id)}</div>
      <div><b>Student:</b> ${esc(acc.name)} (${esc(p.studentId)})</div>
      <div><b>Description:</b> ${esc(f.title)}</div>
      <div><b>Amount Paid:</b> <b>${money(f.paid)}</b></div>
      <div><b>Payment Method:</b> ${esc(f.method || 'Online')}</div>
      <div><b>Payment Date:</b> ${esc(f.paidDate || today())}</div>
      <div><b>Status:</b> <span class="pill">${esc(f.status)}</span></div>
    </div>
    <footer>
      <button class="button ghost" onclick="closeModal()">Close</button>
      <button class="button" onclick="window.print()">🖨️ Print Receipt</button>
    </footer>
  `);
}

function openNewTeacherMessageModal() {
  const ctx = getActiveStudentContext();
  const p = ctx.portalData;
  const teachers = [...new Set((p.classes || []).map(c => c.teacher))];
  modal(`
    <h2>Send Message to Teacher</h2>
    <p class="muted">${esc(p.institutionName)} · Direct Academic Communication</p>
    <form onsubmit="submitNewTeacherMessage(event)">
      <div class="field">
        <label>Select Teacher / Instructor *</label>
        <select name="teacher" required>
          ${teachers.map(t => `<option>${esc(t)}</option>`).join('')}
        </select>
      </div>
      <div class="field">
        <label>Subject / Topic *</label>
        <input name="subject" required placeholder="e.g. Question about upcoming lab assignment">
      </div>
      <div class="field">
        <label>Message *</label>
        <textarea name="text" rows="3" required placeholder="Write your question clearly..."></textarea>
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Cancel</button>
        <button class="button" type="submit">Send Message →</button>
      </footer>
    </form>
  `);
}

function submitNewTeacherMessage(e) {
  e.preventDefault();
  const ctx = getActiveStudentContext();
  const p = ctx.portalData;
  const d = Object.fromEntries(new FormData(e.target).entries());
  p.messages.unshift({
    id: uid('MSG'),
    teacher: d.teacher,
    role: 'Course Instructor',
    subject: d.subject.trim(),
    updatedAt: today() + ' Just now',
    thread: [
      { sender: 'student', author: ctx.account.name, text: d.text.trim(), time: today() + ' Just now' }
    ]
  });
  persist(`Sent message to ${d.teacher} at ${p.institutionName}`);
  closeModal();
  refresh();
  notify('Message sent to ' + d.teacher);
}

function submitStudentMessageReply(e, msgId) {
  e.preventDefault();
  const ctx = getActiveStudentContext();
  const p = ctx.portalData;
  const m = (p.messages || []).find(x => x.id === msgId);
  if (!m) return;
  const d = Object.fromEntries(new FormData(e.target).entries());
  m.thread.push({
    sender: 'student',
    author: ctx.account.name,
    text: d.replyText.trim(),
    time: today() + ' Just now'
  });
  m.updatedAt = today() + ' Just now';
  persist(`Replied to ${m.teacher} in Teacher Communication`);
  refresh();
  notify('Reply posted');
}

function openStudentAdmissionTrackModal(appId) {
  const a = by(db.admissions, appId);
  if (!a) return;
  const inv = a.invoiceId ? by(db.invoices, a.invoiceId) : null;
  const paid = inv ? paidFor(inv.id) : 0;
  const due = inv ? Math.max(0, Number(inv.amount) - paid) : 0;
  modal(`
    <h2>Admission Application Tracker</h2>
    <p class="muted">Application ID: <b>${esc(a.id)}</b> · ${esc(a.institutionName || db.institute.name)}</p>
    <div class="panel" style="font-size:12px;line-height:1.9">
      <div><b>Applicant Name:</b> ${esc(a.name)}</div>
      <div><b>Applied Class / Program:</b> ${esc(a.class)}</div>
      <div><b>Guardian:</b> ${esc(a.guardian)} (${esc(a.phone)})</div>
      <div><b>Current Status:</b> ${status(a.status)}</div>
      ${inv ? `<div><b>Admission Invoice:</b> ${esc(inv.id)} · Total: ${money(inv.amount)} · Paid: ${money(paid)} · Due: <b>${money(due)}</b></div>` : ''}
    </div>
    <footer>
      <button class="button ghost" onclick="closeModal()">Close</button>
      ${(inv && due > 0) ? `<button class="button" onclick="openPayment('${inv.id}')">Pay Admission Fee (${money(due)}) →</button>` : ''}
    </footer>
  `);
}

// Re-render homepage portals and header context bar now that Step 3 overrides are registered
renderPortals();
renderTopHeaderAuthAndContextBar();

// ==================== STEP 04: INDEPENDENT TEACHER DASHBOARD (19 MODULES) ====================

const TEACHER_MODULES = [
  ['📊', 'Overview', 'TEACHING WORKSPACE'],
  ['🏛️', 'My Institutions', 'TEACHING WORKSPACE'],
  ['🏫', 'My Classes', 'TEACHING WORKSPACE'],
  ['📚', 'My Subjects', 'TEACHING WORKSPACE'],
  ['🎓', 'My Students', 'TEACHING WORKSPACE'],
  ['🗓️', 'Class Schedule', 'CLASSROOM OPERATIONS'],
  ['✅', 'Attendance Management', 'CLASSROOM OPERATIONS'],
  ['➕', 'Homework Creation', 'CLASSROOM OPERATIONS'],
  ['📝', 'Assignment Management', 'CLASSROOM OPERATIONS'],
  ['📥', 'Submission Review', 'CLASSROOM OPERATIONS'],
  ['📂', 'Learning Materials', 'CLASSROOM OPERATIONS'],
  ['🧪', 'Examination Management', 'EXAMS & EVALUATION'],
  ['✍️', 'Marks Entry', 'EXAMS & EVALUATION'],
  ['🏆', 'Result Management', 'EXAMS & EVALUATION'],
  ['👪', 'Guardian Communication', 'ENGAGEMENT & RECORDS'],
  ['📅', 'Academic Calendar', 'ENGAGEMENT & RECORDS'],
  ['📜', 'Teaching History', 'ENGAGEMENT & RECORDS'],
  ['🔔', 'Notifications', 'ACCOUNT'],
  ['🪪', 'Personal Profile', 'ACCOUNT']
];

const INITIAL_TEACHER_PORTAL_DATA = {
  byInstitution: {
    'INST-101': {
      institutionId: 'INST-101',
      institutionName: 'Green Valley Academy',
      institutionType: 'School',
      employeeId: 'EMP-201',
      designation: 'Senior Mathematics & ICT Teacher',
      department: 'Department of Mathematics & Science',
      session: '2026–2027',
      assignedClasses: [
        { id: 'TCLS-101', name: 'Grade 8 · Section A', subjectCode: 'MAT-801', subjectName: 'General Mathematics', studentsCount: 38, schedule: 'Sun, Tue, Thu · 09:00 AM', room: 'Room 302', mode: 'Offline', avgAttendance: '95%' },
        { id: 'TCLS-102', name: 'Grade 8 · Section A', subjectCode: 'ICT-804', subjectName: 'Information & Communication Technology', studentsCount: 38, schedule: 'Tue, Thu · 12:15 PM', room: 'ICT Lab / Hybrid', mode: 'Hybrid', avgAttendance: '96%' },
        { id: 'TCLS-103', name: 'Grade 9 · Section B', subjectCode: 'MAT-901', subjectName: 'Higher Mathematics', studentsCount: 34, schedule: 'Sun, Mon, Wed · 11:00 AM', room: 'Room 405', mode: 'Offline', avgAttendance: '93%' }
      ],
      assignedSubjects: [
        { code: 'MAT-801', name: 'General Mathematics', classGroup: 'Grade 8 · Section A', weeklyClasses: 3, syllabusProgress: 78, topicsCovered: 'Algebraic Formulae, Circle Theorems (Ex 8.1–8.2), Practical Geometry', nextTopic: 'Trigonometric Ratios Introduction' },
        { code: 'ICT-804', name: 'Information & Communication Technology', classGroup: 'Grade 8 · Section A', weeklyClasses: 2, syllabusProgress: 84, topicsCovered: 'Computer Networks, Cyber Safety, HTML & Web Tables', nextTopic: 'Spreadsheet Formulas & Charts' },
        { code: 'MAT-901', name: 'Higher Mathematics', classGroup: 'Grade 9 · Section B', weeklyClasses: 3, syllabusProgress: 70, topicsCovered: 'Set & Functions, Algebraic Expressions, Planar Vector Geometry', nextTopic: 'Infinite Series & Logarithms' }
      ],
      students: [
        { id: 'STD-1001', name: 'Ayesha Rahman', classGroup: 'Grade 8 · Section A', roll: '12', attendanceRate: '96%', currentGrade: 'A+ (96%)', guardianName: 'Khaled Rahman', guardianPhone: '01700-000001', status: 'Active', teacherNote: 'Consistently top performer in geometry and analytical riders.' },
        { id: 'STD-1004', name: 'Rafiul Karim', classGroup: 'Grade 8 · Section A', roll: '05', attendanceRate: '92%', currentGrade: 'A (84%)', guardianName: 'Fazlul Karim', guardianPhone: '01711-334499', status: 'Active', teacherNote: 'Strong in algebra; needs extra practice in circle proofs.' },
        { id: 'STD-1005', name: 'Sumaiya Akter', classGroup: 'Grade 8 · Section A', roll: '08', attendanceRate: '94%', currentGrade: 'A+ (91%)', guardianName: 'Rehana Akter', guardianPhone: '01819-221100', status: 'Active', teacherNote: 'Excellent HTML coding lab assignments.' },
        { id: 'STD-1002', name: 'Tanvir Hasan', classGroup: 'Grade 9 · Section B', roll: '07', attendanceRate: '91%', currentGrade: 'A (82%)', guardianName: 'Samira Hasan', guardianPhone: '01700-000002', status: 'Active', teacherNote: 'Good vector geometry problem solver.' },
        { id: 'STD-1006', name: 'Nabil Chowdhury', classGroup: 'Grade 9 · Section B', roll: '03', attendanceRate: '89%', currentGrade: 'A- (75%)', guardianName: 'Imran Chowdhury', guardianPhone: '01911-887766', status: 'Active', teacherNote: 'Improving steadily in weekly quizzes.' }
      ],
      schedule: [
        { day: 'Sunday', time: '09:00 AM – 09:50 AM', classGroup: 'Grade 8 · Section A', subject: 'General Mathematics (MAT-801)', room: 'Room 302', mode: 'Offline' },
        { day: 'Sunday', time: '11:00 AM – 11:50 AM', classGroup: 'Grade 9 · Section B', subject: 'Higher Mathematics (MAT-901)', room: 'Room 405', mode: 'Offline' },
        { day: 'Monday', time: '11:00 AM – 11:50 AM', classGroup: 'Grade 9 · Section B', subject: 'Higher Mathematics (MAT-901)', room: 'Room 405', mode: 'Offline' },
        { day: 'Tuesday', time: '09:00 AM – 09:50 AM', classGroup: 'Grade 8 · Section A', subject: 'General Mathematics (MAT-801)', room: 'Room 302', mode: 'Offline' },
        { day: 'Tuesday', time: '12:15 PM – 01:05 PM', classGroup: 'Grade 8 · Section A', subject: 'ICT & Coding Lab (ICT-804)', room: 'ICT Lab + Live Stream', mode: 'Hybrid' },
        { day: 'Wednesday', time: '11:00 AM – 11:50 AM', classGroup: 'Grade 9 · Section B', subject: 'Higher Mathematics (MAT-901)', room: 'Room 405', mode: 'Offline' },
        { day: 'Thursday', time: '09:00 AM – 09:50 AM', classGroup: 'Grade 8 · Section A', subject: 'General Mathematics Weekly Quiz', room: 'Room 302', mode: 'Offline' },
        { day: 'Thursday', time: '12:15 PM – 01:05 PM', classGroup: 'Grade 8 · Section A', subject: 'ICT Digital Citizenship (ICT-804)', room: 'Online Virtual Room', mode: 'Online' }
      ],
      attendanceRecords: {
        '2026-11-24__Grade 8 · Section A': {
          date: '2026-11-24',
          classGroup: 'Grade 8 · Section A',
          subject: 'General Mathematics',
          entries: {
            'STD-1001': { status: 'Present', remark: 'On time' },
            'STD-1004': { status: 'Present', remark: 'On time' },
            'STD-1005': { status: 'Late', remark: '5 mins late' }
          }
        }
      },
      assignments: [
        { id: 'SHW-101', classGroup: 'Grade 8 · Section A', subject: 'General Mathematics', title: 'Chapter 8: Circle Theorems & Riders (Ex 8.2)', dueDate: '2026-11-28', maxMarks: 20, status: 'Active', instructions: 'Solve questions 1 to 6 with neat geometric diagrams and upload a clear scan or text proof.', submissionsCount: 2 },
        { id: 'THW-102', classGroup: 'Grade 8 · Section A', subject: 'Information & Communication Technology', title: 'Practical Lab: Build an HTML Student Routine Table', dueDate: '2026-11-27', maxMarks: 25, status: 'Active', instructions: 'Use table, thead, tbody, tr, th, td tags with clean border styling.', submissionsCount: 2 },
        { id: 'THW-103', classGroup: 'Grade 9 · Section B', subject: 'Higher Mathematics', title: 'Planar Vector Proofs & Section Formula Problems', dueDate: '2026-11-25', maxMarks: 20, status: 'Active', instructions: 'Complete Exercise 12.1 problems 4 through 10.', submissionsCount: 1 }
      ],
      submissions: [
        { id: 'SUBM-1', assignmentId: 'SHW-101', assignmentTitle: 'Chapter 8: Circle Theorems & Riders (Ex 8.2)', classGroup: 'Grade 8 · Section A', subject: 'General Mathematics', studentId: 'STD-1001', studentName: 'Ayesha Rahman', submittedAt: '2026-11-24', file: 'Ayesha_Circle_Theorems_Ex8_2.pdf', answerText: 'Completed all 6 riders using cyclic quadrilateral and chord bisector theorems.', maxMarks: 20, marksObtained: null, status: 'Submitted', feedback: '' },
        { id: 'SUBM-2', assignmentId: 'SHW-101', assignmentTitle: 'Chapter 8: Circle Theorems & Riders (Ex 8.2)', classGroup: 'Grade 8 · Section A', subject: 'General Mathematics', studentId: 'STD-1005', studentName: 'Sumaiya Akter', submittedAt: '2026-11-24', file: 'Sumaiya_Geometry_Riders.pdf', answerText: 'Solved questions 1 to 5 with compass diagrams.', maxMarks: 20, marksObtained: 18, status: 'Evaluated', feedback: 'Very neat geometric constructions! Review rider #6.' },
        { id: 'SUBM-3', assignmentId: 'THW-102', assignmentTitle: 'Practical Lab: Build an HTML Student Routine Table', classGroup: 'Grade 8 · Section A', subject: 'Information & Communication Technology', studentId: 'STD-1001', studentName: 'Ayesha Rahman', submittedAt: '2026-11-23', file: 'Ayesha_Routine_Table.html', answerText: 'Created semantic HTML5 table for Grade 8 class routine.', maxMarks: 25, marksObtained: 24, status: 'Evaluated', feedback: 'Clean HTML structure and proper colspan usage!' },
        { id: 'SUBM-4', assignmentId: 'THW-103', assignmentTitle: 'Planar Vector Proofs & Section Formula Problems', classGroup: 'Grade 9 · Section B', subject: 'Higher Mathematics', studentId: 'STD-1002', studentName: 'Tanvir Hasan', submittedAt: '2026-11-23', file: 'Tanvir_Vectors_Ex12.pdf', answerText: 'Solved vector midpoint and centroid proofs.', maxMarks: 20, marksObtained: null, status: 'Submitted', feedback: '' }
      ],
      exams: [
        {
          id: 'TEX-101',
          name: 'Annual Final Examination 2026',
          classGroup: 'Grade 8 · Section A',
          subject: 'General Mathematics (MAT-801)',
          date: '2026-12-05',
          maxWritten: 70,
          maxMcq: 30,
          maxTotal: 100,
          status: 'Published',
          marks: {
            'STD-1001': { written: 67, mcq: 29 },
            'STD-1004': { written: 58, mcq: 26 },
            'STD-1005': { written: 63, mcq: 28 }
          }
        },
        {
          id: 'TEX-102',
          name: 'Class Test 3 — HTML & Cyber Safety',
          classGroup: 'Grade 8 · Section A',
          subject: 'Information & Communication Technology (ICT-804)',
          date: '2026-11-26',
          maxWritten: 30,
          maxMcq: 20,
          maxTotal: 50,
          status: 'Draft',
          marks: {
            'STD-1001': { written: 28, mcq: 19 },
            'STD-1004': { written: 24, mcq: 17 },
            'STD-1005': { written: 27, mcq: 18 }
          }
        },
        {
          id: 'TEX-103',
          name: 'Pre-Final Assessment — Vector Geometry',
          classGroup: 'Grade 9 · Section B',
          subject: 'Higher Mathematics (MAT-901)',
          date: '2026-12-02',
          maxWritten: 70,
          maxMcq: 30,
          maxTotal: 100,
          status: 'Draft',
          marks: {
            'STD-1002': { written: 60, mcq: 25 },
            'STD-1006': { written: 54, mcq: 22 }
          }
        }
      ],
      materials: [
        { id: 'TMAT-101', title: 'Grade 8 Geometry Theorem Formula Sheet (PDF)', classGroup: 'Grade 8 · Section A', subject: 'General Mathematics', type: 'PDF Note', date: '2026-11-20', size: '1.8 MB', summary: 'Complete visual summary of circle theorems, congruency rules, and algebraic identities.' },
        { id: 'TMAT-102', title: 'Recorded Class: Introduction to HTML & Web Tables', classGroup: 'Grade 8 · Section A', subject: 'Information & Communication Technology', type: 'Video Lecture', date: '2026-11-15', size: '38 mins', summary: 'Step-by-step walkthrough of creating structured HTML pages.' },
        { id: 'TMAT-103', title: 'Higher Math Chapter 12 Vector Proof Worked Examples', classGroup: 'Grade 9 · Section B', subject: 'Higher Mathematics', type: 'PDF Note', date: '2026-11-18', size: '2.4 MB', summary: 'Solved board creative questions on planar vectors.' }
      ],
      guardianMessages: [
        {
          id: 'GMSG-101',
          studentId: 'STD-1001',
          studentName: 'Ayesha Rahman (Grade 8 · Sec A)',
          guardianName: 'Khaled Rahman (Father)',
          phone: '01700-000001',
          subject: 'Appreciation & Olympiad Preparation Update',
          updatedAt: '2026-11-23 05:10 PM',
          thread: [
            { sender: 'teacher', author: 'Teacher', text: 'Assalamu Alaikum! Ayesha scored 96% in the latest Mathematics assessment and has been nominated for the Regional Math Olympiad camp.', time: '2026-11-23 04:30 PM' },
            { sender: 'guardian', author: 'Khaled Rahman', text: 'Wa Alaikum Assalam! Alhamdulillah, thank you so much for your guidance and encouragement.', time: '2026-11-23 05:10 PM' }
          ]
        },
        {
          id: 'GMSG-102',
          studentId: 'STD-1002',
          studentName: 'Tanvir Hasan (Grade 9 · Sec B)',
          guardianName: 'Samira Hasan (Mother)',
          phone: '01700-000002',
          subject: 'Higher Mathematics Practice Schedule',
          updatedAt: '2026-11-21 06:00 PM',
          thread: [
            { sender: 'teacher', author: 'Teacher', text: 'Greetings! Please ensure Tanvir completes the Chapter 12 Vector worksheet before Wednesday’s class.', time: '2026-11-21 06:00 PM' }
          ]
        }
      ],
      calendar: [
        { date: '2026-11-26', title: 'Grade 8 ICT Class Test 3', type: 'Assessment' },
        { date: '2026-11-28', title: 'Circle Theorem Homework Grading Deadline', type: 'Academic' },
        { date: '2026-12-03', title: 'Department of Mathematics Moderation Meeting', type: 'Faculty Meeting' },
        { date: '2026-12-05', title: 'Annual Final Examination Commences', type: 'Examination' }
      ]
    },

    'INST-102': {
      institutionId: 'INST-102',
      institutionName: 'Dhaka Imperial College',
      institutionType: 'College',
      employeeId: 'FAC-DIC-114',
      designation: 'Adjunct Lecturer in Higher Mathematics',
      department: 'HSC Science Division',
      session: '2026–2027',
      assignedClasses: [
        { id: 'TCLS-201', name: 'HSC 1st Year · Science Sec A', subjectCode: 'HMAT-101', subjectName: 'HSC Higher Mathematics 1st Paper', studentsCount: 65, schedule: 'Mon, Wed · 02:30 PM', room: 'Room 204', mode: 'Offline', avgAttendance: '94%' },
        { id: 'TCLS-202', name: 'HSC 2nd Year · Science Sec B', subjectCode: 'HMAT-202', subjectName: 'HSC Higher Mathematics 2nd Paper (Calculus & Conics)', studentsCount: 60, schedule: 'Fri, Sat · 04:00 PM', room: 'Online Live Studio', mode: 'Online', avgAttendance: '97%' }
      ],
      assignedSubjects: [
        { code: 'HMAT-101', name: 'HSC Higher Mathematics 1st Paper', classGroup: 'HSC 1st Year · Science Sec A', weeklyClasses: 2, syllabusProgress: 82, topicsCovered: 'Matrices, Determinants, Straight Lines, Circle & Permutations', nextTopic: 'Differential Calculus Limits & Continuity' },
        { code: 'HMAT-202', name: 'HSC Higher Mathematics 2nd Paper', classGroup: 'HSC 2nd Year · Science Sec B', weeklyClasses: 2, syllabusProgress: 90, topicsCovered: 'Complex Numbers, Conic Sections, Inverse Trigonometry, Statics', nextTopic: 'BUET & Board CQ Model Paper Review' }
      ],
      students: [
        { id: 'STD-DIC-301', name: 'Samiul Haque', classGroup: 'HSC 1st Year · Science Sec A', roll: '101', attendanceRate: '97%', currentGrade: 'A+ (94%)', guardianName: 'Anisul Haque', guardianPhone: '01712-909011', status: 'Active', teacherNote: 'Exceptional calculus and matrix problem speed.' },
        { id: 'STD-DIC-302', name: 'Farzana Yasmin', classGroup: 'HSC 1st Year · Science Sec A', roll: '104', attendanceRate: '95%', currentGrade: 'A+ (90%)', guardianName: 'Lutfur Rahman', guardianPhone: '01715-223311', status: 'Active', teacherNote: 'Very consistent in weekly CQ model tests.' },
        { id: 'STD-DIC-303', name: 'Mahir Labib', classGroup: 'HSC 2nd Year · Science Sec B', roll: '209', attendanceRate: '98%', currentGrade: 'A+ (95%)', guardianName: 'Shafiqul Alam', guardianPhone: '01817-445599', status: 'Active', teacherNote: 'Engineering admission aspirant with strong conics mastery.' }
      ],
      schedule: [
        { day: 'Monday', time: '02:30 PM – 04:00 PM', classGroup: 'HSC 1st Year · Science Sec A', subject: 'Higher Mathematics 1st Paper (HMAT-101)', room: 'Room 204', mode: 'Offline' },
        { day: 'Wednesday', time: '02:30 PM – 04:00 PM', classGroup: 'HSC 1st Year · Science Sec A', subject: 'Higher Mathematics 1st Paper (HMAT-101)', room: 'Room 204', mode: 'Offline' },
        { day: 'Friday', time: '04:00 PM – 06:00 PM', classGroup: 'HSC 2nd Year · Science Sec B', subject: 'Higher Mathematics 2nd Paper Crash (HMAT-202)', room: 'Online Live Studio', mode: 'Online' },
        { day: 'Saturday', time: '04:00 PM – 06:00 PM', classGroup: 'HSC 2nd Year · Science Sec B', subject: 'HSC Board CQ Solving Workshop', room: 'Online Live Studio', mode: 'Online' }
      ],
      attendanceRecords: {},
      assignments: [
        { id: 'THW-201', classGroup: 'HSC 1st Year · Science Sec A', subject: 'HSC Higher Mathematics 1st Paper', title: 'Differential Calculus: Limits & First Principles (Sheet #7)', dueDate: '2026-11-29', maxMarks: 30, status: 'Active', instructions: 'Solve all 10 Dhaka Board creative questions on limits and derivatives.', submissionsCount: 1 }
      ],
      submissions: [
        { id: 'SUBM-201', assignmentId: 'THW-201', assignmentTitle: 'Differential Calculus: Limits & First Principles (Sheet #7)', classGroup: 'HSC 1st Year · Science Sec A', subject: 'HSC Higher Mathematics 1st Paper', studentId: 'STD-DIC-301', studentName: 'Samiul Haque', submittedAt: '2026-11-24', file: 'Samiul_Calculus_Sheet7.pdf', answerText: 'Solved all 10 board CQs including L’Hopital verification.', maxMarks: 30, marksObtained: null, status: 'Submitted', feedback: '' }
      ],
      exams: [
        {
          id: 'TEX-201',
          name: 'HSC Pre-Test Model Examination 2026',
          classGroup: 'HSC 1st Year · Science Sec A',
          subject: 'HSC Higher Mathematics 1st Paper',
          date: '2026-12-07',
          maxWritten: 75,
          maxMcq: 25,
          maxTotal: 100,
          status: 'Published',
          marks: {
            'STD-DIC-301': { written: 71, mcq: 24 },
            'STD-DIC-302': { written: 68, mcq: 22 }
          }
        }
      ],
      materials: [
        { id: 'TMAT-201', title: 'HSC Calculus & Conic Sections Master Formula Handbook', classGroup: 'HSC 2nd Year · Science Sec B', subject: 'HSC Higher Mathematics 2nd Paper', type: 'PDF Note', date: '2026-11-19', size: '3.4 MB', summary: 'Quick revision handbook for HSC board exams and engineering admission.' }
      ],
      guardianMessages: [
        {
          id: 'GMSG-201',
          studentId: 'STD-DIC-301',
          studentName: 'Samiul Haque (HSC 1st Year · Sec A)',
          guardianName: 'Anisul Haque',
          phone: '01712-909011',
          subject: 'HSC Pre-Test Mathematics Distinction',
          updatedAt: '2026-11-22 07:30 PM',
          thread: [
            { sender: 'teacher', author: 'Teacher', text: 'Samiul achieved 95/100 in the HSC Higher Math Pre-Test Model Exam.', time: '2026-11-22 07:30 PM' }
          ]
        }
      ],
      calendar: [
        { date: '2026-12-07', title: 'HSC 1st Year Term Final Examination', type: 'Examination' },
        { date: '2026-12-15', title: 'HSC Science Faculty Moderation Committee', type: 'Faculty Meeting' }
      ]
    }
  },

  teachingHistory: [
    { period: '2021 – Present', institution: 'Green Valley Academy', type: 'School', role: 'Senior Mathematics & ICT Teacher', subjects: 'General Mathematics, Higher Mathematics, ICT (Grade 8–10)', achievement: 'Best STEM Mentor Award 2025 & 100% SSC A+ Batch' },
    { period: '2024 – Present', institution: 'Dhaka Imperial College', type: 'College', role: 'Adjunct Lecturer (Part-Time)', subjects: 'HSC Higher Mathematics 1st & 2nd Paper', achievement: 'Mentored 45+ BUET & Medical Qualifiers' },
    { period: '2018 – 2021', institution: 'Rajshahi Collegiate Model School', type: 'School', role: 'Assistant Teacher of Mathematics', subjects: 'Secondary Algebra & Geometry', achievement: 'Regional Math Olympiad Coach' }
  ]
};

let teacherModule = 'Overview';
let teacherScheduleDay = 'All';
let teacherStudentClassFilter = 'All';
let teacherStudentSearch = '';
let teacherAttClass = '';
let teacherAttDate = '';
let teacherSelectedExamId = '';

function ensureStep4Data() {
  ensureStep3Data();
  if (!db.teacherPortal || !db.teacherPortal.byInstitution) {
    db.teacherPortal = clone(INITIAL_TEACHER_PORTAL_DATA);
  }
  // Ensure Dr. Rafiqul Islam (USR-1001) has approved Teacher memberships at both INST-101 (Green Valley Academy) and INST-102 (Dhaka Imperial College) so multi-institution switching in Teacher Dashboard works out of the box
  const u1 = db.personalAccounts.find(a => a.id === 'USR-1001');
  if (u1 && !u1.memberships.some(m => m.institutionId === 'INST-102' && m.role === 'Teacher')) {
    u1.memberships.push({
      id: 'MEM-108',
      institutionId: 'INST-102',
      institutionName: 'Dhaka Imperial College',
      institutionType: 'College',
      role: 'Teacher',
      title: 'Adjunct Lecturer in Higher Mathematics (HSC Science)',
      referenceId: 'FAC-DIC-114',
      status: 'Approved',
      joinedAt: '2026-04-01'
    });
  }
}
ensureStep4Data();

function getTeacherMembershipsForAccount(acc) {
  if (!acc) return [];
  return (acc.memberships || []).filter(m => m.role === 'Teacher' && m.status === 'Approved');
}

function getActiveTeacherContext() {
  ensureStep4Data();
  let acc = getCurrentAccount();
  if (!acc || !getTeacherMembershipsForAccount(acc).length) {
    // Auto-select Dr. Rafiqul Islam (who holds approved Teacher memberships) if current user has none
    acc = db.personalAccounts.find(a => a.id === 'USR-1001') || db.personalAccounts[0];
    db.currentAccountId = acc.id;
    session = acc.email;
    try { sessionStorage.setItem('edubd_session_v6', session); } catch (e) { }
  }
  const teacherMems = getTeacherMembershipsForAccount(acc);
  let activeMem = teacherMems.find(m => m.id === acc.activeMembershipId);
  if (!activeMem && teacherMems.length) {
    activeMem = teacherMems[0];
    acc.activeMembershipId = activeMem.id;
  }
  const instId = activeMem ? activeMem.institutionId : 'INST-101';
  if (!db.teacherPortal.byInstitution[instId]) {
    const instObj = by(db.institutions, instId) || db.institutions[0];
    const template = clone(INITIAL_TEACHER_PORTAL_DATA.byInstitution['INST-101']);
    template.institutionId = instId;
    template.institutionName = instObj.name;
    template.institutionType = instObj.type;
    template.designation = activeMem?.title || 'Faculty Member';
    template.employeeId = activeMem?.referenceId || 'EMP-299';
    db.teacherPortal.byInstitution[instId] = template;
  }
  return {
    account: acc,
    teacherMemberships: teacherMems,
    activeMembership: activeMem,
    portalData: db.teacherPortal.byInstitution[instId]
  };
}

function openTeacherDashboard(modName) {
  ensureStep4Data();
  if (modName) teacherModule = modName;
  let acc = getCurrentAccount();
  if (!acc || !getTeacherMembershipsForAccount(acc).length) {
    const teacherAcc = db.personalAccounts.find(a => a.id === 'USR-1001') || db.personalAccounts[0];
    db.currentAccountId = teacherAcc.id;
    session = teacherAcc.email;
    try { sessionStorage.setItem('edubd_session_v6', session); } catch (e) { }
    acc = teacherAcc;
  }
  const teacherMems = getTeacherMembershipsForAccount(acc);
  if (teacherMems.length && !teacherMems.some(m => m.id === acc.activeMembershipId)) {
    acc.activeMembershipId = teacherMems[0].id;
  }
  changePage('teacher');
}

function switchTeacherInstitution(memIdOrInstId) {
  const ctx = getActiveTeacherContext();
  const acc = ctx.account;
  const targetMem = ctx.teacherMemberships.find(m => m.id === memIdOrInstId || m.institutionId === memIdOrInstId);
  if (targetMem) {
    acc.activeMembershipId = targetMem.id;
    teacherStudentClassFilter = 'All';
    teacherAttClass = '';
    teacherSelectedExamId = '';
    syncActiveInstitutionToDemo(targetMem);
    persist(`Teacher switched active institution to ${targetMem.institutionName}`);
    refresh();
    notify(`Switched Teacher Dashboard to ${targetMem.institutionName}`);
  }
}

function navigateTeacherModule(modName) {
  teacherModule = modName;
  renderTeacherDashboard();
  window.scrollTo(0, 0);
}

// Hook changePage, refresh, switchActiveInstitution, switchActiveMembership, launchActiveRoleWorkspace & renderPortals for Step 4
changePage = function (next) {
  page = next;
  closeMobileMenu();
  document.body.classList.toggle('admin-mode', next === 'demo');
  $('homePage')?.classList.toggle('hidden', next !== 'home');
  $('directoryPage')?.classList.toggle('hidden', next !== 'directory');
  $('coursesPage')?.classList.toggle('hidden', next !== 'courses');
  $('profilePage')?.classList.toggle('hidden', next !== 'profile');
  $('accountPage')?.classList.toggle('hidden', next !== 'account');
  $('studentPage')?.classList.toggle('hidden', next !== 'student');
  $('teacherPage')?.classList.toggle('hidden', next !== 'teacher');
  $('demoPage')?.classList.toggle('hidden', next !== 'demo');
  const auth = $('authPage');
  if (auth) auth.classList.toggle('hidden', next !== 'auth');
  const pubFooter = $('publicFooter');
  if (pubFooter) pubFooter.classList.toggle('hidden', next === 'demo' || next === 'auth');

  updateTopNavHighlight(next);
  renderTopHeaderAuthAndContextBar();
  renderSide();
  if (next === 'home') renderHomepageDiscovery();
  if (next === 'directory') renderDirectory();
  if (next === 'courses') renderCourseCatalog();
  if (next === 'profile') renderPublicProfile(currentProfileId);
  if (next === 'account') renderPersonalAccountDashboard();
  if (next === 'student') renderStudentDashboard();
  if (next === 'teacher') renderTeacherDashboard();
  if (next === 'demo') renderDemo();
  window.scrollTo(0, 0);
};

refresh = function () {
  renderTopHeaderAuthAndContextBar();
  renderSide();
  renderHomepageDiscovery();
  if (page === 'directory') renderDirectory();
  if (page === 'courses') renderCourseCatalog();
  if (page === 'profile') renderPublicProfile(currentProfileId);
  if (page === 'account') renderPersonalAccountDashboard();
  if (page === 'student') renderStudentDashboard();
  if (page === 'teacher') renderTeacherDashboard();
  if (page === 'demo') renderDemo();
};

const _step3LaunchWorkspace = launchActiveRoleWorkspace;
launchActiveRoleWorkspace = function () {
  const acc = getCurrentAccount();
  if (!acc) {
    openAuth('login');
    return;
  }
  const mem = getActiveMembership(acc);
  if (mem && mem.role === 'Teacher') {
    openTeacherDashboard('Overview');
    notify(`Opened Teacher Dashboard for ${mem.institutionName}`);
    return;
  }
  _step3LaunchWorkspace();
};

const _step3SwitchActiveInst = switchActiveInstitution;
switchActiveInstitution = function (instId) {
  const acc = getCurrentAccount();
  if (!acc) return;
  const approved = (acc.memberships || []).filter(m => m.institutionId === instId && m.status === 'Approved');
  if (page === 'teacher') {
    const tMem = approved.find(m => m.role === 'Teacher');
    if (tMem) {
      switchTeacherInstitution(tMem.id);
      return;
    }
  }
  _step3SwitchActiveInst(instId);
};

const _step3SwitchActiveMem = switchActiveMembership;
switchActiveMembership = function (memId) {
  const acc = getCurrentAccount();
  if (!acc) return;
  const mem = (acc.memberships || []).find(m => m.id === memId && m.status === 'Approved');
  if (!mem) {
    notify('Only Approved memberships can be activated');
    return;
  }
  acc.activeMembershipId = mem.id;
  syncActiveInstitutionToDemo(mem);
  persist(`Switched role to ${mem.role} at ${mem.institutionName}`);
  if ((page === 'student' && mem.role !== 'Student') || (page === 'teacher' && mem.role !== 'Teacher')) {
    launchActiveRoleWorkspace();
    return;
  }
  refresh();
  notify(`Switched active role to ${mem.role} at ${mem.institutionName}`);
};

renderPortals = function () {
  const el = $('portalCards');
  if (!el) return;
  const roles = [
    ['🌐', 'সাধারণ ভিজিটর', 'যাচাইকৃত শিক্ষা প্রতিষ্ঠান, কোর্স, বৃত্তি ও পাবলিক প্রোফাইল দেখুন।', "showPage('directory')", 'ডিরেক্টরি দেখুন →'],
    ['🎓', 'শিক্ষার্থী', 'ক্লাস, কোর্স, রুটিন, উপস্থিতি, হোমওয়ার্ক, পরীক্ষা, ফলাফল ও ফি পরিচালনা করুন।', "openStudentDashboard('Overview')", 'শিক্ষার্থী ড্যাশবোর্ড →'],
    ['👩‍🏫', 'শিক্ষক', 'নির্ধারিত ক্লাস, উপস্থিতি, হোমওয়ার্ক, অ্যাসাইনমেন্ট ও নম্বর এন্ট্রি করুন।', "openTeacherDashboard('Overview')", 'শিক্ষক ড্যাশবোর্ড →'],
    ['👪', 'অভিভাবক', 'সন্তানের উপস্থিতি, রুটিন, ফলাফল ও ফি পরিশোধ নজরদারি করুন।', "openAuth('login')", 'অভিভাবক অ্যাক্সেস →'],
    ['💼', 'কর্মকর্তা / স্টাফ', 'হিসাব, লাইব্রেরি, ভর্তি ও অফিসিয়াল কাজের ভূমিকাভিত্তিক ওয়ার্কস্পেস।', "openAuth('login')", 'স্টাফ অ্যাক্সেস →'],
    ['🏛️', 'প্রতিষ্ঠান মালিক', 'Education.bd-এ এক বা একাধিক ক্যাম্পাস নিবন্ধন ও পরিচালনা করুন।', "openCreateInstitutionFlow()", 'প্রতিষ্ঠান তৈরি করুন →'],
    ['👔', 'প্রতিষ্ঠান অ্যাডমিন', 'ভর্তি, একাডেমিক, এইচআর ও আর্থিক হিসাবের সম্পূর্ণ ইআরপি ড্যাশবোর্ড।', "showPage('demo')", 'অ্যাডমিন ডেমো খুলুন →'],
    ['🛡️', 'Education.bd সুপার অ্যাডমিন', 'প্ল্যাটফর্মব্যাপী প্রতিষ্ঠান যাচাইকরণ, অনুমোদন ও বিশ্লেষণ।', "openAdminVerificationQueue()", 'যাচাইকরণ তালিকা →']
  ];
  el.innerHTML = roles.map(p => `<div class="feature" onclick="${p[3]}"><div class="ficon">${p[0]}</div><b>${p[1]}</b><p>${p[2]}</p><a>${p[4]}</a></div>`).join('');
};

const _step3ResetDemo = resetDemo;
resetDemo = function () {
  if (!confirm('Reset all local demo records?')) return;
  db = clone(SEED);
  if (typeof ensureStep2Data === 'function') ensureStep2Data();
  if (typeof ensureStep3Data === 'function') ensureStep3Data();
  if (typeof ensureStep4Data === 'function') ensureStep4Data();
  persist('Demo reset');
  refresh();
  notify('Sample data restored');
};

function calcGradeFromPercent(pct) {
  if (pct >= 80) return { letter: 'A+', gp: '5.00' };
  if (pct >= 70) return { letter: 'A', gp: '4.00' };
  if (pct >= 60) return { letter: 'A-', gp: '3.50' };
  if (pct >= 50) return { letter: 'B', gp: '3.00' };
  if (pct >= 40) return { letter: 'C', gp: '2.00' };
  if (pct >= 33) return { letter: 'D', gp: '1.00' };
  return { letter: 'F', gp: '0.00' };
}

// ==================== RENDER TEACHER DASHBOARD & ALL 19 MODULES ====================

function renderTeacherDashboard() {
  const root = $('teacherDashboardContainer');
  if (!root) return;
  const ctx = getActiveTeacherContext();
  const acc = ctx.account;
  const mems = ctx.teacherMemberships;
  const activeMem = ctx.activeMembership;
  const p = ctx.portalData;

  const assignedClassNames = [...new Set((p.assignedClasses || []).map(c => c.name))];
  const pendingReviewCount = (p.submissions || []).filter(s => s.status === 'Submitted').length;
  const unreadNotifs = (acc.notifications || []).filter(n => !n.read).length;

  const groups = ['TEACHING WORKSPACE', 'CLASSROOM OPERATIONS', 'EXAMS & EVALUATION', 'ENGAGEMENT & RECORDS', 'ACCOUNT'];
  const sidebarHTML = groups.map(grp => {
    const items = TEACHER_MODULES.filter(m => m[2] === grp);
    return `<small>${esc(bnSidebarGroup(grp))}</small>` + items.map(([ico, label]) => {
      let badge = '';
      if (label === 'My Institutions') badge = toBnDigits(mems.length);
      if (label === 'Submission Review' && pendingReviewCount) badge = toBnDigits(pendingReviewCount);
      if (label === 'Notifications' && unreadNotifs) badge = toBnDigits(unreadNotifs);
      return `
        <button class="studentNavBtn ${teacherModule === label ? 'active' : ''}" onclick="navigateTeacherModule('${label}')">
          <span style="display:flex;align-items:center"><span class="sico">${ico}</span>${esc(bnTeacherModule(label))}</span>
          ${badge !== '' ? `<span class="pill ${label === 'Submission Review' ? 'Pending' : ''}">${esc(badge)}</span>` : ''}
        </button>
      `;
    }).join('');
  }).join('');

  let modContent = '';

  if (teacherModule === 'Overview') {
    modContent = `
      <div class="scopeNoticeBar">
        <span>🔒 <b>Role-Scoped Academic Access:</b> Showing only classes, subjects, students, assessments and materials assigned to <b>${esc(acc.name)} (${esc(p.employeeId)})</b> at <b>${esc(p.institutionName)}</b>.</span>
        <span class="verifiedBadge">${(p.assignedClasses || []).length} Assigned Class Groups</span>
      </div>

      <div class="stats-grid">
        ${stat('Assigned Classes', (p.assignedClasses || []).length, assignedClassNames.join(' · '))}
        ${stat('Assigned Subjects', (p.assignedSubjects || []).length, p.department)}
        ${stat('Assigned Students', (p.students || []).length, 'In your class sections')}
        ${stat('Submissions to Grade', pendingReviewCount, `${(p.submissions || []).length} total submissions`)}
      </div>

      <div class="two-col" style="margin-top:14px">
        <div class="panel" style="margin:0">
          <div class="panel-head">
            <h3>🗓️ Teaching Schedule &amp; Live Sessions</h3>
            <button class="linkbtn" onclick="navigateTeacherModule('Class Schedule')">Full schedule →</button>
          </div>
          ${table(
      ['Day & Time', 'Class / Section', 'Subject', 'Mode', 'Action'],
      (p.schedule || []).slice(0, 4).map(s => `<tr>
              <td><b>${esc(s.day)}</b><div class="muted">${esc(s.time)}</div></td>
              <td><b>${esc(s.classGroup)}</b><div class="muted">${esc(s.room)}</div></td>
              <td>${esc(s.subject)}</td>
              <td><span class="modeBadge ${esc(s.mode)}">${esc(s.mode)}</span></td>
              <td>
                <div class="btnrow">
                  <button class="table-button" onclick="teacherAttClass='${esc(s.classGroup)}';navigateTeacherModule('Attendance Management')">Attendance</button>
                  ${s.mode !== 'Offline' ? `<button class="table-button" onclick="openLiveClassSimModal('${esc(s.subject)}','${esc(acc.name)}','${esc(s.mode)}')">Host Live</button>` : ''}
                </div>
              </td>
            </tr>`)
    )}
        </div>

        <div class="panel" style="margin:0">
          <div class="panel-head">
            <h3>📥 Homework Submissions Queue</h3>
            <button class="linkbtn" onclick="navigateTeacherModule('Submission Review')">Review all →</button>
          </div>
          ${table(
      ['Student', 'Assignment', 'Status', 'Action'],
      (p.submissions || []).slice(0, 4).map(sub => `<tr>
              <td><b>${esc(sub.studentName)}</b><div class="muted">${esc(sub.classGroup)}</div></td>
              <td>${esc(sub.assignmentTitle)}</td>
              <td>${status(sub.status)}</td>
              <td><button class="table-button" onclick="openTeacherGradeSubmissionModal('${sub.id}')">${sub.status === 'Submitted' ? 'Grade Now' : 'Edit Grade'}</button></td>
            </tr>`)
    )}
        </div>
      </div>

      <div class="panel" style="margin-top:14px">
        <div class="panel-head">
          <h3>⚡ Quick Faculty Actions</h3>
        </div>
        <div class="btnrow">
          <button class="button sm" onclick="navigateTeacherModule('Attendance Management')">✅ Record Class Attendance</button>
          <button class="button ghost sm" onclick="navigateTeacherModule('Homework Creation')">➕ Create New Homework</button>
          <button class="button ghost sm" onclick="navigateTeacherModule('Submission Review')">📥 Grade Student Submissions</button>
          <button class="button ghost sm" onclick="navigateTeacherModule('Marks Entry')">✍️ Enter Exam Marks</button>
          <button class="button ghost sm" onclick="navigateTeacherModule('Learning Materials')">📂 Upload Study Material</button>
          <button class="button ghost sm" onclick="navigateTeacherModule('Guardian Communication')">👪 Message Guardian</button>
        </div>
      </div>
    `;
  } else if (teacherModule === 'My Institutions') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>My Teaching Institutions (${mems.length})</h3>
            <p class="muted" style="margin:4px 0 0">Switch between the campuses where you hold an approved Teacher / Faculty role under your personal account.</p>
          </div>
          <button class="button sm" onclick="accountTab='Join';openPersonalAccountDashboard()">+ Join Another Institution as Faculty</button>
        </div>
        <div class="membershipGrid">
          ${mems.map(m => {
      const isCurrent = activeMem && activeMem.id === m.id;
      const instData = db.teacherPortal.byInstitution[m.institutionId];
      return `
              <div class="membershipCard ${isCurrent ? 'activeContext' : ''}">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
                    <span class="eyebrow">${iconFor[m.institutionType] || '🏫'} ${esc(m.institutionType.toUpperCase())}</span>
                    ${isCurrent ? '<span class="verifiedBadge">● Active Teaching Campus</span>' : '<span class="pill">Approved</span>'}
                  </div>
                  <h3 style="font-size:16px;margin:0 0 5px">${esc(m.institutionName)}</h3>
                  <div class="muted" style="font-size:12px;margin-bottom:8px">${esc(m.title)} · Faculty ID: <b>${esc(m.referenceId)}</b></div>
                  ${instData ? `
                    <div class="instTags">
                      <span class="instTag">🏫 ${(instData.assignedClasses || []).length} Assigned Classes</span>
                      <span class="instTag">📚 ${(instData.assignedSubjects || []).length} Subjects</span>
                      <span class="instTag">🎓 ${(instData.students || []).length} Students</span>
                    </div>
                  ` : ''}
                </div>
                <div class="btnrow" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--line)">
                  ${!isCurrent
          ? `<button class="button sm" onclick="switchTeacherInstitution('${m.id}')">Switch to ${esc(m.institutionName)} →</button>`
          : `<button class="button sm" onclick="navigateTeacherModule('Overview')">Active Campus ✓</button>`}
                  <button class="table-button" onclick="openPublicProfile('${m.institutionId}')">Campus Profile</button>
                </div>
              </div>
            `;
    }).join('')}
        </div>
      </div>
    `;
  } else if (teacherModule === 'My Classes') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>My Assigned Classes &amp; Sections — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Only classes and sections assigned to ${esc(acc.name)} (${esc(p.employeeId)}) are accessible here.</p>
          </div>
        </div>
        ${table(
      ['Class / Section', 'Assigned Subject', 'Students', 'Schedule & Room', 'Mode', 'Avg Attendance', 'Actions'],
      (p.assignedClasses || []).map(c => `<tr>
            <td><b>${esc(c.name)}</b></td>
            <td><b>${esc(c.subjectName)}</b><div class="muted">${esc(c.subjectCode)}</div></td>
            <td>${esc(c.studentsCount)} students</td>
            <td>${esc(c.schedule)}<div class="muted">${esc(c.room)}</div></td>
            <td><span class="modeBadge ${esc(c.mode)}">${esc(c.mode)}</span></td>
            <td><span class="pill">${esc(c.avgAttendance)}</span></td>
            <td>
              <div class="btnrow">
                <button class="table-button" onclick="teacherAttClass='${esc(c.name)}';navigateTeacherModule('Attendance Management')">Attendance</button>
                <button class="table-button" onclick="teacherStudentClassFilter='${esc(c.name)}';navigateTeacherModule('My Students')">Students</button>
                <button class="table-button" onclick="navigateTeacherModule('Homework Creation')">+ Homework</button>
              </div>
            </td>
          </tr>`)
    )}
      </div>
    `;
  } else if (teacherModule === 'My Subjects') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>My Assigned Subjects &amp; Syllabus Tracker — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Track curriculum completion and upcoming lesson topics for your assigned subjects.</p>
          </div>
        </div>
        <div class="membershipGrid">
          ${(p.assignedSubjects || []).map(sub => `
            <div class="membershipCard">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
                  <span class="verifiedBadge">${esc(sub.code)}</span>
                  <span class="muted" style="font-size:11px">${esc(sub.weeklyClasses)} sessions / week</span>
                </div>
                <h3 style="font-size:16px;margin:0 0 4px">${esc(sub.name)}</h3>
                <div class="muted" style="font-size:12px;margin-bottom:10px">Assigned Group: <b>${esc(sub.classGroup)}</b></div>
                <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700">
                  <span>Syllabus Completion</span>
                  <span>${esc(sub.syllabusProgress)}%</span>
                </div>
                <div class="progressTrack"><div class="progressFill" style="width:${Number(sub.syllabusProgress)}%"></div></div>
                <div style="font-size:11px;line-height:1.6;margin-top:8px;color:#395449">
                  <div><b>Completed Topics:</b> ${esc(sub.topicsCovered)}</div>
                  <div><b>Next Lesson Topic:</b> <span style="color:var(--green)">${esc(sub.nextTopic)}</span></div>
                </div>
              </div>
              <div class="btnrow" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--line)">
                <button class="button sm" onclick="openUpdateSyllabusModal('${esc(sub.code)}')">Update Progress</button>
                <button class="table-button" onclick="navigateTeacherModule('Learning Materials')">Materials</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else if (teacherModule === 'My Students') {
    const classOpts = ['All', ...assignedClassNames];
    const filteredStudents = (p.students || []).filter(s => {
      const mCls = teacherStudentClassFilter === 'All' || s.classGroup === teacherStudentClassFilter;
      const mQ = !teacherStudentSearch || [s.name, s.id, s.roll, s.guardianName].join(' ').toLowerCase().includes(teacherStudentSearch.toLowerCase());
      return mCls && mQ;
    });

    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Students in My Assigned Classes (${filteredStudents.length})</h3>
            <p class="muted" style="margin:4px 0 0">Scoped strictly to students enrolled in your assigned sections at ${esc(p.institutionName)}.</p>
          </div>
        </div>
        <div class="inputrow">
          <input placeholder="Search student by name, ID, roll or guardian..." value="${esc(teacherStudentSearch)}" oninput="teacherStudentSearch=this.value;renderTeacherDashboard()">
          <select onchange="teacherStudentClassFilter=this.value;renderTeacherDashboard()">
            ${classOpts.map(c => `<option value="${esc(c)}" ${teacherStudentClassFilter === c ? 'selected' : ''}>${c === 'All' ? 'All My Assigned Classes' : esc(c)}</option>`).join('')}
          </select>
        </div>
        ${table(
      ['Student Name & ID', 'Class / Section', 'Roll', 'Attendance', 'Current Performance', 'Guardian Contact', 'Action'],
      filteredStudents.map(s => `<tr>
            <td><b>${esc(s.name)}</b><div class="muted">${esc(s.id)}</div></td>
            <td>${esc(s.classGroup)}</td>
            <td><b>${esc(s.roll)}</b></td>
            <td><span class="pill">${esc(s.attendanceRate)}</span></td>
            <td><b>${esc(s.currentGrade)}</b><div class="muted">${esc(s.teacherNote)}</div></td>
            <td>${esc(s.guardianName)}<div class="muted">${esc(s.guardianPhone)}</div></td>
            <td>
              <div class="btnrow">
                <button class="table-button" onclick="openTeacherStudentDetailModal('${s.id}')">Academic Card</button>
                <button class="table-button" onclick="openMessageGuardianForStudentModal('${s.id}')">Message Parent</button>
              </div>
            </td>
          </tr>`)
    )}
      </div>
    `;
  } else if (teacherModule === 'Class Schedule') {
    const days = ['All', 'Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    const list = (p.schedule || []).filter(s => teacherScheduleDay === 'All' || s.day === teacherScheduleDay);
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>My Weekly Teaching Schedule — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Filter by day, launch online/hybrid sessions, or jump directly to class attendance.</p>
          </div>
        </div>
        <div class="routineDayTabs">
          ${days.map(d => `<button class="chip ${teacherScheduleDay === d ? 'active' : ''}" onclick="teacherScheduleDay='${d}';renderTeacherDashboard()">${d}</button>`).join('')}
        </div>
        ${table(
      ['Day', 'Time Slot', 'Assigned Class / Section', 'Subject', 'Room / Venue', 'Mode', 'Actions'],
      list.map(s => `<tr>
            <td><b>${esc(s.day)}</b></td>
            <td>${esc(s.time)}</td>
            <td><b>${esc(s.classGroup)}</b></td>
            <td><b>${esc(s.subject)}</b></td>
            <td>${esc(s.room)}</td>
            <td><span class="modeBadge ${esc(s.mode)}">${esc(s.mode)}</span></td>
            <td>
              <div class="btnrow">
                <button class="table-button" onclick="teacherAttClass='${esc(s.classGroup)}';navigateTeacherModule('Attendance Management')">Take Attendance</button>
                ${s.mode !== 'Offline' ? `<button class="button sm" onclick="openLiveClassSimModal('${esc(s.subject)}','${esc(acc.name)}','${esc(s.mode)}')">Host Live ↗</button>` : ''}
              </div>
            </td>
          </tr>`)
    )}
      </div>
    `;
  } else if (teacherModule === 'Attendance Management') {
    if (!teacherAttClass || !assignedClassNames.includes(teacherAttClass)) {
      teacherAttClass = assignedClassNames[0] || 'Grade 8 · Section A';
    }
    if (!teacherAttDate) teacherAttDate = today();

    const classStudents = (p.students || []).filter(s => s.classGroup === teacherAttClass);
    const recKey = `${teacherAttDate}__${teacherAttClass}`;
    const savedRec = p.attendanceRecords?.[recKey]?.entries || {};

    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Class Attendance Management — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Record daily student attendance for your assigned classes. Saved attendance automatically syncs with the Student Dashboard.</p>
          </div>
          <div class="btnrow">
            <button type="button" class="attQuickBtn" onclick="markAllTeacherAttendance('Present')">✓ Mark All Present</button>
          </div>
        </div>

        <div class="inputrow">
          <label class="muted">Assigned Class
            <select onchange="teacherAttClass=this.value;renderTeacherDashboard()">
              ${assignedClassNames.map(c => `<option value="${esc(c)}" ${teacherAttClass === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
            </select>
          </label>
          <label class="muted">Attendance Date
            <input type="date" value="${esc(teacherAttDate)}" onchange="teacherAttDate=this.value;renderTeacherDashboard()">
          </label>
        </div>

        ${table(
      ['Roll', 'Student Name & ID', 'Class / Section', 'Attendance Status', 'Teacher Remark'],
      classStudents.map(s => {
        const st = savedRec[s.id]?.status || 'Present';
        const rm = savedRec[s.id]?.remark || 'On time';
        return `<tr>
              <td><b>${esc(s.roll)}</b></td>
              <td><b>${esc(s.name)}</b><div class="muted">${esc(s.id)}</div></td>
              <td>${esc(s.classGroup)}</td>
              <td>
                <select data-tatt-student="${esc(s.id)}" style="padding:8px 10px;border:1px solid var(--line);border-radius:8px;font-weight:700">
                  <option value="Present" ${st === 'Present' ? 'selected' : ''}>Present</option>
                  <option value="Absent" ${st === 'Absent' ? 'selected' : ''}>Absent</option>
                  <option value="Late" ${st === 'Late' ? 'selected' : ''}>Late</option>
                </select>
              </td>
              <td>
                <input data-tatt-remark="${esc(s.id)}" value="${esc(rm)}" placeholder="Optional note..." style="padding:8px 10px;border:1px solid var(--line);border-radius:8px;width:100%">
              </td>
            </tr>`;
      })
    )}

        <div style="margin-top:16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
          <span class="muted">Showing ${classStudents.length} students in <b>${esc(teacherAttClass)}</b> for <b>${esc(teacherAttDate)}</b></span>
          <button class="button" onclick="saveTeacherClassAttendance()">Save Class Attendance ✓</button>
        </div>
      </div>
    `;
  } else if (teacherModule === 'Homework Creation') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Create New Homework / Assignment — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Publish homework for your assigned classes. New homework immediately appears in the Student Dashboard.</p>
          </div>
          <button class="button ghost sm" onclick="navigateTeacherModule('Assignment Management')">View All Assignments (${(p.assignments || []).length}) →</button>
        </div>

        <form onsubmit="submitTeacherHomeworkCreate(event)">
          <div class="formgrid">
            <div class="field">
              <label>Target Assigned Class / Section *</label>
              <select name="classGroup" required>
                ${assignedClassNames.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}
              </select>
            </div>
            <div class="field">
              <label>Assigned Subject *</label>
              <select name="subject" required>
                ${(p.assignedSubjects || []).map(sub => `<option value="${esc(sub.name)}">${esc(sub.name)} (${esc(sub.code)})</option>`).join('')}
              </select>
            </div>
            <div class="field wide">
              <label>Homework / Assignment Title *</label>
              <input name="title" required placeholder="e.g. Chapter 9: Trigonometric Ratios Problem Set">
            </div>
            <div class="field">
              <label>Submission Due Date *</label>
              <input name="dueDate" type="date" value="2026-12-01" required>
            </div>
            <div class="field">
              <label>Maximum Marks *</label>
              <input name="maxMarks" type="number" min="5" max="100" value="20" required>
            </div>
            <div class="field wide">
              <label>Detailed Instructions &amp; Evaluation Rubric *</label>
              <textarea name="instructions" rows="3" required placeholder="Provide clear instructions, chapter references, and file format requirements..."></textarea>
            </div>
          </div>
          <div class="btnrow" style="margin-top:12px">
            <button class="button" type="submit">Publish Homework to Students →</button>
          </div>
        </form>
      </div>
    `;
  } else if (teacherModule === 'Assignment Management') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Assignment Management (${(p.assignments || []).length}) — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Manage active homework assignments, edit due dates, or open student submissions.</p>
          </div>
          <button class="button sm" onclick="navigateTeacherModule('Homework Creation')">+ Create Homework</button>
        </div>
        ${table(
      ['ID', 'Class / Section', 'Subject', 'Assignment Title', 'Due Date', 'Max Marks', 'Submissions', 'Status', 'Actions'],
      (p.assignments || []).map(a => `<tr>
            <td><b>${esc(a.id)}</b></td>
            <td>${esc(a.classGroup)}</td>
            <td>${esc(a.subject)}</td>
            <td><b>${esc(a.title)}</b><div class="muted">${esc(a.instructions)}</div></td>
            <td>${esc(a.dueDate)}</td>
            <td>${esc(a.maxMarks)}</td>
            <td><span class="pill">${esc(a.submissionsCount || 0)} received</span></td>
            <td>${status(a.status)}</td>
            <td>
              <div class="btnrow">
                <button class="table-button" onclick="navigateTeacherModule('Submission Review')">Submissions</button>
                <button class="table-button" onclick="toggleTeacherAssignmentStatus('${a.id}')">${a.status === 'Active' ? 'Close' : 'Reopen'}</button>
              </div>
            </td>
          </tr>`)
    )}
      </div>
    `;
  } else if (teacherModule === 'Submission Review') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Student Homework Submission Review (${(p.submissions || []).length})</h3>
            <p class="muted" style="margin:4px 0 0">Inspect student answers and attachments, award marks, and send evaluation feedback to the Student Dashboard.</p>
          </div>
        </div>
        ${table(
      ['Student', 'Class', 'Assignment & Answer Summary', 'Attachment', 'Submitted', 'Status', 'Score', 'Action'],
      (p.submissions || []).map(sub => `<tr>
            <td><b>${esc(sub.studentName)}</b><div class="muted">${esc(sub.studentId)}</div></td>
            <td>${esc(sub.classGroup)}</td>
            <td>
              <b>${esc(sub.assignmentTitle)}</b>
              <div class="muted">📝 "${esc(sub.answerText)}"</div>
              ${sub.feedback ? `<div style="font-size:11px;color:var(--green);margin-top:3px">✓ <b>Feedback:</b> ${esc(sub.feedback)}</div>` : ''}
            </td>
            <td><span class="verifiedBadge">📎 ${esc(sub.file)}</span></td>
            <td>${esc(sub.submittedAt)}</td>
            <td>${status(sub.status)}</td>
            <td><b>${sub.marksObtained !== null ? `${sub.marksObtained} / ${sub.maxMarks}` : `— / ${sub.maxMarks}`}</b></td>
            <td>
              <button class="${sub.status === 'Submitted' ? 'button sm' : 'table-button'}" onclick="openTeacherGradeSubmissionModal('${sub.id}')">
                ${sub.status === 'Submitted' ? '✍️ Grade & Feedback' : 'Edit Grade'}
              </button>
            </td>
          </tr>`)
    )}
      </div>
    `;
  } else if (teacherModule === 'Examination Management') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Examination Management — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Schedule class tests, quizzes, and term assessments for your assigned classes and subjects.</p>
          </div>
          <button class="button sm" onclick="openCreateTeacherExamModal()">+ Schedule Exam / Class Test</button>
        </div>
        ${table(
      ['Exam ID', 'Examination Title', 'Assigned Class', 'Subject', 'Exam Date', 'Marks Distribution', 'Status', 'Actions'],
      (p.exams || []).map(ex => `<tr>
            <td><b>${esc(ex.id)}</b></td>
            <td><b>${esc(ex.name)}</b></td>
            <td>${esc(ex.classGroup)}</td>
            <td>${esc(ex.subject)}</td>
            <td>${esc(ex.date)}</td>
            <td>Written: ${esc(ex.maxWritten)} + MCQ: ${esc(ex.maxMcq)} = <b>${esc(ex.maxTotal)}</b></td>
            <td>${status(ex.status)}</td>
            <td>
              <div class="btnrow">
                <button class="button sm" onclick="teacherSelectedExamId='${ex.id}';navigateTeacherModule('Marks Entry')">✍️ Enter Marks</button>
                <button class="table-button" onclick="teacherSelectedExamId='${ex.id}';navigateTeacherModule('Result Management')">Results</button>
              </div>
            </td>
          </tr>`)
    )}
      </div>
    `;
  } else if (teacherModule === 'Marks Entry') {
    const exams = p.exams || [];
    const currentExam = exams.find(x => x.id === teacherSelectedExamId) || exams[0];
    if (currentExam) teacherSelectedExamId = currentExam.id;
    const examStudents = currentExam ? (p.students || []).filter(s => s.classGroup === currentExam.classGroup) : [];

    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Subject-wise Examination Marks Entry — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Enter Written and MCQ/Practical scores for students in your assigned class. Grades &amp; GP calculate automatically.</p>
          </div>
        </div>

        <div class="inputrow">
          <label class="muted" style="flex:1">Select Examination / Assessment
            <select onchange="teacherSelectedExamId=this.value;renderTeacherDashboard()" style="width:100%;margin-top:4px">
              ${exams.map(ex => `<option value="${esc(ex.id)}" ${currentExam && ex.id === currentExam.id ? 'selected' : ''}>${esc(ex.name)} — ${esc(ex.classGroup)} · ${esc(ex.subject)} (Max ${esc(ex.maxTotal)})</option>`).join('')}
            </select>
          </label>
        </div>

        ${currentExam ? `
          <form onsubmit="saveTeacherExamMarks(event,'${currentExam.id}')">
            ${table(
      ['Roll', 'Student Name & ID', `Written (Max ${currentExam.maxWritten})`, `MCQ / Lab (Max ${currentExam.maxMcq})`, `Total (${currentExam.maxTotal})`, 'Letter Grade', 'GP'],
      examStudents.map(s => {
        const m = currentExam.marks?.[s.id] || { written: 0, mcq: 0 };
        const total = Number(m.written || 0) + Number(m.mcq || 0);
        const pct = currentExam.maxTotal ? Math.round((total / currentExam.maxTotal) * 100) : 0;
        const g = calcGradeFromPercent(pct);
        return `<tr>
                  <td><b>${esc(s.roll)}</b></td>
                  <td><b>${esc(s.name)}</b><div class="muted">${esc(s.id)}</div></td>
                  <td><input class="marksInput" type="number" min="0" max="${currentExam.maxWritten}" data-tmark-w="${esc(s.id)}" value="${esc(m.written)}" required></td>
                  <td><input class="marksInput" type="number" min="0" max="${currentExam.maxMcq}" data-tmark-m="${esc(s.id)}" value="${esc(m.mcq)}" required></td>
                  <td><b>${total} / ${currentExam.maxTotal}</b> (${pct}%)</td>
                  <td><span class="pill">${g.letter}</span></td>
                  <td><b>${g.gp}</b></td>
                </tr>`;
      })
    )}
            <div style="margin-top:16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
              <span class="muted">Exam Status: ${status(currentExam.status)}</span>
              <div class="btnrow">
                <button class="button" type="submit">Save Exam Marks ✓</button>
                <button class="button ghost" type="button" onclick="navigateTeacherModule('Result Management')">Go to Result Publishing →</button>
              </div>
            </div>
          </form>
        ` : '<div class="empty-state">No exams scheduled yet.</div>'}
      </div>
    `;
  } else if (teacherModule === 'Result Management') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Subject Result Processing &amp; Publishing — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Review grade distribution and publish subject results to student report cards.</p>
          </div>
        </div>
        ${(p.exams || []).map(ex => {
      const examStudents = (p.students || []).filter(s => s.classGroup === ex.classGroup);
      const rows = examStudents.map(s => {
        const m = ex.marks?.[s.id] || { written: 0, mcq: 0 };
        const total = Number(m.written || 0) + Number(m.mcq || 0);
        const pct = ex.maxTotal ? Math.round((total / ex.maxTotal) * 100) : 0;
        const g = calcGradeFromPercent(pct);
        return `<tr>
              <td><b>${esc(s.roll)}</b></td>
              <td><b>${esc(s.name)}</b> (${esc(s.id)})</td>
              <td>${esc(m.written)}</td>
              <td>${esc(m.mcq)}</td>
              <td><b>${total} / ${ex.maxTotal}</b></td>
              <td><span class="pill">${g.letter}</span></td>
              <td><b>${g.gp}</b></td>
            </tr>`;
      });
      return `
            <div class="panel" style="background:#f9fdfb">
              <div class="panel-head">
                <div>
                  <h4>🏆 ${esc(ex.name)} — ${esc(ex.subject)}</h4>
                  <div class="muted">Class: <b>${esc(ex.classGroup)}</b> · Exam Date: ${esc(ex.date)} · Candidates: ${examStudents.length}</div>
                </div>
                <div class="btnrow">
                  ${status(ex.status)}
                  <button class="button ghost sm" onclick="teacherSelectedExamId='${ex.id}';navigateTeacherModule('Marks Entry')">Edit Marks</button>
                  <button class="button sm" onclick="toggleTeacherResultPublish('${ex.id}')">
                    ${ex.status === 'Published' ? 'Unpublish Result' : 'Publish Result to Students ✓'}
                  </button>
                </div>
              </div>
              ${table(['Roll', 'Student', 'Written', 'MCQ / Lab', 'Total Score', 'Letter Grade', 'Grade Point'], rows)}
            </div>
          `;
    }).join('')}
      </div>
    `;
  } else if (teacherModule === 'Learning Materials') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Learning Materials &amp; Lecture Resources (${(p.materials || []).length})</h3>
            <p class="muted" style="margin:4px 0 0">Upload study notes, slides, and recorded video lectures for your assigned classes. Uploaded resources sync with the Student Dashboard.</p>
          </div>
          <button class="button sm" onclick="openTeacherUploadMaterialModal()">+ Upload Learning Material</button>
        </div>
        ${table(
      ['Resource Title', 'Assigned Class', 'Subject', 'Format', 'Date & Size', 'Action'],
      (p.materials || []).map(m => `<tr>
            <td><b>${esc(m.title)}</b><div class="muted">${esc(m.summary)}</div></td>
            <td>${esc(m.classGroup)}</td>
            <td>${esc(m.subject)}</td>
            <td><span class="verifiedBadge">${esc(m.type)}</span></td>
            <td>${esc(m.date)} · ${esc(m.size)}</td>
            <td><button class="table-button" onclick="notify('Previewing ' + '${esc(m.title)}')">Preview</button></td>
          </tr>`)
    )}
      </div>
    `;
  } else if (teacherModule === 'Guardian Communication') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Parent / Guardian Communication — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Send academic progress updates, attendance notices, or appreciation messages to guardians of students in your assigned classes.</p>
          </div>
          <button class="button sm" onclick="openMessageGuardianForStudentModal('')">+ Message Parent / Guardian</button>
        </div>
        ${(p.guardianMessages || []).map(gm => `
          <div class="msgThreadBox">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
              <div>
                <b style="font-size:14px">${esc(gm.subject)}</b>
                <div class="muted">Guardian: <b>${esc(gm.guardianName)}</b> (${esc(gm.phone)}) · Student: <b>${esc(gm.studentName)}</b></div>
              </div>
              <small class="muted">Updated: ${esc(gm.updatedAt)}</small>
            </div>
            <div>
              ${(gm.thread || []).map(t => `
                <div class="msgBubble ${t.sender === 'teacher' ? 'student' : 'teacher'}">
                  <b>${esc(t.author)}:</b> ${esc(t.text)}
                  <div class="muted" style="font-size:10px;margin-top:3px">${esc(t.time)}</div>
                </div>
              `).join('')}
            </div>
            <form onsubmit="submitTeacherGuardianReply(event,'${gm.id}')" style="display:flex;gap:8px;margin-top:10px">
              <input name="replyText" required placeholder="Write a follow-up message to ${esc(gm.guardianName)}..." style="flex:1;padding:9px 12px;border:1px solid var(--line);border-radius:9px;font-size:12px">
              <button class="button sm" type="submit">Send Update</button>
            </form>
          </div>
        `).join('')}
      </div>
    `;
  } else if (teacherModule === 'Academic Calendar') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Faculty &amp; Academic Calendar — ${esc(p.institutionName)}</h3>
            <p class="muted" style="margin:4px 0 0">Upcoming assessments, marks submission deadlines, faculty meetings, and institutional holidays.</p>
          </div>
        </div>
        ${table(
      ['Date', 'Event / Academic Milestone', 'Category'],
      (p.calendar || []).map(c => `<tr>
            <td><b>${esc(c.date)}</b></td>
            <td><b>${esc(c.title)}</b></td>
            <td><span class="pill">${esc(c.type)}</span></td>
          </tr>`)
    )}
      </div>
    `;
  } else if (teacherModule === 'Teaching History') {
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Multi-Institution Teaching &amp; Career History</h3>
            <p class="muted" style="margin:4px 0 0">Verified academic teaching record across institutions linked to your Unified Personal Account (${esc(acc.name)}).</p>
          </div>
        </div>
        ${table(
      ['Tenure Period', 'Institution Name', 'Category', 'Designation / Role', 'Subjects Taught', 'Key Achievements'],
      (db.teacherPortal.teachingHistory || []).map(th => `<tr>
            <td><b>${esc(th.period)}</b></td>
            <td><b>${esc(th.institution)}</b></td>
            <td><span class="verifiedBadge">${iconFor[th.type] || '🏫'} ${esc(th.type)}</span></td>
            <td><b>${esc(th.role)}</b></td>
            <td>${esc(th.subjects)}</td>
            <td class="muted">${esc(th.achievement)}</td>
          </tr>`)
    )}
      </div>
    `;
  } else if (teacherModule === 'Notifications') {
    const list = acc.notifications || [];
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <h3>Faculty Notifications (${list.length})</h3>
          <button class="button ghost sm" onclick="markAllPersonalNotifsRead()">Mark all as read ✓</button>
        </div>
        <div class="notice-list">
          ${list.map(n => `
            <article style="background:${n.read ? '#fff' : '#f2fbf6'}">
              <div style="display:flex;justify-content:space-between">
                <b>${n.read ? '' : '🟢 '}${esc(n.title)}</b>
                <small class="muted">${esc(n.date)}</small>
              </div>
              <p>${esc(n.body)}</p>
            </article>
          `).join('')}
        </div>
      </div>
    `;
  } else if (teacherModule === 'Personal Profile') {
    const avatars = ['👨‍🏫', '👩‍🏫', '🎓', '💼', '🏛️'];
    modContent = `
      <div class="panel" style="margin-top:0">
        <div class="panel-head">
          <div>
            <h3>Teacher Personal &amp; Faculty Profile</h3>
            <p class="muted" style="margin:4px 0 0">Connected to your Unified Personal Account (${esc(acc.id)}).</p>
          </div>
          <button class="button ghost sm" onclick="accountTab='Profile';openPersonalAccountDashboard()">Open Personal Account Hub ↗</button>
        </div>
        <div class="two-col">
          <div class="panel" style="margin:0">
            <h4>Edit Personal &amp; Contact Information</h4>
            <form onsubmit="savePersonalProfileUpdate(event)">
              <div class="field">
                <label>Faculty Avatar</label>
                <div class="avatarPickerGrid">
                  ${avatars.map(av => `<button type="button" class="avatarOption ${acc.avatar === av ? 'selected' : ''}" onclick="updateAccountAvatar('${av}')">${av}</button>`).join('')}
                </div>
              </div>
              <div class="formgrid">
                <div class="field"><label>Full Name *</label><input name="name" required value="${esc(acc.name)}"></div>
                <div class="field"><label>Date of Birth *</label><input name="dob" type="date" required value="${esc(acc.dob)}"></div>
                <div class="field"><label>Email *</label><input name="email" type="email" required value="${esc(acc.email)}"></div>
                <div class="field"><label>Mobile Phone *</label><input name="phone" required value="${esc(acc.phone)}"></div>
                <div class="field wide"><label>Address</label><input name="address" value="${esc(acc.address)}"></div>
                <div class="field wide"><label>Academic Bio</label><textarea name="bio" rows="2">${esc(acc.bio || '')}</textarea></div>
              </div>
              <button class="button sm" type="submit">Save Faculty Profile ✓</button>
            </form>
          </div>
          <div class="panel" style="margin:0">
            <h4>Current Institution Appointment Details</h4>
            <div style="font-size:12px;line-height:2.1">
              <div><b>Active Institution:</b> ${esc(p.institutionName)} (${esc(p.institutionType)})</div>
              <div><b>Faculty / Employee ID:</b> ${esc(p.employeeId)}</div>
              <div><b>Designation:</b> ${esc(p.designation)}</div>
              <div><b>Department:</b> ${esc(p.department)}</div>
              <div><b>Academic Session:</b> ${esc(p.session)}</div>
              <div><b>Assigned Class Sections:</b> ${(p.assignedClasses || []).length}</div>
              <div><b>Assigned Subjects:</b> ${(p.assignedSubjects || []).length}</div>
              <div><b>Total Teaching Institutions:</b> ${mems.length} campuses</div>
            </div>
            <div class="btnrow" style="margin-top:14px">
              <button class="button ghost sm" onclick="navigateTeacherModule('Teaching History')">View Teaching History</button>
              <button class="button ghost sm" onclick="navigateTeacherModule('My Institutions')">Switch Teaching Campus</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  root.innerHTML = `
    <div class="teacherHeroBar">
      <div class="studentHeroIdentity">
        <div class="studentHeroAvatar">${esc(acc.avatar || '👨‍🏫')}</div>
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <span class="verifiedBadge" style="background:#ffffff24;color:#fff">👩‍🏫 TEACHER DASHBOARD</span>
            <span class="verifiedBadge">Faculty ID: ${esc(p.employeeId)}</span>
            <span class="verifiedBadge" style="background:#fff4d6;color:#8c5800">${(p.assignedClasses || []).length} Assigned Classes</span>
          </div>
          <h1 style="font-size:22px;margin:5px 0 3px">${esc(acc.name)} — ${esc(p.institutionName)}</h1>
          <div style="font-size:12px;color:#d6f5e7">${esc(p.designation)} · ${esc(p.department)} · Session ${esc(p.session)}</div>
        </div>
      </div>

      <div class="studentInstSwitcherBox">
        <div>
          <label style="display:block">Switch Teaching Campus (${mems.length})</label>
          <select onchange="switchTeacherInstitution(this.value)" aria-label="Switch Teaching Institution">
            ${mems.map(m => `<option value="${esc(m.id)}" ${activeMem && m.id === activeMem.id ? 'selected' : ''}>${iconFor[m.institutionType] || '🏫'} ${esc(m.institutionName)} (${esc(m.institutionType)})</option>`).join('')}
          </select>
        </div>
        <button class="button light sm" onclick="openPersonalAccountDashboard()">👤 Personal Account</button>
      </div>
    </div>

    <div class="studentShell">
      <aside class="studentSidebar">
        ${sidebarHTML}
      </aside>
      <div>
        <div class="demoTitle" style="margin-bottom:14px">
          <div>
            <div class="admin-crumb">শিক্ষক পোর্টাল / ${esc(p.institutionName)} / ${esc(bnTeacherModule(teacherModule))}</div>
            <h2>${esc(bnTeacherModule(teacherModule))}</h2>
          </div>
          <div class="btnrow">
            <button class="button ghost sm" onclick="openPublicProfile('${p.institutionId}')">🏛️ ক্যাম্পাস প্রোফাইল</button>
            <button class="button ghost sm" onclick="navigateTeacherModule('My Institutions')">🔄 ক্যাম্পাস পরিবর্তন</button>
          </div>
        </div>
        ${modContent}
      </div>
    </div>
  `;
  if (typeof localizeDomToBangla === 'function') localizeDomToBangla(root);
}

// ==================== STEP 4 INTERACTIVE TEACHER WORKFLOWS & CROSS-DASHBOARD SYNC ====================

function markAllTeacherAttendance(statusVal) {
  document.querySelectorAll('[data-tatt-student]').forEach(sel => {
    sel.value = statusVal;
  });
  notify('Marked all students in current sheet as ' + statusVal);
}

function saveTeacherClassAttendance() {
  const ctx = getActiveTeacherContext();
  const p = ctx.portalData;
  const cls = teacherAttClass || (p.assignedClasses?.[0]?.name || 'Grade 8 · Section A');
  const date = teacherAttDate || today();
  const recKey = `${date}__${cls}`;
  if (!p.attendanceRecords) p.attendanceRecords = {};

  const entries = {};
  document.querySelectorAll('[data-tatt-student]').forEach(sel => {
    const sid = sel.getAttribute('data-tatt-student');
    const remEl = document.querySelector(`[data-tatt-remark="${sid}"]`);
    const st = sel.value || 'Present';
    const rm = remEl ? remEl.value.trim() : '';
    entries[sid] = { status: st, remark: rm };

    // Sync to shared db.attendance
    const existing = db.attendance.find(a => a.studentId === sid && a.date === date);
    if (existing) existing.status = st;
    else db.attendance.push({ studentId: sid, date, status: st });
  });

  // Fallback when called programmatically in headless tests without DOM nodes
  if (!Object.keys(entries).length) {
    (p.students || []).filter(s => s.classGroup === cls).forEach(s => {
      entries[s.id] = { status: 'Present', remark: 'Recorded by teacher' };
    });
  }

  p.attendanceRecords[recKey] = { date, classGroup: cls, entries };

  // Also sync to Student Dashboard attendance log if matching institution exists
  const stuPortal = db.studentPortal?.byInstitution?.[p.institutionId];
  if (stuPortal && entries[stuPortal.studentId]) {
    const stuEntry = entries[stuPortal.studentId];
    const subjName = (p.assignedClasses || []).find(c => c.name === cls)?.subjectName || 'Class Session';
    stuPortal.attendanceLogs.unshift({
      date,
      subject: subjName,
      status: stuEntry.status,
      remark: stuEntry.remark || 'Marked by ' + ctx.account.name
    });
  }

  persist(`Teacher recorded attendance for ${cls} (${date}) at ${p.institutionName}`);
  refresh();
  notify(`Attendance saved for ${cls} on ${date}`);
}

function submitTeacherHomeworkCreate(e) {
  e.preventDefault();
  const ctx = getActiveTeacherContext();
  const p = ctx.portalData;
  const d = Object.fromEntries(new FormData(e.target).entries());
  const hwId = uid('HW');

  const newHw = {
    id: hwId,
    classGroup: d.classGroup,
    subject: d.subject,
    title: d.title.trim(),
    dueDate: d.dueDate,
    maxMarks: Number(d.maxMarks || 20),
    status: 'Active',
    instructions: d.instructions.trim(),
    submissionsCount: 0
  };
  p.assignments.unshift(newHw);

  // Sync to shared db.homework
  db.homework.unshift({
    id: hwId,
    class: d.classGroup,
    subject: d.subject,
    title: newHw.title,
    details: newHw.instructions,
    due: newHw.dueDate
  });

  // Sync directly to Student Dashboard for this institution
  const stuPortal = db.studentPortal?.byInstitution?.[p.institutionId];
  if (stuPortal) {
    stuPortal.homework.unshift({
      id: hwId,
      subject: d.subject,
      title: newHw.title,
      assignedBy: ctx.account.name,
      dueDate: newHw.dueDate,
      status: 'Pending',
      maxMarks: newHw.maxMarks,
      marksObtained: null,
      instructions: newHw.instructions,
      submissionText: '',
      submissionFile: '',
      submittedAt: '',
      feedback: ''
    });
  }

  persist(`Teacher created homework "${newHw.title}" for ${newHw.classGroup} at ${p.institutionName}`);
  teacherModule = 'Assignment Management';
  refresh();
  notify('Homework published and synced to Student Dashboard!');
}

function toggleTeacherAssignmentStatus(hwId) {
  const ctx = getActiveTeacherContext();
  const a = (ctx.portalData.assignments || []).find(x => x.id === hwId);
  if (!a) return;
  a.status = a.status === 'Active' ? 'Closed' : 'Active';
  persist(`Assignment ${a.id} marked as ${a.status}`);
  refresh();
  notify(`Assignment status updated to ${a.status}`);
}

function openTeacherGradeSubmissionModal(subId) {
  const ctx = getActiveTeacherContext();
  const p = ctx.portalData;
  const sub = (p.submissions || []).find(x => x.id === subId);
  if (!sub) return;

  modal(`
    <span class="pill ${esc(sub.status)}">${esc(sub.status)}</span>
    <h2 style="margin-top:8px">Evaluate Homework Submission</h2>
    <p class="muted">Student: <b>${esc(sub.studentName)} (${esc(sub.studentId)})</b> · ${esc(sub.classGroup)}</p>
    <div class="panel" style="font-size:12px;line-height:1.75">
      <div><b>Assignment:</b> ${esc(sub.assignmentTitle)}</div>
      <div><b>Submitted Date:</b> ${esc(sub.submittedAt)} · <b>Attachment:</b> <span class="verifiedBadge">📎 ${esc(sub.file)}</span></div>
      <div style="margin-top:8px;padding:10px;background:#f4faf7;border-radius:9px;border:1px solid var(--line)">
        <b>Student Answer / Notes:</b><br>${esc(sub.answerText)}
      </div>
    </div>
    <form onsubmit="submitTeacherGradeSubmission(event,'${sub.id}')">
      <div class="formgrid">
        <div class="field">
          <label>Marks Awarded (Out of ${esc(sub.maxMarks)}) *</label>
          <input name="marksObtained" type="number" min="0" max="${sub.maxMarks}" step="0.5" value="${esc(sub.marksObtained ?? sub.maxMarks - 1)}" required>
        </div>
        <div class="field">
          <label>Evaluation Status</label>
          <input value="Evaluated" disabled>
        </div>
        <div class="field wide">
          <label>Teacher Feedback for Student *</label>
          <textarea name="feedback" rows="3" required placeholder="Provide constructive academic feedback...">${esc(sub.feedback || 'Well structured solution and clear diagrams.')}</textarea>
        </div>
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Cancel</button>
        <button class="button" type="submit">Save Grade &amp; Send Feedback →</button>
      </footer>
    </form>
  `);
}

function submitTeacherGradeSubmission(e, subId) {
  e.preventDefault();
  const ctx = getActiveTeacherContext();
  const p = ctx.portalData;
  const sub = (p.submissions || []).find(x => x.id === subId);
  if (!sub) return;
  const d = Object.fromEntries(new FormData(e.target).entries());
  sub.marksObtained = Number(d.marksObtained);
  sub.feedback = d.feedback.trim();
  sub.status = 'Evaluated';

  // Sync evaluation back to Student Dashboard homework item if present
  const stuPortal = db.studentPortal?.byInstitution?.[p.institutionId];
  if (stuPortal) {
    const stuHw = (stuPortal.homework || []).find(h => h.id === sub.assignmentId || h.title === sub.assignmentTitle);
    if (stuHw) {
      stuHw.status = 'Evaluated';
      stuHw.marksObtained = sub.marksObtained;
      stuHw.feedback = `${sub.feedback} (${sub.marksObtained}/${sub.maxMarks})`;
    }
  }

  persist(`Teacher graded ${sub.studentName}'s submission (${sub.marksObtained}/${sub.maxMarks})`);
  closeModal();
  refresh();
  notify(`Graded ${sub.studentName}: ${sub.marksObtained}/${sub.maxMarks}`);
}

function openCreateTeacherExamModal() {
  const ctx = getActiveTeacherContext();
  const p = ctx.portalData;
  const assignedClassNames = [...new Set((p.assignedClasses || []).map(c => c.name))];
  modal(`
    <h2>Schedule Class Test / Examination</h2>
    <p class="muted">${esc(p.institutionName)} · Assigned Academic Group</p>
    <form onsubmit="submitCreateTeacherExam(event)">
      <div class="formgrid">
        <div class="field wide">
          <label>Examination / Test Title *</label>
          <input name="name" required placeholder="e.g. Class Test 4 — Trigonometry & Mensuration">
        </div>
        <div class="field">
          <label>Assigned Class / Section *</label>
          <select name="classGroup" required>
            ${assignedClassNames.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>Assigned Subject *</label>
          <select name="subject" required>
            ${(p.assignedSubjects || []).map(s => `<option value="${esc(s.name)} (${esc(s.code)})">${esc(s.name)} (${esc(s.code)})</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>Exam Date *</label>
          <input name="date" type="date" value="2026-12-09" required>
        </div>
        <div class="field">
          <label>Max Written Marks *</label>
          <input name="maxWritten" type="number" min="10" max="100" value="30" required>
        </div>
        <div class="field">
          <label>Max MCQ / Lab Marks *</label>
          <input name="maxMcq" type="number" min="0" max="100" value="20" required>
        </div>
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Cancel</button>
        <button class="button" type="submit">Create Exam &amp; Open Marks Sheet →</button>
      </footer>
    </form>
  `);
}

function submitCreateTeacherExam(e) {
  e.preventDefault();
  const ctx = getActiveTeacherContext();
  const p = ctx.portalData;
  const d = Object.fromEntries(new FormData(e.target).entries());
  const w = Number(d.maxWritten || 30);
  const m = Number(d.maxMcq || 20);
  const newEx = {
    id: uid('TEX'),
    name: d.name.trim(),
    classGroup: d.classGroup,
    subject: d.subject,
    date: d.date,
    maxWritten: w,
    maxMcq: m,
    maxTotal: w + m,
    status: 'Draft',
    marks: {}
  };
  p.exams.unshift(newEx);
  teacherSelectedExamId = newEx.id;
  persist(`Teacher scheduled exam "${newEx.name}" for ${newEx.classGroup}`);
  closeModal();
  teacherModule = 'Marks Entry';
  refresh();
  notify('Exam created — ready for marks entry');
}

function saveTeacherExamMarks(e, examId) {
  if (e && e.preventDefault) e.preventDefault();
  const ctx = getActiveTeacherContext();
  const p = ctx.portalData;
  const ex = (p.exams || []).find(x => x.id === examId) || p.exams?.[0];
  if (!ex) return;
  if (!ex.marks) ex.marks = {};

  const wInputs = document.querySelectorAll('[data-tmark-w]');
  wInputs.forEach(inp => {
    const sid = inp.getAttribute('data-tmark-w');
    const mInp = document.querySelector(`[data-tmark-m="${sid}"]`);
    ex.marks[sid] = {
      written: Number(inp.value || 0),
      mcq: Number(mInp ? mInp.value : 0)
    };
  });

  persist(`Saved marks for ${ex.name} (${ex.classGroup})`);
  refresh();
  notify(`Marks saved for ${ex.name}`);
}

function toggleTeacherResultPublish(examId) {
  const ctx = getActiveTeacherContext();
  const p = ctx.portalData;
  const ex = (p.exams || []).find(x => x.id === examId);
  if (!ex) return;
  ex.status = ex.status === 'Published' ? 'Draft' : 'Published';
  persist(`Result for ${ex.name} marked as ${ex.status} at ${p.institutionName}`);
  refresh();
  notify(`Result status: ${ex.status}`);
}

function openTeacherUploadMaterialModal() {
  const ctx = getActiveTeacherContext();
  const p = ctx.portalData;
  const assignedClassNames = [...new Set((p.assignedClasses || []).map(c => c.name))];
  modal(`
    <h2>Upload Learning Material</h2>
    <p class="muted">${esc(p.institutionName)} · Share with your assigned class</p>
    <form onsubmit="submitTeacherMaterialUpload(event)">
      <div class="formgrid">
        <div class="field wide">
          <label>Material Title *</label>
          <input name="title" required placeholder="e.g. Chapter 9 Trigonometry Lecture Notes & Formula Sheet">
        </div>
        <div class="field">
          <label>Target Assigned Class *</label>
          <select name="classGroup" required>
            ${assignedClassNames.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>Subject *</label>
          <select name="subject" required>
            ${(p.assignedSubjects || []).map(s => `<option value="${esc(s.name)}">${esc(s.name)}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label>Resource Format *</label>
          <select name="type">
            <option>PDF Note</option>
            <option>Slide Deck</option>
            <option>Video Lecture</option>
            <option>Practice Worksheet</option>
          </select>
        </div>
        <div class="field">
          <label>File Size / Duration</label>
          <input name="size" value="2.5 MB" required>
        </div>
        <div class="field wide">
          <label>Summary / Study Instructions *</label>
          <textarea name="summary" rows="2" required placeholder="Brief description of what students should study..."></textarea>
        </div>
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Cancel</button>
        <button class="button" type="submit">Publish Material to Students →</button>
      </footer>
    </form>
  `);
}

function submitTeacherMaterialUpload(e) {
  e.preventDefault();
  const ctx = getActiveTeacherContext();
  const p = ctx.portalData;
  const d = Object.fromEntries(new FormData(e.target).entries());
  const matId = uid('MAT');
  const item = {
    id: matId,
    title: d.title.trim(),
    classGroup: d.classGroup,
    subject: d.subject,
    type: d.type,
    teacher: ctx.account.name,
    date: today(),
    size: d.size.trim(),
    summary: d.summary.trim()
  };
  p.materials.unshift(item);

  // Sync to Student Dashboard materials for this institution
  const stuPortal = db.studentPortal?.byInstitution?.[p.institutionId];
  if (stuPortal) {
    stuPortal.materials.unshift(clone(item));
  }

  persist(`Teacher uploaded material "${item.title}" for ${item.classGroup}`);
  closeModal();
  refresh();
  notify('Learning material published and synced to Student Dashboard!');
}

function openUpdateSyllabusModal(subCode) {
  const ctx = getActiveTeacherContext();
  const sub = (ctx.portalData.assignedSubjects || []).find(s => s.code === subCode);
  if (!sub) return;
  modal(`
    <h2>Update Syllabus Progress</h2>
    <p class="muted">${esc(sub.name)} (${esc(sub.code)}) · ${esc(sub.classGroup)}</p>
    <form onsubmit="submitUpdateSyllabusProgress(event,'${esc(sub.code)}')">
      <div class="field">
        <label>Syllabus Completion Percentage (0 – 100%) *</label>
        <input name="syllabusProgress" type="number" min="0" max="100" value="${esc(sub.syllabusProgress)}" required>
      </div>
      <div class="field">
        <label>Completed Topics *</label>
        <input name="topicsCovered" value="${esc(sub.topicsCovered)}" required>
      </div>
      <div class="field">
        <label>Next Lesson Topic *</label>
        <input name="nextTopic" value="${esc(sub.nextTopic)}" required>
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Cancel</button>
        <button class="button" type="submit">Save Syllabus Progress →</button>
      </footer>
    </form>
  `);
}

function submitUpdateSyllabusProgress(e, subCode) {
  e.preventDefault();
  const ctx = getActiveTeacherContext();
  const sub = (ctx.portalData.assignedSubjects || []).find(s => s.code === subCode);
  if (!sub) return;
  const d = Object.fromEntries(new FormData(e.target).entries());
  sub.syllabusProgress = Number(d.syllabusProgress || 0);
  sub.topicsCovered = d.topicsCovered.trim();
  sub.nextTopic = d.nextTopic.trim();
  persist(`Updated syllabus progress for ${sub.code} to ${sub.syllabusProgress}%`);
  closeModal();
  refresh();
  notify('Syllabus completion updated');
}

function openTeacherStudentDetailModal(studentId) {
  const ctx = getActiveTeacherContext();
  const s = (ctx.portalData.students || []).find(x => x.id === studentId);
  if (!s) return;
  modal(`
    <h2>Student Academic Card</h2>
    <p class="muted">${esc(s.name)} (${esc(s.id)}) · ${esc(s.classGroup)} · Roll ${esc(s.roll)}</p>
    <div class="panel" style="font-size:12px;line-height:1.9">
      <div><b>Attendance Rate:</b> <span class="pill">${esc(s.attendanceRate)}</span></div>
      <div><b>Current Subject Standing:</b> <b>${esc(s.currentGrade)}</b></div>
      <div><b>Guardian:</b> ${esc(s.guardianName)} (${esc(s.guardianPhone)})</div>
    </div>
    <form onsubmit="submitTeacherStudentNote(event,'${esc(s.id)}')">
      <div class="field">
        <label>Teacher Academic Remark / Observation *</label>
        <textarea name="teacherNote" rows="2" required>${esc(s.teacherNote)}</textarea>
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Close</button>
        <button class="button" type="submit">Save Teacher Remark ✓</button>
      </footer>
    </form>
  `);
}

function submitTeacherStudentNote(e, studentId) {
  e.preventDefault();
  const ctx = getActiveTeacherContext();
  const s = (ctx.portalData.students || []).find(x => x.id === studentId);
  if (!s) return;
  const d = Object.fromEntries(new FormData(e.target).entries());
  s.teacherNote = d.teacherNote.trim();
  persist(`Updated teacher remark for ${s.name}`);
  closeModal();
  refresh();
  notify('Student academic remark saved');
}

function openMessageGuardianForStudentModal(studentId) {
  const ctx = getActiveTeacherContext();
  const students = ctx.portalData.students || [];
  modal(`
    <h2>Message Parent / Guardian</h2>
    <p class="muted">${esc(ctx.portalData.institutionName)} · Guardian Communication</p>
    <form onsubmit="submitNewGuardianMessage(event)">
      <div class="field">
        <label>Select Student &amp; Guardian *</label>
        <select name="studentId" required>
          ${students.map(s => `<option value="${esc(s.id)}" ${s.id === studentId ? 'selected' : ''}>${esc(s.name)} (${esc(s.classGroup)}) — Guardian: ${esc(s.guardianName)} (${esc(s.guardianPhone)})</option>`).join('')}
        </select>
      </div>
      <div class="field">
        <label>Subject *</label>
        <input name="subject" required placeholder="e.g. Monthly Academic Progress & Attendance Update">
      </div>
      <div class="field">
        <label>Message to Parent / Guardian *</label>
        <textarea name="text" rows="3" required placeholder="Write your message for the guardian..."></textarea>
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Cancel</button>
        <button class="button" type="submit">Send Guardian Message →</button>
      </footer>
    </form>
  `);
}

function submitNewGuardianMessage(e) {
  e.preventDefault();
  const ctx = getActiveTeacherContext();
  const p = ctx.portalData;
  const d = Object.fromEntries(new FormData(e.target).entries());
  const stu = (p.students || []).find(s => s.id === d.studentId) || p.students?.[0];
  if (!stu) return;

  p.guardianMessages.unshift({
    id: uid('GMSG'),
    studentId: stu.id,
    studentName: `${stu.name} (${stu.classGroup})`,
    guardianName: stu.guardianName,
    phone: stu.guardianPhone,
    subject: d.subject.trim(),
    updatedAt: today() + ' Just now',
    thread: [
      { sender: 'teacher', author: ctx.account.name, text: d.text.trim(), time: today() + ' Just now' }
    ]
  });
  persist(`Teacher sent message to guardian ${stu.guardianName}`);
  closeModal();
  teacherModule = 'Guardian Communication';
  refresh();
  notify('Message sent to ' + stu.guardianName);
}

function submitTeacherGuardianReply(e, gmsgId) {
  e.preventDefault();
  const ctx = getActiveTeacherContext();
  const gm = (ctx.portalData.guardianMessages || []).find(x => x.id === gmsgId);
  if (!gm) return;
  const d = Object.fromEntries(new FormData(e.target).entries());
  gm.thread.push({
    sender: 'teacher',
    author: ctx.account.name,
    text: d.replyText.trim(),
    time: today() + ' Just now'
  });
  gm.updatedAt = today() + ' Just now';
  persist(`Teacher replied to guardian ${gm.guardianName}`);
  refresh();
  notify('Reply sent to guardian');
}

renderPortals();
renderTopHeaderAuthAndContextBar();

window.addEventListener('keydown', e => {
  if (e.key === '/' && document.activeElement && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
    const gs = $('globalSearch');
    if (gs) {
      e.preventDefault();
      gs.focus();
    }
  }
});

// ==================== PUBLIC INSTITUTION NOTICE BOARD MODALS ====================

function openInstitutionNoticeDetailModal(instId, noticeId) {
  const inst = by(db.institutions, instId) || db.institutions[0];
  if (!inst) return;
  const notices = ensureInstitutionNotices(inst);
  const n = notices.find(x => x.id === noticeId) || notices[0];
  if (!n) return;

  modal(`
    <div class="certPreviewFrame" style="text-align:left;padding:22px">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid var(--green);padding-bottom:12px;margin-bottom:14px;gap:10px;flex-wrap:wrap">
        <div>
          <span class="eyebrow">OFFICIAL INSTITUTIONAL CIRCULAR</span>
          <h2 style="margin:4px 0 2px;color:var(--deep)">${iconFor[inst.type] || '🏫'} ${esc(inst.name)}</h2>
          <div class="muted">${esc(inst.address)} · EIIN/Code: ${esc(inst.eiin)}</div>
        </div>
        <div style="text-align:right;font-size:11px">
          <div><b>Memo No:</b> ${esc(n.memoNo)}</div>
          <div><b>Date:</b> ${esc(n.date)}</div>
          <span class="noticeCatBadge ${esc(n.category)}" style="margin-top:4px">${esc(n.category)}</span>
        </div>
      </div>

      <h3 style="font-size:17px;margin:0 0 10px;color:var(--ink)">${esc(n.title)}</h3>
      <p style="font-size:13px;line-height:1.8;color:#2c463d;white-space:pre-line">${esc(n.body)}</p>

      ${n.attachment ? `
        <div style="margin:14px 0;padding:11px 14px;background:#f3faf6;border:1px solid #c5e3d4;border-radius:10px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
          <span style="font-size:12px;font-weight:700;color:var(--deep)">📎 Attached Circular: ${esc(n.attachment)}</span>
          <button class="table-button" onclick="notify('Downloaded ' + '${esc(n.attachment)}')">⬇ Download PDF</button>
        </div>
      ` : ''}

      <div style="margin-top:18px;padding-top:12px;border-top:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;font-size:11.5px;color:var(--muted)">
        <span>Verified on Education.bd Notice Board</span>
        <span>Authorized by: <b style="color:var(--ink)">${esc(n.signatory)}</b></span>
      </div>
    </div>
    <footer>
      <button class="button ghost" type="button" onclick="closeModal()">Close</button>
      <button class="button" type="button" onclick="window.print()">🖨️ Print Official Circular</button>
    </footer>
  `);
}

function openPostInstitutionNoticeModal(instId) {
  const inst = by(db.institutions, instId) || db.institutions[0];
  if (!inst) return;
  const code = (inst.name || 'INST').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 4);
  modal(`
    <h2>Post Official Institution Notice</h2>
    <p class="muted">${iconFor[inst.type] || '🏫'} <b>${esc(inst.name)}</b> · Publish to Public Profile Notice Board</p>
    <form onsubmit="submitPostInstitutionNotice(event,'${inst.id}')">
      <div class="formgrid">
        <div class="field wide">
          <label>Notice / Circular Title *</label>
          <input name="title" required placeholder="e.g. Scholarship & Admission Test Seat Plan Published">
        </div>
        <div class="field">
          <label>Notice Category *</label>
          <select name="category" required>
            <option value="Admission">Admission</option>
            <option value="Examination">Examination</option>
            <option value="Academic">Academic</option>
            <option value="Holiday">Holiday</option>
            <option value="General">General</option>
          </select>
        </div>
        <div class="field">
          <label>Publish Date *</label>
          <input name="date" type="date" value="${today()}" required>
        </div>
        <div class="field">
          <label>Reference Memo Number *</label>
          <input name="memoNo" value="${code}/CIR/2026/${Math.floor(100 + Math.random() * 899)}" required>
        </div>
        <div class="field">
          <label>Authorized Signatory *</label>
          <input name="signatory" value="Principal / Head of Institution, ${esc(inst.name)}" required>
        </div>
        <div class="field">
          <label>Attachment Filename (Optional PDF)</label>
          <input name="attachment" value="${code}_Official_Notice.pdf">
        </div>
        <div class="field" style="justify-content:center">
          <label style="display:flex;align-items:center;gap:8px;cursor:pointer;margin-top:18px">
            <input type="checkbox" name="pinned" checked style="width:auto"> 📌 Pin to top of Notice Board
          </label>
        </div>
        <div class="field wide">
          <label>Full Circular Details *</label>
          <textarea name="body" rows="3" required placeholder="Write the official notice instructions and details..."></textarea>
        </div>
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Cancel</button>
        <button class="button" type="submit">Publish Notice to Board →</button>
      </footer>
    </form>
  `);
}

function submitPostInstitutionNotice(e, instId) {
  e.preventDefault();
  const inst = by(db.institutions, instId) || db.institutions[0];
  if (!inst) return;
  const notices = ensureInstitutionNotices(inst);
  const form = e.target;
  const d = Object.fromEntries(new FormData(form).entries());
  const isPinned = form.elements?.namedItem?.('pinned') ? form.elements.namedItem('pinned').checked : true;

  const newNotice = {
    id: uid('NTC'),
    title: d.title.trim(),
    category: d.category || 'Academic',
    date: d.date || today(),
    memoNo: (d.memoNo || '').trim() || 'MEMO-2026',
    pinned: isPinned,
    attachment: (d.attachment || '').trim(),
    signatory: (d.signatory || '').trim() || `Principal, ${inst.name}`,
    body: d.body.trim()
  };

  notices.unshift(newNotice);
  db.notices.unshift({
    id: newNotice.id,
    title: `${inst.name}: ${newNotice.title}`,
    body: newNotice.body,
    date: newNotice.date
  });

  persist(`Published official notice "${newNotice.title}" for ${inst.name}`);
  closeModal();
  refresh();
  notify('Official notice published to ' + inst.name + ' Notice Board!');
}

// ==================== PUBLIC INSTITUTION CAMPUS NEWS SECTION & MODALS ====================

let profileFeaturedNewsIdx = 0;

function ensureInstitutionNews(inst) {
  if (!inst) return [];
  if (Array.isArray(inst.news) && inst.news.length) return inst.news;

  const fallbackPhotoA = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80';
  const fallbackPhotoB = 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80';
  const fallbackPhotoC = 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1000&q=80';

  inst.news = [
    {
      id: inst.id + '-NEWS-1',
      title: `${inst.name} conducts safeguarding awareness sessions for RS 73 cohort`,
      tag: 'NEWS',
      dayMonth: '24 Nov',
      year: '2026',
      fullDate: '24 Nov 2026',
      timeLabel: 'Tuesday, 4:30 pm',
      image: fallbackPhotoA,
      author: 'Campus Communications & Media Cell',
      summary: `${inst.name} hosted an interactive safeguarding and student well-being conference in the main auditorium, bringing together faculty mentors, department heads, and over 400 students.`,
      body: `${inst.name} successfully conducted comprehensive safeguarding and campus wellness awareness sessions for the incoming cohort.\n\nFaculty speakers, student counselors, and invited education specialists addressed peer mentorship, academic ethics, digital safety, and inclusive campus culture. The interactive plenary session concluded with a group photo on the main stage and certificate distribution for student ambassadors.`
    },
    {
      id: inst.id + '-NEWS-2',
      title: `${inst.name} organizes workshop on mediating difficult conversations`,
      tag: 'NEWS',
      dayMonth: '24 Nov',
      year: '2026',
      fullDate: '24 Nov 2026',
      timeLabel: 'Tuesday, 5:00 pm',
      image: fallbackPhotoB,
      author: 'Academic Leadership & Debate Forum',
      summary: `A hands-on leadership and communication workshop equipping learners and educators with conflict resolution and active listening frameworks.`,
      body: `The Academic Leadership Cell at ${inst.name} organized a specialized workshop on mediating difficult conversations in academic and professional environments.\n\nParticipants practiced structured dialogue, empathy mapping, and collaborative problem-solving across real-world classroom and workplace scenarios.`
    },
    {
      id: inst.id + '-NEWS-3',
      title: `${inst.name} hosts lecture on Kathak, the dance of the subcontinent`,
      tag: 'NEWS',
      dayMonth: '24 Nov',
      year: '2026',
      fullDate: '24 Nov 2026',
      timeLabel: 'Tuesday, 4:15 pm',
      image: fallbackPhotoC,
      author: 'Cultural & Heritage Society',
      summary: `An engaging cultural lecture and live demonstration celebrating the classical heritage, rhythm, and storytelling traditions of South Asia.`,
      body: `${inst.name}'s Cultural & Heritage Society hosted a special lecture-demonstration exploring the history and artistic evolution of Kathak across the subcontinent.\n\nStudents and faculty members attended the session, which highlighted the role of performing arts in holistic education and cultural preservation.`
    }
  ];
  return inst.news;
}

function setFeaturedInstitutionNews(instId, idx) {
  profileFeaturedNewsIdx = Number(idx) || 0;
  renderPublicProfile(instId);
}

function renderInstitutionNewsSectionHTML(inst, showAllArchive = false) {
  const newsList = ensureInstitutionNews(inst);
  if (!newsList.length) return '';

  const safeIdx = ((profileFeaturedNewsIdx % newsList.length) + newsList.length) % newsList.length;
  const featured = newsList[safeIdx] || newsList[0];
  const sideItems = newsList.slice(0, 3);

  const svgFallback = "data:image/svg+xml;utf8," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#064d42"/>
          <stop offset="100%" stop-color="#087b5b"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#g)"/>
      <circle cx="650" cy="110" r="140" fill="rgba(255,255,255,0.08)"/>
      <circle cx="140" cy="390" r="180" fill="rgba(255,255,255,0.06)"/>
    </svg>`
  );

  return `
    <section class="instNewsSection">
      <div class="instNewsHeader">
        <h2>News</h2>
        <div class="instNewsHeaderActions">
          <button class="table-button" onclick="openPostInstitutionNewsModal('${inst.id}')">+ Post News</button>
          ${showAllArchive
      ? `<button class="instAllNewsBtn" onclick="switchProfileTab('Overview')">← Back to Overview</button>`
      : `<button class="instAllNewsBtn" onclick="switchProfileTab('News')">All News</button>`
    }
        </div>
      </div>

      <div class="instNewsSplitGrid">
        <!-- Left Featured News Photo Card with Bottom Gradient Overlay & Slide Indicator Bars -->
        <div class="instNewsFeaturedWrap">
          <article class="instNewsFeaturedCard" onclick="openInstitutionNewsDetailModal('${inst.id}','${featured.id}')">
            <img src="${esc(featured.image)}" alt="${esc(featured.title)}" onerror="this.onerror=null;this.src='${svgFallback}'">
            <div class="instNewsFeaturedOverlay">
              <div class="instNewsMetaRow">
                <span class="instNewsBadge">${esc(featured.tag || 'NEWS')}</span>
                <span class="instNewsFeaturedDate">${esc(featured.fullDate)}</span>
              </div>
              <h3>${esc(featured.title)}</h3>
            </div>
          </article>

          <div class="instNewsSliderBars" role="tablist" aria-label="Featured News Slides">
            ${newsList.slice(0, 3).map((item, idx) => `
              <button
                type="button"
                class="instNewsSlideBar ${idx === safeIdx ? 'active' : ''}"
                title="${esc(item.title)}"
                onclick="setFeaturedInstitutionNews('${inst.id}', ${idx})"
              ></button>
            `).join('')}
          </div>
        </div>

        <!-- Right Stacked News Cards with Soft Blue Date Square -->
        <div class="instNewsSideList">
          ${sideItems.map((item, idx) => `
            <article
              class="instNewsSideCard ${item.id === featured.id ? 'activeStory' : ''}"
              onclick="setFeaturedInstitutionNews('${inst.id}', ${idx}); openInstitutionNewsDetailModal('${inst.id}','${item.id}')"
            >
              <div class="instNewsDateBox">
                <strong>${esc(item.dayMonth)}</strong>
                <span>${esc(item.year)}</span>
              </div>
              <div class="instNewsCardBody">
                <div class="instNewsTime">${esc(item.timeLabel)}</div>
                <h4>${esc(item.title)}</h4>
              </div>
            </article>
          `).join('')}
        </div>
      </div>

      ${showAllArchive && newsList.length > 3 ? `
        <div style="margin-top:20px;display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:14px">
          ${newsList.slice(3).map(item => `
            <article class="instNewsSideCard" onclick="openInstitutionNewsDetailModal('${inst.id}','${item.id}')">
              <div class="instNewsDateBox">
                <strong>${esc(item.dayMonth)}</strong>
                <span>${esc(item.year)}</span>
              </div>
              <div class="instNewsCardBody">
                <div class="instNewsTime">${esc(item.timeLabel)}</div>
                <h4>${esc(item.title)}</h4>
              </div>
            </article>
          `).join('')}
        </div>
      ` : ''}
    </section>
  `;
}

function openInstitutionNewsDetailModal(instId, newsId) {
  const inst = by(db.institutions, instId) || db.institutions[0];
  if (!inst) return;
  const newsList = ensureInstitutionNews(inst);
  const item = newsList.find(n => n.id === newsId) || newsList[0];
  if (!item) return;

  modal(`
    <div style="border-radius:14px;overflow:hidden;margin-bottom:16px;max-height:260px;background:#092c22;position:relative">
      <img src="${esc(item.image)}" alt="${esc(item.title)}" style="width:100%;height:240px;object-fit:cover;display:block" onerror="this.style.display='none'">
    </div>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px">
      <div style="display:flex;align-items:center;gap:8px">
        <span class="verifiedBadge">${esc(item.tag || 'NEWS')}</span>
        <span class="muted" style="font-size:12px;font-weight:700">📅 ${esc(item.fullDate)} · 🕒 ${esc(item.timeLabel)}</span>
      </div>
      <span class="muted" style="font-size:11.5px">${iconFor[inst.type] || '🏫'} ${esc(inst.name)}</span>
    </div>
    <h2 style="margin:0 0 10px;font-size:20px;line-height:1.35;color:var(--ink)">${esc(item.title)}</h2>
    <div style="font-size:11.5px;color:var(--green);font-weight:700;margin-bottom:14px">By ${esc(item.author || 'Campus Media Cell')}</div>
    <p style="font-size:13.5px;line-height:1.8;color:#2c463d;white-space:pre-line;margin:0">${esc(item.body || item.summary)}</p>
    <footer>
      <button class="button ghost" type="button" onclick="closeModal()">Close</button>
      <button class="button" type="button" onclick="notify('News link copied to clipboard!')">🔗 Share Story</button>
    </footer>
  `);
}

function openPostInstitutionNewsModal(instId) {
  const inst = by(db.institutions, instId) || db.institutions[0];
  if (!inst) return;
  modal(`
    <h2>Publish Campus News Story</h2>
    <p class="muted">${iconFor[inst.type] || '🏫'} <b>${esc(inst.name)}</b> · Publish to Public Profile News Section</p>
    <form onsubmit="submitPostInstitutionNews(event,'${inst.id}')">
      <div class="formgrid">
        <div class="field wide">
          <label>News Headline *</label>
          <input name="title" required placeholder="e.g. ${esc(inst.name)} organizes annual symposium on AI & Green Innovation">
        </div>
        <div class="field">
          <label>Day &amp; Month Badge *</label>
          <input name="dayMonth" value="25 Nov" required placeholder="e.g. 25 Nov">
        </div>
        <div class="field">
          <label>Year *</label>
          <input name="year" value="2026" required>
        </div>
        <div class="field">
          <label>Day &amp; Time Label *</label>
          <input name="timeLabel" value="Wednesday, 5:00 pm" required placeholder="e.g. Tuesday, 5:00 pm">
        </div>
        <div class="field">
          <label>Author / Department *</label>
          <input name="author" value="Campus Communications Office" required>
        </div>
        <div class="field wide">
          <label>Cover Photo URL (Optional)</label>
          <input name="image" value="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80">
        </div>
        <div class="field wide">
          <label>Full News Story *</label>
          <textarea name="body" rows="4" required placeholder="Write the full campus event or news article details..."></textarea>
        </div>
      </div>
      <footer>
        <button class="button ghost" type="button" onclick="closeModal()">Cancel</button>
        <button class="button" type="submit">Publish News →</button>
      </footer>
    </form>
  `);
}

function submitPostInstitutionNews(e, instId) {
  e.preventDefault();
  const inst = by(db.institutions, instId) || db.institutions[0];
  if (!inst) return;
  const newsList = ensureInstitutionNews(inst);
  const d = Object.fromEntries(new FormData(e.target).entries());
  const dayMonth = (d.dayMonth || '25 Nov').trim();
  const year = (d.year || '2026').trim();

  const newStory = {
    id: uid('NEWS'),
    title: d.title.trim(),
    tag: 'NEWS',
    dayMonth,
    year,
    fullDate: `${dayMonth} ${year}`,
    timeLabel: (d.timeLabel || 'Wednesday, 5:00 pm').trim(),
    image: (d.image || '').trim() || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80',
    author: (d.author || 'Campus Media Cell').trim(),
    summary: d.body.trim().slice(0, 160),
    body: d.body.trim()
  };

  newsList.unshift(newStory);
  profileFeaturedNewsIdx = 0;
  persist(`Published campus news "${newStory.title}" for ${inst.name}`);
  closeModal();
  refresh();
  notify('News story published to ' + inst.name + ' profile!');
}

// ==================== PUBLIC INSTITUTION HERO IMAGE CAROUSEL ====================

let profileHeroSlideIdx = 0;

function ensureInstitutionHeroSlides(inst) {
  if (!inst) return [];
  if (Array.isArray(inst.heroSlides) && inst.heroSlides.length) return inst.heroSlides;

  inst.heroSlides = [
    {
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1400&q=80',
      caption: `${inst.name} — Main Campus & Academic Plaza`
    },
    {
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=80',
      caption: `${inst.name} — Auditorium, Convocation & Student Assembly`
    },
    {
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1400&q=80',
      caption: `${inst.name} — Smart Classrooms & Digital Learning Labs`
    },
    {
      image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1400&q=80',
      caption: `${inst.name} — Central Library, Research & Resource Hub`
    }
  ];
  return inst.heroSlides;
}

function setProfileHeroSlide(instId, idx) {
  profileHeroSlideIdx = Number(idx) || 0;
  renderPublicProfile(instId);
}

function stepProfileHeroSlide(instId, delta) {
  const inst = by(db.institutions, instId) || db.institutions[0];
  const slides = ensureInstitutionHeroSlides(inst);
  if (!slides.length) return;
  profileHeroSlideIdx = ((profileHeroSlideIdx + (Number(delta) || 1)) % slides.length + slides.length) % slides.length;
  renderPublicProfile(inst.id);
}

// ==================== MULTI-PAGE HTML ROUTER & CROSS-PAGE STATE SYNC ====================

const NAV_STATE_KEY = 'edubd_nav_state_v6';

const PAGE_HTML_FILES = {
  home: 'index.html',
  directory: 'institutions.html',
  courses: 'courses.html',
  profile: 'institution-profile.html',
  'user-profile': 'user-profile.html',
  account: 'account.html',
  student: 'student-dashboard.html',
  teacher: 'teacher-dashboard.html',
  demo: 'admin-dashboard.html',
  login: 'login.html',
  register: 'register.html',
  'inst-setup': 'institution-setup.html'
};

// ==================== CLEAN ONBOARDING & REGISTRATION FLOW ENGINE ====================

const OB_DIVISIONS_BN = [
  ['Dhaka', 'ঢাকা'],
  ['Chattogram', 'চট্টগ্রাম'],
  ['Rajshahi', 'রাজশাহী'],
  ['Sylhet', 'সিলেট'],
  ['Khulna', 'খুলনা'],
  ['Barishal', 'বরিশাল'],
  ['Rangpur', 'রংপুর'],
  ['Mymensingh', 'ময়মনসিংহ']
];

const OB_PATH_LABELS = {
  student: 'শিক্ষার্থী / ব্যক্তিগত',
  teacher: 'শিক্ষক / পেশাজীবী',
  institution: 'প্রতিষ্ঠান'
};

function getBnDivisionLabel(divVal) {
  const found = OB_DIVISIONS_BN.find(([v]) => v === divVal);
  return found ? found[1] : (divVal || 'ঢাকা');
}

function getOnboardingAccountName() {
  const acc = getCurrentAccount();
  return (regDraft.ownerFullName || regDraft.name || acc?.name || 'অতিথি আবেদনকারী').trim();
}

function saveOnboardingDraft() {
  try {
    regDraft.draftUpdatedAt = new Date().toISOString();
    if (typeof localStorage !== 'undefined' && localStorage.setItem) {
      localStorage.setItem(ONBOARDING_DRAFT_KEY, JSON.stringify(regDraft));
    }
    if (typeof saveMultiPageNavState === 'function') {
      saveMultiPageNavState({ regWizardStep, regInstType: regDraft.instType, regDraft });
    }
  } catch (e) { }
}

function loadOnboardingDraft() {
  try {
    if (typeof localStorage !== 'undefined' && localStorage.getItem) {
      const raw = localStorage.getItem(ONBOARDING_DRAFT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    }
  } catch (e) { }
  return null;
}

function resetInstitutionDraftFields(nextType = 'University') {
  const normalized = normalizeOnboardingBlockType(nextType);
  const cfg = getOnboardingConfig(normalized);
  regDraft.instType = normalized;
  regDraft.instActiveTab = 1;
  regDraft.createInstName = '';
  regDraft.instShortTitle = '';
  regDraft.instEstYear = '';
  regDraft.instGovernanceType = cfg.institutionTypes[0];
  regDraft.instFounders = [''];
  regDraft.instLogoEmoji = cfg.icon;
  regDraft.instLogoUrl = '';
  regDraft.district = '';
  regDraft.address = '';
  regDraft.instContactPhone = '';
  regDraft.instContactAltPhone = '';
  regDraft.instContactEmail = '';
  regDraft.instWebsite = '';
  regDraft.uniSelectedFaculties = [];
  regDraft.uniCustomFaculties = [];
  regDraft.uniCustomDepartments = {};
  regDraft.uniDepartmentConfigs = {};
  regDraft.classRangeFrom = cfg.defaultRangeFrom || '১ম শ্রেণি';
  regDraft.classRangeTo = cfg.defaultRangeTo || '১০ম শ্রেণি';
  regDraft.schoolSessionStartMonth = 'জানুয়ারি';
  regDraft.schoolSessionYear = '2026';
  regDraft.schoolAdmissionWindow = 'নভেম্বর – ডিসেম্বর';
  regDraft.schoolCurriculums = cfg.curriculums ? [cfg.curriculums[0]] : [];
  regDraft.schoolCustomCurriculums = [];
  regDraft.schoolGroups = [];
  regDraft.collegeSelectedGroups = [];
  regDraft.collegeCustomGroups = [];
  regDraft.collegeCustomSubgroups = {};
  regDraft.collegeSubgroupConfigs = {};
  regDraft.polySelectedGroups = [];
  regDraft.polyCustomGroups = [];
  regDraft.polyCustomTechs = {};
  regDraft.polyTechConfigs = {};
  regDraft.coachingSelectedGroups = [];
  regDraft.coachingCustomGroups = [];
  regDraft.coachingCustomPrograms = {};
  regDraft.coachingProgramConfigs = {};
  regDraft.coachingHighlights = ['সাপ্তাহিক ওএমআর (OMR) মডেল টেস্ট', 'প্রিন্টেড লেকচার শিট ও প্রশ্নব্যাংক'];
  regDraft.coachingCustomHighlights = [];
  regDraft.trainingSelectedGroups = [];
  regDraft.trainingCustomGroups = [];
  regDraft.trainingCustomCourses = {};
  regDraft.trainingCourseConfigs = {};
  regDraft.onboardingOthersOpen = false;
  regDraft.instFacilities = [];
  regDraft.instCustomFacilities = [];
  regDraft.instCertifications = [createDefaultCertRow(normalized, 1)];
  regDraft.ownerNidDocName = '';
  regDraft.ownerNidDocSize = '';
  regDraft.ownerNidDocType = '';
  regDraft.ownerNidDocUploadedAt = '';
  regDraft.ownerNidDocError = '';
  regDraft.declarationAccepted = false;
}

function clearOnboardingDraft(silent = false) {
  try {
    if (typeof localStorage !== 'undefined' && localStorage.removeItem) {
      localStorage.removeItem(ONBOARDING_DRAFT_KEY);
    }
  } catch (e) { }
  regDraft.draftUpdatedAt = '';
  regDraft.onboardingPath = '';
  regDraft.instTypePicked = false;
  regDraft.personalStep = 1;
  resetInstitutionDraftFields('University');
  if (!silent) {
    saveMultiPageNavState({ regDraft });
    renderInstitutionSetupPage();
    notify('সংরক্ষিত খসড়া মুছে ফেলা হয়েছে।');
  }
}

function resetForNewInstitutionRegistration() {
  clearOnboardingDraft(true);
  authMode = 'register';
  regWizardStep = 2;
  lastRegisteredUser = null;
  saveMultiPageNavState({ authMode: 'register', regWizardStep: 2, regDraft });
  renderInstitutionSetupPage();
  window.scrollTo(0, 0);
}

function openAdminVerificationQueue() {
  active = 'Verification Queue';
  subtab = 'Unverified';
  saveMultiPageNavState({ adminActiveModule: 'Verification Queue' });
  showPage('demo');
}

function getSavedDraftInfo() {
  const saved = loadOnboardingDraft();
  if (!saved || !saved.draftUpdatedAt) return null;
  if (!saved.instTypePicked && !saved.createInstName) return null;
  const instType = normalizeOnboardingBlockType(saved.instType);
  const bnTypeLbl = bnType(instType);
  return {
    path: 'institution',
    instType,
    instName: (saved.createInstName || '').trim(),
    label: saved.createInstName ? `${saved.createInstName} (${bnTypeLbl})` : `${bnTypeLbl} নিবন্ধন`,
    saved
  };
}

function resumeOnboardingDraft() {
  const info = getSavedDraftInfo();
  if (!info) return;
  Object.assign(regDraft, info.saved);
  regDraft.onboardingPath = 'institution';
  regDraft.instTypePicked = true;
  regWizardStep = 2;
  ensureRegOnboardingState();
  saveOnboardingDraft();
  renderInstitutionSetupPage();
}

function finishOnboardingLater() {
  saveOnboardingDraft();
  notify('আপনার নিবন্ধন খসড়া সংরক্ষিত হয়েছে। যেকোনো সময় আবার এখান থেকে শুরু করতে পারবেন।');
  changePage('home');
}

function chooseOnboardingPath(path) {
  const acc = getCurrentAccount();
  if (acc) {
    if (!regDraft.name) regDraft.name = acc.name;
    if (!regDraft.email) regDraft.email = acc.email;
    if (!regDraft.phone) regDraft.phone = acc.phone;
  }
  regDraft.onboardingPath = path;
  regDraft.skipInstitution = path !== 'institution';
  if (path === 'institution') regDraft.instActiveTab = 1;
  else regDraft.personalStep = 1;
  regWizardStep = 2;
  saveOnboardingDraft();
  renderInstitutionSetupPage();
  window.scrollTo(0, 0);
}

function switchOnboardingPath() {
  saveOnboardingDraft();
  regDraft.onboardingPath = '';
  regDraft.instTypePicked = false;
  regDraft.onboardingActiveMainGroup = '';
  regDraft.onboardingOthersOpen = false;
  if (typeof saveMultiPageNavState === 'function') saveMultiPageNavState({ regDraft });
  renderInstitutionSetupPage();
  window.scrollTo(0, 0);
}

function openOnboardingMainCategory(mainId) {
  if (!ONBOARDING_SUB_CATEGORIES[mainId]) {
    selectOnboardingInstitutionBlock(mainId);
    return;
  }
  regDraft.onboardingActiveMainGroup = mainId;
  regDraft.onboardingOthersOpen = mainId === 'Others';
  regDraft.onboardingPath = '';
  regDraft.instTypePicked = false;
  renderInstitutionSetupPage();
  window.scrollTo(0, 0);
}

function closeOnboardingMainCategory() {
  regDraft.onboardingActiveMainGroup = '';
  regDraft.onboardingOthersOpen = false;
  renderInstitutionSetupPage();
  window.scrollTo(0, 0);
}

function openOnboardingOthersView() {
  openOnboardingMainCategory('Others');
}

function closeOnboardingOthersView() {
  closeOnboardingMainCategory();
}

function selectOnboardingSubCategory(mainId, subId) {
  const list = ONBOARDING_SUB_CATEGORIES[mainId] || [];
  const sub = list.find(x => x.id === subId);
  if (!sub) {
    selectOnboardingInstitutionBlock(mainId);
    return;
  }
  const targetType = normalizeOnboardingBlockType(sub.mapsToType || mainId);
  const cfg = getOnboardingConfig(targetType);

  regDraft.onboardingActiveMainGroup = mainId;
  regDraft.onboardingOthersOpen = false;
  regDraft.instType = targetType;
  regDraft.instSubCategoryId = sub.id;
  regDraft.instSubCategoryLabel = sub.label;
  regDraft.instGovernanceType = (sub.defaultGovernance && cfg.institutionTypes.includes(sub.defaultGovernance))
    ? sub.defaultGovernance
    : cfg.institutionTypes[0];
  regDraft.instLogoEmoji = cfg.icon;

  if (cfg.classList) {
    regDraft.classRangeFrom = (sub.defaultRangeFrom && cfg.classList.includes(sub.defaultRangeFrom))
      ? sub.defaultRangeFrom
      : cfg.defaultRangeFrom;
    regDraft.classRangeTo = (sub.defaultRangeTo && cfg.classList.includes(sub.defaultRangeTo))
      ? sub.defaultRangeTo
      : cfg.defaultRangeTo;
  }
  if (cfg.curriculums) {
    regDraft.schoolCurriculums = sub.defaultCurriculum ? [sub.defaultCurriculum] : [cfg.curriculums[0]];
  }
  if (
    Array.isArray(regDraft.instCertifications) &&
    regDraft.instCertifications.length === 1 &&
    !regDraft.instCertifications[0].number &&
    !regDraft.instCertifications[0].fileName
  ) {
    regDraft.instCertifications[0].type = cfg.defaultCertType;
  }

  const acc = getCurrentAccount();
  if (acc) {
    if (!regDraft.ownerFullName) regDraft.ownerFullName = acc.name || '';
    if (!regDraft.ownerEmail) regDraft.ownerEmail = acc.email || '';
    if (!regDraft.ownerPhone) regDraft.ownerPhone = acc.phone || '';
    if (!regDraft.ownerNidNumber && acc.nid) regDraft.ownerNidNumber = acc.nid;
  }

  regDraft.onboardingPath = 'institution';
  regDraft.skipInstitution = false;
  regDraft.instTypePicked = true;
  regDraft.instActiveTab = 1;
  regWizardStep = 2;
  authMode = 'register';
  ensureRegOnboardingState();
  saveOnboardingDraft();
  renderInstitutionSetupPage();
  window.scrollTo(0, 0);
}

function selectOnboardingInstitutionBlock(blockId) {
  if (blockId === 'Others') {
    openOnboardingMainCategory('Others');
    return;
  }
  regDraft.onboardingOthersOpen = false;
  regDraft.onboardingActiveMainGroup = '';
  const normalized = normalizeOnboardingBlockType(blockId);
  const acc = getCurrentAccount();
  if (acc) {
    if (!regDraft.ownerFullName) regDraft.ownerFullName = acc.name || '';
    if (!regDraft.ownerEmail) regDraft.ownerEmail = acc.email || '';
    if (!regDraft.ownerPhone) regDraft.ownerPhone = acc.phone || '';
    if (!regDraft.ownerNidNumber && acc.nid) regDraft.ownerNidNumber = acc.nid;
  }

  const switchingType = regDraft.instType !== normalized;
  if (switchingType) {
    const cfg = getOnboardingConfig(normalized);
    regDraft.instType = normalized;
    regDraft.instGovernanceType = cfg.institutionTypes[0];
    regDraft.instLogoEmoji = cfg.icon;
    if (cfg.classList) {
      regDraft.classRangeFrom = cfg.defaultRangeFrom;
      regDraft.classRangeTo = cfg.defaultRangeTo;
    }
    if (cfg.curriculums) {
      regDraft.schoolCurriculums = [cfg.curriculums[0]];
    }
    if (
      Array.isArray(regDraft.instCertifications) &&
      regDraft.instCertifications.length === 1 &&
      !regDraft.instCertifications[0].number &&
      !regDraft.instCertifications[0].fileName
    ) {
      regDraft.instCertifications[0].type = cfg.defaultCertType;
    }
  }

  regDraft.onboardingPath = 'institution';
  regDraft.skipInstitution = false;
  regDraft.instTypePicked = true;
  regDraft.instActiveTab = 1;
  regWizardStep = 2;
  authMode = 'register';
  ensureRegOnboardingState();
  saveOnboardingDraft();
  renderInstitutionSetupPage();
  window.scrollTo(0, 0);
}

function chooseInstitutionMainTypeFromChooser(blockId) {
  selectOnboardingInstitutionBlock(blockId);
}

function setInstitutionTab(tabNum) {
  const target = Math.max(1, Math.min(5, Number(tabNum) || 1));
  regDraft.instActiveTab = target;
  saveOnboardingDraft();
  renderInstitutionSetupPage();
  window.scrollTo(0, 0);
}

function renderOnboardingTopBar(mode) {
  const barRight = $('obTopBarRight');
  if (!barRight) return;
  const acc = getCurrentAccount();
  const displayName = acc?.name || regDraft.ownerFullName || regDraft.name || '';
  const initial = (displayName || 'অ').charAt(0).toUpperCase();
  const inActiveWizard = mode === 'workspace';

  barRight.innerHTML = `
    ${renderLangToggleButtonHtml()}
    ${inActiveWizard ? `<button type="button" class="obTopTextLink" onclick="switchOnboardingPath()">← সব প্রতিষ্ঠানের ধরন</button>` : ''}
    ${inActiveWizard ? `<button type="button" class="obFinishLaterBtn" onclick="finishOnboardingLater()">সংরক্ষণ ও প্রস্থান</button>` : `<a class="obTopTextLink" href="index.html">হোমে ফিরুন</a>`}
    ${acc
      ? `<span class="obUserPill" title="${esc(acc.name)}"><span class="obUserInitial">${esc(initial)}</span><span>${esc(acc.name)}</span></span>
         <button type="button" class="obLogoutLink" onclick="logout()">লগআউট</button>`
      : `<a class="obTopPillBtn" href="login.html" onclick="event.preventDefault();openAuth('login')">লগইন করুন</a>`}
  `;
}

function syncOnboardingField(field, value) {
  if (field === 'identifier') {
    const trimmed = String(value || '').trim();
    if (trimmed.includes('@')) regDraft.email = trimmed;
    else regDraft.phone = trimmed;
  } else {
    regDraft[field] = value;
  }
  saveOnboardingDraft();
  updateOnboardingLiveSidebarDom();
}

function syncOnboardingPhoneField(field, raw) {
  const cleaned = String(raw || '').replace(/[^\d]/g, '').slice(0, 11);
  regDraft[field] = cleaned.startsWith('0') ? cleaned : (cleaned ? '0' + cleaned : '');
  saveOnboardingDraft();
  updateOnboardingLiveSidebarDom();
}

function selectCoverTheme(theme) {
  regDraft.coverTheme = theme;
  regDraft.coverUrl = '';
  saveOnboardingDraft();
  renderInstitutionSetupPage();
}

function handleOnboardingCoverUpload(e) {
  const file = e?.target?.files?.[0];
  if (!file || !file.type.startsWith('image/')) {
    notify('অনুগ্রহ করে একটি বৈধ ছবি ফাইল নির্বাচন করুন।');
    return;
  }
  const reader = new FileReader();
  reader.onload = ev => {
    regDraft.coverUrl = String(ev.target?.result || '');
    saveOnboardingDraft();
    renderInstitutionSetupPage();
    notify('কভার ছবি আপলোড হয়েছে।');
  };
  reader.readAsDataURL(file);
}

function handleOnboardingAvatarUpload(e, isInstLogo = false) {
  const file = e?.target?.files?.[0];
  if (!file || !file.type.startsWith('image/')) {
    notify('অনুগ্রহ করে একটি বৈধ ছবি ফাইল নির্বাচন করুন (PNG, JPG, WebP)।');
    return;
  }
  if (file.size > 3 * 1024 * 1024) {
    notify('ছবির আকার সর্বোচ্চ ৩ মেগাবাইট হতে পারবে।');
    return;
  }
  const reader = new FileReader();
  reader.onload = ev => {
    const dataUrl = String(ev.target?.result || '');
    if (isInstLogo) regDraft.instLogoUrl = dataUrl;
    else regDraft.avatarUrl = dataUrl;
    saveOnboardingDraft();
    renderInstitutionSetupPage();
    notify(isInstLogo ? 'প্রতিষ্ঠানের লোগো আপলোড হয়েছে।' : 'প্রোফাইল ছবি আপলোড হয়েছে।');
  };
  reader.readAsDataURL(file);
}

function toggleOnboardingPersonalChip(draftKey, val) {
  if (!Array.isArray(regDraft[draftKey])) regDraft[draftKey] = [];
  const idx = regDraft[draftKey].indexOf(val);
  if (idx >= 0) regDraft[draftKey].splice(idx, 1);
  else regDraft[draftKey].push(val);
  saveOnboardingDraft();
  renderInstitutionSetupPage();
}

function addOnboardingCustomPersonalChip(draftKey, inputId) {
  const inp = $(inputId);
  const val = (inp?.value || '').trim();
  if (!val) return;
  if (!Array.isArray(regDraft[draftKey])) regDraft[draftKey] = [];
  if (!regDraft[draftKey].includes(val)) regDraft[draftKey].push(val);
  saveOnboardingDraft();
  renderInstitutionSetupPage();
}

function goToPersonalStep(stepNum) {
  regDraft.personalStep = Math.max(1, Math.min(3, stepNum));
  saveOnboardingDraft();
  renderInstitutionSetupPage();
  window.scrollTo(0, 0);
}

// ==================== STEP 1 HANDLERS (BASIC INFORMATION & FOUNDERS) ====================

function syncInstBasicField(field, value) {
  regDraft[field] = value;
  saveOnboardingDraft();
  updateOnboardingLiveSidebarDom();
}

function selectInstGovernanceType(val) {
  regDraft.instGovernanceType = val;
  saveOnboardingDraft();
  renderInstitutionSetupPage();
}

function updateInstFounder(idx, value) {
  if (!Array.isArray(regDraft.instFounders)) regDraft.instFounders = [''];
  regDraft.instFounders[idx] = value;
  saveOnboardingDraft();
  updateOnboardingLiveSidebarDom();
}

function addInstFounder() {
  if (!Array.isArray(regDraft.instFounders)) regDraft.instFounders = [''];
  regDraft.instFounders.push('');
  saveOnboardingDraft();
  renderInstitutionSetupPage();
  const newIdx = regDraft.instFounders.length - 1;
  setTimeout(() => {
    const el = $('obFounderInput_' + newIdx);
    if (el) el.focus();
  }, 20);
}

function removeInstFounder(idx) {
  if (!Array.isArray(regDraft.instFounders)) return;
  if (regDraft.instFounders.length <= 1) regDraft.instFounders[0] = '';
  else regDraft.instFounders.splice(idx, 1);
  saveOnboardingDraft();
  renderInstitutionSetupPage();
}

// ==================== STEP 2 HANDLERS (UNIVERSITY FACULTIES / DEPTS / DEGREES) ====================

function getUniversityFacultyList() {
  const base = Object.keys(ONBOARDING_FLOW_CONFIG.University.facultyCatalog);
  const custom = Array.isArray(regDraft.uniCustomFaculties) ? regDraft.uniCustomFaculties : [];
  return [...new Set([...base, ...custom])];
}

function getUniversityDepartmentsForFaculty(facName) {
  const base = ONBOARDING_FLOW_CONFIG.University.facultyCatalog[facName] || [];
  const custom = Array.isArray(regDraft.uniCustomDepartments?.[facName]) ? regDraft.uniCustomDepartments[facName] : [];
  return [...new Set([...base, ...custom])];
}

function makeDeptKey(faculty, department) {
  return `${faculty}::${department}`;
}

const UNI_DEGREE_SUBCATEGORY_PRESETS = {
  Bachelor: {
    'প্রকৌশল (ইঞ্জিনিয়ারিং)': ['B.Sc. Engineering (Regular)', 'B.Sc. Engineering (Evening / Diploma)', 'B.Sc. (Honours) Applied Track'],
    'ব্যবসায় শিক্ষা': ['BBA (Regular)', 'BBA (Evening)', 'BBA in Finance / Accounting', 'BBA in Marketing / HRM'],
    'বিজ্ঞান': ['B.Sc. (Honours)', 'B.Sc. (Pass)', 'B.Sc. Applied Sciences'],
    'কলা ও মানবিক': ['B.A. (Honours)', 'B.A. (Pass)', 'B.F.A. (Fine Arts)'],
    'সামাজিক বিজ্ঞান': ['B.S.S. (Honours)', 'B.S.S. (Pass)'],
    'আইন': ['LL.B. (4-Year Honours)', 'LL.B. (2-Year Pass)'],
    'স্বাস্থ্য ও জীবনবিজ্ঞান': ['B.Pharm. (Professional)', 'B.Sc. (Honours) Health Science'],
    default: ['Bachelor (Regular / Honours)', 'Bachelor (Evening / Executive)', 'Bachelor (Pass Course)']
  },
  Masters: {
    'প্রকৌশল (ইঞ্জিনিয়ারিং)': ['M.Sc. in Engineering', 'M.Engg. (Professional)', 'M.Sc. (Evening)'],
    'ব্যবসায় শিক্ষা': ['MBA (Regular)', 'EMBA (Executive MBA)', 'MBM (Bank Management)'],
    'আইন': ['LL.M. (1-Year Regular)', 'LL.M. (2-Year Evening)'],
    'স্বাস্থ্য ও জীবনবিজ্ঞান': ['M.Pharm.', 'MPH (Master of Public Health)', 'M.Sc. Research'],
    default: ['Masters (Regular)', 'Masters (Evening / Professional)', 'M.S. / M.Sc. (Thesis)']
  },
  PhD: {
    default: ['PhD (Full-Time Research)', 'PhD (Part-Time / Executive)', 'M.Phil. Leading to PhD']
  }
};

let obUniDropdownState = {
  facultyOpen: false,
  deptOpen: {},
  degSubOpen: {},
  editingSubKey: ''
};

function getUniDegreeSubCategoryPresets(faculty, degreeName) {
  const map = UNI_DEGREE_SUBCATEGORY_PRESETS[degreeName] || {};
  return map[faculty] || map.default || [`${bnDegree(degreeName)} (Regular)`];
}

function createDefaultUniDeptConfig(faculty, department) {
  const defaultBachelorSubs = getUniDegreeSubCategoryPresets(faculty, 'Bachelor');
  return {
    faculty,
    department,
    degrees: {
      Bachelor: {
        enabled: true,
        system: 'Semester-wise',
        count: '12',
        customSubCategories: [],
        subCategories: [
          { id: 'SC-1', name: defaultBachelorSubs[0] || 'B.Sc. / Honours (Regular)', system: 'Semester-wise', count: '12', credits: '' }
        ]
      },
      Masters: { enabled: false, system: 'Semester-wise', count: '4', customSubCategories: [], subCategories: [] },
      PhD: { enabled: false, system: 'Year-wise', count: '3', customSubCategories: [], subCategories: [] }
    }
  };
}

function ensureUniDegSubState(dCfg, degreeName) {
  if (!dCfg.degrees) dCfg.degrees = {};
  if (!dCfg.degrees[degreeName]) {
    dCfg.degrees[degreeName] = { enabled: false, system: degreeName === 'PhD' ? 'Year-wise' : 'Semester-wise', count: '', customSubCategories: [], subCategories: [] };
  }
  const st = dCfg.degrees[degreeName];
  if (!Array.isArray(st.subCategories)) st.subCategories = [];
  if (!Array.isArray(st.customSubCategories)) st.customSubCategories = [];
  return st;
}

function toggleObUniDropdown(kind, key = '') {
  if (kind === 'faculty') {
    obUniDropdownState.facultyOpen = !obUniDropdownState.facultyOpen;
  } else if (kind === 'dept') {
    const next = !obUniDropdownState.deptOpen[key];
    obUniDropdownState.deptOpen = next ? { [key]: true } : {};
  } else if (kind === 'degSub') {
    const next = !obUniDropdownState.degSubOpen[key];
    obUniDropdownState.degSubOpen = next ? { [key]: true } : {};
  }
  renderInstitutionSetupPage();
}

function filterObDropdownList(inputEl, listId) {
  const q = (inputEl?.value || '').trim().toLowerCase();
  const listEl = $(listId);
  if (!listEl || !listEl.querySelectorAll) return;
  listEl.querySelectorAll('[data-ob-opt]').forEach(row => {
    const txt = (row.getAttribute('data-ob-opt') || '').toLowerCase();
    row.style.display = !q || txt.includes(q) ? '' : 'none';
  });
}

function toggleUniDegSubCategory(deptKey, degreeName, subName) {
  const dCfg = regDraft.uniDepartmentConfigs?.[deptKey];
  if (!dCfg) return;
  const st = ensureUniDegSubState(dCfg, degreeName);
  const idx = st.subCategories.findIndex(x => x.name === subName);
  if (idx >= 0) {
    st.subCategories.splice(idx, 1);
  } else {
    st.subCategories.push({
      id: 'SC-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      name: subName,
      system: st.system || (degreeName === 'PhD' ? 'Year-wise' : 'Semester-wise'),
      count: st.count || (degreeName === 'Bachelor' ? '12' : degreeName === 'Masters' ? '4' : '3'),
      credits: ''
    });
  }
  saveOnboardingDraft();
  renderInstitutionSetupPage();
}

function addCustomUniDegSubCategory(deptKey, degreeName, inputId) {
  const dCfg = regDraft.uniDepartmentConfigs?.[deptKey];
  if (!dCfg) return;
  const inp = $(inputId);
  const val = (inp?.value || '').trim();
  if (!val) {
    notify('প্রথমে নতুন সাব-ক্যাটাগরির নাম লিখুন।');
    return;
  }
  const st = ensureUniDegSubState(dCfg, degreeName);
  if (!st.customSubCategories.includes(val)) st.customSubCategories.push(val);
  if (!st.subCategories.some(x => x.name === val)) {
    st.subCategories.push({
      id: 'SC-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      name: val,
      system: st.system || (degreeName === 'PhD' ? 'Year-wise' : 'Semester-wise'),
      count: st.count || '',
      credits: ''
    });
  }
  saveOnboardingDraft();
  renderInstitutionSetupPage();
  notify(`"${val}" সাব-ক্যাটাগরি হিসেবে যুক্ত হয়েছে।`);
}

function startEditUniDegSubCategory(editKey) {
  obUniDropdownState.editingSubKey = obUniDropdownState.editingSubKey === editKey ? '' : editKey;
  renderInstitutionSetupPage();
}

function updateUniDegSubField(deptKey, degreeName, subIdx, field, val, shouldRerender = false) {
  const dCfg = regDraft.uniDepartmentConfigs?.[deptKey];
  if (!dCfg) return;
  const st = ensureUniDegSubState(dCfg, degreeName);
  const item = st.subCategories[subIdx];
  if (!item) return;
  if (field === 'count' || field === 'credits') {
    item[field] = String(val || '').replace(/[^\d]/g, '').slice(0, 3);
  } else {
    item[field] = String(val || '');
  }
  if (subIdx === 0 && (field === 'system' || field === 'count')) {
    st[field] = item[field];
  }
  saveOnboardingDraft();
  if (shouldRerender) renderInstitutionSetupPage();
}

function removeUniDegSubCategory(deptKey, degreeName, subIdx) {
  const dCfg = regDraft.uniDepartmentConfigs?.[deptKey];
  if (!dCfg) return;
  const st = ensureUniDegSubState(dCfg, degreeName);
  st.subCategories.splice(subIdx, 1);
  obUniDropdownState.editingSubKey = '';
  saveOnboardingDraft();
  renderInstitutionSetupPage();
}

function toggleUniFaculty(facName) {
  if (!Array.isArray(regDraft.uniSelectedFaculties)) regDraft.uniSelectedFaculties = [];
  const idx = regDraft.uniSelectedFaculties.indexOf(facName);
  if (idx >= 0) {
    regDraft.uniSelectedFaculties.splice(idx, 1);
    Object.keys(regDraft.uniDepartmentConfigs || {}).forEach(k => {
      if (regDraft.uniDepartmentConfigs[k]?.faculty === facName) delete regDraft.uniDepartmentConfigs[k];
    });
  } else {
    regDraft.uniSelectedFaculties.push(facName);
  }
  saveOnboardingDraft();
  renderInstitutionSetupPage();
}

function addCustomUniFaculty() {
  const inp = $('obCustomFacultyInput');
  const val = (inp?.value || '').trim();
  if (!val) {
    notify('প্রথমে নতুন অনুষদ গ্রুপের নাম লিখুন।');
    return;
  }
  if (!Array.isArray(regDraft.uniCustomFaculties)) regDraft.uniCustomFaculties = [];
  if (!Array.isArray(regDraft.uniSelectedFaculties)) regDraft.uniSelectedFaculties = [];
  if (!getUniversityFacultyList().includes(val)) regDraft.uniCustomFaculties.push(val);
  if (!regDraft.uniSelectedFaculties.includes(val)) regDraft.uniSelectedFaculties.push(val);
  if (!regDraft.uniCustomDepartments[val]) regDraft.uniCustomDepartments[val] = [];
  saveOnboardingDraft();
  renderInstitutionSetupPage();
  notify(`"${val}" নতুন অনুষদ গ্রুপ হিসেবে যোগ ও নির্বাচন করা হয়েছে।`);
}

function toggleUniDepartment(facName, deptName) {
  const key = makeDeptKey(facName, deptName);
  if (!regDraft.uniDepartmentConfigs || typeof regDraft.uniDepartmentConfigs !== 'object') regDraft.uniDepartmentConfigs = {};
  if (regDraft.uniDepartmentConfigs[key]) delete regDraft.uniDepartmentConfigs[key];
  else regDraft.uniDepartmentConfigs[key] = createDefaultUniDeptConfig(facName, deptName);
  saveOnboardingDraft();
  renderInstitutionSetupPage();
}

function addCustomUniDepartment(facIdx) {
  const facName = (regDraft.uniSelectedFaculties || [])[facIdx];
  if (!facName) return;
  const inp = $('obCustomDeptInput_' + facIdx);
  const val = (inp?.value || '').trim();
  if (!val) {
    notify('প্রথমে নতুন বিভাগের নাম লিখুন।');
    return;
  }
  if (!regDraft.uniCustomDepartments || typeof regDraft.uniCustomDepartments !== 'object') regDraft.uniCustomDepartments = {};
  if (!Array.isArray(regDraft.uniCustomDepartments[facName])) regDraft.uniCustomDepartments[facName] = [];
  if (!getUniversityDepartmentsForFaculty(facName).includes(val)) regDraft.uniCustomDepartments[facName].push(val);
  const key = makeDeptKey(facName, val);
  if (!regDraft.uniDepartmentConfigs[key]) regDraft.uniDepartmentConfigs[key] = createDefaultUniDeptConfig(facName, val);
  saveOnboardingDraft();
  renderInstitutionSetupPage();
  notify(`"${facName}"-এর অধীনে "${val}" বিভাগ যোগ করা হয়েছে।`);
}

function toggleUniDeptDegree(deptKey, degreeName) {
  const dCfg = regDraft.uniDepartmentConfigs?.[deptKey];
  if (!dCfg) return;
  const st = ensureUniDegSubState(dCfg, degreeName);
  st.enabled = !st.enabled;
  if (st.enabled && !st.subCategories.length) {
    const presets = getUniDegreeSubCategoryPresets(dCfg.faculty, degreeName);
    st.subCategories.push({
      id: 'SC-' + Date.now().toString(36),
      name: presets[0] || `${bnDegree(degreeName)} (Regular)`,
      system: st.system || (degreeName === 'PhD' ? 'Year-wise' : 'Semester-wise'),
      count: st.count || (degreeName === 'Bachelor' ? '12' : degreeName === 'Masters' ? '4' : '3'),
      credits: ''
    });
  }
  saveOnboardingDraft();
  renderInstitutionSetupPage();
}

function setUniDeptDegreeSystem(deptKey, degreeName, system) {
  const cfg = regDraft.uniDepartmentConfigs?.[deptKey];
  if (!cfg || !cfg.degrees?.[degreeName]) return;
  cfg.degrees[degreeName].system = system;
  saveOnboardingDraft();
  renderInstitutionSetupPage();
}

function updateUniDeptDegreeCount(deptKey, degreeName, val) {
  const cfg = regDraft.uniDepartmentConfigs?.[deptKey];
  if (!cfg || !cfg.degrees?.[degreeName]) return;
  cfg.degrees[degreeName].count = String(val || '').replace(/[^\d]/g, '').slice(0, 2);
  saveOnboardingDraft();
}

// ==================== STEP 2 HANDLERS (SCHOOL & KINDERGARTEN) ====================

function updateSchoolClassRange(which, val) {
  const cfg = getOnboardingConfig(regDraft.instType);
  const list = cfg.classList || [];
  if (!list.includes(val)) return;
  if (which === 'from') {
    regDraft.classRangeFrom = val;
    if (list.indexOf(regDraft.classRangeFrom) > list.indexOf(regDraft.classRangeTo)) regDraft.classRangeTo = val;
  } else {
    regDraft.classRangeTo = val;
    if (list.indexOf(regDraft.classRangeTo) < list.indexOf(regDraft.classRangeFrom)) regDraft.classRangeFrom = val;
  }
  saveOnboardingDraft();
  renderInstitutionSetupPage();
}

function toggleSchoolListOption(draftKey, val) {
  if (!Array.isArray(regDraft[draftKey])) regDraft[draftKey] = [];
  const idx = regDraft[draftKey].indexOf(val);
  if (idx >= 0) regDraft[draftKey].splice(idx, 1);
  else regDraft[draftKey].push(val);
  saveOnboardingDraft();
  renderInstitutionSetupPage();
}

function addCustomSchoolCurriculum() {
  const inp = $('obCustomCurriculumInput');
  const val = (inp?.value || '').trim();
  if (!val) return;
  if (!Array.isArray(regDraft.schoolCustomCurriculums)) regDraft.schoolCustomCurriculums = [];
  if (!Array.isArray(regDraft.schoolCurriculums)) regDraft.schoolCurriculums = [];
  if (!regDraft.schoolCustomCurriculums.includes(val)) regDraft.schoolCustomCurriculums.push(val);
  if (!regDraft.schoolCurriculums.includes(val)) regDraft.schoolCurriculums.push(val);
  saveOnboardingDraft();
  renderInstitutionSetupPage();
  notify(`"${val}" শিক্ষাক্রম হিসেবে যোগ করা হয়েছে।`);
}

// ==================== STEP 2 HANDLERS (COLLEGE & POLYTECHNIC) ====================

function getGroupFlowKeys(kind) {
  if (kind === 'Polytechnic') {
    return {
      selected: 'polySelectedGroups',
      customGroups: 'polyCustomGroups',
      customItems: 'polyCustomTechs',
      configs: 'polyTechConfigs',
      itemField: 'technology',
      defaultSystem: 'Semester-wise',
      defaultCount: '8'
    };
  }
  if (kind === 'Training Center') {
    return {
      selected: 'trainingSelectedGroups',
      customGroups: 'trainingCustomGroups',
      customItems: 'trainingCustomCourses',
      configs: 'trainingCourseConfigs',
      itemField: 'course',
      defaultSystem: 'Semester-wise',
      defaultCount: '1'
    };
  }
  return {
    selected: 'collegeSelectedGroups',
    customGroups: 'collegeCustomGroups',
    customItems: 'collegeCustomSubgroups',
    configs: 'collegeSubgroupConfigs',
    itemField: 'subgroup',
    defaultSystem: 'Year-wise',
    defaultCount: '2'
  };
}

// ==================== STEP 2 HANDLERS (COACHING PROGRAMS, BATCHES & MODES) ====================

function getCoachingGroupList() {
  const base = Object.keys(ONBOARDING_FLOW_CONFIG.Coaching.groupCatalog || {});
  const custom = Array.isArray(regDraft.coachingCustomGroups) ? regDraft.coachingCustomGroups : [];
  return [...new Set([...base, ...custom])];
}

function getCoachingProgramsForGroup(groupName) {
  const base = ONBOARDING_FLOW_CONFIG.Coaching.groupCatalog?.[groupName] || [];
  const custom = Array.isArray(regDraft.coachingCustomPrograms?.[groupName]) ? regDraft.coachingCustomPrograms[groupName] : [];
  return [...new Set([...base, ...custom])];
}

function toggleCoachingGroup(groupName) {
  if (!Array.isArray(regDraft.coachingSelectedGroups)) regDraft.coachingSelectedGroups = [];
  const idx = regDraft.coachingSelectedGroups.indexOf(groupName);
  if (idx >= 0) {
    regDraft.coachingSelectedGroups.splice(idx, 1);
    Object.keys(regDraft.coachingProgramConfigs || {}).forEach(k => {
      if (regDraft.coachingProgramConfigs[k]?.group === groupName) delete regDraft.coachingProgramConfigs[k];
    });
  } else {
    regDraft.coachingSelectedGroups.push(groupName);
  }
  saveOnboardingDraft();
  renderInstitutionSetupPage();
}

function addCustomCoachingGroup() {
  const inp = $('obCustomCoachingGroupInput');
  const val = (inp?.value || '').trim();
  if (!val) {
    notify('প্রথমে নতুন কোচিং ক্যাটাগরির নাম লিখুন।');
    return;
  }
  if (!Array.isArray(regDraft.coachingCustomGroups)) regDraft.coachingCustomGroups = [];
  if (!Array.isArray(regDraft.coachingSelectedGroups)) regDraft.coachingSelectedGroups = [];
  if (!getCoachingGroupList().includes(val)) regDraft.coachingCustomGroups.push(val);
  if (!regDraft.coachingSelectedGroups.includes(val)) regDraft.coachingSelectedGroups.push(val);
  saveOnboardingDraft();
  renderInstitutionSetupPage();
  notify(`"${val}" কোচিং ক্যাটাগরি হিসেবে যুক্ত হয়েছে।`);
}

function toggleCoachingProgram(groupName, programName) {
  const key = makeDeptKey(groupName, programName);
  if (!regDraft.coachingProgramConfigs || typeof regDraft.coachingProgramConfigs !== 'object') regDraft.coachingProgramConfigs = {};
  if (regDraft.coachingProgramConfigs[key]) {
    delete regDraft.coachingProgramConfigs[key];
  } else {
    regDraft.coachingProgramConfigs[key] = {
      group: groupName,
      program: programName,
      modes: ['Offline'],
      duration: ''
    };
  }
  saveOnboardingDraft();
  renderInstitutionSetupPage();
}

function addCustomCoachingProgram(grpIdx) {
  const groupName = (regDraft.coachingSelectedGroups || [])[grpIdx];
  if (!groupName) return;
  const inp = $('obCustomCoachingProgInput_' + grpIdx);
  const val = (inp?.value || '').trim();
  if (!val) {
    notify('প্রথমে নতুন ব্যাচ বা প্রোগ্রামের নাম লিখুন।');
    return;
  }
  if (!regDraft.coachingCustomPrograms || typeof regDraft.coachingCustomPrograms !== 'object') regDraft.coachingCustomPrograms = {};
  if (!Array.isArray(regDraft.coachingCustomPrograms[groupName])) regDraft.coachingCustomPrograms[groupName] = [];
  if (!getCoachingProgramsForGroup(groupName).includes(val)) regDraft.coachingCustomPrograms[groupName].push(val);
  const key = makeDeptKey(groupName, val);
  if (!regDraft.coachingProgramConfigs[key]) {
    regDraft.coachingProgramConfigs[key] = { group: groupName, program: val, modes: ['Offline'], duration: '' };
  }
  saveOnboardingDraft();
  renderInstitutionSetupPage();
  notify(`"${groupName}"-এর অধীনে "${val}" প্রোগ্রাম যুক্ত হয়েছে।`);
}

function toggleCoachingProgramMode(key, mode) {
  const cfg = regDraft.coachingProgramConfigs?.[key];
  if (!cfg) return;
  if (!Array.isArray(cfg.modes)) cfg.modes = ['Offline'];
  const idx = cfg.modes.indexOf(mode);
  if (idx >= 0) {
    if (cfg.modes.length > 1) cfg.modes.splice(idx, 1);
  } else {
    cfg.modes.push(mode);
  }
  saveOnboardingDraft();
  renderInstitutionSetupPage();
}

function updateCoachingProgramDuration(key, val) {
  const cfg = regDraft.coachingProgramConfigs?.[key];
  if (!cfg) return;
  cfg.duration = String(val || '').slice(0, 40);
  saveOnboardingDraft();
}

function toggleCoachingHighlight(label) {
  if (!Array.isArray(regDraft.coachingHighlights)) regDraft.coachingHighlights = [];
  const idx = regDraft.coachingHighlights.indexOf(label);
  if (idx >= 0) regDraft.coachingHighlights.splice(idx, 1);
  else regDraft.coachingHighlights.push(label);
  saveOnboardingDraft();
  renderInstitutionSetupPage();
}

function addCustomCoachingHighlight() {
  const inp = $('obCustomCoachingHighlightInput');
  const val = (inp?.value || '').trim();
  if (!val) return;
  if (!Array.isArray(regDraft.coachingCustomHighlights)) regDraft.coachingCustomHighlights = [];
  if (!Array.isArray(regDraft.coachingHighlights)) regDraft.coachingHighlights = [];
  if (!regDraft.coachingCustomHighlights.includes(val)) regDraft.coachingCustomHighlights.push(val);
  if (!regDraft.coachingHighlights.includes(val)) regDraft.coachingHighlights.push(val);
  saveOnboardingDraft();
  renderInstitutionSetupPage();
  notify(`"${val}" বিশেষ সেবা হিসেবে যুক্ত হয়েছে।`);
}

function getMainGroupsForType(kind) {
  const cfg = getOnboardingConfig(kind);
  const keys = getGroupFlowKeys(kind);
  const base = Object.keys(cfg.groupCatalog || {});
  const custom = Array.isArray(regDraft[keys.customGroups]) ? regDraft[keys.customGroups] : [];
  return [...new Set([...base, ...custom])];
}

function getSubItemsForGroup(kind, groupName) {
  const cfg = getOnboardingConfig(kind);
  const keys = getGroupFlowKeys(kind);
  const base = cfg.groupCatalog?.[groupName] || [];
  const custom = Array.isArray(regDraft[keys.customItems]?.[groupName]) ? regDraft[keys.customItems][groupName] : [];
  return [...new Set([...base, ...custom])];
}

function toggleGroupSubgroupMain(kind, groupName) {
  const keys = getGroupFlowKeys(kind);
  if (!Array.isArray(regDraft[keys.selected])) regDraft[keys.selected] = [];
  const idx = regDraft[keys.selected].indexOf(groupName);
  if (idx >= 0) {
    regDraft[keys.selected].splice(idx, 1);
    Object.keys(regDraft[keys.configs] || {}).forEach(k => {
      if (regDraft[keys.configs][k]?.group === groupName) delete regDraft[keys.configs][k];
    });
  } else {
    regDraft[keys.selected].push(groupName);
  }
  saveOnboardingDraft();
  renderInstitutionSetupPage();
}

function addCustomGroupSubgroupMain(kind) {
  const keys = getGroupFlowKeys(kind);
  const inp = $('obCustomMainGroupInput');
  const val = (inp?.value || '').trim();
  if (!val) {
    notify('প্রথমে নতুন গ্রুপের নাম লিখুন।');
    return;
  }
  if (!Array.isArray(regDraft[keys.customGroups])) regDraft[keys.customGroups] = [];
  if (!Array.isArray(regDraft[keys.selected])) regDraft[keys.selected] = [];
  if (!getMainGroupsForType(kind).includes(val)) regDraft[keys.customGroups].push(val);
  if (!regDraft[keys.selected].includes(val)) regDraft[keys.selected].push(val);
  saveOnboardingDraft();
  renderInstitutionSetupPage();
  notify(`"${val}" যোগ ও নির্বাচন করা হয়েছে।`);
}

function toggleGroupSubgroupItem(kind, groupName, itemName) {
  const keys = getGroupFlowKeys(kind);
  const key = makeDeptKey(groupName, itemName);
  if (!regDraft[keys.configs] || typeof regDraft[keys.configs] !== 'object') regDraft[keys.configs] = {};
  if (regDraft[keys.configs][key]) {
    delete regDraft[keys.configs][key];
  } else {
    regDraft[keys.configs][key] = {
      group: groupName,
      [keys.itemField]: itemName,
      programLevel: kind === 'Polytechnic' ? '৪ বছর মেয়াদি ডিপ্লোমা-ইন-ইঞ্জিনিয়ারিং' : 'এইচএসসি / ডিগ্রি ট্র্যাক',
      system: keys.defaultSystem,
      count: ''
    };
  }
  saveOnboardingDraft();
  renderInstitutionSetupPage();
}

function addCustomGroupSubgroupItem(kind, grpIdx) {
  const keys = getGroupFlowKeys(kind);
  const groupName = (regDraft[keys.selected] || [])[grpIdx];
  if (!groupName) return;
  const inp = $('obCustomSubItemInput_' + grpIdx);
  const val = (inp?.value || '').trim();
  if (!val) {
    notify(kind === 'Polytechnic' ? 'প্রথমে নতুন টেকনোলজির নাম লিখুন।' : 'প্রথমে নতুন শাখা বা ট্র্যাকের নাম লিখুন।');
    return;
  }
  if (!regDraft[keys.customItems] || typeof regDraft[keys.customItems] !== 'object') regDraft[keys.customItems] = {};
  if (!Array.isArray(regDraft[keys.customItems][groupName])) regDraft[keys.customItems][groupName] = [];
  if (!getSubItemsForGroup(kind, groupName).includes(val)) regDraft[keys.customItems][groupName].push(val);
  const key = makeDeptKey(groupName, val);
  if (!regDraft[keys.configs][key]) {
    regDraft[keys.configs][key] = {
      group: groupName,
      [keys.itemField]: val,
      programLevel: kind === 'Polytechnic' ? '৪ বছর মেয়াদি ডিপ্লোমা-ইন-ইঞ্জিনিয়ারিং' : 'এইচএসসি / ডিগ্রি ট্র্যাক',
      system: keys.defaultSystem,
      count: ''
    };
  }
  saveOnboardingDraft();
  renderInstitutionSetupPage();
  notify(`"${groupName}"-এর অধীনে "${val}" যোগ করা হয়েছে।`);
}

function updateGroupSubgroupMeta(kind, key, field, val, shouldRerender = false) {
  const keys = getGroupFlowKeys(kind);
  const obj = regDraft[keys.configs]?.[key];
  if (!obj) return;
  obj[field] = field === 'count' ? String(val || '').replace(/[^\d]/g, '').slice(0, 2) : val;
  saveOnboardingDraft();
  if (shouldRerender) renderInstitutionSetupPage();
}

// ==================== STEP 3 HANDLERS (CAMPUS FACILITIES) ====================

function getAvailableFacilitiesForType(instType) {
  const normalized = normalizeOnboardingBlockType(instType);
  const extra = ONBOARDING_FACILITIES_CATALOG[normalized] || [];
  const custom = Array.isArray(regDraft.instCustomFacilities) ? regDraft.instCustomFacilities : [];
  return [...new Set([...ONBOARDING_FACILITIES_CATALOG.common, ...extra, ...custom])];
}

function toggleInstFacility(facLabel) {
  if (!Array.isArray(regDraft.instFacilities)) regDraft.instFacilities = [];
  const idx = regDraft.instFacilities.indexOf(facLabel);
  if (idx >= 0) regDraft.instFacilities.splice(idx, 1);
  else regDraft.instFacilities.push(facLabel);
  saveOnboardingDraft();
  renderInstitutionSetupPage();
}

function addCustomInstFacility() {
  const inp = $('obCustomFacilityInput');
  const val = (inp?.value || '').trim();
  if (!val) {
    notify('প্রথমে নতুন সুবিধার নাম লিখুন।');
    return;
  }
  if (!Array.isArray(regDraft.instCustomFacilities)) regDraft.instCustomFacilities = [];
  if (!Array.isArray(regDraft.instFacilities)) regDraft.instFacilities = [];
  if (!getAvailableFacilitiesForType(regDraft.instType).includes(val)) regDraft.instCustomFacilities.push(val);
  if (!regDraft.instFacilities.includes(val)) regDraft.instFacilities.push(val);
  saveOnboardingDraft();
  renderInstitutionSetupPage();
  notify(`"${val}" নতুন ক্যাম্পাস সুবিধা হিসেবে যোগ করা হয়েছে।`);
}

function clearInstFacilities() {
  regDraft.instFacilities = [];
  saveOnboardingDraft();
  renderInstitutionSetupPage();
}

// ==================== STEP 4 HANDLERS (REPEATABLE CERTIFICATIONS) ====================

function addInstCertificationRow() {
  if (!Array.isArray(regDraft.instCertifications)) regDraft.instCertifications = [];
  const usedTypes = new Set(regDraft.instCertifications.map(c => c.type));
  const nextDefault = ONBOARDING_CERT_TYPES.find(t => t !== 'Custom' && !usedTypes.has(t)) || 'ট্রেড লাইসেন্স';
  const row = createDefaultCertRow(regDraft.instType, regDraft.instCertifications.length + 1);
  row.type = nextDefault;
  regDraft.instCertifications.push(row);
  saveOnboardingDraft();
  renderInstitutionSetupPage();
}

function removeInstCertificationRow(idx) {
  if (!Array.isArray(regDraft.instCertifications)) return;
  if (regDraft.instCertifications.length <= 1) regDraft.instCertifications = [createDefaultCertRow(regDraft.instType, 1)];
  else regDraft.instCertifications.splice(idx, 1);
  saveOnboardingDraft();
  renderInstitutionSetupPage();
}

function updateInstCertField(idx, field, value, shouldRerender = false) {
  const row = regDraft.instCertifications?.[idx];
  if (!row) return;
  row[field] = value;
  saveOnboardingDraft();
  if (shouldRerender) renderInstitutionSetupPage();
  else updateOnboardingLiveSidebarDom();
}

function validateOnboardingUploadFile(file) {
  const allowedExts = /\.(pdf|jpe?g|png|webp)$/i;
  const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'];
  if (!allowedTypes.includes(file.type) && !allowedExts.test(file.name)) {
    return 'ফাইল ফরম্যাট সমর্থিত নয়। অনুগ্রহ করে PDF, JPG, PNG বা WebP ফাইল আপলোড করুন।';
  }
  if (file.size > 5 * 1024 * 1024) {
    return 'ফাইলের আকার ৫ মেগাবাইটের বেশি। অনুগ্রহ করে ছোট ফাইল নির্বাচন করুন।';
  }
  return '';
}

function handleInstCertFileUpload(idx, input) {
  const row = regDraft.instCertifications?.[idx];
  const file = input?.files?.[0];
  if (!row || !file) return;
  const err = validateOnboardingUploadFile(file);
  if (err) {
    row.error = err;
    input.value = '';
    saveOnboardingDraft();
    renderInstitutionSetupPage();
    notify(err);
    return;
  }
  row.fileName = file.name;
  row.fileSize = formatRegFileSize(file.size);
  row.fileType = file.type || (file.name.split('.').pop() || '').toUpperCase();
  row.uploadedAt = new Date().toISOString();
  row.error = '';
  saveOnboardingDraft();
  renderInstitutionSetupPage();
  notify(`"${file.name}" সফলভাবে আপলোড হয়েছে।`);
}

function clearInstCertFile(idx) {
  const row = regDraft.instCertifications?.[idx];
  if (!row) return;
  row.fileName = '';
  row.fileSize = '';
  row.fileType = '';
  row.uploadedAt = '';
  row.error = '';
  saveOnboardingDraft();
  renderInstitutionSetupPage();
}

// ==================== STEP 5 HANDLERS (OWNER INFO & NID UPLOAD) ====================

function syncOwnerField(field, value) {
  regDraft[field] = value;
  saveOnboardingDraft();
  updateOnboardingLiveSidebarDom();
}

function handleOwnerNidUpload(input) {
  const file = input?.files?.[0];
  if (!file) return;
  const err = validateOnboardingUploadFile(file);
  if (err) {
    regDraft.ownerNidDocError = err;
    input.value = '';
    saveOnboardingDraft();
    renderInstitutionSetupPage();
    notify(err);
    return;
  }
  regDraft.ownerNidDocName = file.name;
  regDraft.ownerNidDocSize = formatRegFileSize(file.size);
  regDraft.ownerNidDocType = file.type || (file.name.split('.').pop() || '').toUpperCase();
  regDraft.ownerNidDocUploadedAt = new Date().toISOString();
  regDraft.ownerNidDocError = '';
  saveOnboardingDraft();
  renderInstitutionSetupPage();
  notify(`এনআইডি নথি "${file.name}" সংযুক্ত হয়েছে।`);
}

function clearOwnerNidUpload() {
  regDraft.ownerNidDocName = '';
  regDraft.ownerNidDocSize = '';
  regDraft.ownerNidDocType = '';
  regDraft.ownerNidDocUploadedAt = '';
  regDraft.ownerNidDocError = '';
  saveOnboardingDraft();
  renderInstitutionSetupPage();
}

function getInstitutionStepCompletionMap() {
  const instType = normalizeOnboardingBlockType(regDraft.instType);
  const step1Done = Boolean((regDraft.createInstName || '').trim());

  let step2Done = false;
  let step2Badge = '';
  if (instType === 'University') {
    const deptCount = Object.keys(regDraft.uniDepartmentConfigs || {}).length;
    const facCount = (regDraft.uniSelectedFaculties || []).length;
    step2Done = facCount > 0 && deptCount > 0;
    step2Badge = deptCount ? `${toBnDigits(deptCount)}টি বিভাগ` : (facCount ? `${toBnDigits(facCount)}টি অনুষদ` : '');
  } else if (instType === 'School' || instType === 'Kindergarten' || instType === 'Madrasah') {
    step2Done = Boolean(regDraft.classRangeFrom && regDraft.classRangeTo);
    step2Badge = `${regDraft.classRangeFrom || ''} – ${regDraft.classRangeTo || ''}`;
  } else if (instType === 'Coaching') {
    const pCnt = Object.keys(regDraft.coachingProgramConfigs || {}).length;
    const gCnt = (regDraft.coachingSelectedGroups || []).length;
    step2Done = gCnt > 0 && pCnt > 0;
    step2Badge = pCnt ? `${toBnDigits(pCnt)}টি ব্যাচ` : (gCnt ? `${toBnDigits(gCnt)}টি ক্যাটাগরি` : '');
  } else if (instType === 'College') {
    const cnt = Object.keys(regDraft.collegeSubgroupConfigs || {}).length;
    const gCnt = (regDraft.collegeSelectedGroups || []).length;
    step2Done = gCnt > 0;
    step2Badge = cnt ? `${toBnDigits(cnt)}টি শাখা` : (gCnt ? `${toBnDigits(gCnt)}টি গ্রুপ` : '');
  } else if (instType === 'Training Center') {
    const cnt = Object.keys(regDraft.trainingCourseConfigs || {}).length;
    const gCnt = (regDraft.trainingSelectedGroups || []).length;
    step2Done = gCnt > 0;
    step2Badge = cnt ? `${toBnDigits(cnt)}টি কোর্স` : (gCnt ? `${toBnDigits(gCnt)}টি ট্র্যাক` : '');
  } else {
    const cnt = Object.keys(regDraft.polyTechConfigs || {}).length;
    const gCnt = (regDraft.polySelectedGroups || []).length;
    step2Done = gCnt > 0;
    step2Badge = cnt ? `${toBnDigits(cnt)}টি টেক.` : (gCnt ? `${toBnDigits(gCnt)}টি গ্রুপ` : '');
  }

  const facCount = (regDraft.instFacilities || []).length;
  const step2CombinedDone = step2Done || facCount > 0;
  const step2CombinedParts = [];
  if (step2Badge) step2CombinedParts.push(step2Badge);
  if (facCount) step2CombinedParts.push(`${toBnDigits(facCount)}টি সুবিধা`);
  const step2CombinedBadge = step2CombinedParts.join(' · ');

  const step3ContactDone = Boolean((regDraft.instContactPhone || '').trim() || (regDraft.instContactEmail || '').trim());
  const step3ContactBadge = (regDraft.instContactPhone || '').trim() && (regDraft.instContactEmail || '').trim() ? 'সম্পন্ন' : (step3ContactDone ? 'আংশিক' : '');

  const filledCerts = (regDraft.instCertifications || []).filter(c => (c.number || '').trim() || c.fileName);
  const step4CertDone = filledCerts.length > 0;
  const step4CertBadge = filledCerts.length ? `${toBnDigits(filledCerts.length)}টি সনদ` : '';

  const step5OwnerDone = Boolean(
    (regDraft.ownerFullName || '').trim() &&
    ((regDraft.ownerPhone || '').trim() || (regDraft.ownerEmail || '').trim()) &&
    (regDraft.ownerNidNumber || '').trim()
  );

  const completedCount = [step1Done, step2CombinedDone, step3ContactDone, step4CertDone, step5OwnerDone].filter(Boolean).length;
  return {
    1: { done: step1Done, badge: '' },
    2: { done: step2CombinedDone, badge: step2CombinedBadge },
    3: { done: step3ContactDone, badge: step3ContactBadge },
    4: { done: step4CertDone, badge: step4CertBadge },
    5: { done: step5OwnerDone, badge: '' },
    completedCount,
    totalSteps: 5
  };
}

function getOnboardingLiveSummaryText() {
  const instType = normalizeOnboardingBlockType(regDraft.instType);
  const parts = [];
  if (instType === 'University') {
    const fCnt = (regDraft.uniSelectedFaculties || []).length;
    const dCnt = Object.keys(regDraft.uniDepartmentConfigs || {}).length;
    if (fCnt) parts.push(`${toBnDigits(fCnt)}টি অনুষদ`);
    if (dCnt) parts.push(`${toBnDigits(dCnt)}টি বিভাগ`);
  } else if (instType === 'School' || instType === 'Kindergarten' || instType === 'Madrasah') {
    if (regDraft.classRangeFrom && regDraft.classRangeTo) {
      parts.push(`${regDraft.classRangeFrom} – ${regDraft.classRangeTo}`);
    }
  } else if (instType === 'Coaching') {
    const gCnt = (regDraft.coachingSelectedGroups || []).length;
    const pCnt = Object.keys(regDraft.coachingProgramConfigs || {}).length;
    if (gCnt) parts.push(`${toBnDigits(gCnt)}টি ক্যাটাগরি`);
    if (pCnt) parts.push(`${toBnDigits(pCnt)}টি ব্যাচ`);
  } else if (instType === 'College') {
    const gCnt = (regDraft.collegeSelectedGroups || []).length;
    const tCnt = Object.keys(regDraft.collegeSubgroupConfigs || {}).length;
    if (gCnt) parts.push(`${toBnDigits(gCnt)}টি গ্রুপ`);
    if (tCnt) parts.push(`${toBnDigits(tCnt)}টি শাখা`);
  } else if (instType === 'Training Center') {
    const gCnt = (regDraft.trainingSelectedGroups || []).length;
    const tCnt = Object.keys(regDraft.trainingCourseConfigs || {}).length;
    if (gCnt) parts.push(`${toBnDigits(gCnt)}টি ট্র্যাক`);
    if (tCnt) parts.push(`${toBnDigits(tCnt)}টি কোর্স`);
  } else {
    const gCnt = (regDraft.polySelectedGroups || []).length;
    const tCnt = Object.keys(regDraft.polyTechConfigs || {}).length;
    if (gCnt) parts.push(`${toBnDigits(gCnt)}টি গ্রুপ`);
    if (tCnt) parts.push(`${toBnDigits(tCnt)}টি টেকনোলজি`);
  }
  const facCnt = (regDraft.instFacilities || []).length;
  if (facCnt) parts.push(`${toBnDigits(facCnt)}টি সুবিধা`);
  const certCnt = (regDraft.instCertifications || []).filter(c => (c.number || '').trim() || c.fileName).length;
  if (certCnt) parts.push(`${toBnDigits(certCnt)}টি সনদ`);
  return parts.length ? parts.join(' · ') : 'তথ্য পূরণ করলে এখানে লাইভ দেখাবে';
}

function updateOnboardingLiveSidebarDom() {
  const instType = normalizeOnboardingBlockType(regDraft.instType);
  const cfg = getOnboardingConfig(instType);
  const instTypeBn = cfg.labelBn || bnType(instType);
  const displayName = (regDraft.createInstName || '').trim() || `নতুন ${instTypeBn}`;

  const nameEl = $('obSideInstName');
  if (nameEl) nameEl.textContent = displayName;
  const statusMap = getInstitutionStepCompletionMap();
  const progLabel = $('obSideProgLabel');
  const progFill = $('obSideProgFill');
  const totalSteps = statusMap.totalSteps || 5;
  if (progLabel) progLabel.textContent = `${toBnDigits(totalSteps)}টির মধ্যে ${toBnDigits(statusMap.completedCount)}টি ধাপ পূরণ হয়েছে`;
  if (progFill) progFill.style.width = `${Math.round((statusMap.completedCount / totalSteps) * 100)}%`;

  // Sync Right-Rail Live Preview Card in real time
  if (regDraft.onboardingPath === 'institution') {
    const prevName = $('obLivePrevName');
    const prevTag = $('obLivePrevTagline');
    const prevType = $('obLivePrevType');
    const prevSummary = $('obLivePrevSummary');
    const prevLoc = $('obLivePrevLoc');
    const prevPhone = $('obLivePrevPhone');
    const prevEmail = $('obLivePrevEmail');
    const prevCerts = $('obLivePrevCerts');

    if (prevName) prevName.textContent = (regDraft.createInstName || '').trim() || `আপনার ${instTypeBn}-এর নাম`;
    if (prevTag) {
      const tag = (regDraft.instShortTitle || '').trim();
      prevTag.textContent = tag || (regDraft.instEstYear ? `স্থাপিত: ${toBnDigits(regDraft.instEstYear)}` : 'সংক্ষিপ্ত শিরোনাম / ট্যাগলাইন');
    }
    if (prevType) prevType.textContent = `${regDraft.instSubCategoryLabel || instTypeBn}${regDraft.instGovernanceType ? ' · ' + regDraft.instGovernanceType : ''}`;
    if (prevSummary) prevSummary.textContent = getOnboardingLiveSummaryText();
    if (prevLoc) {
      const addrParts = [regDraft.address, regDraft.district, getBnDivisionLabel(regDraft.division)].map(x => String(x || '').trim()).filter(Boolean);
      prevLoc.textContent = addrParts.length ? addrParts.join(', ') : 'বাংলাদেশ';
    }
    if (prevPhone) {
      const ph = (regDraft.instContactPhone || regDraft.ownerPhone || regDraft.phone || '').trim();
      prevPhone.textContent = ph ? toBnDigits(ph) : 'ফোন নম্বর এখনো যুক্ত হয়নি';
    }
    if (prevEmail) {
      const em = (regDraft.instContactEmail || regDraft.ownerEmail || '').trim();
      prevEmail.textContent = em || 'ইমেইল এখনো যুক্ত হয়নি';
    }
    if (prevCerts) {
      const filledCerts = (regDraft.instCertifications || []).filter(c => (c.number || '').trim() || c.fileName).length;
      const hasNid = Boolean((regDraft.ownerNidNumber || '').trim());
      prevCerts.textContent = `সনদপত্র: ${toBnDigits(filledCerts)}টি · এনআইডি: ${hasNid ? 'যুক্ত হয়েছে ✓' : 'অপেক্ষমাণ'}`;
    }
  } else {
    const prevName = $('obLivePrevName');
    const prevTag = $('obLivePrevTagline');
    const prevLoc = $('obLivePrevLoc');
    const prevPhone = $('obLivePrevPhone');
    if (prevName) prevName.textContent = (regDraft.name || '').trim() || 'আপনার নাম';
    if (prevTag) prevTag.textContent = (regDraft.nameEn || '').trim() || (regDraft.onboardingPath === 'teacher' ? 'শিক্ষক প্রোফাইল' : 'শিক্ষার্থী প্রোফাইল');
    if (prevLoc) prevLoc.textContent = getBnDivisionLabel(regDraft.division) + (regDraft.district ? `, ${regDraft.district}` : '');
    if (prevPhone) prevPhone.textContent = (regDraft.phone || '').trim() ? toBnDigits(regDraft.phone) : 'মোবাইল নম্বর';
  }
}

function updateLivePreviewDom() {
  updateOnboardingLiveSidebarDom();
}

// ==================== ENTRY SCREEN (5-BLOCK SELECTION) ====================

function renderRoleChooser() {
  renderOnboardingTopBar('chooser');
  const draftInfo = getSavedDraftInfo();
  const activeMainGroup = regDraft.onboardingActiveMainGroup || (regDraft.onboardingOthersOpen ? 'Others' : '');

  if (activeMainGroup && ONBOARDING_SUB_CATEGORIES[activeMainGroup]) {
    const meta = ONBOARDING_MAIN_CATEGORY_META[activeMainGroup] || ONBOARDING_MAIN_CATEGORY_META.Others;
    const subItems = ONBOARDING_SUB_CATEGORIES[activeMainGroup];
    // Group items by their section heading (preserving order)
    const sectionOrder = [];
    const grouped = {};
    subItems.forEach(item => {
      const sec = item.section || meta.eyebrow;
      if (!grouped[sec]) {
        grouped[sec] = [];
        sectionOrder.push(sec);
      }
      grouped[sec].push(item);
    });
    const showSectionHeads = sectionOrder.length > 1;
    const isThreeCol = activeMainGroup === 'Others' || subItems.length <= 3;

    return `
      <div class="obChooserWrap obChooserWide">
        <div class="obChooserHeader">
          <button type="button" class="obOthersBackBtn" onclick="closeOnboardingMainCategory()">← প্রধান ক্যাটাগরিতে ফিরুন</button>
          <span class="obEntryEyebrow">${esc(meta.eyebrow)}</span>
          <h1>${esc(meta.title)}</h1>
          <p>${esc(meta.subtitle)}</p>
        </div>

        <div class="obSubCatSections">
          ${sectionOrder.map(secTitle => `
            <div class="obSubCatSection">
              ${showSectionHeads ? `
                <div class="obSubCatSectionHead">
                  <span>${esc(secTitle)}</span>
                  <small>${toBnDigits(grouped[secTitle].length)}টি ধরন</small>
                </div>
              ` : ''}
              <div class="obBlockGrid ${isThreeCol ? 'obSubGrid3' : 'obSubGridAuto'}" role="list" aria-label="${esc(secTitle)}">
                ${grouped[secTitle].map(sub => `
                  <button type="button" class="obBlockCard obSubCatCard" onclick="selectOnboardingSubCategory('${esc(activeMainGroup)}', '${esc(sub.id)}')" role="listitem">
                    <div>
                      <div class="obBlockCardTop">
                        <div class="obRoleIconBox" aria-hidden="true">${regIcon(sub.iconName || 'school', 21)}</div>
                        <span class="obBlockPill">${esc(sub.badge)}</span>
                      </div>
                      <h3>${esc(sub.label)}</h3>
                      <p>${esc(sub.desc)}</p>
                    </div>
                    <div class="obRoleCardFooter">
                      <span class="obRoleTime">নিবন্ধন ফ্লো</span>
                      <span class="obRoleCta">নির্বাচন করুন →</span>
                    </div>
                  </button>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>

        <p class="obChooserFooterNote">
          ভর্তির সময়সূচি, বিস্তারিত ফি কাঠামো ও পূর্ণ পরিচালনা কার্যক্রম অনুমোদনের পর <b>অ্যাডমিন ড্যাশবোর্ড</b> থেকে কনফিগার করা যাবে।
        </p>
      </div>
    `;
  }

  return `
    <div class="obChooserWrap obChooserWide">
      <div class="obChooserHeader">
        <span class="obEntryEyebrow">প্রতিষ্ঠান নিবন্ধন ও অনবোর্ডিং</span>
        <h1>আপনার প্রতিষ্ঠানের মূল ক্যাটাগরি নির্বাচন করুন</h1>
        <p>${isEn() ? 'Choose a main category below to see all Bangladeshi institution types under it. Newly registered institutions remain <b>Pending / Unverified</b> until reviewed by an admin.' : 'নিচের যেকোনো একটি মূল ক্যাটাগরিতে ক্লিক করে এর অধীনস্থ প্রতিষ্ঠানের ধরন নির্বাচন করুন। নতুন নিবন্ধিত প্রতিষ্ঠান অ্যাডমিন যাচাই না হওয়া পর্যন্ত <b>অপেক্ষমাণ / অযাচাইকৃত</b> অবস্থায় থাকবে।'}</p>
      </div>

      ${draftInfo ? `
        <div class="obDraftBanner">
          <span class="obDraftBannerLeft">
            <span class="obDraftBannerIcon">${regIcon('rotate-ccw', 15)}</span>
            <span>আপনার অসম্পূর্ণ খসড়া রয়েছে: <b>${esc(draftInfo.label)}</b></span>
          </span>
          <span class="obDraftBannerActions">
            <button type="button" class="obDraftResumeBtn" onclick="resumeOnboardingDraft()">খসড়া চালিয়ে যান →</button>
            <button type="button" class="obDraftClearBtn" onclick="clearOnboardingDraft()">মুছে ফেলুন</button>
          </span>
        </div>
      ` : ''}

      <div class="obBlockGrid obMainCatGrid4" role="list" aria-label="প্রতিষ্ঠানের মূল ক্যাটাগরিসমূহ">
        ${ONBOARDING_INST_BLOCKS.map(block => `
          <button type="button" class="obBlockCard ${block.id === 'Others' ? 'isOthersCard' : ''}" onclick="openOnboardingMainCategory('${esc(block.id)}')" role="listitem">
            <div>
              <div class="obBlockCardTop">
                <div class="obRoleIconBox" aria-hidden="true">${regInstIcon(block.id, 22)}</div>
                <span class="obBlockPill">${esc(block.badge)}</span>
              </div>
              <h3>${esc(block.label)}</h3>
              <p>${esc(block.desc)}</p>
            </div>
            <div class="obRoleCardFooter">
              <span class="obRoleTime">${esc(block.badge)}</span>
              <span class="obRoleCta">সাব-ক্যাটাগরি দেখুন →</span>
            </div>
          </button>
        `).join('')}
      </div>

      <p class="obChooserFooterNote">
        ${isEn() ? 'Admission schedules, detailed fee structures and full operations can be configured from the <b>Admin Dashboard</b> after approval.' : 'ভর্তির সময়সূচি, বিস্তারিত ফি কাঠামো ও পূর্ণ পরিচালনা কার্যক্রম অনুমোদনের পর <b>অ্যাডমিন ড্যাশবোর্ড</b> থেকে কনফিগার করা যাবে।'}
      </p>
    </div>
  `;
}

// ==================== HIERARCHICAL LEFT-SIDE TAB NAVIGATION WITH SUB-CATEGORIES ====================

function renderInstitutionTabSidebar() {
  const instType = normalizeOnboardingBlockType(regDraft.instType);
  const cfg = getOnboardingConfig(instType);
  const instTypeBn = cfg.labelBn || bnType(instType);
  const activeTab = Math.max(1, Math.min(5, Number(regDraft.instActiveTab) || 1));
  const statusMap = getInstitutionStepCompletionMap();
  const displayName = (regDraft.createInstName || '').trim() || `নতুন ${instTypeBn}`;
  const totalSteps = statusMap.totalSteps || 5;
  const pct = Math.round((statusMap.completedCount / totalSteps) * 100);
  const accountName = getOnboardingAccountName();

  const inGroup1 = [1, 2, 3].includes(activeTab);
  const group1Done = Boolean(statusMap[1]?.done && statusMap[2]?.done && statusMap[3]?.done);
  const basicPreview = [regDraft.instSubCategoryLabel || instTypeBn, regDraft.instGovernanceType || ''].filter(Boolean).join(' · ');
  const acadPreview = statusMap[2]?.badge || 'একাডেমিক কাঠামো ও ক্যাম্পাস সুবিধা';
  const contactPreview = (regDraft.instContactPhone || '').trim()
    ? toBnDigits(regDraft.instContactPhone.trim())
    : ((regDraft.instContactEmail || '').trim() || 'ফোন নম্বর, ইমেইল ও ঠিকানা');

  const identityItems = [
    { tab: 1, title: 'মৌলিক তথ্য', hint: basicPreview, done: Boolean(statusMap[1]?.done) },
    { tab: 2, title: 'একাডেমিক ও সুবিধা', hint: acadPreview, done: Boolean(statusMap[2]?.done) },
    { tab: 3, title: 'যোগাযোগ (কন্টাক্ট)', hint: contactPreview, done: Boolean(statusMap[3]?.done) }
  ];

  return `
    <aside class="obTabSidebar obTreeSidebar" aria-label="নিবন্ধনের ধাপসমূহ">
      <div class="obTreeTopHead">
        <span class="obTreeTimeHint">~৫ মিনিট</span>
        <strong class="obTreeMainTitle">প্রতিষ্ঠান নিবন্ধন · ${esc(instTypeBn)}</strong>
      </div>

      <!-- Account completed node -->
      <div class="obTreeNode done">
        <span class="obTreeCircle done">✓</span>
        <div class="obTreeNodeText">
          <strong>অ্যাকাউন্ট</strong>
          <small>${esc(accountName)}</small>
        </div>
      </div>

      <!-- Main Step 1: প্রতিষ্ঠানের পরিচিতি (clean flat items, no extra sub-categories) -->
      <div class="obTreeGroupCard ${inGroup1 ? 'active' : ''}" role="tablist" aria-orientation="vertical">
        <button type="button" class="obTreeMainBtn ${inGroup1 ? 'active' : ''}" onclick="setInstitutionTab(1)">
          <span class="obTreeCircle ${inGroup1 ? 'active' : (group1Done ? 'done' : '')}">
            ${!inGroup1 && group1Done ? '✓' : '১'}
          </span>
          <span class="obTreeNodeText">
            <strong>প্রতিষ্ঠানের পরিচিতি</strong>
            <small id="obSideInstName">${esc(displayName)}</small>
          </span>
        </button>

        <div class="obTreeSubList obTreeFlatList">
          ${identityItems.map(item => {
            const isCurr = activeTab === item.tab;
            return `
              <button type="button" role="tab" aria-selected="${isCurr ? 'true' : 'false'}"
                class="obTreeFlatItem ${isCurr ? 'active' : ''} ${item.done && !isCurr ? 'done' : ''}"
                onclick="setInstitutionTab(${item.tab})">
                <span class="obTreeDot ${isCurr ? 'active' : (item.done ? 'done' : '')}"></span>
                <span class="obTreeFlatText">
                  <strong>${esc(item.title)}</strong>
                  <small>${esc(item.hint)}</small>
                </span>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Main Step 2: সনদপত্র ও যাচাইকরণ -->
      <button type="button" role="tab" aria-selected="${activeTab === 4 ? 'true' : 'false'}"
        class="obTreeStepBtn ${activeTab === 4 ? 'active' : ''}" onclick="setInstitutionTab(4)">
        <span class="obTreeCircle ${activeTab === 4 ? 'active' : (statusMap[4]?.done ? 'done' : '')}">
          ${statusMap[4]?.done && activeTab !== 4 ? '✓' : '২'}
        </span>
        <span class="obTreeNodeText">
          <strong>সনদপত্র ও যাচাইকরণ</strong>
          <small>${statusMap[4]?.badge ? `${esc(statusMap[4].badge)} সংযুক্ত` : 'সনদের ধরন বেছে ফাইল আপলোড'}</small>
        </span>
      </button>

      <!-- Main Step 3: মালিকের তথ্য ও জমা -->
      <button type="button" role="tab" aria-selected="${activeTab === 5 ? 'true' : 'false'}"
        class="obTreeStepBtn ${activeTab === 5 ? 'active' : ''}" onclick="setInstitutionTab(5)">
        <span class="obTreeCircle ${activeTab === 5 ? 'active' : (statusMap[5]?.done ? 'done' : '')}">
          ${statusMap[5]?.done && activeTab !== 5 ? '✓' : '৩'}
        </span>
        <span class="obTreeNodeText">
          <strong>মালিকের তথ্য ও জমা</strong>
          <small>এনআইডি, সারসংক্ষেপ ও ঘোষণা</small>
        </span>
      </button>

      <div class="obTabSidebarFoot">
        <div class="obTabProgMeta">
          <span id="obSideProgLabel">${toBnDigits(totalSteps)}টির মধ্যে ${toBnDigits(statusMap.completedCount)}টি ধাপ পূরণ হয়েছে</span>
          <span>${toBnDigits(pct)}%</span>
        </div>
        <div class="obTabProgTrack">
          <div id="obSideProgFill" class="obTabProgFill" style="width:${pct}%"></div>
        </div>
        <button type="button" class="obTabSaveDraftBtn" onclick="saveOnboardingDraft();notify('খসড়া স্থানীয়ভাবে সংরক্ষিত হয়েছে।')">${regIcon('save', 14)}<span>খসড়া সংরক্ষণ করুন</span></button>
        <button type="button" class="obTreeSwitchTypeLink" onclick="switchOnboardingPath()">${regIcon('arrow-left-right', 13)}<span>অন্য ধরন বেছে নিন</span></button>
      </div>
    </aside>
  `;
}

// ==================== STEP 1: BASIC INFORMATION (PORTFOLIO) ====================

function renderInstStep1BasicInfo() {
  const instType = normalizeOnboardingBlockType(regDraft.instType);
  const cfg = getOnboardingConfig(instType);
  const instTypeBn = cfg.labelBn || bnType(instType);
  const founders = Array.isArray(regDraft.instFounders) && regDraft.instFounders.length ? regDraft.instFounders : [''];

  return `
    <div class="obStepHeader">
      <div class="obStepEyebrow">ধাপ ১ · মৌলিক তথ্য · ${esc(instTypeBn)}</div>
      <h1 class="obStepHeading">মৌলিক তথ্য (পোর্টফোলিও)</h1>
      <p class="obStepSubtitle">আপনার প্রতিষ্ঠানের প্রাথমিক পোর্টফোলিও তথ্য দিন। অনুমোদন সনদপত্র ও যাচাইকরণ নথি সনদপত্র ধাপে আলাদাভাবে সংযুক্ত করা হবে।</p>
    </div>

    <div class="obCard">
      <div class="obCardSectionHead">
        <span class="obCardSectionTitle"><span class="obCardSectionIcon">${regInstIcon(instType, 16)}</span> প্রতিষ্ঠানের পরিচিতি</span>
        <span class="obCardSectionHint"><span class="obReq">*</span> আবশ্যক তথ্য</span>
      </div>

      <div class="obField">
        <label for="obInstNameInput">প্রতিষ্ঠানের নাম <span class="obReq">*</span></label>
        <input id="obInstNameInput" class="obInput" type="text" required
          value="${esc(regDraft.createInstName || '')}"
          placeholder="${esc(cfg.namePlaceholder)}"
          oninput="syncInstBasicField('createInstName', this.value)">
      </div>

      <div class="obFormGrid2">
        <div class="obField">
          <label for="obInstShortTitleInput">সংক্ষিপ্ত শিরোনাম / ট্যাগলাইন <span class="obOpt">ঐচ্ছিক</span></label>
          <input id="obInstShortTitleInput" class="obInput" type="text"
            value="${esc(regDraft.instShortTitle || '')}"
            placeholder="${esc(cfg.shortTitlePlaceholder)}"
            oninput="syncInstBasicField('instShortTitle', this.value)">
        </div>
        <div class="obField">
          <label for="obInstEstYearInput">প্রতিষ্ঠাকাল (স্থাপিত সাল) <span class="obOpt">ঐচ্ছিক</span></label>
          <input id="obInstEstYearInput" class="obInput" type="number" min="1800" max="2026"
            value="${esc(regDraft.instEstYear || '')}"
            placeholder="যেমন: ২০০৫"
            oninput="syncInstBasicField('instEstYear', this.value)">
        </div>
      </div>

      <div class="obField" style="margin-top:6px">
        <label>${esc(cfg.governanceLabel)} <span class="obReq">*</span></label>
        <div class="obRadioGrid" role="radiogroup" aria-label="${esc(cfg.governanceLabel)}">
          ${cfg.institutionTypes.map(typeOpt => {
            const checked = regDraft.instGovernanceType === typeOpt;
            return `
              <label class="obRadioCard ${checked ? 'selected' : ''}" onclick="selectInstGovernanceType('${esc(typeOpt).replace(/'/g, "\\'")}')">
                <input type="radio" name="instGovernanceType" value="${esc(typeOpt)}" ${checked ? 'checked' : ''} onchange="selectInstGovernanceType('${esc(typeOpt).replace(/'/g, "\\'")}')">
                <span class="obRadioDot"></span>
                <span class="obRadioText">${esc(typeOpt)}</span>
              </label>
            `;
          }).join('')}
        </div>
      </div>
    </div>

    <div class="obCard">
      <div class="obCardSectionHead">
        <span class="obCardSectionTitle"><span class="obCardSectionIcon">${regIcon('users', 16)}</span> প্রতিষ্ঠাতাগণ <span class="obOpt">একাধিক যোগ করা যাবে</span></span>
        <button type="button" class="obAddInlineBtn" onclick="addInstFounder()">+ প্রতিষ্ঠাতা যোগ করুন</button>
      </div>
      <p class="obCardDesc">প্রতিষ্ঠানটির এক বা একাধিক প্রতিষ্ঠাতার নাম যুক্ত করুন।</p>

      <div class="obRepeatableStack">
        ${founders.map((fName, idx) => `
          <div class="obFounderRow">
            <span class="obRowIndexBadge">${toBnDigits(idx + 1)}</span>
            <input id="obFounderInput_${idx}" class="obInput" type="text"
              value="${esc(fName)}"
              placeholder="প্রতিষ্ঠাতার পূর্ণ নাম (যেমন: অধ্যাপক ড. এম. এ. রহিম)"
              oninput="updateInstFounder(${idx}, this.value)">
            <button type="button" class="obRowRemoveBtn" onclick="removeInstFounder(${idx})" title="মুছুন" aria-label="প্রতিষ্ঠাতা মুছুন">×</button>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="obCard">
      <div class="obCardSectionHead">
        <span class="obCardSectionTitle"><span class="obCardSectionIcon">${regIcon('map-pin', 16)}</span> ক্যাম্পাসের অবস্থান ও লোগো <span class="obOpt">ঐচ্ছিক</span></span>
      </div>
      <div class="obFormGrid3">
        <div class="obField">
          <label>বিভাগ</label>
          <select class="obSelect" onchange="syncInstBasicField('division', this.value)">
            ${OB_DIVISIONS_BN.map(([v, l]) => `<option value="${esc(v)}" ${regDraft.division === v ? 'selected' : ''}>${esc(l)}</option>`).join('')}
          </select>
        </div>
        <div class="obField">
          <label>জেলা / শহর</label>
          <input class="obInput" type="text" value="${esc(regDraft.district || '')}" placeholder="যেমন: ঢাকা, চট্টগ্রাম"
            oninput="syncInstBasicField('district', this.value)">
        </div>
        <div class="obField">
          <label>প্রতিষ্ঠানের লোগো</label>
          <label class="obCompactUploadBtn">
            <span class="obInlineRow">${regDraft.instLogoUrl ? `${regIcon('check-circle', 15)}<span>লোগো আপলোড হয়েছে (পরিবর্তন)</span>` : `${regIcon('camera', 15)}<span>লোগো আপলোড করুন</span>`}</span>
            <input type="file" accept="image/*" onchange="handleOnboardingAvatarUpload(event, true)" style="display:none">
          </label>
        </div>
      </div>
      <div class="obField">
        <label>ক্যাম্পাসের ঠিকানা</label>
        <input class="obInput" type="text" value="${esc(regDraft.address || '')}" placeholder="প্লট / বাড়ি, রোড, এলাকা"
          oninput="syncInstBasicField('address', this.value)">
      </div>
    </div>

    <div class="obActionBar">
      <button type="button" class="obBtnBack" onclick="switchOnboardingPath()">← ধরন পরিবর্তন</button>
      <span class="obAutoSaveText">খসড়া স্বয়ংক্রিয়ভাবে সংরক্ষিত</span>
      <div class="obActionRight">
        <button type="button" class="obBtnNext" onclick="if(!(regDraft.createInstName||'').trim()){notify('প্রথমে প্রতিষ্ঠানের নাম লিখুন।');$('obInstNameInput')?.focus();return;}setInstitutionTab(2)">পরবর্তী: একাডেমিক ও সুবিধা →</button>
      </div>
    </div>
  `;
}

// ==================== STEP 2: ACADEMIC STRUCTURE (DYNAMIC PER INSTITUTION TYPE) ====================

function renderUniversityAcademicStep() {
  const cfg = ONBOARDING_FLOW_CONFIG.University;
  const allFaculties = getUniversityFacultyList();
  const selectedFaculties = Array.isArray(regDraft.uniSelectedFaculties) ? regDraft.uniSelectedFaculties : [];
  const deptConfigs = regDraft.uniDepartmentConfigs || {};
  const totalSelectedDepts = Object.keys(deptConfigs).length;
  const facDropOpen = Boolean(obUniDropdownState.facultyOpen);

  return `
    <div class="obStepHeader">
      <div class="obStepEyebrow">ধাপ ১ · একাডেমিক ও সুবিধা</div>
      <h1 class="obStepHeading">অনুষদ, বিভাগ ও ক্যাম্পাস সুবিধা</h1>
      <p class="obStepSubtitle">ড্রপডাউন থেকে একাধিক অনুষদ ও বিভাগ নির্বাচন করুন, প্রয়োজনে নতুন যোগ করুন এবং নিচে ক্যাম্পাসের সুযোগ-সুবিধাসমূহ বাছাই করুন।</p>
    </div>

    <!-- 1. Multi-Select Faculty Dropdown -->
    <div class="obCard">
      <div class="obCardSectionHead">
        <span class="obCardSectionTitle"><span class="obCardSectionIcon">${regIcon('landmark', 16)}</span> ১. অনুষদ গ্রুপ নির্বাচন করুন (মাল্টিপল ড্রপডাউন)</span>
        <span class="obCardSectionHint">${toBnDigits(selectedFaculties.length)}টি নির্বাচিত</span>
      </div>

      <div class="obMultiDropdown ${facDropOpen ? 'open' : ''}">
        <button type="button" class="obMultiDropTrigger" onclick="toggleObUniDropdown('faculty')" aria-expanded="${facDropOpen ? 'true' : 'false'}">
          <span class="obMultiDropTriggerContent">
            ${selectedFaculties.length
              ? selectedFaculties.map(f => {
                  const safeF = esc(f).replace(/'/g, "\\'");
                  return `<span class="obDropChip">${esc(f)}<span class="obDropChipX" onclick="event.stopPropagation();toggleUniFaculty('${safeF}')" title="সরান">×</span></span>`;
                }).join('')
              : `<span class="obMultiDropPlaceholder">অনুষদ গ্রুপ নির্বাচন করুন (একাধিক সিলেক্ট করা যাবে)...</span>`}
          </span>
          <span class="obMultiDropCaret">${facDropOpen ? '▴' : '▾'}</span>
        </button>

        ${facDropOpen ? `
          <div class="obMultiDropMenu">
            <div class="obMultiDropSearch">
              <span class="obSearchIconWrap">${regIcon('search', 14)}</span>
              <input type="text" placeholder="অনুষদ খুঁজুন..." oninput="filterObDropdownList(this, 'obUniFacDropList')">
            </div>
            <div id="obUniFacDropList" class="obMultiDropList">
              ${allFaculties.map(fac => {
                const isOn = selectedFaculties.includes(fac);
                const safeFac = esc(fac).replace(/'/g, "\\'");
                const dCount = getUniversityDepartmentsForFaculty(fac).length;
                return `
                  <button type="button" data-ob-opt="${esc(fac)}" class="obMultiDropOption ${isOn ? 'selected' : ''}" onclick="toggleUniFaculty('${safeFac}')">
                    <span class="obCheckBox sm">${isOn ? '✓' : ''}</span>
                    <span class="obMultiDropOptLabel">${esc(fac)}</span>
                    <span class="obMultiDropOptMeta">${toBnDigits(dCount)}টি বিভাগ</span>
                  </button>
                `;
              }).join('')}
            </div>
            <div class="obMultiDropAddFooter">
              <input id="obCustomFacultyInput" class="obInput" type="text"
                placeholder="নতুন অনুষদ গ্রুপের নাম লিখুন..."
                onkeydown="if(event.key==='Enter'){event.preventDefault();addCustomUniFaculty();}">
              <button type="button" class="obAddNewBtn sm" onclick="addCustomUniFaculty()">+ নতুন অনুষদ</button>
            </div>
          </div>
        ` : ''}
      </div>
    </div>

    <!-- 2. Per-Faculty Multi-Select Department Dropdown + Degree Sub-Categories with Modify -->
    <div class="obCard">
      <div class="obCardSectionHead">
        <span class="obCardSectionTitle"><span class="obCardSectionIcon">${regIcon('book-open', 16)}</span> ২. বিভাগ ও ডিগ্রি কনফিগারেশন</span>
        <span class="obCardSectionHint">${toBnDigits(totalSelectedDepts)}টি বিভাগ কনফিগার করা হয়েছে</span>
      </div>

      ${!selectedFaculties.length ? `
        <div class="obEmptyNotice">
          <b>উপরের ড্রপডাউন থেকে কমপক্ষে একটি অনুষদ গ্রুপ নির্বাচন করুন</b>
          <p>অনুষদ নির্বাচন করলে প্রতিটি অনুষদের জন্য আলাদা বিভাগ ড্রপডাউন এখানে প্রদর্শিত হবে এবং প্রতিটি বিভাগের অধীনে ব্যাচেলর, মাস্টার্স ও পিএইচডি-র সাব-ক্যাটাগরি নির্বাচন ও মডিফাই করা যাবে।</p>
        </div>
      ` : `
        <div class="obFacultyPanelsStack">
          ${selectedFaculties.map((facName, facIdx) => {
            const availDepts = getUniversityDepartmentsForFaculty(facName);
            const selectedDeptsInFac = availDepts.filter(d => Boolean(deptConfigs[makeDeptKey(facName, d)]));
            const safeFac = esc(facName).replace(/'/g, "\\'");
            const deptDropKey = 'fac_' + facIdx;
            const deptDropOpen = Boolean(obUniDropdownState.deptOpen[deptDropKey]);

            return `
              <div class="obFacultyPanel">
                <div class="obFacultyPanelHead">
                  <div>
                    <strong>${esc(facName)}</strong>
                    <small>${toBnDigits(availDepts.length)}টির মধ্যে ${toBnDigits(selectedDeptsInFac.length)}টি বিভাগ নির্বাচিত</small>
                  </div>
                  <button type="button" class="obTextDangerBtn" onclick="toggleUniFaculty('${safeFac}')">অনুষদ সরান</button>
                </div>

                <!-- Multi-Select Department Dropdown -->
                <div class="obMultiDropdown compact ${deptDropOpen ? 'open' : ''}">
                  <button type="button" class="obMultiDropTrigger" onclick="toggleObUniDropdown('dept', '${deptDropKey}')" aria-expanded="${deptDropOpen ? 'true' : 'false'}">
                    <span class="obMultiDropTriggerContent">
                      ${selectedDeptsInFac.length
                        ? selectedDeptsInFac.map(d => {
                            const safeD = esc(d).replace(/'/g, "\\'");
                            return `<span class="obDropChip">${esc(d)}<span class="obDropChipX" onclick="event.stopPropagation();toggleUniDepartment('${safeFac}', '${safeD}')" title="বিভাগ সরান">×</span></span>`;
                          }).join('')
                        : `<span class="obMultiDropPlaceholder">${esc(facName)}-এর বিভাগসমূহ নির্বাচন করুন (একাধিক)...</span>`}
                    </span>
                    <span class="obMultiDropCaret">${deptDropOpen ? '▴' : '▾'}</span>
                  </button>

                  ${deptDropOpen ? `
                    <div class="obMultiDropMenu">
                      <div class="obMultiDropSearch">
                        <span class="obSearchIconWrap">${regIcon('search', 14)}</span>
                        <input type="text" placeholder="বিভাগ খুঁজুন..." oninput="filterObDropdownList(this, 'obUniDeptList_${facIdx}')">
                      </div>
                      <div id="obUniDeptList_${facIdx}" class="obMultiDropList">
                        ${availDepts.map(dept => {
                          const isDeptOn = Boolean(deptConfigs[makeDeptKey(facName, dept)]);
                          const safeDept = esc(dept).replace(/'/g, "\\'");
                          return `
                            <button type="button" data-ob-opt="${esc(dept)}" class="obMultiDropOption ${isDeptOn ? 'selected' : ''}" onclick="toggleUniDepartment('${safeFac}', '${safeDept}')">
                              <span class="obCheckBox sm">${isDeptOn ? '✓' : ''}</span>
                              <span class="obMultiDropOptLabel">${esc(dept)}</span>
                            </button>
                          `;
                        }).join('')}
                      </div>
                      <div class="obMultiDropAddFooter">
                        <input id="obCustomDeptInput_${facIdx}" class="obInput" type="text"
                          placeholder="নতুন বিভাগের নাম লিখুন..."
                          onkeydown="if(event.key==='Enter'){event.preventDefault();addCustomUniDepartment(${facIdx});}">
                        <button type="button" class="obAddNewBtn sm" onclick="addCustomUniDepartment(${facIdx})">+ নতুন বিভাগ</button>
                      </div>
                    </div>
                  ` : ''}
                </div>

                <!-- Selected Departments: Degree Levels & Nested Multi-Choice + Modifiable Sub-Categories -->
                ${selectedDeptsInFac.length ? `
                  <div class="obDeptConfigStack">
                    ${selectedDeptsInFac.map((dept, deptIdx) => {
                      const dKey = makeDeptKey(facName, dept);
                      const safeKey = esc(dKey).replace(/'/g, "\\'");
                      const dCfg = deptConfigs[dKey];
                      const safeDept = esc(dept).replace(/'/g, "\\'");

                      return `
                        <div class="obDeptConfigCard">
                          <div class="obDeptConfigHead">
                            <div>
                              <span class="obDeptTag">${esc(facName)}</span>
                              <h4>${esc(dept)}</h4>
                            </div>
                            <button type="button" class="obRowRemoveBtn sm" onclick="toggleUniDepartment('${safeFac}', '${safeDept}')" title="বিভাগ সরান">×</button>
                          </div>

                          <div class="obDegreeCheckRow">
                            <span class="obDegreeRowLabel">চালুকৃত ডিগ্রি:</span>
                            ${cfg.degreeTypes.map(deg => {
                              const degState = ensureUniDegSubState(dCfg, deg);
                              return `
                                <label class="obDegreeCheckPill ${degState.enabled ? 'active' : ''}">
                                  <input type="checkbox" ${degState.enabled ? 'checked' : ''} onchange="toggleUniDeptDegree('${safeKey}', '${deg}')">
                                  <span>${esc(bnDegree(deg))}</span>
                                </label>
                              `;
                            }).join('')}
                          </div>

                          <div class="obDegreeSubGroups">
                            ${cfg.degreeTypes.map(deg => {
                              const degState = ensureUniDegSubState(dCfg, deg);
                              if (!degState.enabled) return '';
                              const presetSubs = getUniDegreeSubCategoryPresets(facName, deg);
                              const allSubNames = [...new Set([...presetSubs, ...(degState.customSubCategories || []), ...(degState.subCategories || []).map(x => x.name)])];
                              const subDropKey = `${facIdx}_${deptIdx}_${deg}`;
                              const subDropOpen = Boolean(obUniDropdownState.degSubOpen[subDropKey]);
                              const selectedSubs = degState.subCategories || [];
                              const customInputId = `obCustomSubCat_${subDropKey}`;

                              return `
                                <div class="obDegSubBox">
                                  <div class="obDegSubBoxHead">
                                    <span class="obDegSubBadge obInlineRow">${regIcon('graduation-cap', 14)}<span>${esc(bnDegree(deg))} — সাব-ক্যাটাগরি</span></span>
                                    <span class="obCardSectionHint">${toBnDigits(selectedSubs.length)}টি নির্বাচিত</span>
                                  </div>

                                  <!-- Multi-Choice Sub-Category Dropdown -->
                                  <div class="obMultiDropdown compact ${subDropOpen ? 'open' : ''}">
                                    <button type="button" class="obMultiDropTrigger" onclick="toggleObUniDropdown('degSub', '${subDropKey}')" aria-expanded="${subDropOpen ? 'true' : 'false'}">
                                      <span class="obMultiDropTriggerContent">
                                        ${selectedSubs.length
                                          ? `<span class="obMultiDropSummary">${toBnDigits(selectedSubs.length)}টি ${esc(bnDegree(deg))} সাব-ক্যাটাগরি নির্বাচিত (আরও যোগ বা পরিবর্তন করুন)</span>`
                                          : `<span class="obMultiDropPlaceholder">${esc(bnDegree(deg))}-এর সাব-ক্যাটাগরি নির্বাচন করুন (একাধিক)...</span>`}
                                      </span>
                                      <span class="obMultiDropCaret">${subDropOpen ? '▴' : '▾'}</span>
                                    </button>

                                    ${subDropOpen ? `
                                      <div class="obMultiDropMenu">
                                        <div class="obMultiDropList">
                                          ${allSubNames.map(sName => {
                                            const on = selectedSubs.some(x => x.name === sName);
                                            const safeSub = esc(sName).replace(/'/g, "\\'");
                                            return `
                                              <button type="button" class="obMultiDropOption ${on ? 'selected' : ''}" onclick="toggleUniDegSubCategory('${safeKey}', '${deg}', '${safeSub}')">
                                                <span class="obCheckBox sm">${on ? '✓' : ''}</span>
                                                <span class="obMultiDropOptLabel">${esc(sName)}</span>
                                              </button>
                                            `;
                                          }).join('')}
                                        </div>
                                        <div class="obMultiDropAddFooter">
                                          <input id="${customInputId}" class="obInput" type="text"
                                            placeholder="নতুন সাব-ক্যাটাগরি লিখুন (যেমন: B.Sc. Evening / Honours)..."
                                            onkeydown="if(event.key==='Enter'){event.preventDefault();addCustomUniDegSubCategory('${safeKey}', '${deg}', '${customInputId}');}">
                                          <button type="button" class="obAddNewBtn sm" onclick="addCustomUniDegSubCategory('${safeKey}', '${deg}', '${customInputId}')">+ নতুন যোগ</button>
                                        </div>
                                      </div>
                                    ` : ''}
                                  </div>

                                  <!-- Selected Sub-Category Cards with Inline Modify Option -->
                                  ${selectedSubs.length ? `
                                    <div class="obDegSubItemList">
                                      ${selectedSubs.map((sc, scIdx) => {
                                        const editKey = `${subDropKey}_${scIdx}`;
                                        const isEditing = obUniDropdownState.editingSubKey === editKey;
                                        const isSem = (sc.system || 'Semester-wise') === 'Semester-wise';
                                        return `
                                          <div class="obDegSubItem ${isEditing ? 'editing' : ''}">
                                            ${!isEditing ? `
                                              <div class="obDegSubItemView">
                                                <div class="obDegSubItemInfo">
                                                  <strong>${esc(sc.name)}</strong>
                                                  <div class="obDegSubItemMeta">
                                                    <span>${isSem ? 'সেমিস্টার ভিত্তিক' : 'বার্ষিক ভিত্তিক'}</span>
                                                    ${sc.count ? `<span>· ${toBnDigits(sc.count)} ${isSem ? 'সেমিস্টার' : 'বছর'}</span>` : ''}
                                                    ${sc.credits ? `<span>· ${toBnDigits(sc.credits)} ক্রেডিট</span>` : ''}
                                                  </div>
                                                </div>
                                                <div class="obDegSubItemActions">
                                                  <button type="button" class="obModifySubBtn" onclick="startEditUniDegSubCategory('${editKey}')">${regIcon('pencil', 12)}<span>মডিফাই</span></button>
                                                  <button type="button" class="obRowRemoveBtn sm" onclick="removeUniDegSubCategory('${safeKey}', '${deg}', ${scIdx})" title="সরান">×</button>
                                                </div>
                                              </div>
                                            ` : `
                                              <div class="obDegSubEditForm">
                                                <div class="obField" style="margin-bottom:8px">
                                                  <label>সাব-ক্যাটাগরির নাম মডিফাই করুন</label>
                                                  <input class="obInput" type="text" value="${esc(sc.name)}"
                                                    oninput="updateUniDegSubField('${safeKey}', '${deg}', ${scIdx}, 'name', this.value, false)">
                                                </div>
                                                <div class="obDegSubEditRow">
                                                  <div class="obSysToggleGroup">
                                                    <button type="button" class="obSysBtn ${isSem ? 'active' : ''}" onclick="updateUniDegSubField('${safeKey}', '${deg}', ${scIdx}, 'system', 'Semester-wise', true)">সেমিস্টার ভিত্তিক</button>
                                                    <button type="button" class="obSysBtn ${!isSem ? 'active' : ''}" onclick="updateUniDegSubField('${safeKey}', '${deg}', ${scIdx}, 'system', 'Year-wise', true)">বার্ষিক ভিত্তিক</button>
                                                  </div>
                                                  <div class="obSysCountWrap">
                                                    <input class="obInput obCountInput" type="number" min="1" max="30"
                                                      value="${esc(sc.count || '')}"
                                                      placeholder="${isSem ? '১২' : '৪'}"
                                                      oninput="updateUniDegSubField('${safeKey}', '${deg}', ${scIdx}, 'count', this.value, false)">
                                                    <span class="obCountUnit">${isSem ? 'সেমিস্টার' : 'বছর'}</span>
                                                  </div>
                                                  <div class="obSysCountWrap">
                                                    <input class="obInput obCountInput" type="number" min="1" max="300"
                                                      value="${esc(sc.credits || '')}"
                                                      placeholder="ঐচ্ছিক"
                                                      oninput="updateUniDegSubField('${safeKey}', '${deg}', ${scIdx}, 'credits', this.value, false)">
                                                    <span class="obCountUnit">ক্রেডিট</span>
                                                  </div>
                                                </div>
                                                <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:10px">
                                                  <button type="button" class="obAddNewBtn sm" onclick="startEditUniDegSubCategory('')">✓ সংরক্ষণ করুন</button>
                                                </div>
                                              </div>
                                            `}
                                          </div>
                                        `;
                                      }).join('')}
                                    </div>
                                  ` : ''}
                                </div>
                              `;
                            }).join('')}
                          </div>
                        </div>
                      `;
                    }).join('')}
                  </div>
                ` : `<p class="obSubPrompt">উপরের ড্রপডাউন থেকে এক বা একাধিক বিভাগ নির্বাচন করলে স্নাতক, স্নাতকোত্তর ও পিএইচডি সাব-ক্যাটাগরি কনফিগার করতে পারবেন।</p>`}
              </div>
            `;
          }).join('')}
        </div>
      `}
    </div>
  `;
}

function renderSchoolKindergartenAcademicStep() {
  const instType = normalizeOnboardingBlockType(regDraft.instType);
  const cfg = getOnboardingConfig(instType);
  const instTypeBn = cfg.labelBn || bnType(instType);
  const classList = cfg.classList || [];
  const fromIdx = Math.max(0, classList.indexOf(regDraft.classRangeFrom));
  const toIdx = Math.max(fromIdx, classList.indexOf(regDraft.classRangeTo));
  const coveredClasses = classList.slice(fromIdx, toIdx + 1);
  const includesSecondary = instType === 'School' && (coveredClasses.includes('৯ম শ্রেণি') || coveredClasses.includes('১০ম শ্রেণি'));
  const allCurriculums = [...new Set([...(cfg.curriculums || []), ...(regDraft.schoolCustomCurriculums || [])])];

  return `
    <div class="obStepHeader">
      <div class="obStepEyebrow">ধাপ ১ · একাডেমিক ও সুবিধা · ${esc(instTypeBn)}</div>
      <h1 class="obStepHeading">${esc(cfg.step2TabTitle)} ও সুবিধা</h1>
      <p class="obStepSubtitle">আপনার ${esc(instTypeBn)}-এ চালুকৃত শ্রেণি পরিসর, শিক্ষাবর্ষ শুরুর তথ্য ও ক্যাম্পাস সুবিধাসমূহ নির্ধারণ করুন।</p>
    </div>

    <div class="obCard">
      <div class="obCardSectionHead">
        <span class="obCardSectionTitle"><span class="obCardSectionIcon">${regIcon('book-open', 16)}</span> শ্রেণি পরিসর (Class Range)</span>
        <span class="obCardSectionHint">মোট ${toBnDigits(coveredClasses.length)}টি শ্রেণি</span>
      </div>

      <div class="obFormGrid2">
        <div class="obField">
          <label>শুরুর শ্রেণি (থেকে)</label>
          <select class="obSelect" onchange="updateSchoolClassRange('from', this.value)">
            ${classList.map(c => `<option value="${esc(c)}" ${regDraft.classRangeFrom === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
          </select>
        </div>
        <div class="obField">
          <label>শেষ শ্রেণি (পর্যন্ত)</label>
          <select class="obSelect" onchange="updateSchoolClassRange('to', this.value)">
            ${classList.map((c, idx) => `<option value="${esc(c)}" ${regDraft.classRangeTo === c ? 'selected' : ''} ${idx < fromIdx ? 'disabled' : ''}>${esc(c)}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="obClassRangePreview">
        <span class="obRangeLabel">অন্তর্ভুক্ত শ্রেণিসমূহ:</span>
        <div class="obRangePills">
          ${coveredClasses.map(c => `<span class="obSelChip">${esc(c)}</span>`).join('')}
        </div>
      </div>

      ${includesSecondary ? `
        <div class="obField" style="margin-top:16px">
          <label>মাধ্যমিক বিভাগ (৯ম–১০ম শ্রেণি) <span class="obOpt">ঐচ্ছিক</span></label>
          <div class="obPopularRow" style="margin-top:6px">
            ${(cfg.secondaryGroups || []).map(grp => {
              const on = (regDraft.schoolGroups || []).includes(grp);
              const safe = esc(grp).replace(/'/g, "\\'");
              return `<button type="button" class="obPopChip ${on ? 'active' : ''}" onclick="toggleSchoolListOption('schoolGroups','${safe}')"><span>${on ? '✓' : '+'}</span><span>${esc(grp)}</span></button>`;
            }).join('')}
          </div>
        </div>
      ` : ''}
    </div>

    <div class="obCard">
      <div class="obCardSectionHead">
        <span class="obCardSectionTitle"><span class="obCardSectionIcon">${regIcon('calendar', 16)}</span> ভর্তি ও শিক্ষাবর্ষ শুরুর প্রাথমিক তথ্য</span>
      </div>

      <div class="obFormGrid3">
        <div class="obField">
          <label>শিক্ষাবর্ষ শুরুর মাস</label>
          <select class="obSelect" onchange="syncInstBasicField('schoolSessionStartMonth', this.value)">
            ${ONBOARDING_MONTHS.map(m => `<option value="${m}" ${regDraft.schoolSessionStartMonth === m ? 'selected' : ''}>${m}</option>`).join('')}
          </select>
        </div>
        <div class="obField">
          <label>শিক্ষাবর্ষ (সাল)</label>
          <input class="obInput" type="text" value="${esc(regDraft.schoolSessionYear || '2026')}" placeholder="যেমন: ২০২৬"
            oninput="syncInstBasicField('schoolSessionYear', this.value)">
        </div>
        <div class="obField">
          <label>সাধারণ ভর্তি সময়কাল <span class="obOpt">ঐচ্ছিক</span></label>
          <input class="obInput" type="text" value="${esc(regDraft.schoolAdmissionWindow || '')}" placeholder="যেমন: নভেম্বর – ডিসেম্বর"
            oninput="syncInstBasicField('schoolAdmissionWindow', this.value)">
        </div>
      </div>

      <div class="obField" style="margin-top:10px">
        <label>শিক্ষাক্রম / শিক্ষার মাধ্যম</label>
        <div class="obPopularRow" style="margin-top:6px">
          ${allCurriculums.map(cur => {
            const on = (regDraft.schoolCurriculums || []).includes(cur);
            const safe = esc(cur).replace(/'/g, "\\'");
            return `<button type="button" class="obPopChip ${on ? 'active' : ''}" onclick="toggleSchoolListOption('schoolCurriculums','${safe}')"><span>${on ? '✓' : '+'}</span><span>${esc(cur)}</span></button>`;
          }).join('')}
        </div>
        <div class="obAddNewRow compact">
          <input id="obCustomCurriculumInput" class="obInput" type="text" placeholder="নতুন শিক্ষাক্রম বা মাধ্যম যোগ করুন..."
            onkeydown="if(event.key==='Enter'){event.preventDefault();addCustomSchoolCurriculum();}">
          <button type="button" class="obAddNewBtn sm" onclick="addCustomSchoolCurriculum()">+ নতুন যোগ</button>
        </div>
      </div>

      <div class="obHintCallout">
        <span class="obHintIcon">${regIcon('info', 16)}</span>
        <span>বিস্তারিত ভর্তির সময়সূচি, আসন সংখ্যা এবং বেতন-ফি কাঠামো অনুমোদনের পর অ্যাডমিন ড্যাশবোর্ড থেকে পরিচালনা করা যাবে।</span>
      </div>
    </div>
  `;
}

function renderGroupSubgroupAcademicStep() {
  const kind = normalizeOnboardingBlockType(regDraft.instType);
  const isPoly = kind === 'Polytechnic';
  const isTrain = kind === 'Training Center';
  const cfg = getOnboardingConfig(kind);
  const keys = getGroupFlowKeys(kind);
  const allGroups = getMainGroupsForType(kind);
  const selectedGroups = Array.isArray(regDraft[keys.selected]) ? regDraft[keys.selected] : [];
  const configs = regDraft[keys.configs] || {};
  const totalSelectedItems = Object.keys(configs).length;

  return `
    <div class="obStepHeader">
      <div class="obStepEyebrow">ধাপ ১ · একাডেমিক ও সুবিধা · ${esc(cfg.labelBn)}</div>
      <h1 class="obStepHeading">${isPoly ? 'ইঞ্জিনিয়ারিং টেকনোলজি ও ক্যাম্পাস সুবিধা' : (isTrain ? 'প্রশিক্ষণ ট্র্যাক, কোর্স ও সুবিধা' : 'একাডেমিক গ্রুপ ও ক্যাম্পাস সুবিধা')}</h1>
      <p class="obStepSubtitle">${isPoly
        ? 'টেকনোলজি গ্রুপ নির্বাচন করলে সংশ্লিষ্ট ডিপ্লোমা টেকনোলজিগুলো লোড হবে। সাথে নিচে ক্যাম্পাসের সুযোগ-সুবিধাসমূহ নির্বাচন করুন।'
        : (isTrain
          ? 'প্রশিক্ষণ ট্র্যাক নির্বাচন করলে সংশ্লিষ্ট কোর্সগুলো লোড হবে। সাথে নিচে ক্যাম্পাসের সুযোগ-সুবিধাসমূহ নির্বাচন করুন।'
          : 'একাডেমিক গ্রুপ নির্বাচন করলে সংশ্লিষ্ট শাখা ও প্রোগ্রামগুলো লোড হবে। সাথে নিচে ক্যাম্পাসের সুযোগ-সুবিধাসমূহ নির্বাচন করুন।')}</p>
    </div>

    <div class="obCard">
      <div class="obCardSectionHead">
        <span class="obCardSectionTitle"><span class="obCardSectionIcon">${regInstIcon(kind, 16)}</span> ১. ${isPoly ? 'টেকনোলজি গ্রুপ নির্বাচন করুন (মূল গ্রুপ)' : (isTrain ? 'প্রশিক্ষণ ট্র্যাক নির্বাচন করুন (মূল গ্রুপ)' : 'একাডেমিক গ্রুপ নির্বাচন করুন (মূল গ্রুপ)')}</span>
        <span class="obCardSectionHint">${toBnDigits(selectedGroups.length)}টি নির্বাচিত</span>
      </div>

      <div class="obMultiGrid">
        ${allGroups.map(grp => {
          const isOn = selectedGroups.includes(grp);
          const safeGrp = esc(grp).replace(/'/g, "\\'");
          return `
            <button type="button" class="obCheckCard ${isOn ? 'selected' : ''}" onclick="toggleGroupSubgroupMain('${kind}', '${safeGrp}')">
              <span class="obCheckBox">${isOn ? '✓' : ''}</span>
              <span class="obCheckLabel">${esc(grp)}</span>
            </button>
          `;
        }).join('')}
      </div>

      <div class="obAddNewRow">
        <input id="obCustomMainGroupInput" class="obInput" type="text"
          placeholder="${isPoly ? 'নতুন টেকনোলজি গ্রুপ যোগ করুন...' : 'নতুন একাডেমিক গ্রুপ যোগ করুন...'}"
          onkeydown="if(event.key==='Enter'){event.preventDefault();addCustomGroupSubgroupMain('${kind}');}">
        <button type="button" class="obAddNewBtn" onclick="addCustomGroupSubgroupMain('${kind}')">+ নতুন গ্রুপ যোগ</button>
      </div>
    </div>

    <div class="obCard">
      <div class="obCardSectionHead">
        <span class="obCardSectionTitle"><span class="obCardSectionIcon">${regIcon('clipboard-list', 16)}</span> ২. ${isPoly ? 'টেকনোলজি ও সিস্টেম কনফিগারেশন' : 'শাখা ও একাডেমিক সিস্টেম'}</span>
        <span class="obCardSectionHint">${toBnDigits(totalSelectedItems)}টি কনফিগার করা হয়েছে</span>
      </div>

      ${!selectedGroups.length ? `
        <div class="obEmptyNotice">
          <b>উপরে কমপক্ষে একটি ${isPoly ? 'টেকনোলজি গ্রুপ' : 'একাডেমিক গ্রুপ'} নির্বাচন করুন</b>
          <p>গ্রুপ নির্বাচন করলে নিচে তার অধীন ${isPoly ? 'ইঞ্জিনিয়ারিং টেকনোলজিসমূহ' : 'শাখা ও প্রোগ্রামসমূহ'} লোড হবে।</p>
        </div>
      ` : `
        <div class="obFacultyPanelsStack">
          ${selectedGroups.map((grpName, grpIdx) => {
            const availItems = getSubItemsForGroup(kind, grpName);
            const selectedItems = availItems.filter(it => Boolean(configs[makeDeptKey(grpName, it)]));
            const safeGrp = esc(grpName).replace(/'/g, "\\'");

            return `
              <div class="obFacultyPanel">
                <div class="obFacultyPanelHead">
                  <div>
                    <strong>${esc(grpName)}</strong>
                    <small>${toBnDigits(availItems.length)}টির মধ্যে ${toBnDigits(selectedItems.length)}টি নির্বাচিত</small>
                  </div>
                  <button type="button" class="obTextDangerBtn" onclick="toggleGroupSubgroupMain('${kind}', '${safeGrp}')">গ্রুপ সরান</button>
                </div>

                <div class="obDeptChipGrid">
                  ${availItems.map(item => {
                    const isOn = Boolean(configs[makeDeptKey(grpName, item)]);
                    const safeItem = esc(item).replace(/'/g, "\\'");
                    return `
                      <button type="button" class="obPopChip ${isOn ? 'active' : ''}" onclick="toggleGroupSubgroupItem('${kind}', '${safeGrp}', '${safeItem}')">
                        <span>${isOn ? '✓' : '+'}</span>
                        <span>${esc(item)}</span>
                      </button>
                    `;
                  }).join('')}
                </div>

                <div class="obAddNewRow compact">
                  <input id="obCustomSubItemInput_${grpIdx}" class="obInput" type="text"
                    placeholder="${isPoly ? `${esc(grpName)}-এর অধীনে নতুন টেকনোলজি যোগ করুন...` : `${esc(grpName)}-এর অধীনে নতুন শাখা যোগ করুন...`}"
                    onkeydown="if(event.key==='Enter'){event.preventDefault();addCustomGroupSubgroupItem('${kind}', ${grpIdx});}">
                  <button type="button" class="obAddNewBtn sm" onclick="addCustomGroupSubgroupItem('${kind}', ${grpIdx})">+ নতুন যোগ</button>
                </div>

                ${selectedItems.length ? `
                  <div class="obDeptConfigStack">
                    ${selectedItems.map(item => {
                      const key = makeDeptKey(grpName, item);
                      const safeKey = esc(key).replace(/'/g, "\\'");
                      const meta = configs[key];
                      const isSem = (meta.system || keys.defaultSystem) === 'Semester-wise';
                      const safeItem = esc(item).replace(/'/g, "\\'");
                      return `
                        <div class="obDeptConfigCard compact">
                          <div class="obDeptConfigHead">
                            <div>
                              <span class="obDeptTag">${esc(grpName)}</span>
                              <h4>${esc(item)}</h4>
                            </div>
                            <button type="button" class="obRowRemoveBtn sm" onclick="toggleGroupSubgroupItem('${kind}', '${safeGrp}', '${safeItem}')" title="সরান">×</button>
                          </div>
                          <div class="obDegreeSysRow">
                            ${isPoly ? `
                              <select class="obSelect obCompactSelect" onchange="updateGroupSubgroupMeta('${kind}', '${safeKey}', 'programLevel', this.value, false)">
                                ${['৪ বছর মেয়াদি ডিপ্লোমা-ইন-ইঞ্জিনিয়ারিং', 'এইচএসসি (ভোকেশনাল / বিএমটি)', 'স্বল্পমেয়াদি কারিগরি ট্রেড কোর্স'].map(lv =>
                                  `<option value="${esc(lv)}" ${meta.programLevel === lv ? 'selected' : ''}>${esc(lv)}</option>`
                                ).join('')}
                              </select>
                            ` : `<span class="obDegreeSysName">পদ্ধতি</span>`}
                            <div class="obSysToggleGroup">
                              <button type="button" class="obSysBtn ${isSem ? 'active' : ''}" onclick="updateGroupSubgroupMeta('${kind}', '${safeKey}', 'system', 'Semester-wise', true)">সেমিস্টার ভিত্তিক</button>
                              <button type="button" class="obSysBtn ${!isSem ? 'active' : ''}" onclick="updateGroupSubgroupMeta('${kind}', '${safeKey}', 'system', 'Year-wise', true)">বার্ষিক ভিত্তিক</button>
                            </div>
                            <div class="obSysCountWrap">
                              <input class="obInput obCountInput" type="number" min="1" max="20"
                                value="${esc(meta.count || '')}"
                                placeholder="${isSem ? 'যেমন: ৮ (ঐচ্ছিক)' : 'যেমন: ২ (ঐচ্ছিক)'}"
                                oninput="updateGroupSubgroupMeta('${kind}', '${safeKey}', 'count', this.value, false)">
                              <span class="obCountUnit">${isSem ? 'সেমিস্টার' : 'বছর'}</span>
                            </div>
                          </div>
                        </div>
                      `;
                    }).join('')}
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `}
    </div>
  `;
}

function renderCoachingAcademicStep() {
  const allGroups = getCoachingGroupList();
  const selectedGroups = Array.isArray(regDraft.coachingSelectedGroups) ? regDraft.coachingSelectedGroups : [];
  const progConfigs = regDraft.coachingProgramConfigs || {};
  const totalSelectedProgs = Object.keys(progConfigs).length;
  const allHighlights = [...new Set([...ONBOARDING_COACHING_HIGHLIGHTS, ...(regDraft.coachingCustomHighlights || [])])];
  const deliveryModes = [
    ['Offline', 'অফলাইন (ক্যাম্পাস)'],
    ['Online', 'অনলাইন (লাইভ)'],
    ['Hybrid', 'হাইব্রিড']
  ];

  return `
    <div class="obStepHeader">
      <div class="obStepEyebrow">ধাপ ১ · একাডেমিক ও সুবিধা · কোচিং</div>
      <h1 class="obStepHeading">প্রোগ্রাম, ব্যাচ ও ক্যাম্পাস সুবিধা</h1>
      <p class="obStepSubtitle">আপনার কোচিং সেন্টারে কোন কোন ক্যাটাগরির ব্যাচ চালানো হয়, ক্লাস মাধ্যম এবং বিশেষ সেবাসমূহ ও ক্যাম্পাস সুবিধা নির্ধারণ করুন।</p>
    </div>

    <div class="obCard">
      <div class="obCardSectionHead">
        <span class="obCardSectionTitle"><span class="obCardSectionIcon">${regIcon('target', 16)}</span> ১. কোচিং ক্যাটাগরি নির্বাচন করুন (মূল গ্রুপ)</span>
        <span class="obCardSectionHint">${toBnDigits(selectedGroups.length)}টি নির্বাচিত</span>
      </div>

      <div class="obMultiGrid">
        ${allGroups.map(grp => {
          const isOn = selectedGroups.includes(grp);
          const safeGrp = esc(grp).replace(/'/g, "\\'");
          return `
            <button type="button" class="obCheckCard ${isOn ? 'selected' : ''}" onclick="toggleCoachingGroup('${safeGrp}')">
              <span class="obCheckBox">${isOn ? '✓' : ''}</span>
              <span class="obCheckLabel">${esc(grp)}</span>
            </button>
          `;
        }).join('')}
      </div>

      <div class="obAddNewRow">
        <input id="obCustomCoachingGroupInput" class="obInput" type="text"
          placeholder="তালিকায় নেই? নতুন কোচিং ক্যাটাগরি যোগ করুন (যেমন: ক্যাডেট কলেজ ভর্তি, অলিম্পিয়াড)..."
          onkeydown="if(event.key==='Enter'){event.preventDefault();addCustomCoachingGroup();}">
        <button type="button" class="obAddNewBtn" onclick="addCustomCoachingGroup()">+ নতুন ক্যাটাগরি যোগ</button>
      </div>
    </div>

    <div class="obCard">
      <div class="obCardSectionHead">
        <span class="obCardSectionTitle"><span class="obCardSectionIcon">${regIcon('book-open', 16)}</span> ২. ব্যাচ / প্রোগ্রাম ও ক্লাস মাধ্যম কনফিগারেশন</span>
        <span class="obCardSectionHint">${toBnDigits(totalSelectedProgs)}টি প্রোগ্রাম নির্বাচিত</span>
      </div>

      ${!selectedGroups.length ? `
        <div class="obEmptyNotice">
          <b>উপরে কমপক্ষে একটি কোচিং ক্যাটাগরি নির্বাচন করুন</b>
          <p>যেকোনো ক্যাটাগরি নির্বাচন করলে তার অধীনস্থ ব্যাচ ও প্রোগ্রামগুলো এখানে লোড হবে এবং প্রতিটি ব্যাচের জন্য অফলাইন/অনলাইন/হাইব্রিড মাধ্যম সেট করতে পারবেন।</p>
        </div>
      ` : `
        <div class="obFacultyPanels">
          ${selectedGroups.map((grpName, grpIdx) => {
            const availProgs = getCoachingProgramsForGroup(grpName);
            const selectedInGrp = availProgs.filter(p => Boolean(progConfigs[makeDeptKey(grpName, p)]));
            const safeGrp = esc(grpName).replace(/'/g, "\\'");
            return `
              <div class="obFacultyPanel">
                <div class="obFacultyPanelHead">
                  <div>
                    <strong>${esc(grpName)}</strong>
                    <small>${toBnDigits(availProgs.length)}টির মধ্যে ${toBnDigits(selectedInGrp.length)}টি প্রোগ্রাম নির্বাচিত</small>
                  </div>
                  <button type="button" class="obTextDangerBtn" onclick="toggleCoachingGroup('${safeGrp}')">ক্যাটাগরি সরান</button>
                </div>

                <div class="obDeptChipGrid">
                  ${availProgs.map(prog => {
                    const isOn = Boolean(progConfigs[makeDeptKey(grpName, prog)]);
                    const safeProg = esc(prog).replace(/'/g, "\\'");
                    return `
                      <button type="button" class="obPopChip ${isOn ? 'active' : ''}" onclick="toggleCoachingProgram('${safeGrp}', '${safeProg}')">
                        <span>${isOn ? '✓' : '+'}</span>
                        <span>${esc(prog)}</span>
                      </button>
                    `;
                  }).join('')}
                </div>

                <div class="obAddNewRow compact">
                  <input id="obCustomCoachingProgInput_${grpIdx}" class="obInput" type="text"
                    placeholder="${esc(grpName)}-এর অধীনে নতুন ব্যাচ / প্রোগ্রাম যোগ করুন..."
                    onkeydown="if(event.key==='Enter'){event.preventDefault();addCustomCoachingProgram(${grpIdx});}">
                  <button type="button" class="obAddNewBtn sm" onclick="addCustomCoachingProgram(${grpIdx})">+ নতুন ব্যাচ যোগ</button>
                </div>

                ${selectedInGrp.length ? `
                  <div class="obDeptConfigStack">
                    ${selectedInGrp.map(prog => {
                      const pKey = makeDeptKey(grpName, prog);
                      const safeKey = esc(pKey).replace(/'/g, "\\'");
                      const safeProg = esc(prog).replace(/'/g, "\\'");
                      const meta = progConfigs[pKey];
                      const activeModes = Array.isArray(meta.modes) ? meta.modes : ['Offline'];
                      return `
                        <div class="obDeptConfigCard">
                          <div class="obDeptConfigHead">
                            <div>
                              <span class="obDeptTag">${esc(grpName)}</span>
                              <h4>${esc(prog)}</h4>
                            </div>
                            <button type="button" class="obRowRemoveBtn sm" onclick="toggleCoachingProgram('${safeGrp}', '${safeProg}')" title="সরান">×</button>
                          </div>

                          <div class="obDegreeCheckRow">
                            <span class="obDegreeRowLabel">ক্লাস মাধ্যম:</span>
                            ${deliveryModes.map(([mKey, mLbl]) => {
                              const checked = activeModes.includes(mKey);
                              return `
                                <label class="obDegreeCheckPill ${checked ? 'active' : ''}">
                                  <input type="checkbox" ${checked ? 'checked' : ''} onchange="toggleCoachingProgramMode('${safeKey}', '${mKey}')">
                                  <span>${esc(mLbl)}</span>
                                </label>
                              `;
                            }).join('')}
                          </div>

                          <div class="obCoachingDurationRow">
                            <span class="obDegreeSysName">ব্যাচ মেয়াদ</span>
                            <input class="obInput" type="text"
                              value="${esc(meta.duration || '')}"
                              placeholder="যেমন: ৬ মাস / ১৬ সপ্তাহ / সম্পূর্ণ সেশন (ঐচ্ছিক)"
                              oninput="updateCoachingProgramDuration('${safeKey}', this.value)">
                          </div>
                        </div>
                      `;
                    }).join('')}
                  </div>
                ` : `<p class="obSubPrompt">ক্লাস মাধ্যম ও ব্যাচের মেয়াদ নির্ধারণ করতে উপরে এক বা একাধিক প্রোগ্রাম নির্বাচন করুন।</p>`}
              </div>
            `;
          }).join('')}
        </div>
      `}
    </div>

    <div class="obCard">
      <div class="obCardSectionHead">
        <span class="obCardSectionTitle"><span class="obCardSectionIcon">${regIcon('sparkles', 16)}</span> ৩. কোচিং বিশেষ সেবাসমূহ</span>
        <span class="obCardSectionHint">${toBnDigits((regDraft.coachingHighlights || []).length)}টি নির্বাচিত</span>
      </div>
      <div class="obPopularRow">
        ${allHighlights.map(hl => {
          const on = (regDraft.coachingHighlights || []).includes(hl);
          const safe = esc(hl).replace(/'/g, "\\'");
          return `<button type="button" class="obPopChip ${on ? 'active' : ''}" onclick="toggleCoachingHighlight('${safe}')"><span>${on ? '✓' : '+'}</span><span>${esc(hl)}</span></button>`;
        }).join('')}
      </div>
      <div class="obAddNewRow compact">
        <input id="obCustomCoachingHighlightInput" class="obInput" type="text" placeholder="অন্য কোনো বিশেষ কোচিং সেবা যোগ করুন (যেমন: হোস্টেল কেয়ার, সাপ্তাহিক প্যারেন্ট মিটিং)..."
          onkeydown="if(event.key==='Enter'){event.preventDefault();addCustomCoachingHighlight();}">
        <button type="button" class="obAddNewBtn sm" onclick="addCustomCoachingHighlight()">+ নতুন যোগ</button>
      </div>
    </div>
  `;
}

function renderInstCampusFacilitiesCard() {
  const instType = normalizeOnboardingBlockType(regDraft.instType);
  const allFacilities = getAvailableFacilitiesForType(instType);
  const selected = Array.isArray(regDraft.instFacilities) ? regDraft.instFacilities : [];

  return `
    <div class="obCard">
      <div class="obCardSectionHead">
        <span class="obCardSectionTitle"><span class="obCardSectionIcon">${regIcon('building', 16)}</span> ক্যাম্পাসের সুযোগ-সুবিধাসমূহ</span>
        <div style="display:flex;align-items:center;gap:10px">
          <span class="obCardSectionHint">${toBnDigits(selected.length)}টি নির্বাচিত</span>
          ${selected.length ? `<button type="button" class="obSelChangeBtn" onclick="clearInstFacilities()">সব মুছুন</button>` : ''}
        </div>
      </div>
      <p class="obCardDesc">আপনার ক্যাম্পাসে বর্তমানে যেসব সুযোগ-সুবিধা চালু আছে তা নির্বাচন করুন। তালিকায় না থাকলে নিচে নতুন সুবিধা যোগ করুন।</p>

      <div class="obMultiGrid">
        ${allFacilities.map(fac => {
          const isOn = selected.includes(fac);
          const safe = esc(fac).replace(/'/g, "\\'");
          return `
            <button type="button" class="obCheckCard ${isOn ? 'selected' : ''}" onclick="toggleInstFacility('${safe}')">
              <span class="obCheckBox">${isOn ? '✓' : ''}</span>
              <span class="obCheckLabel">${esc(fac)}</span>
            </button>
          `;
        }).join('')}
      </div>

      <div class="obAddNewRow">
        <input id="obCustomFacilityInput" class="obInput" type="text"
          placeholder="নতুন ক্যাম্পাস সুবিধা যোগ করুন (যেমন: রোবোটিক্স ল্যাব, সুইমিং পুল, সোলার ক্যাম্পাস)..."
          onkeydown="if(event.key==='Enter'){event.preventDefault();addCustomInstFacility();}">
        <button type="button" class="obAddNewBtn" onclick="addCustomInstFacility()">+ নতুন সুবিধা যোগ</button>
      </div>
    </div>
  `;
}

function renderInstStep2Academics() {
  const instType = normalizeOnboardingBlockType(regDraft.instType);
  let academicSection = '';
  if (instType === 'University') academicSection = renderUniversityAcademicStep();
  else if (instType === 'Coaching') academicSection = renderCoachingAcademicStep();
  else if (instType === 'School' || instType === 'Kindergarten' || instType === 'Madrasah') academicSection = renderSchoolKindergartenAcademicStep();
  else academicSection = renderGroupSubgroupAcademicStep();

  return `
    ${academicSection}
    ${renderInstCampusFacilitiesCard()}
    <div class="obActionBar">
      <button type="button" class="obBtnBack" onclick="setInstitutionTab(1)">← মৌলিক তথ্য</button>
      <span class="obAutoSaveText">খসড়া স্বয়ংক্রিয়ভাবে সংরক্ষিত</span>
      <div class="obActionRight">
        <button type="button" class="obBtnNext" onclick="setInstitutionTab(3)">পরবর্তী: যোগাযোগ (কন্টাক্ট) →</button>
      </div>
    </div>
  `;
}

// ==================== CAMPUS FACILITIES STANDALONE WRAPPER (COMPAT) ====================

function renderInstStep3Facilities() {
  return renderInstStep2Academics();
}

// ==================== STEP 4: INSTITUTION CONTACT (PHONE, EMAIL, WEBSITE & ADDRESS) ====================

function renderInstStep4Contact() {
  const instType = normalizeOnboardingBlockType(regDraft.instType);
  const cfg = getOnboardingConfig(instType);
  const instTypeBn = cfg.labelBn || bnType(instType);
  const rawContactPhone = String(regDraft.instContactPhone || '').replace(/^\+?880/, '').replace(/^0/, '');
  const rawAltPhone = String(regDraft.instContactAltPhone || '').replace(/^\+?880/, '').replace(/^0/, '');

  return `
    <div class="obStepHeader">
      <div class="obStepEyebrow">ধাপ ১ · যোগাযোগ ও ঠিকানা</div>
      <h1 class="obStepHeading">প্রতিষ্ঠানের যোগাযোগ (কন্টাক্ট)</h1>
      <p class="obStepSubtitle">শিক্ষার্থী, অভিভাবক ও ভিজিটররা যাতে সহজেই যোগাযোগ করতে পারেন সেজন্য আপনার ${esc(instTypeBn)}-এর অফিশিয়াল ফোন নম্বর, ইমেইল ও ঠিকানা যুক্ত করুন।</p>
    </div>

    <div class="obCard">
      <div class="obCardSectionHead">
        <span class="obCardSectionTitle"><span class="obCardSectionIcon">${regIcon('phone', 16)}</span> অফিশিয়াল ফোন ও ইমেইল</span>
        <span class="obCardSectionHint"><span class="obReq">*</span> আবশ্যক যোগাযোগ</span>
      </div>

      <div class="obFormGrid2">
        <div class="obField">
          <label for="obInstContactPhone">অফিশিয়াল ফোন নম্বর <span class="obReq">*</span></label>
          <div class="obPhoneWrap">
            <span class="obPhonePrefix">${regIcon('bd-flag', 18)}<span>+880</span></span>
            <input id="obInstContactPhone" type="tel" required
              value="${esc(rawContactPhone)}"
              placeholder="1711223344"
              oninput="syncOnboardingPhoneField('instContactPhone', this.value)">
          </div>
          <span class="obFieldHint">ভর্তি ও সাধারণ অনুসন্ধানের প্রধান নম্বর</span>
        </div>

        <div class="obField">
          <label for="obInstContactEmail">অফিশিয়াল ইমেইল ঠিকানা <span class="obReq">*</span></label>
          <input id="obInstContactEmail" class="obInput" type="email" required
            value="${esc(regDraft.instContactEmail || '')}"
            placeholder="info@institution.edu.bd"
            oninput="syncInstBasicField('instContactEmail', this.value)">
          <span class="obFieldHint">প্রতিষ্ঠানের অফিশিয়াল বা ভর্তি অফিসের ইমেইল</span>
        </div>
      </div>

      <div class="obFormGrid2">
        <div class="obField">
          <label for="obInstAltPhone">বিকল্প ফোন / হেল্পলাইন <span class="obOpt">ঐচ্ছিক</span></label>
          <div class="obPhoneWrap">
            <span class="obPhonePrefix">${regIcon('bd-flag', 18)}<span>+880</span></span>
            <input id="obInstAltPhone" type="tel"
              value="${esc(rawAltPhone)}"
              placeholder="1811223344"
              oninput="syncOnboardingPhoneField('instContactAltPhone', this.value)">
          </div>
        </div>

        <div class="obField">
          <label for="obInstWebsite">অফিশিয়াল ওয়েবসাইট <span class="obOpt">ঐচ্ছিক</span></label>
          <input id="obInstWebsite" class="obInput" type="url"
            value="${esc(regDraft.instWebsite || '')}"
            placeholder="https://www.institution.edu.bd"
            oninput="syncInstBasicField('instWebsite', this.value)">
        </div>
      </div>
    </div>

    <div class="obCard">
      <div class="obCardSectionHead">
        <span class="obCardSectionTitle"><span class="obCardSectionIcon">${regIcon('map-pin', 16)}</span> ক্যাম্পাসের অবস্থান ও ঠিকানা</span>
      </div>

      <div class="obFormGrid2">
        <div class="obField">
          <label>বিভাগ</label>
          <select class="obSelect" onchange="syncInstBasicField('division', this.value)">
            ${OB_DIVISIONS_BN.map(([val, lbl]) => `<option value="${val}" ${regDraft.division === val ? 'selected' : ''}>${lbl}</option>`).join('')}
          </select>
        </div>
        <div class="obField">
          <label>জেলা / শহর</label>
          <input class="obInput" type="text" value="${esc(regDraft.district || '')}" placeholder="যেমন: ঢাকা, চট্টগ্রাম, কুমিল্লা"
            oninput="syncInstBasicField('district', this.value)">
        </div>
      </div>

      <div class="obField" style="margin-bottom:0">
        <label>ক্যাম্পাসের পূর্ণ ঠিকানা</label>
        <input class="obInput" type="text" value="${esc(regDraft.address || '')}" placeholder="বাড়ি / প্লট, রোড, এলাকা, পোস্ট কোড"
          oninput="syncInstBasicField('address', this.value)">
      </div>
    </div>

    <div class="obActionBar">
      <button type="button" class="obBtnBack" onclick="setInstitutionTab(2)">← একাডেমিক ও সুবিধা</button>
      <span class="obAutoSaveText">খসড়া স্বয়ংক্রিয়ভাবে সংরক্ষিত</span>
      <div class="obActionRight">
        <button type="button" class="obBtnNext" onclick="setInstitutionTab(4)">পরবর্তী: সনদপত্র ও যাচাইকরণ →</button>
      </div>
    </div>
  `;
}

// ==================== STEP 5: CERTIFICATIONS & VERIFICATION ====================

function renderInstStep4Certifications() {
  const certs = Array.isArray(regDraft.instCertifications) && regDraft.instCertifications.length
    ? regDraft.instCertifications
    : [createDefaultCertRow(regDraft.instType, 1)];

  return `
    <div class="obStepHeader">
      <div class="obStepEyebrow">ধাপ ২ · সনদপত্র ও নথিপত্র যাচাইকরণ</div>
      <h1 class="obStepHeading">সনদপত্র ও যাচাইকরণ</h1>
      <p class="obStepSubtitle">প্রতিষ্ঠানের সরকারি নিবন্ধন, সনদ বা লাইসেন্স আপলোড করুন। যাচাইয়ের জন্য একাধিক সনদপত্র সংযুক্ত করা যাবে।</p>
    </div>

    <div class="obVerifyBanner">
      <span class="obVerifyBannerIcon">${regIcon('shield-check', 20)}</span>
      <div>
        <strong>ডিফল্ট যাচাইকরণ অবস্থা: অযাচাইকৃত (অ্যাডমিন পর্যালোচনার অপেক্ষায়)</strong>
        <p>${isEn() ? 'Every newly registered institution starts as <b>Unverified</b>. Once Education.bd admins review the uploaded certificates, the <b>Verified / Approved</b> badge is activated.' : 'প্রতিটি নতুন নিবন্ধিত প্রতিষ্ঠান শুরুতে <b>অযাচাইকৃত</b> হিসেবে সংরক্ষিত হয়। আপলোডকৃত সনদপত্রগুলো Education.bd অ্যাডমিন যাচাই করার পরই <b>যাচাইকৃত / অনুমোদিত</b> ব্যাজ চালু হয়।'}</p>
      </div>
    </div>

    <div class="obCertStack">
      ${certs.map((cert, idx) => {
        const isCustom = cert.type === 'Custom';
        const hasFile = Boolean(cert.fileName);
        return `
          <div class="obCard obCertCard">
            <div class="obCardSectionHead" style="margin-bottom:14px">
              <span class="obCardSectionTitle">
                <span class="obCardSectionIcon">${regIcon('file-text', 16)}</span>
                সনদপত্র #${toBnDigits(idx + 1)}
              </span>
              ${certs.length > 1
                ? `<button type="button" class="obTextDangerBtn" onclick="removeInstCertificationRow(${idx})">মুছে ফেলুন</button>`
                : `<span class="obCardSectionHint">প্রাথমিক সনদপত্র</span>`}
            </div>

            <div class="obFormGrid2">
              <div class="obField">
                <label>সনদপত্রের ধরন / নাম</label>
                <select class="obSelect" onchange="updateInstCertField(${idx}, 'type', this.value, true)">
                  ${ONBOARDING_CERT_TYPES.map(t => `<option value="${esc(t)}" ${cert.type === t ? 'selected' : ''}>${esc(t === 'Custom' ? 'অন্যান্য সনদপত্র (নিজে নাম লিখুন)' : t)}</option>`).join('')}
                </select>
              </div>
              <div class="obField">
                <label>সনদপত্র নম্বর</label>
                <input class="obInput" type="text"
                  value="${esc(cert.number || '')}"
                  placeholder="যেমন: UGC-2024-00412 / TL-882190"
                  oninput="updateInstCertField(${idx}, 'number', this.value, false)">
              </div>
            </div>

            ${isCustom ? `
              <div class="obField">
                <label>সনদপত্রের নাম লিখুন <span class="obReq">*</span></label>
                <input class="obInput" type="text"
                  value="${esc(cert.customName || '')}"
                  placeholder="সনদপত্রের সঠিক নাম লিখুন"
                  oninput="updateInstCertField(${idx}, 'customName', this.value, false)">
              </div>
            ` : ''}

            <div class="obField" style="margin-bottom:0">
              <label>ফাইল আপলোড (PDF / ছবি)</label>
              <label class="regCertUploadBox ${hasFile ? 'hasFile' : ''} ${cert.error ? 'hasError' : ''}">
                <input type="file" accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp" onchange="handleInstCertFileUpload(${idx}, this)">
                <span class="regCertIcon">${hasFile ? regIcon('check', 15) : regIcon('paperclip', 15)}</span>
                <span class="regCertUploadContent">
                  ${hasFile
                    ? `<span class="regCertFileName">${esc(cert.fileName)}</span><span class="regCertFileMeta">${esc(cert.fileSize || 'সংযুক্ত')} · অ্যাডমিন যাচাইয়ের জন্য প্রস্তুত</span>`
                    : `<span class="regCertPlaceholder">সনদপত্রের ফাইল আপলোড করতে ক্লিক করুন</span><span class="regCertFileMeta">PDF, JPG, PNG বা WebP (সর্বোচ্চ ৫ মেগাবাইট)</span>`}
                </span>
                ${hasFile
                  ? `<button type="button" class="regCertClearBtn" onclick="event.preventDefault();event.stopPropagation();clearInstCertFile(${idx})" aria-label="ফাইল মুছুন" title="ফাইল মুছুন">×</button>`
                  : `<span class="regCertBrowseTag">ব্রাউজ</span>`}
              </label>
              ${cert.error ? `<div class="regCertErrorText">${esc(cert.error)}</div>` : ''}
            </div>
          </div>
        `;
      }).join('')}
    </div>

    <div style="margin-top:14px">
      <button type="button" class="obAddCertBlockBtn" onclick="addInstCertificationRow()">+ আরও একটি সনদপত্র যোগ করুন</button>
    </div>

    <div class="obActionBar">
      <button type="button" class="obBtnBack" onclick="setInstitutionTab(3)">← যোগাযোগ (কন্টাক্ট)</button>
      <span class="obAutoSaveText">খসড়া স্বয়ংক্রিয়ভাবে সংরক্ষিত</span>
      <div class="obActionRight">
        <button type="button" class="obBtnNext" onclick="setInstitutionTab(5)">পরবর্তী: মালিকের তথ্য ও জমা →</button>
      </div>
    </div>
  `;
}

// ==================== STEP 5: OWNER INFORMATION & FINAL SUBMISSION ====================

function renderInstStep5OwnerAndSubmit() {
  const instType = normalizeOnboardingBlockType(regDraft.instType);
  const cfg = getOnboardingConfig(instType);
  const instTypeBn = cfg.labelBn || bnType(instType);
  const rawPhoneDigits = String(regDraft.ownerPhone || '').replace(/^\+?880/, '').replace(/^0/, '');
  const hasNidDoc = Boolean(regDraft.ownerNidDocName);
  const founders = (regDraft.instFounders || []).map(f => f.trim()).filter(Boolean);
  const filledCerts = (regDraft.instCertifications || []).filter(c => (c.number || '').trim() || c.fileName);

  let academicSummaryText = 'এখনো যুক্ত করা হয়নি';
  if (instType === 'University') {
    const fCnt = (regDraft.uniSelectedFaculties || []).length;
    const dCnt = Object.keys(regDraft.uniDepartmentConfigs || {}).length;
    if (fCnt || dCnt) academicSummaryText = `${toBnDigits(fCnt)}টি অনুষদ গ্রুপ, ${toBnDigits(dCnt)}টি বিভাগ`;
  } else if (instType === 'School' || instType === 'Kindergarten' || instType === 'Madrasah') {
    academicSummaryText = `${regDraft.classRangeFrom} থেকে ${regDraft.classRangeTo} · সেশন ${regDraft.schoolSessionStartMonth} ${toBnDigits(regDraft.schoolSessionYear)}`;
  } else if (instType === 'Coaching') {
    const gCnt = (regDraft.coachingSelectedGroups || []).length;
    const pCnt = Object.keys(regDraft.coachingProgramConfigs || {}).length;
    if (gCnt || pCnt) academicSummaryText = `${toBnDigits(gCnt)}টি ক্যাটাগরি, ${toBnDigits(pCnt)}টি ব্যাচ/প্রোগ্রাম`;
  } else if (instType === 'College') {
    const gCnt = (regDraft.collegeSelectedGroups || []).length;
    const tCnt = Object.keys(regDraft.collegeSubgroupConfigs || {}).length;
    if (gCnt || tCnt) academicSummaryText = `${toBnDigits(gCnt)}টি গ্রুপ, ${toBnDigits(tCnt)}টি শাখা`;
  } else if (instType === 'Training Center') {
    const gCnt = (regDraft.trainingSelectedGroups || []).length;
    const tCnt = Object.keys(regDraft.trainingCourseConfigs || {}).length;
    if (gCnt || tCnt) academicSummaryText = `${toBnDigits(gCnt)}টি ট্র্যাক, ${toBnDigits(tCnt)}টি কোর্স`;
  } else {
    const gCnt = (regDraft.polySelectedGroups || []).length;
    const tCnt = Object.keys(regDraft.polyTechConfigs || {}).length;
    if (gCnt || tCnt) academicSummaryText = `${toBnDigits(gCnt)}টি গ্রুপ, ${toBnDigits(tCnt)}টি টেকনোলজি`;
  }

  return `
    <div class="obStepHeader">
      <div class="obStepEyebrow">ধাপ ৩ · মালিকের পরিচয় ও চূড়ান্ত জমা</div>
      <h1 class="obStepHeading">মালিকের তথ্য ও চূড়ান্ত জমা</h1>
      <p class="obStepSubtitle">প্রতিষ্ঠানের মালিক বা অনুমোদিত প্রতিনিধির জাতীয় পরিচয়পত্র (NID) তথ্য দিয়ে অ্যাডমিন অনুমোদনের জন্য জমা দিন।</p>
    </div>

    <form onsubmit="completePersonalAccountRegistration(event)">
      <div class="obCard">
        <div class="obCardSectionHead">
          <span class="obCardSectionTitle"><span class="obCardSectionIcon">${regIcon('id-card', 16)}</span> মালিক / অনুমোদিত প্রতিনিধির তথ্য</span>
          <span class="obCardSectionHint"><span class="obReq">*</span> আবশ্যক</span>
        </div>

        <div class="obFormGrid2">
          <div class="obField">
            <label for="obOwnerNameInput">পূর্ণ নাম <span class="obReq">*</span></label>
            <input id="obOwnerNameInput" class="obInput" type="text" required
              value="${esc(regDraft.ownerFullName || '')}"
              placeholder="এনআইডি অনুযায়ী পূর্ণ নাম লিখুন"
              oninput="syncOwnerField('ownerFullName', this.value)">
          </div>
          <div class="obField">
            <label for="obOwnerRoleInput">পদবি / ভূমিকা</label>
            <input id="obOwnerRoleInput" class="obInput" type="text"
              value="${esc(regDraft.ownerDesignation || 'প্রতিষ্ঠাতা / চেয়ারম্যান')}"
              placeholder="যেমন: প্রতিষ্ঠাতা, চেয়ারম্যান, ট্রাস্টি, অধ্যক্ষ"
              oninput="syncOwnerField('ownerDesignation', this.value)">
          </div>
        </div>

        <div class="obFormGrid2">
          <div class="obField">
            <label for="obOwnerPhoneInput">যোগাযোগের মোবাইল নম্বর <span class="obReq">*</span></label>
            <div class="obPhoneWrap">
              <span class="obPhonePrefix">${regIcon('bd-flag', 18)}<span>+880</span></span>
              <input id="obOwnerPhoneInput" type="tel" required
                value="${esc(rawPhoneDigits)}"
                placeholder="1711223344"
                oninput="syncOnboardingPhoneField('ownerPhone', this.value)">
            </div>
          </div>
          <div class="obField">
            <label for="obOwnerEmailInput">ইমেইল ঠিকানা <span class="obReq">*</span></label>
            <input id="obOwnerEmailInput" class="obInput" type="email" required
              value="${esc(regDraft.ownerEmail || '')}"
              placeholder="owner@institution.edu.bd"
              oninput="syncOwnerField('ownerEmail', this.value)">
          </div>
        </div>

        <div class="obFormGrid2">
          <div class="obField">
            <label for="obOwnerNidInput">জাতীয় পরিচয়পত্র (NID) নম্বর <span class="obReq">*</span></label>
            <input id="obOwnerNidInput" class="obInput" type="text" required
              value="${esc(regDraft.ownerNidNumber || '')}"
              placeholder="১০, ১৩ বা ১৭ সংখ্যার এনআইডি নম্বর"
              oninput="syncOwnerField('ownerNidNumber', this.value)">
          </div>
          <div class="obField">
            <label>এনআইডি ডকুমেন্ট আপলোড (PDF / ছবি)</label>
            <label class="regCertUploadBox compact ${hasNidDoc ? 'hasFile' : ''} ${regDraft.ownerNidDocError ? 'hasError' : ''}">
              <input type="file" accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp" onchange="handleOwnerNidUpload(this)">
              <span class="regCertIcon">${hasNidDoc ? regIcon('check', 15) : regIcon('id-card', 15)}</span>
              <span class="regCertUploadContent">
                ${hasNidDoc
                  ? `<span class="regCertFileName">${esc(regDraft.ownerNidDocName)}</span><span class="regCertFileMeta">${esc(regDraft.ownerNidDocSize || 'সংযুক্ত')}</span>`
                  : `<span class="regCertPlaceholder">এনআইডি কপি / ছবি আপলোড করুন</span><span class="regCertFileMeta">PDF, JPG, PNG (সর্বোচ্চ ৫ মেগাবাইট)</span>`}
              </span>
              ${hasNidDoc
                ? `<button type="button" class="regCertClearBtn" onclick="event.preventDefault();event.stopPropagation();clearOwnerNidUpload()" aria-label="এনআইডি ফাইল মুছুন">×</button>`
                : `<span class="regCertBrowseTag">ব্রাউজ</span>`}
            </label>
            ${regDraft.ownerNidDocError ? `<div class="regCertErrorText">${esc(regDraft.ownerNidDocError)}</div>` : ''}
          </div>
        </div>
      </div>

      <!-- Compact Pre-Submission Summary -->
      <div class="obCard">
        <div class="obCardSectionHead">
          <span class="obCardSectionTitle"><span class="obCardSectionIcon">${regIcon('clipboard-check', 16)}</span> জমার আগে সারসংক্ষেপ</span>
          <span class="obUnverifiedMiniPill">${regIcon('clock', 12)}<span>অপেক্ষমাণ / অযাচাইকৃত হিসেবে সংরক্ষিত হবে</span></span>
        </div>

        <div class="obReviewGrid">
          <div class="obReviewBlock">
            <div class="obReviewBlockHead">
              <strong>১. মৌলিক তথ্য</strong>
              <button type="button" class="obSelChangeBtn" onclick="setInstitutionTab(1)">পরিবর্তন</button>
            </div>
            <div class="obReviewRow"><span>প্রতিষ্ঠানের নাম</span><b>${esc(regDraft.createInstName || 'পূরণ আবশ্যক')}</b></div>
            <div class="obReviewRow"><span>ক্যাটাগরি ও ধরন</span><b>${esc(instTypeBn)} · ${esc(regDraft.instGovernanceType)}</b></div>
            <div class="obReviewRow"><span>প্রতিষ্ঠাকাল</span><b>${esc(regDraft.instEstYear ? toBnDigits(regDraft.instEstYear) : '—')}</b></div>
            <div class="obReviewRow"><span>প্রতিষ্ঠাতাগণ</span><b>${founders.length ? esc(founders.join(', ')) : '—'}</b></div>
          </div>

          <div class="obReviewBlock">
            <div class="obReviewBlockHead">
              <strong>২–৪. একাডেমিক, সুবিধা ও সনদপত্র</strong>
              <button type="button" class="obSelChangeBtn" onclick="setInstitutionTab(2)">পরিবর্তন</button>
            </div>
            <div class="obReviewRow"><span>${esc(cfg.step2TabTitle)}</span><b>${esc(academicSummaryText)}</b></div>
            <div class="obReviewRow"><span>ক্যাম্পাস সুবিধা</span><b>${toBnDigits((regDraft.instFacilities || []).length)}টি নির্বাচিত</b></div>
            <div class="obReviewRow"><span>অফিশিয়াল যোগাযোগ</span><b>${esc((regDraft.instContactPhone ? toBnDigits(regDraft.instContactPhone) : '') || regDraft.instContactEmail || '—')}${regDraft.instContactPhone && regDraft.instContactEmail ? ` · ${esc(regDraft.instContactEmail)}` : ''}</b></div>
            <div class="obReviewRow"><span>সনদপত্র</span><b>${toBnDigits(filledCerts.length)}টি সংযুক্ত</b></div>
            <div class="obReviewRow"><span>প্রাথমিক অবস্থা</span><b style="color:#b45309">অপেক্ষমাণ / অযাচাইকৃত</b></div>
          </div>
        </div>

        <div class="obHintCallout" style="margin-top:14px">
          <span class="obHintIcon">${regIcon('info', 16)}</span>
          <span>${isEn() ? 'Admission schedules, detailed fee structures, and teacher-student operations can be managed from your <b>Admin Dashboard</b> after approval.' : 'ভর্তির সময়সূচি, বিস্তারিত ফি কাঠামো এবং শিক্ষক-শিক্ষার্থী ব্যবস্থাপনা অনুমোদনের পর আপনার <b>অ্যাডমিন ড্যাশবোর্ড</b> থেকে পরিচালনা করা যাবে।'}</span>
        </div>

        <label class="obDeclareLabel">
          <input type="checkbox" required ${regDraft.declarationAccepted ? 'checked' : ''} onchange="regDraft.declarationAccepted=this.checked;saveOnboardingDraft()">
          <span>${isEn() ? 'I confirm that all institutional details, certificates and owner NID information provided are accurate, and that the listing will remain <b>Pending / Unverified</b> until admin approval.' : 'আমি নিশ্চিত করছি যে প্রদত্ত সকল প্রাতিষ্ঠানিক তথ্য, সনদপত্র এবং মালিকের এনআইডি তথ্য সঠিক; এবং অ্যাডমিন অনুমোদনের পূর্ব পর্যন্ত তালিকাটি <b>অপেক্ষমাণ / অযাচাইকৃত</b> থাকবে।'}</span>
        </label>
      </div>

      <div class="obActionBar">
        <button type="button" class="obBtnBack" onclick="setInstitutionTab(4)">← সনদপত্র ও যাচাইকরণ</button>
        <span class="obAutoSaveText">যাচাইয়ের জন্য জমার প্রস্তুত</span>
        <div class="obActionRight">
          <button type="submit" class="obBtnNext">যাচাইয়ের জন্য জমা দিন ✓</button>
        </div>
      </div>
    </form>
  `;
}

function renderInstitutionOnboardingCenter() {
  const tab = regDraft.instActiveTab || 1;
  if (tab === 1) return renderInstStep1BasicInfo();
  if (tab === 2) return renderInstStep2Academics();
  if (tab === 3) return renderInstStep4Contact();
  if (tab === 4) return renderInstStep4Certifications();
  return renderInstStep5OwnerAndSubmit();
}

function renderOnboardingLeftSidebar() {
  const path = regDraft.onboardingPath;
  if (path === 'institution') return renderInstitutionTabSidebar();
  const accountName = getOnboardingAccountName();
  const pStep = regDraft.personalStep || 1;
  const isTeacher = path === 'teacher';
  return `
    <aside class="obTabSidebar" aria-label="অ্যাকাউন্ট নিবন্ধনের ধাপসমূহ">
      <div class="obTabInstBox">
        <div class="obTabInstBoxTop">
          <span class="obTabInstIcon">${isTeacher ? regIcon('teacher', 20) : regIcon('graduation-cap', 20)}</span>
          <div class="obTabInstMeta">
            <span class="obTabTypeTag">${esc(OB_PATH_LABELS[path] || 'অ্যাকাউন্ট')}</span>
            <strong>${esc(accountName)}</strong>
          </div>
        </div>
      </div>
      <nav class="obLeftTabNav">
        ${[[1, 'পরিচয়', 'ছবি, নাম ও মোবাইল'], [2, 'ঠিকানা', 'বিভাগ ও জেলা'], [3, isTeacher ? 'পেশাগত তথ্য' : 'শিক্ষা তথ্য', 'পদবি ও আগ্রহ']].map(([n, t, s]) => `
          <button type="button" class="obLeftTabBtn ${pStep === n ? 'active' : (pStep > n ? 'done' : '')}" onclick="goToPersonalStep(${n})">
            <span class="obLeftTabBadge ${pStep === n ? 'active' : (pStep > n ? 'done' : '')}">${pStep > n ? regIcon('check', 13) : toBnDigits(n)}</span>
            <span class="obLeftTabText"><strong>${esc(t)}</strong><small>${esc(s)}</small></span>
          </button>
        `).join('')}
      </nav>
    </aside>
  `;
}

const OB_VIDEO_GUIDES = {
  inst_1: {
    duration: '০:৪৫',
    stepLabel: 'মৌলিক তথ্য',
    title: 'প্রতিষ্ঠানের মৌলিক তথ্য (পোর্টফোলিও) পূরণ',
    caption: 'আপনার প্রতিষ্ঠানের সঠিক নাম, সংক্ষিপ্ত শিরোনাম, প্রতিষ্ঠাকাল, ধরন এবং প্রতিষ্ঠাতাদের নাম যোগ করুন।',
    tips: [
      'অফিশিয়াল সনদ অনুযায়ী প্রতিষ্ঠানের পূর্ণ নাম লিখুন — শিক্ষার্থী ও অভিভাবকরা এই নামেই খুঁজবেন।',
      'প্রতিষ্ঠানের ধরন (সরকারি / বেসরকারি / জাতীয় / উন্মুক্ত) সঠিকভাবে নির্বাচন করুন।',
      'একাধিক প্রতিষ্ঠাতা থাকলে "+ আরেকজন প্রতিষ্ঠাতা যোগ করুন" বাটন ব্যবহার করে সবাইকে যুক্ত করুন।'
    ]
  },
  inst_2: {
    duration: '১:১০',
    stepLabel: 'একাডেমিক ও সুবিধা',
    title: 'একাডেমিক কাঠামো ও ক্যাম্পাস সুযোগ-সুবিধা নির্ধারণ',
    caption: 'আপনার প্রতিষ্ঠানের অনুষদ, বিভাগ, শ্রেণি বা প্রোগ্রাম এবং ক্যাম্পাসের আধুনিক সুযোগ-সুবিধাসমূহ একসাথে যুক্ত করুন।',
    tips: [
      'তালিকায় আপনার অনুষদ, বিভাগ, টেকনোলজি বা সুবিধা না থাকলে "নতুন যোগ" বক্সে লিখে যুক্ত করতে পারবেন।',
      'বিশ্ববিদ্যালয়ের প্রতিটি বিভাগের জন্য স্নাতক, স্নাতকোত্তর ও পিএইচডি এবং সেমিস্টার/বার্ষিক পদ্ধতি কনফিগার করুন।',
      'নিচে এক ক্লিকেই লাইব্রেরি, ল্যাব, ওয়াই-ফাই, পরিবহন ও হোস্টেল সুবিধা নির্বাচন করুন।'
    ]
  },
  inst_3: {
    duration: '০:৪০',
    stepLabel: 'যোগাযোগ (কন্টাক্ট)',
    title: 'প্রতিষ্ঠানের অফিশিয়াল ফোন নম্বর, ইমেইল ও ঠিকানা',
    caption: 'শিক্ষার্থী ও অভিভাবকদের সহজ যোগাযোগের জন্য সচল ফোন নম্বর, অফিশিয়াল ইমেইল, ওয়েবসাইট ও ক্যাম্পাসের ঠিকানা দিন।',
    tips: [
      'প্রতিষ্ঠানের ভর্তি অফিস বা হেল্পলাইনের সচল ফোন নম্বর ও ইমেইল ঠিকানা যুক্ত করুন।',
      'ক্যাম্পাসের পূর্ণ ঠিকানা ও বিভাগ সঠিকভাবে দিলে ডিরেক্টরি সার্চে সহজেই খুঁজে পাওয়া যাবে।'
    ]
  },
  inst_4: {
    duration: '১:০০',
    stepLabel: 'সনদপত্র ও যাচাইকরণ',
    title: 'সরকারি অনুমোদন সনদপত্র ও নথি আপলোড',
    caption: 'ইউজিসি সনদ, ট্রেড লাইসেন্স, ফায়ার সার্ভিস সনদ বা সরকারি অনুমোদনের কপি আপলোড করে যাচাইকরণ নিশ্চিত করুন।',
    tips: [
      'প্রতিটি সনদের ধরন নির্বাচন করুন, সনদ নম্বর লিখুন এবং PDF বা স্পষ্ট ছবি (সর্বোচ্চ ৫ মেগাবাইট) আপলোড করুন।',
      'একাধিক সনদপত্র যুক্ত করতে "+ আরও একটি সনদপত্র যোগ করুন" বাটনে ক্লিক করুন।',
      'আপলোডকৃত সনদপত্রগুলো Education.bd অ্যাডমিন যাচাই করার পরই আপনার প্রতিষ্ঠান "যাচাইকৃত / অনুমোদিত" ব্যাজ পাবে।'
    ]
  },
  inst_5: {
    duration: '০:৫৫',
    stepLabel: 'মালিকের তথ্য ও জমা',
    title: 'মালিকের পরিচয় (NID) ও চূড়ান্ত জমা',
    caption: 'প্রতিষ্ঠানের মালিক বা অনুমোদিত প্রতিনিধির এনআইডি ও যোগাযোগের তথ্য দিয়ে যাচাইয়ের জন্য আবেদন জমা দিন।',
    tips: [
      'এনআইডি অনুযায়ী পূর্ণ নাম, সচল মোবাইল নম্বর, ইমেইল এবং ১০/১৩/১৭ সংখ্যার এনআইডি নম্বর দিন।',
      'জমার আগে সারসংক্ষেপ যাচাই করে নিন — যেকোনো ধাপে "পরিবর্তন" বাটনে ক্লিক করে সংশোধন করতে পারবেন।',
      'জমা দেওয়ার পর তালিকাটি "অপেক্ষমাণ / অযাচাইকৃত" হিসেবে সংরক্ষিত হবে; অ্যাডমিন অনুমোদনের পর ড্যাশবোর্ড থেকে ভর্তি ও ফি পরিচালনা করতে পারবেন।'
    ]
  },
  personal_1: {
    duration: '০:৪০',
    stepLabel: 'পরিচয় পূরণ',
    title: 'ব্যক্তিগত পরিচয় ও প্রোফাইল ছবি যুক্ত করুন',
    caption: 'বাংলা ও ইংরেজি নাম, মোবাইল নম্বর এবং ঐচ্ছিক প্রোফাইল ছবি যোগ করে আপনার সমন্বিত Education.bd প্রোফাইল তৈরি করুন।',
    tips: [
      'সচল বাংলাদেশি মোবাইল নম্বর দিন যাতে ভর্তি ও ফলাফলের আপডেট পেতে পারেন।',
      'পছন্দমতো কভার থিম বা নিজস্ব প্রোফাইল ছবি আপলোড করুন।'
    ]
  },
  personal_2: {
    duration: '০:৩৫',
    stepLabel: 'ঠিকানা',
    title: 'বিভাগ ও জেলার তথ্য নির্বাচন',
    caption: 'আপনার এলাকার কাছাকাছি যাচাইকৃত শিক্ষা প্রতিষ্ঠান ও কোর্স খুঁজে পেতে বিভাগ ও জেলা নির্বাচন করুন।',
    tips: [
      'বিভাগ ও জেলা সঠিকভাবে দিলে ডিরেক্টরিতে আপনার এলাকার প্রতিষ্ঠানগুলো আগে দেখাবে।'
    ]
  },
  personal_3: {
    duration: '০:৪৫',
    stepLabel: 'শিক্ষা ও পেশা',
    title: 'শিক্ষাগত বা শিক্ষকতার তথ্য সম্পন্ন করুন',
    caption: 'আপনার বর্তমান শ্রেণি/পদবি এবং আগ্রহের বিষয়গুলো নির্বাচন করে নিবন্ধন সম্পন্ন করুন।',
    tips: [
      'একাধিক আগ্রহের বিষয় বা পড়ানোর বিষয় নির্বাচন করা যাবে এবং পরে যেকোনো সময় পরিবর্তন করা যাবে।'
    ]
  }
};

const OB_GUIDE_THUMB_SVG = "data:image/svg+xml;utf8," + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="400" viewBox="0 0 320 400">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#dbeee5"/>
        <stop offset="55%" stop-color="#c3e3d5"/>
        <stop offset="100%" stop-color="#0b5d47"/>
      </linearGradient>
    </defs>
    <rect width="320" height="400" fill="url(#bg)"/>
    <circle cx="160" cy="130" r="54" fill="#0d4f3f" opacity="0.22"/>
    <circle cx="160" cy="126" r="44" fill="#f5d0b5"/>
    <path d="M116 118 C118 78, 202 78, 204 118 C196 96, 124 96, 116 118 Z" fill="#1e293b"/>
    <path d="M84 320 C90 226, 230 226, 236 320 Z" fill="#ffffff"/>
    <path d="M138 228 L160 278 L182 228 Z" fill="#087b5b"/>
    <rect x="64" y="290" width="192" height="90" rx="14" fill="#0a3b31" opacity="0.88"/>
  </svg>`
);

let __obGuidePlayTimer = null;
let __obGuidePlaying = false;
let __obGuideProgress = 18;

function getActiveOnboardingGuideInfo() {
  if (regDraft.onboardingPath === 'institution') {
    const tab = Math.max(1, Math.min(5, Number(regDraft.instActiveTab) || 1));
    const key = 'inst_' + tab;
    const base = OB_VIDEO_GUIDES[key] || OB_VIDEO_GUIDES.inst_1;
    return { key, ...base };
  }
  const pStep = regDraft.personalStep || 1;
  const key = 'personal_' + pStep;
  const base = OB_VIDEO_GUIDES[key] || OB_VIDEO_GUIDES.personal_1;
  return { key, ...base };
}

function toggleOnboardingGuidePlayback() {
  __obGuidePlaying = !__obGuidePlaying;
  const btn = $('obGuidePlayToggleBtn');
  const statusEl = $('obGuidePlayStatus');
  if (btn) btn.innerHTML = regIcon(__obGuidePlaying ? 'pause' : 'play', 20);
  if (statusEl) statusEl.textContent = __obGuidePlaying ? 'চলছে · বাংলা ভয়েস গাইড' : 'বিরতি দেওয়া হয়েছে';
  clearInterval(__obGuidePlayTimer);
  if (__obGuidePlaying) {
    __obGuidePlayTimer = setInterval(() => {
      __obGuideProgress = __obGuideProgress >= 100 ? 0 : __obGuideProgress + 4;
      const bar = $('obGuideProgressBarFill');
      if (bar) bar.style.width = __obGuideProgress + '%';
      if (__obGuideProgress >= 100) {
        __obGuidePlaying = false;
        clearInterval(__obGuidePlayTimer);
        if ($('obGuidePlayToggleBtn')) $('obGuidePlayToggleBtn').innerHTML = regIcon('play', 20);
        if ($('obGuidePlayStatus')) $('obGuidePlayStatus').textContent = 'ভিডিও গাইড সম্পন্ন ✓';
      }
    }, 320);
  }
}

function openOnboardingGuideVideoModal(guideKey) {
  clearInterval(__obGuidePlayTimer);
  __obGuidePlaying = true;
  __obGuideProgress = 22;
  const activeGuide = getActiveOnboardingGuideInfo();
  const key = guideKey && OB_VIDEO_GUIDES[guideKey] ? guideKey : activeGuide.key;
  const g = OB_VIDEO_GUIDES[key] || activeGuide;
  const instType = normalizeOnboardingBlockType(regDraft.instType);
  const cfg = getOnboardingConfig(instType);
  const stepTitle = key === 'inst_2' ? cfg.step2TabTitle : g.stepLabel;
  const isInst = key.startsWith('inst_');

  const stepSwitchKeys = isInst
    ? [
        ['inst_1', 'মৌলিক তথ্য'],
        ['inst_2', 'একাডেমিক ও সুবিধা'],
        ['inst_3', 'যোগাযোগ'],
        ['inst_4', '২. সনদপত্র'],
        ['inst_5', '৩. মালিক ও জমা']
      ]
    : [
        ['personal_1', '১. পরিচয়'],
        ['personal_2', '২. ঠিকানা'],
        ['personal_3', '৩. শিক্ষা ও পেশা']
      ];

  modal(`
    <div style="margin-bottom:10px">
      <span class="eyebrow">ধাপে ধাপে ভিডিও গাইড · EDUCATION.BD</span>
      <h2 class="obInlineRow" style="margin:4px 0 4px">${regIcon('video', 20, 'obAccentIcon')}<span>${esc(g.title)}</span></h2>
      <p class="muted" style="margin:0">${esc(g.caption)}</p>
    </div>

    <div class="obGuideModalStage">
      <img class="obGuideModalStageBg"
        src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=720&q=80"
        alt="ভিডিও গাইড প্রশিক্ষক"
        onerror="this.onerror=null;this.src='${OB_GUIDE_THUMB_SVG}'">
      <div class="obGuideModalStageTop">
        <span class="obGuideModalBadge">এই ধাপ: ${esc(stepTitle)}</span>
        <span class="obGuideModalBadge obInlineRow">${regIcon('clock', 12)}<span>${esc(g.duration)}</span></span>
      </div>
      <div class="obGuideModalStageMid">
        <div class="obGuideModalPlayRow">
          <button type="button" id="obGuidePlayToggleBtn" class="obGuideModalPlayBtn" onclick="toggleOnboardingGuidePlayback()" aria-label="ভিডিও চালান বা থামান">${regIcon('pause', 20)}</button>
          <div>
            <div style="font-size:14px;font-weight:800;margin-bottom:3px">${esc(g.title)}</div>
            <div id="obGuidePlayStatus" style="font-size:12px;opacity:0.9">চলছে · বাংলা ভয়েস গাইড</div>
          </div>
        </div>
      </div>
      <div class="obGuideModalStageFoot">
        <div class="obGuideModalBar">
          <div id="obGuideProgressBarFill" class="obGuideModalBarFill" style="width:${__obGuideProgress}%"></div>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:10.5px;opacity:0.85">
          <span>Education.bd অনবোর্ডিং সহায়ক</span>
          <span>সময়কাল: ${esc(g.duration)}</span>
        </div>
      </div>
    </div>

    <div class="chips" style="margin:0 0 12px">
      ${stepSwitchKeys.map(([k, lbl]) => `
        <button type="button" class="chip ${k === key ? 'active' : ''}" onclick="openOnboardingGuideVideoModal('${k}')">${esc(lbl)}</button>
      `).join('')}
    </div>

    <div>
      <strong class="obInlineRow" style="font-size:12.5px;color:#102a24">${regIcon('list-checks', 15, 'obAccentIcon')}<span>এই ধাপে করণীয়:</span></strong>
      <ul class="obGuideTipsList">
        ${(g.tips || []).map((tip, i) => `
          <li><span class="obGuideTipNum">${toBnDigits(i + 1)}</span><span>${esc(tip)}</span></li>
        `).join('')}
      </ul>
    </div>

    <footer>
      <button type="button" class="button ghost" onclick="clearInterval(__obGuidePlayTimer);closeModal()">বন্ধ করুন</button>
      <button type="button" class="button" onclick="clearInterval(__obGuidePlayTimer);closeModal()">বুঝেছি, ফর্ম পূরণ করি →</button>
    </footer>
  `);

  __obGuidePlayTimer = setInterval(() => {
    const bar = $('obGuideProgressBarFill');
    if (!bar) {
      clearInterval(__obGuidePlayTimer);
      return;
    }
    __obGuideProgress = __obGuideProgress >= 100 ? 0 : __obGuideProgress + 4;
    bar.style.width = __obGuideProgress + '%';
    if (__obGuideProgress >= 100) {
      __obGuidePlaying = false;
      clearInterval(__obGuidePlayTimer);
      if ($('obGuidePlayToggleBtn')) $('obGuidePlayToggleBtn').innerHTML = regIcon('play', 20);
      if ($('obGuidePlayStatus')) $('obGuidePlayStatus').textContent = 'ভিডিও গাইড সম্পন্ন ✓';
    }
  }, 320);
}

function openOnboardingFullPreviewModal() {
  const isInst = regDraft.onboardingPath === 'institution';
  if (!isInst) {
    const isTeacher = regDraft.onboardingPath === 'teacher';
    const displayName = (regDraft.name || '').trim() || 'আপনার নাম';
    const coverTheme = regDraft.coverTheme || 'emerald';
    const coverStyle = regDraft.coverUrl ? `style="background-image:url('${esc(regDraft.coverUrl)}')"` : '';
    modal(`
      <div style="margin-bottom:12px">
        <span class="eyebrow">● লাইভ পূর্ণ প্রিভিউ</span>
        <h2 style="margin:4px 0 0">${isTeacher ? 'শিক্ষক প্রোফাইল প্রিভিউ' : 'শিক্ষার্থী প্রোফাইল প্রিভিউ'}</h2>
      </div>
      <div class="obPreviewInner">
        <div class="obPreviewBanner theme-${esc(coverTheme)}" style="height:105px;${regDraft.coverUrl ? `background-image:url('${esc(regDraft.coverUrl)}')` : ''}"></div>
        <div class="obPreviewBody" style="padding:0 18px 18px">
          <div class="obPreviewAvatarRow" style="margin-top:-30px">
            <div class="obPreviewAvatar isCircle" style="width:62px;height:62px;font-size:26px">
              ${regDraft.avatarUrl ? `<img src="${esc(regDraft.avatarUrl)}" alt="ছবি">` : regIcon(isTeacher ? 'teacher' : 'graduation-cap', 26)}
            </div>
            <span class="obPreviewStatusPill">${regIcon('check-circle', 12)}<span>সক্রিয় প্রোফাইল</span></span>
          </div>
          <h3 style="margin:6px 0 2px">${esc(displayName)}</h3>
          <div class="muted" style="font-size:12px">${esc(regDraft.nameEn || (isTeacher ? 'শিক্ষক / ফ্যাকাল্টি' : 'শিক্ষার্থী'))}</div>
          <div class="obPreviewMetaList" style="margin-top:12px;font-size:12.5px">
            <div class="obMetaRow">${regIcon('map-pin', 14, 'obMetaIcon')}<span>${esc(getBnDivisionLabel(regDraft.division))}${regDraft.district ? `, ${esc(regDraft.district)}` : ''}</span></div>
            <div class="obMetaRow">${regIcon('phone', 14, 'obMetaIcon')}<span>${esc(regDraft.phone ? toBnDigits(regDraft.phone) : 'এখনো যুক্ত হয়নি')}</span></div>
            ${regDraft.email ? `<div class="obMetaRow">${regIcon('mail', 14, 'obMetaIcon')}<span>${esc(regDraft.email)}</span></div>` : ''}
          </div>
        </div>
      </div>
      <footer>
        <button type="button" class="button" onclick="closeModal()">সম্পাদনায় ফিরুন</button>
      </footer>
    `);
    return;
  }

  const instType = normalizeOnboardingBlockType(regDraft.instType);
  const cfg = getOnboardingConfig(instType);
  const instTypeBn = cfg.labelBn || bnType(instType);
  const name = (regDraft.createInstName || '').trim() || `নতুন ${instTypeBn}`;
  const tagline = (regDraft.instShortTitle || '').trim() || 'আপনার প্রতিষ্ঠানের সংক্ষিপ্ত শিরোনাম এখানে দেখাবে';
  const founders = (regDraft.instFounders || []).map(f => f.trim()).filter(Boolean);
  const facilities = regDraft.instFacilities || [];
  const certs = (regDraft.instCertifications || []).filter(c => (c.number || '').trim() || c.fileName);

  let academicHtml = '';
  if (instType === 'University') {
    const facs = regDraft.uniSelectedFaculties || [];
    const deptMap = regDraft.uniDepartmentConfigs || {};
    academicHtml = facs.length
      ? facs.map(fac => {
          const depts = Object.values(deptMap).filter(d => d.faculty === fac);
          return `<div style="padding:9px 11px;border-radius:10px;background:#f7fbf9;border:1px solid #dfece5;margin-bottom:6px">
            <b style="font-size:12.5px;color:#0b4f3d">${esc(fac)}</b>
            <div class="muted" style="font-size:11.5px;margin-top:3px">
              ${depts.length ? depts.map(d => {
                const degs = Object.entries(d.degrees || {}).filter(([, v]) => v.enabled).map(([k, v]) => {
                  const subList = Array.isArray(v.subCategories) && v.subCategories.length
                    ? ' [' + v.subCategories.map(sc => `${sc.name}${sc.count ? ' · ' + toBnDigits(sc.count) : ''}`).join(', ') + ']'
                    : ` (${bnSys(v.system)}${v.count ? ' · ' + toBnDigits(v.count) : ''})`;
                  return `${bnDegree(k)}${subList}`;
                }).join(', ');
                return `${esc(d.department)}${degs ? ' — ' + esc(degs) : ''}`;
              }).join(' · ') : 'বিভাগ নির্বাচন করা হয়নি'}
            </div>
          </div>`;
        }).join('')
      : '<p class="muted" style="margin:0;font-size:12px">এখনো কোনো অনুষদ বা বিভাগ নির্বাচন করা হয়নি।</p>';
  } else if (instType === 'School' || instType === 'Kindergarten' || instType === 'Madrasah') {
    academicHtml = `<div class="instTags">
      <span class="instTag obInlineRow">${regIcon('book-open', 12)}<span>${esc(regDraft.classRangeFrom || '১ম শ্রেণি')} থেকে ${esc(regDraft.classRangeTo || '১০ম শ্রেণি')}</span></span>
      <span class="instTag obInlineRow">${regIcon('calendar', 12)}<span>শিক্ষাবর্ষ শুরু: ${esc(regDraft.schoolSessionStartMonth || 'জানুয়ারি')} ${esc(toBnDigits(regDraft.schoolSessionYear || '2026'))}</span></span>
      ${(regDraft.schoolCurriculums || []).map(c => `<span class="instTag obInlineRow">${regIcon('check', 12)}<span>${esc(c)}</span></span>`).join('')}
    </div>`;
  } else if (instType === 'Coaching') {
    const selGroups = regDraft.coachingSelectedGroups || [];
    const progMap = regDraft.coachingProgramConfigs || {};
    academicHtml = selGroups.length
      ? selGroups.map(g => {
          const items = Object.values(progMap).filter(x => x.group === g);
          return `<div style="padding:8px 11px;border-radius:10px;background:#f7fbf9;border:1px solid #dfece5;margin-bottom:6px">
            <b class="obInlineRow" style="font-size:12.5px;color:#0b4f3d">${regIcon('target', 13)}<span>${esc(g)}</span></b>
            <div class="muted" style="font-size:11.5px;margin-top:2px">${items.map(x => `${esc(x.program)} (${(x.modes || ['Offline']).map(m => bnMode(m)).join('/')}${x.duration ? ' · ' + esc(x.duration) : ''})`).join(' · ') || 'ব্যাচ নির্বাচন করা হয়নি'}</div>
          </div>`;
        }).join('') + ((regDraft.coachingHighlights || []).length ? `<div class="instTags" style="margin-top:8px">${regDraft.coachingHighlights.map(h => `<span class="instTag obInlineRow">${regIcon('sparkles', 12)}<span>${esc(h)}</span></span>`).join('')}</div>` : '')
      : '<p class="muted" style="margin:0;font-size:12px">এখনো কোনো কোচিং প্রোগ্রাম বা ব্যাচ নির্বাচন করা হয়নি।</p>';
  } else {
    const isPoly = instType === 'Polytechnic';
    const isTrain = instType === 'Training Center';
    const selGroups = isPoly ? (regDraft.polySelectedGroups || []) : (isTrain ? (regDraft.trainingSelectedGroups || []) : (regDraft.collegeSelectedGroups || []));
    const itemMap = isPoly ? (regDraft.polyTechConfigs || {}) : (isTrain ? (regDraft.trainingCourseConfigs || {}) : (regDraft.collegeSubgroupConfigs || {}));
    academicHtml = selGroups.length
      ? selGroups.map(g => {
          const items = Object.values(itemMap).filter(x => x.group === g);
          return `<div style="padding:8px 11px;border-radius:10px;background:#f7fbf9;border:1px solid #dfece5;margin-bottom:6px">
            <b style="font-size:12.5px;color:#0b4f3d">${esc(g)}</b>
            <div class="muted" style="font-size:11.5px;margin-top:2px">${items.map(x => esc(x.technology || x.course || x.subgroup || x.name)).join(', ') || 'শাখা নির্বাচন করা হয়নি'}</div>
          </div>`;
        }).join('')
      : '<p class="muted" style="margin:0;font-size:12px">এখনো কোনো গ্রুপ নির্বাচন করা হয়নি।</p>';
  }

  modal(`
    <div style="margin-bottom:12px">
      <span class="eyebrow">● লাইভ পূর্ণ প্রিভিউ · EDUCATION.BD</span>
      <h2 style="margin:4px 0 2px">প্রতিষ্ঠান প্রোফাইল প্রিভিউ</h2>
      <p class="muted" style="margin:0">নিবন্ধন জমা দেওয়ার পর Education.bd-এ আপনার প্রতিষ্ঠানটি যেভাবে প্রদর্শিত হবে।</p>
    </div>

    <div class="obPreviewInner" style="margin-bottom:14px">
      <div class="obPreviewBanner theme-emerald" style="height:98px"></div>
      <div class="obPreviewBody" style="padding:0 18px 18px">
        <div class="obPreviewAvatarRow" style="margin-top:-28px">
          <div class="obPreviewAvatar" style="width:58px;height:58px;font-size:26px">
            ${regDraft.instLogoUrl ? `<img src="${esc(regDraft.instLogoUrl)}" alt="লোগো">` : regInstIcon(instType, 26)}
          </div>
          <span class="obPreviewStatusPill">${regIcon('clock', 12)}<span>অনুমোদনের অপেক্ষায় (অযাচাইকৃত)</span></span>
        </div>

        <h3 style="margin:6px 0 3px;font-size:18px;color:#0f2822">${esc(name)}</h3>
        <div style="font-size:12.5px;color:#087b5b;font-weight:700;margin-bottom:4px">${esc(tagline)}</div>
        <div class="muted" style="font-size:12px">
          ${esc(instTypeBn)} · ${esc(regDraft.instGovernanceType || '')}${regDraft.instEstYear ? ` · স্থাপিত ${toBnDigits(regDraft.instEstYear)}` : ''}
        </div>

        ${founders.length ? `
          <div style="margin-top:12px">
            <strong style="font-size:12px;color:#1e3a32;display:block;margin-bottom:5px">প্রতিষ্ঠাতাবৃন্দ</strong>
            <div class="instTags">${founders.map(f => `<span class="instTag obInlineRow">${regIcon('user', 12)}<span>${esc(f)}</span></span>`).join('')}</div>
          </div>
        ` : ''}

        <div style="margin-top:14px">
          <strong style="font-size:12px;color:#1e3a32;display:block;margin-bottom:6px">${esc(cfg.step2TabTitle)}</strong>
          ${academicHtml}
        </div>

        <div style="margin-top:14px">
          <strong style="font-size:12px;color:#1e3a32;display:block;margin-bottom:6px">ক্যাম্পাস সুযোগ-সুবিধা (${toBnDigits(facilities.length)})</strong>
          <div class="instTags">
            ${facilities.length ? facilities.map(f => `<span class="instTag obInlineRow">${regIcon('check', 12)}<span>${esc(f)}</span></span>`).join('') : '<span class="muted" style="font-size:12px">এখনো কোনো সুবিধা নির্বাচিত হয়নি</span>'}
          </div>
        </div>

        <div class="obPreviewMetaList" style="margin-top:14px;font-size:12px">
          <div class="obMetaRow">${regIcon('phone', 14, 'obMetaIcon')}<span><b>প্রতিষ্ঠানের ফোন:</b> ${esc((regDraft.instContactPhone || regDraft.ownerPhone) ? toBnDigits(regDraft.instContactPhone || regDraft.ownerPhone) : 'এখনো যুক্ত হয়নি')}${regDraft.instContactAltPhone ? ` · বিকল্প: ${esc(toBnDigits(regDraft.instContactAltPhone))}` : ''}</span></div>
          <div class="obMetaRow">${regIcon('mail', 14, 'obMetaIcon')}<span><b>প্রতিষ্ঠানের ইমেইল:</b> ${esc(regDraft.instContactEmail || regDraft.ownerEmail || 'এখনো যুক্ত হয়নি')}${regDraft.instWebsite ? ` · <span class="obInlineRow" style="display:inline-flex">${regIcon('globe', 12)}<span>${esc(regDraft.instWebsite)}</span></span>` : ''}</span></div>
          <div class="obMetaRow">${regIcon('id-card', 14, 'obMetaIcon')}<span><b>মালিক / প্রতিনিধি:</b> ${esc(regDraft.ownerFullName || 'এখনো পূরণ হয়নি')}${regDraft.ownerDesignation ? ` (${esc(regDraft.ownerDesignation)})` : ''}</span></div>
          <div class="obMetaRow">${regIcon('award', 14, 'obMetaIcon')}<span><b>জমাকৃত সনদপত্র:</b> ${certs.length ? certs.map(c => esc(c.type === 'Custom' ? (c.customName || c.type) : c.type) + (c.number ? ` (${esc(c.number)})` : '')).join(', ') : 'এখনো সংযুক্ত হয়নি'}</span></div>
        </div>
      </div>
    </div>

    <footer>
      <button type="button" class="button ghost" onclick="closeModal()">সম্পাদনায় ফিরুন</button>
      <button type="button" class="button" onclick="closeModal();setInstitutionTab(5)">চূড়ান্ত ধাপে যান →</button>
    </footer>
  `);
}

function renderLivePreviewCardHTML() {
  if (regDraft.onboardingPath === 'institution') {
    const instType = normalizeOnboardingBlockType(regDraft.instType);
    const cfg = getOnboardingConfig(instType);
    const instTypeBn = cfg.labelBn || bnType(instType);
    const name = (regDraft.createInstName || '').trim() || `আপনার ${instTypeBn}-এর নাম`;
    const tagline = (regDraft.instShortTitle || '').trim() || (regDraft.instEstYear ? `স্থাপিত: ${toBnDigits(regDraft.instEstYear)}` : 'সংক্ষিপ্ত শিরোনাম / ট্যাগলাইন');
    const addrParts = [regDraft.address, regDraft.district, getBnDivisionLabel(regDraft.division)].map(x => String(x || '').trim()).filter(Boolean);
    const phoneDisplay = (regDraft.instContactPhone || regDraft.ownerPhone || regDraft.phone || '').trim();
    const emailDisplay = (regDraft.instContactEmail || regDraft.ownerEmail || '').trim();
    const filledCerts = (regDraft.instCertifications || []).filter(c => (c.number || '').trim() || c.fileName).length;
    const hasNid = Boolean((regDraft.ownerNidNumber || '').trim());

    return `
      <div class="obPreviewBox">
        <div class="obPreviewHeader">
          <span class="obPreviewLiveBadge"><span class="obLiveDot"></span>লাইভ প্রিভিউ</span>
          <button type="button" class="obFullPreviewBtn" onclick="openOnboardingFullPreviewModal()">${regIcon('eye', 14)}<span>পূর্ণ প্রিভিউ</span></button>
        </div>

        <div class="obPreviewInner">
          <div class="obPreviewBanner theme-emerald"></div>
          <div class="obPreviewBody">
            <div class="obPreviewAvatarRow">
              <div class="obPreviewAvatar">
                ${regDraft.instLogoUrl ? `<img src="${esc(regDraft.instLogoUrl)}" alt="প্রতিষ্ঠানের লোগো">` : regInstIcon(instType, 22)}
              </div>
              <span class="obPreviewStatusPill">${regIcon('clock', 12)}<span>অনুমোদনের অপেক্ষায়</span></span>
            </div>

            <div id="obLivePrevName" class="obPreviewName">${esc(name)}</div>
            <div id="obLivePrevTagline" class="obPreviewSub">${esc(tagline)}</div>
            <div id="obLivePrevType" class="obPreviewSub" style="color:#1b4338;font-weight:700;margin-top:4px">${esc(regDraft.instSubCategoryLabel || instTypeBn)}${regDraft.instGovernanceType ? ` · ${esc(regDraft.instGovernanceType)}` : ''}</div>
            <div id="obLivePrevSummary" class="obPreviewSummaryTag">${esc(getOnboardingLiveSummaryText())}</div>

            <div class="obPreviewMetaList">
              <div class="obMetaRow">${regIcon('map-pin', 13, 'obMetaIcon')}<span id="obLivePrevLoc">${esc(addrParts.length ? addrParts.join(', ') : 'বাংলাদেশ')}</span></div>
              <div class="obMetaRow">${regIcon('phone', 13, 'obMetaIcon')}<span id="obLivePrevPhone">${esc(phoneDisplay ? toBnDigits(phoneDisplay) : 'ফোন নম্বর এখনো যুক্ত হয়নি')}</span></div>
              <div class="obMetaRow">${regIcon('mail', 13, 'obMetaIcon')}<span id="obLivePrevEmail">${esc(emailDisplay || 'ইমেইল এখনো যুক্ত হয়নি')}</span></div>
              <div class="obMetaRow">${regIcon('award', 13, 'obMetaIcon')}<span id="obLivePrevCerts">সনদপত্র: ${toBnDigits(filledCerts)}টি · এনআইডি: ${hasNid ? 'যুক্ত হয়েছে ✓' : 'অপেক্ষমাণ'}</span></div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Personal onboarding (Student / Teacher) Live Preview
  const isTeacher = regDraft.onboardingPath === 'teacher';
  const coverTheme = regDraft.coverTheme || 'emerald';
  const coverStyle = regDraft.coverUrl ? `style="background-image:url('${esc(regDraft.coverUrl)}')"` : '';
  const displayName = (regDraft.name || '').trim() || 'আপনার নাম';
  const subTitle = (regDraft.nameEn || '').trim() || (isTeacher ? 'শিক্ষক প্রোফাইল' : 'শিক্ষার্থী প্রোফাইল');
  const locText = getBnDivisionLabel(regDraft.division) + (regDraft.district ? `, ${regDraft.district}` : '');

  return `
    <div class="obPreviewBox">
      <div class="obPreviewHeader">
        <span class="obPreviewLiveBadge"><span class="obLiveDot"></span>লাইভ প্রিভিউ</span>
        <button type="button" class="obFullPreviewBtn" onclick="openOnboardingFullPreviewModal()">${regIcon('eye', 14)}<span>পূর্ণ প্রিভিউ</span></button>
      </div>
      <div class="obPreviewInner">
        <div class="obPreviewBanner theme-${esc(coverTheme)}" ${coverStyle}></div>
        <div class="obPreviewBody">
          <div class="obPreviewAvatarRow">
            <div class="obPreviewAvatar isCircle">
              ${regDraft.avatarUrl ? `<img src="${esc(regDraft.avatarUrl)}" alt="প্রোফাইল ছবি">` : regIcon(isTeacher ? 'teacher' : 'graduation-cap', 22)}
            </div>
            <span class="obPreviewStatusPill">${isTeacher ? `${regIcon('teacher', 12)}<span>শিক্ষক</span>` : `${regIcon('graduation-cap', 12)}<span>শিক্ষার্থী</span>`}</span>
          </div>
          <div id="obLivePrevName" class="obPreviewName">${esc(displayName)}</div>
          <div id="obLivePrevTagline" class="obPreviewSub">${esc(subTitle)}</div>
          <div class="obPreviewMetaList">
            <div class="obMetaRow">${regIcon('map-pin', 13, 'obMetaIcon')}<span id="obLivePrevLoc">${esc(locText)}</span></div>
            <div class="obMetaRow">${regIcon('phone', 13, 'obMetaIcon')}<span id="obLivePrevPhone">${esc((regDraft.phone || '').trim() ? toBnDigits(regDraft.phone) : 'মোবাইল নম্বর')}</span></div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderOnboardingRightRail() {
  const guide = getActiveOnboardingGuideInfo();
  return `
    <aside class="obRightRail" aria-label="ভিডিও গাইড ও লাইভ প্রিভিউ">
      <div class="obVideoCardWrap">
        <button type="button" class="obPhoneFrame" onclick="openOnboardingGuideVideoModal('${esc(guide.key)}')" aria-label="ধাপে ধাপে ভিডিও গাইড দেখুন — ${esc(guide.stepLabel)}">
          <img class="obPhoneThumb"
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=420&q=80"
            alt="ধাপে ধাপে ভিডিও গাইড"
            onerror="this.onerror=null;this.src='${OB_GUIDE_THUMB_SVG}'">
          <span class="obPhoneScrim" aria-hidden="true"></span>
          <span class="obPhoneNotch" aria-hidden="true"></span>
          <span class="obPhoneTime">${esc(guide.duration)}</span>
          <span class="obPhonePlayCircle" aria-hidden="true">${regIcon('play', 18)}</span>
          <span class="obPhoneBadge">ধাপে ধাপে ভিডিও গাইড</span>
        </button>
        <div class="obVideoStepCaption">এই ধাপ: ${esc(guide.stepLabel)}</div>
      </div>

      ${renderLivePreviewCardHTML()}
    </aside>
  `;
}

function renderPersonalOnboardingCenter(path) {
  const isTeacher = path === 'teacher';
  const pStep = regDraft.personalStep || 1;
  const coverTheme = regDraft.coverTheme || 'emerald';
  const coverStyle = regDraft.coverUrl ? `style="background-image:url('${esc(regDraft.coverUrl)}')"` : '';
  const displayName = (regDraft.name || '').trim() || 'আপনার নাম';

  // Step 1: পরিচয় (Matches Screenshot 3!)
  if (pStep === 1) {
    const rawPhone = String(regDraft.phone || '').replace(/^\+?880/, '').replace(/^0/, '');
    return {
      stepCaption: 'পরিচয় পূরণ',
      guideKey: 'profile',
      html: `
        <div class="obStepEyebrow">ধাপ ১ / ৩</div>
        <h1 class="obStepHeading">পরিচয়</h1>
        <p class="obStepSubtitle">${isTeacher
      ? 'শিক্ষার্থী ও প্রতিষ্ঠানের সাথে যুক্ত হতে আপনার প্রাথমিক পরিচয় দিন।'
      : 'ভর্তি আবেদন, কোর্স এনরোল ও রিপোর্টে এই তথ্য ব্যবহার হবে।'}</p>

        <div class="obCard obCoverCard">
          <div class="obCoverBanner theme-${esc(coverTheme)}" ${coverStyle}>
            <span class="obCoverTag">কভার ছবি</span>
            <div class="obSwatchGroup" role="group" aria-label="কভার রঙ">
              ${['emerald', 'teal', 'blue', 'coral'].map(t => `
                <button type="button" class="obSwatchBtn sw-${t} ${coverTheme === t && !regDraft.coverUrl ? 'active' : ''}" onclick="selectCoverTheme('${t}')" aria-label="${t} theme"></button>
              `).join('')}
            </div>
            <label class="obCoverUploadBtn">
              ${regIcon('camera', 14)}<span>কভার ছবি যোগ করুন</span>
              <input type="file" accept="image/*" onchange="handleOnboardingCoverUpload(event)" style="display:none">
            </label>
          </div>

          <div class="obCoverBody">
            <div class="obAvatarWrap">
              <div class="obAvatarCircle">
                ${regDraft.avatarUrl ? `<img src="${esc(regDraft.avatarUrl)}" alt="প্রোফাইল ছবি">` : regIcon('user', 34)}
              </div>
              <label class="obAvatarCamBtn" title="প্রোফাইল ছবি যোগ করুন">
                ${regIcon('camera', 13)}
                <input type="file" accept="image/*" onchange="handleOnboardingAvatarUpload(event, false)" style="display:none">
              </label>
            </div>
            <div class="obCoverIdentity">
              <strong id="obCoverLiveName">${esc(displayName)}</strong>
              <small>${isTeacher ? 'প্রোফাইল ছবি — ঐচ্ছিক · শিক্ষার্থী ও প্রতিষ্ঠান দেখবে' : 'প্রোফাইল ছবি — ঐচ্ছিক · শুধু আপনি ও আপনার প্রতিষ্ঠান দেখবেন'}</small>
              <label class="obAvatarTextLink">
                প্রোফাইল ছবি যোগ করুন
                <input type="file" accept="image/*" onchange="handleOnboardingAvatarUpload(event, false)" style="display:none">
              </label>
            </div>
          </div>
        </div>

        <div class="obCard">
          <div class="obCardSectionHead">
            <span class="obCardSectionTitle"><span class="obCardSectionIcon">${regIcon('user', 16)}</span> পরিচয়</span>
          </div>

          <div class="obFormGrid2">
            <div class="obField">
              <label>নাম (বাংলা) <span class="obReq">*</span></label>
              <input class="obInput" type="text" required value="${esc(regDraft.name)}" placeholder="তানভীর আহমেদ"
                oninput="syncOnboardingField('name', this.value)">
            </div>
            <div class="obField">
              <label>Name (English) <span class="obReq">*</span></label>
              <input class="obInput" type="text" value="${esc(regDraft.nameEn || '')}" placeholder="Tanvir Ahmed"
                oninput="syncOnboardingField('nameEn', this.value)">
            </div>
          </div>

          <div class="obFormGrid2">
            <div class="obField">
              <label>মোবাইল নম্বর <span class="obReq">*</span></label>
              <div class="obPhoneWrap">
                <span class="obPhonePrefix">${regIcon('bd-flag', 18)}<span>+880</span></span>
                <input type="tel" value="${esc(rawPhone)}" placeholder="1711223344"
                  oninput="syncOnboardingPhoneField('phone', this.value)">
              </div>
              <span class="obFieldHint">ভর্তি ও ফলাফলের খবর এই নম্বরে যাবে</span>
            </div>
            <div class="obField">
              <label>ইমেইল <span class="obOpt">ঐচ্ছিক</span></label>
              <input class="obInput" type="email" value="${esc(regDraft.email || '')}" placeholder="tanvir.ahmed@example.com"
                oninput="syncOnboardingField('email', this.value)">
            </div>
          </div>

          <div class="obFormGrid3">
            <div class="obField">
              <label>জন্ম তারিখ <span class="obOpt">ঐচ্ছিক</span></label>
              <input class="obInput" type="date" value="${esc(regDraft.dob || '')}"
                onchange="syncOnboardingField('dob', this.value)">
            </div>
            <div class="obField">
              <label>লিঙ্গ <span class="obOpt">ঐচ্ছিক</span></label>
              <select class="obSelect" onchange="syncOnboardingField('gender', this.value)">
                <option value="">নির্বাচন করুন</option>
                <option value="Male" ${regDraft.gender === 'Male' ? 'selected' : ''}>পুরুষ</option>
                <option value="Female" ${regDraft.gender === 'Female' ? 'selected' : ''}>নারী</option>
                <option value="Other" ${regDraft.gender === 'Other' ? 'selected' : ''}>অন্যান্য</option>
              </select>
            </div>
            <div class="obField">
              <label>রক্তের গ্রুপ <span class="obOpt">ঐচ্ছিক</span></label>
              <select class="obSelect" onchange="syncOnboardingField('bloodGroup', this.value)">
                <option value="">নির্বাচন করুন</option>
                ${['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(bg => `<option value="${bg}" ${regDraft.bloodGroup === bg ? 'selected' : ''}>${bg}</option>`).join('')}
              </select>
            </div>
          </div>
        </div>

        <div class="obActionBar">
          <button type="button" class="obBtnBack" onclick="switchOnboardingPath()">← পূর্ববর্তী</button>
          <span class="obAutoSaveText">খসড়া স্বয়ংক্রিয়ভাবে সংরক্ষিত</span>
          <div class="obActionRight">
            <button type="button" class="obBtnNext" onclick="if(!(regDraft.name||'').trim()){notify('অনুগ্রহ করে আপনার নাম লিখুন');return;}goToPersonalStep(2)">পরবর্তী ধাপ →</button>
          </div>
        </div>
      `
    };
  }

  // Step 2: ঠিকানা
  if (pStep === 2) {
    return {
      stepCaption: 'ঠিকানা পূরণ',
      guideKey: 'contact',
      html: `
        <div class="obStepEyebrow">ধাপ ২ / ৩</div>
        <h1 class="obStepHeading">ঠিকানা</h1>
        <p class="obStepSubtitle">আপনার কাছাকাছি ভালো শিক্ষা প্রতিষ্ঠান, কোর্স ও শিক্ষক খুঁজে পেতে ঠিকানা দিন।</p>

        <div class="obCard">
          <div class="obCardSectionHead">
            <span class="obCardSectionTitle"><span class="obCardSectionIcon">${regIcon('map-pin', 16)}</span> বর্তমান ঠিকানা</span>
          </div>

          <div class="obFormGrid2">
            <div class="obField">
              <label>বিভাগ <span class="obReq">*</span></label>
              <select class="obSelect" onchange="syncOnboardingField('division', this.value)">
                ${OB_DIVISIONS_BN.map(([v, l]) => `<option value="${v}" ${regDraft.division === v ? 'selected' : ''}>${l}</option>`).join('')}
              </select>
            </div>
            <div class="obField">
              <label>জেলা <span class="obReq">*</span></label>
              <input class="obInput" type="text" value="${esc(regDraft.district || '')}" placeholder="যেমন: গাজীপুর, ঢাকা, কুমিল্লা"
                oninput="syncOnboardingField('district', this.value)">
            </div>
          </div>

          <div class="obFormGrid2">
            <div class="obField">
              <label>উপজেলা / থানা <span class="obOpt">ঐচ্ছিক</span></label>
              <input class="obInput" type="text" value="${esc(regDraft.upazila || '')}" placeholder="যেমন: জয়দেবপুর, ধানমন্ডি"
                oninput="syncOnboardingField('upazila', this.value)">
            </div>
            <div class="obField">
              <label>পোস্ট কোড <span class="obOpt">ঐচ্ছিক</span></label>
              <input class="obInput" type="text" value="${esc(regDraft.postCode || '')}" placeholder="যেমন: ১৭০০"
                oninput="syncOnboardingField('postCode', this.value)">
            </div>
          </div>

          <div class="obField">
            <label>পুরো ঠিকানা <span class="obOpt">ঐচ্ছিক</span></label>
            <input class="obInput" type="text" value="${esc(regDraft.address || '')}" placeholder="বাড়ি নং, রোড, গ্রাম / মহল্লা"
              oninput="syncOnboardingField('address', this.value)">
          </div>
        </div>

        <div class="obActionBar">
          <button type="button" class="obBtnBack" onclick="goToPersonalStep(1)">← পূর্ববর্তী</button>
          <span class="obAutoSaveText">খসড়া স্বয়ংক্রিয়ভাবে সংরক্ষিত</span>
          <div class="obActionRight">
            <button type="button" class="obBtnNext" onclick="goToPersonalStep(3)">পরবর্তী ধাপ →</button>
          </div>
        </div>
      `
    };
  }

  // Step 3: শিক্ষা তথ্য (Student) or পেশাগত তথ্য (Teacher)
  if (isTeacher) {
    const teacherRoleChoices = ['স্কুল শিক্ষক', 'কলেজ প্রভাষক', 'বিশ্ববিদ্যালয় শিক্ষক', 'মাদ্রাসা শিক্ষক', 'প্রশিক্ষক / মেন্টর', 'প্রাইভেট টিউটর'];
    const subjectChips = ['গণিত', 'পদার্থবিজ্ঞান', 'রসায়ন', 'জীববিজ্ঞান', 'ইংরেজি', 'বাংলা', 'আইসিটি', 'হিসাববিজ্ঞান', 'আরবি', 'প্রোগ্রামিং'];
    return {
      stepCaption: 'পেশাগত তথ্য',
      guideKey: 'academics',
      html: `
        <div class="obStepEyebrow">ধাপ ৩ / ৩</div>
        <h1 class="obStepHeading">পেশাগত তথ্য</h1>
        <p class="obStepSubtitle">আপনার পদবি, শিক্ষাগত যোগ্যতা ও পাঠদানের বিষয় যোগ করুন — সব তথ্য ঐচ্ছিক।</p>

        <form onsubmit="completePersonalAccountRegistration(event)">
          <div class="obCard">
            <div class="obField">
              <label>আপনার ভূমিকা / পদবি</label>
              <div class="obPopularRow" style="margin-top:6px">
                ${teacherRoleChoices.map(r => `
                  <button type="button" class="obPopChip ${regDraft.teacherDesignation === r ? 'active' : ''}" onclick="syncOnboardingField('teacherDesignation','${esc(r)}');renderInstitutionSetupPage()">
                    <span>${regDraft.teacherDesignation === r ? '✓' : '+'}</span><span>${esc(r)}</span>
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="obFormGrid2" style="margin-top:16px">
              <div class="obField">
                <label>সর্বোচ্চ শিক্ষাগত যোগ্যতা <span class="obOpt">ঐচ্ছিক</span></label>
                <input class="obInput" type="text" value="${esc(regDraft.teacherQualification || '')}" placeholder="যেমন: M.Sc. in Mathematics (DU), B.Ed."
                  oninput="syncOnboardingField('teacherQualification', this.value)">
              </div>
              <div class="obField">
                <label>অভিজ্ঞতা <span class="obOpt">ঐচ্ছিক</span></label>
                <input class="obInput" type="text" value="${esc(regDraft.teacherExperience || '')}" placeholder="যেমন: ৫ বছর"
                  oninput="syncOnboardingField('teacherExperience', this.value)">
              </div>
            </div>

            <div class="obField">
              <label>পাঠদানের বিষয়সমূহ <span class="obOpt">ঐচ্ছিক</span></label>
              <div class="obPopularRow" style="margin-top:6px">
                ${subjectChips.map(s => {
        const on = (regDraft.teacherSubjects || []).includes(s);
        return `<button type="button" class="obPopChip ${on ? 'active' : ''}" onclick="toggleOnboardingPersonalChip('teacherSubjects','${esc(s)}')"><span>${on ? '✓' : '+'}</span><span>${esc(s)}</span></button>`;
      }).join('')}
              </div>
            </div>
          </div>

          <div class="obActionBar">
            <button type="button" class="obBtnBack" onclick="goToPersonalStep(2)">← পূর্ববর্তী</button>
            <span class="obAutoSaveText">খসড়া স্বয়ংক্রিয়ভাবে সংরক্ষিত</span>
            <div class="obActionRight">
              <button type="button" class="obBtnSkip" onclick="completePersonalAccountRegistration(event)">এড়িয়ে সম্পন্ন করুন</button>
              <button type="submit" class="obBtnNext">প্রোফাইল চালু করুন ✓</button>
            </div>
          </div>
        </form>
      `
    };
  }

  // Student Step 3: শিক্ষা তথ্য
  const studentRoles = ['শিক্ষার্থী', 'অভিভাবক', 'স্বতন্ত্র শিক্ষার্থী'];
  const studentLevels = ['প্রাথমিক (১ম–৫ম)', 'মাধ্যমিক / এসএসসি', 'উচ্চ মাধ্যমিক / এইচএসসি', 'স্নাতক (অনার্স)', 'স্নাতকোত্তর', 'মাদ্রাসা', 'পলিটেকনিক / কারিগরি'];
  const interestChips = ['বিজ্ঞান ও গণিত', 'আইসিটি ও প্রোগ্রামিং', 'ইংরেজি ও IELTS', 'বিশ্ববিদ্যালয় ভর্তি প্রস্তুতি', 'বিসিএস ও ক্যারিয়ার', 'আরবি ও ইসলামিক শিক্ষা', 'ডিজাইন ও ফ্রিল্যান্সিং'];

  return {
    stepCaption: 'শিক্ষা তথ্য',
    guideKey: 'academics',
    html: `
      <div class="obStepEyebrow">ধাপ ৩ / ৩</div>
      <h1 class="obStepHeading">শিক্ষা তথ্য</h1>
      <p class="obStepSubtitle">আপনার শ্রেণি, প্রতিষ্ঠান ও আগ্রহের বিষয় জানালে উপযোগী কোর্স ও ভর্তি তথ্য দেখাতে পারব — সব ঐচ্ছিক।</p>

      <form onsubmit="completePersonalAccountRegistration(event)">
        <div class="obCard">
          <div class="obField">
            <label>ব্যবহারকারীর ধরন</label>
            <div class="obPopularRow" style="margin-top:6px">
              ${studentRoles.map(r => `
                <button type="button" class="obPopChip ${(regDraft.studentRole || 'শিক্ষার্থী') === r ? 'active' : ''}" onclick="syncOnboardingField('studentRole','${esc(r)}');renderInstitutionSetupPage()">
                  <span>${(regDraft.studentRole || 'শিক্ষার্থী') === r ? '✓' : '+'}</span><span>${esc(r)}</span>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="obFormGrid2" style="margin-top:16px">
            <div class="obField">
              <label>বর্তমান শ্রেণি / পর্যায় <span class="obOpt">ঐচ্ছিক</span></label>
              <select class="obSelect" onchange="syncOnboardingField('studentLevel', this.value)">
                <option value="">নির্বাচন করুন</option>
                ${studentLevels.map(lv => `<option value="${esc(lv)}" ${regDraft.studentLevel === lv ? 'selected' : ''}>${esc(lv)}</option>`).join('')}
              </select>
            </div>
            <div class="obField">
              <label>বর্তমান শিক্ষা প্রতিষ্ঠান <span class="obOpt">ঐচ্ছিক</span></label>
              <input class="obInput" type="text" value="${esc(regDraft.studentCurrentInst || '')}" placeholder="যেমন: ঢাকা কলেজ / গ্রিন ভ্যালি একাডেমি"
                oninput="syncOnboardingField('studentCurrentInst', this.value)">
            </div>
          </div>

          <div class="obField">
            <label>আগ্রহের বিষয় / কোর্স <span class="obOpt">ঐচ্ছিক</span></label>
            <div class="obPopularRow" style="margin-top:6px">
              ${interestChips.map(ch => {
      const on = (regDraft.studentInterests || []).includes(ch);
      return `<button type="button" class="obPopChip ${on ? 'active' : ''}" onclick="toggleOnboardingPersonalChip('studentInterests','${esc(ch)}')"><span>${on ? '✓' : '+'}</span><span>${esc(ch)}</span></button>`;
    }).join('')}
            </div>
          </div>
        </div>

        <div class="obActionBar">
          <button type="button" class="obBtnBack" onclick="goToPersonalStep(2)">← পূর্ববর্তী</button>
          <span class="obAutoSaveText">খসড়া স্বয়ংক্রিয়ভাবে সংরক্ষিত</span>
          <div class="obActionRight">
            <button type="button" class="obBtnSkip" onclick="completePersonalAccountRegistration(event)">এড়িয়ে সম্পন্ন করুন</button>
            <button type="submit" class="obBtnNext">নিবন্ধন সম্পন্ন করুন ✓</button>
          </div>
        </div>
      </form>
    `
  };
}

function renderInstitutionSetupPage() {
  const root = $('instSetupContainer') || $('authPage');
  if (!root) return;
  ensureRegOnboardingState();

  // Submission Confirmation Screen
  if ((authMode === 'register-success' || regWizardStep === 5) && lastRegisteredUser) {
    renderOnboardingTopBar('complete');
    const u = lastRegisteredUser;
    const createdInst = u.createdInstitutionId ? by(db.institutions, u.createdInstitutionId) : null;
    const certCount = Array.isArray(createdInst?.certifications) ? createdInst.certifications.length : 0;
    const founderCount = Array.isArray(createdInst?.founders) ? createdInst.founders.length : 0;
    const isTeacher = u.onboardingPath === 'teacher';

    root.innerHTML = `
      <div style="max-width:920px;margin:0 auto;padding:34px 20px 64px">
        <div class="instSetupStandaloneCard instWelcomeCard">
          <div class="welHeroBanner">
            <div class="welCheckOrb" style="${createdInst ? 'background:#fef3c7;color:#b45309;border-color:#fde68a' : ''}">${createdInst ? regIcon('clock', 24) : regIcon('check', 26)}</div>
            <div class="welHeroText">
              <span class="welStatusPill obInlineRow" style="${createdInst ? 'background:#fef3c7;color:#92400e;border:1px solid #fcd34d' : ''}">
                ${createdInst ? `${regIcon('clock', 13)}<span>অপেক্ষমাণ / অযাচাইকৃত — অ্যাডমিন অনুমোদনের অপেক্ষায়</span>` : (isTeacher ? `${regIcon('sparkles', 13)}<span>শিক্ষক প্রোফাইল প্রস্তুত</span>` : `${regIcon('sparkles', 13)}<span>ব্যক্তিগত অ্যাকাউন্ট প্রস্তুত</span>`)}
              </span>
              <h2>${createdInst ? 'প্রতিষ্ঠান নিবন্ধন সফলভাবে জমা হয়েছে!' : `Education.bd-এ স্বাগতম, ${esc(u.name)}!`}</h2>
              <p>${createdInst
                ? 'আপনার প্রতিষ্ঠানটি অপেক্ষমাণ / অযাচাইকৃত হিসেবে সংরক্ষিত হয়েছে। Education.bd অ্যাডমিন আপনার সনদপত্র ও মালিকের এনআইডি যাচাই করার পর যাচাইকৃত / অনুমোদিত অবস্থা চালু করবেন।'
                : 'আপনার Education.bd প্রোফাইল তৈরি হয়েছে। যেকোনো সময় প্রতিষ্ঠান, কোর্স ও ড্যাশবোর্ড ব্যবহার করতে পারবেন।'}</p>
            </div>
            <div class="welAccountChip">
              <span class="welAccountAvatar">${u.avatarUrl ? `<img src="${esc(u.avatarUrl)}" alt="${esc(u.name)}">` : regIcon(isTeacher ? 'teacher' : 'user', 18)}</span>
              <div>
                <b>${esc(u.name)}</b>
                <small>${esc(u.phone || u.email)}</small>
              </div>
            </div>
          </div>

          ${createdInst ? `
            <div class="welInstIdentity">
              <div class="welInstLogo">
                ${createdInst.logoUrl ? `<img src="${esc(createdInst.logoUrl)}" alt="প্রতিষ্ঠানের লোগো">` : regInstIcon(createdInst.type, 28)}
              </div>
              <div class="welInstTitleBlock">
                <div class="welInstBadges">
                  <span class="welTypePill">${esc(bnType(createdInst.type))}${createdInst.institutionCategory ? ' · ' + esc(createdInst.institutionCategory) : ''}</span>
                  <span class="unverifiedBadge">${regIcon('clock', 12)}<span>${esc(bnStatus(createdInst.approvalStatus || 'Pending / Unverified'))}</span></span>
                  ${createdInst.established ? `<span class="welMetaPill">স্থাপিত: ${toBnDigits(createdInst.established)}</span>` : ''}
                </div>
                <h3>${esc(createdInst.name)}</h3>
                <p>${createdInst.tagline ? esc(createdInst.tagline) + ' · ' : ''}${isEn() ? `Founders: <b>${founderCount}</b> · Facilities: <b>${(createdInst.facilities || []).length}</b> · Certificates: <b>${certCount}</b> · Owner NID: <b>${esc(toEnDigits(createdInst.owner?.nidNumber || 'Submitted'))}</b>` : `প্রতিষ্ঠাতা: <b>${toBnDigits(founderCount)}</b> · সুবিধা: <b>${toBnDigits((createdInst.facilities || []).length)}</b> · সনদপত্র: <b>${toBnDigits(certCount)}</b> · মালিকের এনআইডি: <b>${esc(toBnDigits(createdInst.owner?.nidNumber || 'জমা দেওয়া হয়েছে'))}</b>`}</p>
              </div>
            </div>

            <div class="obHintCallout" style="margin:0 0 18px">
              <span class="obHintIcon">${regIcon('shield-check', 16)}</span>
              <span>${isEn() ? 'After admin approval, your listing will become <b>Verified / Approved</b> and you can manage admission schedules, detailed fees and academic operations from the Admin Dashboard.' : 'অ্যাডমিন অনুমোদনের পর আপনার তালিকাটি <b>যাচাইকৃত / অনুমোদিত</b> হবে এবং অ্যাডমিন ড্যাশবোর্ড থেকে ভর্তি সময়সূচি, বিস্তারিত ফি এবং একাডেমিক কার্যক্রম পরিচালনা করতে পারবেন।'}</span>
            </div>

            <div class="welNextSection">
              <div class="welNextHead">
                <h4>পরবর্তী পদক্ষেপ</h4>
                <span>যাচাইকরণ অবস্থা দেখুন অথবা অ্যাডমিন পর্যালোচনা পরীক্ষা করুন</span>
              </div>
              <div class="welActionCards">
                <button type="button" class="welActionCard primary" onclick="openAdminVerificationQueue()">
                  <span class="welActionIcon">${regIcon('shield-check', 19)}</span>
                  <div>
                    <strong>অ্যাডমিন যাচাইকরণ তালিকা খুলুন</strong>
                    <small>আপলোডকৃত সনদপত্র পর্যালোচনা ও অনুমোদন করুন</small>
                  </div>
                  <span class="welActionArrow">→</span>
                </button>
                <button type="button" class="welActionCard" onclick="openPublicProfile('${createdInst.id}')">
                  <span class="welActionIcon">${regIcon('globe', 19)}</span>
                  <div>
                    <strong>প্রতিষ্ঠানের প্রোফাইল দেখুন</strong>
                    <small>আপনার তালিকা দেখুন (বর্তমানে অপেক্ষমাণ / অযাচাইকৃত)</small>
                  </div>
                  <span class="welActionArrow">→</span>
                </button>
                <button type="button" class="welActionCard" onclick="resetForNewInstitutionRegistration()">
                  <span class="welActionIcon">${regIcon('plus-circle', 19)}</span>
                  <div>
                    <strong>আরেকটি প্রতিষ্ঠান নিবন্ধন করুন</strong>
                    <small>৫টি প্রতিষ্ঠানের ধরন নির্বাচন স্ক্রিনে ফিরে যান</small>
                  </div>
                  <span class="welActionArrow">→</span>
                </button>
              </div>
            </div>
          ` : `
            <div class="welNextSection">
              <div class="welActionCards">
                <button type="button" class="welActionCard primary" onclick="${isTeacher ? "openTeacherDashboard('Overview')" : "openStudentDashboard('Overview')"}">
                  <span class="welActionIcon">${regIcon(isTeacher ? 'teacher' : 'graduation-cap', 19)}</span>
                  <div>
                    <strong>${isTeacher ? 'শিক্ষক ড্যাশবোর্ডে যান' : 'শিক্ষার্থী ড্যাশবোর্ডে যান'}</strong>
                    <small>আপনার ক্লাস, কোর্স ও আপডেট পরিচালনা করুন</small>
                  </div>
                  <span class="welActionArrow">→</span>
                </button>
                <button type="button" class="welActionCard" onclick="openUserPersonalProfile()">
                  <span class="welActionIcon">${regIcon('user', 19)}</span>
                  <div>
                    <strong>আমার ব্যক্তিগত প্রোফাইল</strong>
                    <small>আপনার অ্যাকাউন্ট ও যুক্ত প্রতিষ্ঠানসমূহ দেখুন</small>
                  </div>
                  <span class="welActionArrow">→</span>
                </button>
                <button type="button" class="welActionCard" onclick="showPage('directory')">
                  <span class="welActionIcon">${regIcon('landmark', 19)}</span>
                  <div>
                    <strong>প্রতিষ্ঠান ডিরেক্টরি দেখুন</strong>
                    <small>বাংলাদেশের যাচাইকৃত শিক্ষা প্রতিষ্ঠানসমূহ খুঁজুন</small>
                  </div>
                  <span class="welActionArrow">→</span>
                </button>
              </div>
            </div>
          `}
        </div>
      </div>
    `;
    return;
  }

  // Entry Screen: 5 Selectable Institution Type Blocks
  if (!regDraft.onboardingPath || (regDraft.onboardingPath === 'institution' && !regDraft.instTypePicked)) {
    root.innerHTML = renderRoleChooser();
    return;
  }

  // Standard 3-Column Workspace: Left-Side Tab Navigation + Main Step Form + Right Guide Video & Live Preview
  renderOnboardingTopBar('workspace');
  if (regDraft.onboardingPath === 'institution') {
    root.innerHTML = `
      <div class="obTabWorkspace">
        ${renderInstitutionTabSidebar()}
        <section class="obTabMainPanel" role="tabpanel">
          ${renderInstitutionOnboardingCenter()}
        </section>
        ${renderOnboardingRightRail()}
      </div>
    `;
    return;
  }

  const personalData = renderPersonalOnboardingCenter(regDraft.onboardingPath);
  root.innerHTML = `
    <div class="obTabWorkspace">
      ${renderOnboardingLeftSidebar()}
      <section class="obTabMainPanel" role="tabpanel">
        ${personalData.html}
      </section>
      ${renderOnboardingRightRail()}
    </div>
  `;
}

function isDedicatedMultiPageDocument() {
  return Boolean(document.body && typeof document.body.getAttribute === 'function' && document.body.getAttribute('data-page'));
}

function saveMultiPageNavState(extra = {}) {
  try {
    const state = {
      currentProfileId,
      currentProfileTab,
      accountTab,
      studentModule,
      teacherModule,
      adminActiveModule: active,
      authMode,
      regWizardStep,
      regInstType: regDraft?.instType || 'University',
      regDraft,
      ...extra
    };
    if (typeof sessionStorage !== 'undefined' && sessionStorage.setItem) {
      sessionStorage.setItem(NAV_STATE_KEY, JSON.stringify(state));
    }
  } catch (e) { }
}

function loadMultiPageNavState() {
  try {
    if (typeof sessionStorage !== 'undefined' && sessionStorage.getItem) {
      const raw = sessionStorage.getItem(NAV_STATE_KEY);
      if (raw) return JSON.parse(raw);
    }
  } catch (e) { }
  return null;
}

const _spaChangePage = changePage;

changePage = function (next) {
  if (isDedicatedMultiPageDocument()) {
    const bodyPage = document.body.getAttribute('data-page');
    const bodyAuthMode = document.body.getAttribute('data-auth-mode') || '';

    let targetFileKey = next;
    if (next === 'auth') {
      targetFileKey = (authMode === 'register' || authMode === 'register-success') ? 'register' : 'login';
    }

    const currentFileKey = bodyPage === 'auth'
      ? (bodyAuthMode === 'register' ? 'register' : 'login')
      : bodyPage;

    if (targetFileKey !== currentFileKey && PAGE_HTML_FILES[targetFileKey]) {
      saveMultiPageNavState();
      if (window.location && typeof window.location.href === 'string') {
        let url = PAGE_HTML_FILES[targetFileKey];
        if (targetFileKey === 'profile' && currentProfileId) {
          url += `?id=${encodeURIComponent(currentProfileId)}&tab=${encodeURIComponent(currentProfileTab || 'Overview')}`;
        }
        window.location.href = url;
        return;
      }
    }
  }
  $('instSetupPage')?.classList.toggle('hidden', next !== 'inst-setup');
  $('userProfilePage')?.classList.toggle('hidden', next !== 'user-profile');
  document.body?.classList?.toggle('hide-left-sidebar', next === 'inst-setup' || next === 'auth');
  _spaChangePage(next);
  if (next === 'inst-setup') {
    renderInstitutionSetupPage();
  }
  if (next === 'user-profile') {
    renderUserPersonalProfilePage();
  }
};

let userProfileInstSearch = '';
let userProfileInstFilter = 'All';

function openUserPersonalProfile() {
  ensureStep2Data();
  if (!session) {
    openAuth('login');
    notify('Please sign in or create a personal account first');
    return;
  }
  saveMultiPageNavState();
  changePage('user-profile');
}

function joinInstitutionFromProfile(instName) {
  joinFilterText = instName || '';
  accountTab = 'Join';
  saveMultiPageNavState({ accountTab: 'Join' });
  openPersonalAccountDashboard('Join');
}

function openMemberInstitutionDashboard(memId, instId, role) {
  if (role === 'Institution Owner' || role === 'Institution Admin') {
    previewInstitutionInAdminDemo(instId);
    return;
  }
  if (typeof switchActiveMembership === 'function' && memId) {
    switchActiveMembership(memId);
  }
  if (typeof launchActiveRoleWorkspace === 'function') {
    launchActiveRoleWorkspace();
  } else {
    openPublicProfile(instId);
  }
}

function renderUserPersonalProfilePage() {
  const root = $('userProfileContainer') || $('personalAccountContainer');
  if (!root) return;
  ensureStep2Data();
  const acc = getCurrentAccount();
  if (!acc) {
    openAuth('login');
    return;
  }

  const memberships = Array.isArray(acc.memberships) ? acc.memberships : [];
  const createdMemberships = memberships.filter(m => m.role === 'Institution Owner' || m.institutionId === acc.createdInstitutionId);
  const joinedMemberships = memberships.filter(m => !(m.role === 'Institution Owner' || m.institutionId === acc.createdInstitutionId));
  const filteredMemberships = userProfileInstFilter === 'Created'
    ? createdMemberships
    : userProfileInstFilter === 'Joined'
      ? joinedMemberships
      : memberships;

  const connectedIds = new Set(memberships.map(m => m.institutionId));
  const q = (userProfileInstSearch || '').trim().toLowerCase();
  const discoverInsts = (db.institutions || []).filter(i => {
    if (connectedIds.has(i.id)) return false;
    if (!q) return true;
    return [i.name, i.type, i.location, i.subType || ''].join(' ').toLowerCase().includes(q);
  });

  const contactFields = [
    ['📧', 'ইমেইল ঠিকানা', acc.email || 'প্রদান করা হয়নি'],
    ['📞', 'মোবাইল নম্বর', acc.phone || 'প্রদান করা হয়নি'],
    ['📍', 'বিভাগ / শহর', bnLocation(acc.division || 'Dhaka')],
    ['🏠', 'বর্তমান ঠিকানা', acc.address || 'প্রদান করা হয়নি'],
    ['🆘', 'জরুরি যোগাযোগ', acc.emergencyContact || 'প্রদান করা হয়নি']
  ];

  const identityFields = [
    ['🆔', 'অ্যাকাউন্ট আইডি', acc.id || '—'],
    ['🎂', 'জন্ম তারিখ', acc.dob || 'প্রদান করা হয়নি'],
    ['👤', 'লিঙ্গ', acc.gender || 'প্রদান করা হয়নি'],
    ['🩸', 'রক্তের গ্রুপ', acc.bloodGroup || 'প্রদান করা হয়নি'],
    ['🪪', 'এনআইডি / জন্ম নিবন্ধন', acc.nid || 'প্রদান করা হয়নি'],
    ['📄', 'পরিচয় নথি', acc.idDocName || 'যাচাইকৃত'],
    ['📅', 'সদস্য হওয়ার তারিখ', acc.createdAt || today()]
  ];

  const renderConnectedInstCard = (m) => {
    const inst = by(db.institutions, m.institutionId);
    const isCreated = m.role === 'Institution Owner' || m.institutionId === acc.createdInstitutionId;
    const logoHTML = inst?.logoUrl
      ? `<img src="${esc(inst.logoUrl)}" alt="লোগো">`
      : esc(inst?.logoEmoji || iconFor[m.institutionType] || '🏛️');
    const statusClass = m.status === 'Approved' ? 'isApproved' : m.status === 'Pending' ? 'isPending' : 'isRejected';
    return `
      <article class="upInstCard">
        <div class="upInstHead">
          <div class="upInstLogo">${logoHTML}</div>
          <div class="upInstTitleBlock">
            <div class="upInstTitleRow">
              <h4>${esc(m.institutionName)}</h4>
              <span class="${isCreated ? 'upTagCreated' : 'upTagJoined'}">${isCreated ? '★ প্রতিষ্ঠিত' : '✓ যুক্ত'}</span>
            </div>
            <p class="upInstSub">${esc(bnType(m.institutionType))}${inst?.subType ? ` · ${esc(inst.subType)}` : ''}${inst?.location ? ` · ${esc(bnLocation(inst.location))}` : ''}</p>
          </div>
          <span class="upStatusDot ${statusClass}">${esc(bnStatus(m.status || 'Approved'))}</span>
        </div>

        <div class="upInstMetaStrip">
          <div class="upInstMetaCell">
            <span>ভূমিকা</span>
            <b>${ROLE_ICONS[m.role] || '🏛️'} ${esc(bnRole(m.role))}</b>
          </div>
          <div class="upInstMetaCell">
            <span>রেফারেন্স আইডি</span>
            <b>${esc(m.referenceId || '—')}</b>
          </div>
          <div class="upInstMetaCell">
            <span>যুক্ত হওয়ার তারিখ</span>
            <b>${esc(m.joinedAt || today())}</b>
          </div>
        </div>

        ${inst?.validationCertificate?.name ? `
          <div class="upInstCertRow">
            <span>📄 অনুমোদন সনদপত্র:</span>
            <b>${esc(inst.validationCertificate.name)}</b>
          </div>
        ` : ''}

        <div class="upInstFooter">
          <button type="button" class="button sm" onclick="openMemberInstitutionDashboard('${esc(m.id)}','${esc(m.institutionId)}','${esc(m.role)}')">ড্যাশবোর্ড খুলুন ↗</button>
          <button type="button" class="button ghost sm" onclick="openPublicProfile('${esc(m.institutionId)}')">পাবলিক প্রোফাইল</button>
        </div>
      </article>
    `;
  };

  root.innerHTML = `
    <div class="upPageWrap">
      <!-- TOP PROFILE BANNER CARD -->
      <section class="upBannerCard">
        <div class="upCoverBand">
          <div class="upCoverCrumb">
            <a href="index.html" onclick="event.preventDefault();showPage('home')">হোম</a>
            <span>/</span>
            <span>ব্যক্তিগত প্রোফাইল</span>
          </div>
          <span class="upCoverBadge">✓ ${esc(bnStatus(acc.verificationStatus || 'Verified'))} পরিচয়</span>
        </div>

        <div class="upIdentityBar">
          <div class="upAvatarWrap">
            <div class="upAvatarBox">${esc(acc.avatar || '🎓')}</div>
            <span class="upAvatarVerifiedDot" title="যাচাইকৃত অ্যাকাউন্ট">✓</span>
          </div>

          <div class="upIdentityMain">
            <h1>${esc(acc.name)}</h1>
            <p class="upIdentityBio">${esc(acc.bio || 'Education.bd-এর সদস্য')}</p>
            <div class="upIdentityChips">
              <span>📧 ${esc(acc.email)}</span>
              <span>📞 ${esc(acc.phone)}</span>
              <span>📍 ${esc(bnLocation(acc.division || 'Dhaka'))}</span>
            </div>
          </div>

          <div class="upIdentityActions">
            <button type="button" class="button ghost sm" onclick="accountTab='Profile';openPersonalAccountDashboard('Profile')">✏️ প্রোফাইল সম্পাদনা</button>
            <button type="button" class="button light sm" onclick="accountTab='Join';openPersonalAccountDashboard('Join')">+ প্রতিষ্ঠানে যুক্ত হোন</button>
            <button type="button" class="button sm" onclick="openCreateInstitutionFlow()">+ প্রতিষ্ঠান তৈরি করুন</button>
          </div>
        </div>

        <div class="upKpiStrip">
          <div class="upKpiItem">
            <span>অ্যাকাউন্ট আইডি</span>
            <b>${esc(acc.id)}</b>
          </div>
          <div class="upKpiItem">
            <span>তৈরিকৃত প্রতিষ্ঠান</span>
            <b>${toBnDigits(createdMemberships.length)}</b>
          </div>
          <div class="upKpiItem">
            <span>যুক্ত প্রতিষ্ঠান</span>
            <b>${toBnDigits(joinedMemberships.length)}</b>
          </div>
          <div class="upKpiItem">
            <span>অ্যাকাউন্টের অবস্থা</span>
            <b style="color:var(--green)">✓ ${esc(bnStatus(acc.verificationStatus || 'Verified'))}</b>
          </div>
        </div>
      </section>

      <!-- MAIN TWO-COLUMN PROFESSIONAL LAYOUT -->
      <div class="upLayoutGrid">
        <!-- LEFT RAIL: PERSONAL DOSSIER -->
        <aside class="upSidebarRail">
          <section class="upCard">
            <div class="upCardHeader">
              <div>
                <h3>ব্যক্তিগত তথ্য</h3>
                <p>যাচাইকৃত ব্যক্তিগত ও যোগাযোগের বিবরণ</p>
              </div>
              <button type="button" class="upTextLinkBtn" onclick="accountTab='Profile';openPersonalAccountDashboard('Profile')">সম্পাদনা</button>
            </div>

            <div class="upDossierGroup">
              <div class="upDossierGroupTitle">যোগাযোগ ও অবস্থান</div>
              ${contactFields.map(([icon, label, val]) => `
                <div class="upDossierRow">
                  <span class="upDossierIcon">${icon}</span>
                  <div class="upDossierText">
                    <small>${esc(label)}</small>
                    <b>${esc(val)}</b>
                  </div>
                </div>
              `).join('')}
            </div>

            <div class="upDossierDivider"></div>

            <div class="upDossierGroup">
              <div class="upDossierGroupTitle">পরিচয় ও বিবরণ</div>
              ${identityFields.map(([icon, label, val]) => `
                <div class="upDossierRow">
                  <span class="upDossierIcon">${icon}</span>
                  <div class="upDossierText">
                    <small>${esc(label)}</small>
                    <b>${esc(val)}</b>
                  </div>
                </div>
              `).join('')}
            </div>

            <button type="button" class="button ghost sm" style="width:100%;margin-top:16px" onclick="accountTab='Profile';openPersonalAccountDashboard('Profile')">অ্যাকাউন্ট ও নিরাপত্তা পরিচালনা →</button>
          </section>
        </aside>

        <!-- RIGHT MAIN COLUMN: CONNECTED INSTITUTIONS + EXPLORE -->
        <div class="upMainColumn">
          <section class="upCard">
            <div class="upCardHeader upWrapHeader">
              <div>
                <h3>আমার প্রতিষ্ঠানসমূহ</h3>
                <p>আপনার তৈরিকৃত বা যুক্ত সকল শিক্ষা প্রতিষ্ঠান</p>
              </div>
              <div class="upFilterTabs" role="tablist">
                ${[
      ['All', `সব (${toBnDigits(memberships.length)})`],
      ['Created', `তৈরিকৃত (${toBnDigits(createdMemberships.length)})`],
      ['Joined', `যুক্ত (${toBnDigits(joinedMemberships.length)})`]
    ].map(([k, lbl]) => `
                  <button type="button" class="upFilterTab ${userProfileInstFilter === k ? 'active' : ''}" onclick="userProfileInstFilter='${k}';renderUserPersonalProfilePage()">${lbl}</button>
                `).join('')}
              </div>
            </div>

            ${filteredMemberships.length ? `
              <div class="upInstList">
                ${filteredMemberships.map(renderConnectedInstCard).join('')}
              </div>
            ` : `
              <div class="upEmptyBox">
                <div class="upEmptyIcon">🏛️</div>
                <h4>এখনো কোনো প্রতিষ্ঠান যুক্ত নেই</h4>
                <p>নতুন প্রতিষ্ঠান তৈরি করুন অথবা বিদ্যমান প্রতিষ্ঠানে সদস্য হিসেবে যুক্ত হোন।</p>
                <div class="btnrow" style="justify-content:center;gap:10px;margin-top:14px">
                  <button type="button" class="button sm" onclick="openCreateInstitutionFlow()">+ প্রতিষ্ঠান তৈরি করুন</button>
                  <button type="button" class="button light sm" onclick="accountTab='Join';openPersonalAccountDashboard('Join')">+ প্রতিষ্ঠানে যুক্ত হোন</button>
                </div>
              </div>
            `}
          </section>

          <section class="upCard">
            <div class="upCardHeader upWrapHeader">
              <div>
                <h3>নতুন প্রতিষ্ঠান খুঁজুন ও যুক্ত হোন</h3>
                <p>যাচাইকৃত প্রতিষ্ঠানে সদস্যপদের আবেদন করুন অথবা নতুন ক্যাম্পাস চালু করুন</p>
              </div>
              <div class="upSearchWrap">
                <span>⌕</span>
                <input type="text" placeholder="প্রতিষ্ঠান খুঁজুন..." value="${esc(userProfileInstSearch)}" oninput="userProfileInstSearch=this.value;renderUserPersonalProfilePage()">
              </div>
            </div>

            <div class="upCreateBanner">
              <div class="upCreateBannerLeft">
                <div class="upCreateBannerIcon">✦</div>
                <div>
                  <b>Education.bd-এ নতুন প্রতিষ্ঠান নিবন্ধন করুন</b>
                  <p>কয়েক মিনিটেই আপনার স্কুল, কলেজ, বিশ্ববিদ্যালয়, পলিটেকনিক বা কিন্ডারগার্টেন সেটআপ করুন।</p>
                </div>
              </div>
              <button type="button" class="button sm" onclick="openCreateInstitutionFlow()">+ প্রতিষ্ঠান তৈরি করুন →</button>
            </div>

            <div class="upExploreGrid">
              ${discoverInsts.length ? discoverInsts.slice(0, 6).map(i => `
                <article class="upExploreCard">
                  <div class="upExploreTop">
                    <div class="upExploreLogo">
                      ${i.logoUrl ? `<img src="${esc(i.logoUrl)}" alt="লোগো">` : esc(i.logoEmoji || iconFor[i.type] || '🏫')}
                    </div>
                    <div class="upExploreInfo">
                      <b title="${esc(i.name)}">${esc(i.name)}</b>
                      <span>${esc(bnType(i.type))} · ${esc(bnLocation(i.location))}</span>
                    </div>
                  </div>
                  <div class="upExploreActions">
                    <button type="button" class="button light sm" onclick="joinInstitutionFromProfile('${esc(i.name).replace(/'/g, "\\'")}')">+ যুক্ত হোন</button>
                    <button type="button" class="button ghost sm" onclick="openPublicProfile('${esc(i.id)}')">দেখুন</button>
                  </div>
                </article>
              `).join('') : `<div class="muted" style="grid-column:1/-1;text-align:center;padding:18px">কোনো প্রতিষ্ঠান পাওয়া যায়নি।</div>`}
            </div>
          </section>
        </div>
      </div>
    </div>
  `;
}

openAuth = function (mode) {
  authMode = mode || 'login';
  if (authMode === 'register') regWizardStep = 1;
  saveMultiPageNavState({ authMode });
  renderAuth();
  changePage('auth');
};

openCreateInstitutionFlow = function (preselectedType) {
  const acc = getCurrentAccount();
  if (acc) {
    regDraft.name = acc.name;
    regDraft.email = acc.email;
    regDraft.phone = acc.phone;
    if (!regDraft.ownerFullName) regDraft.ownerFullName = acc.name || '';
    if (!regDraft.ownerEmail) regDraft.ownerEmail = acc.email || '';
    if (!regDraft.ownerPhone) regDraft.ownerPhone = acc.phone || '';
    if (!regDraft.ownerNidNumber && acc.nid) regDraft.ownerNidNumber = acc.nid;
    regDraft.accountStepDone = true;
  }

  authMode = 'register';
  regWizardStep = 2;
  lastRegisteredUser = null;

  if (preselectedType) {
    const normalized = normalizeOnboardingBlockType(preselectedType);
    const cfg = getOnboardingConfig(normalized);
    regDraft.instType = normalized;
    regDraft.instGovernanceType = cfg.institutionTypes[0];
    regDraft.instLogoEmoji = cfg.icon;
    regDraft.onboardingPath = 'institution';
    regDraft.instTypePicked = true;
    regDraft.onboardingActiveMainGroup = '';
    regDraft.onboardingOthersOpen = false;
    regDraft.instActiveTab = 1;
  } else {
    regDraft.onboardingPath = '';
    regDraft.instTypePicked = false;
    regDraft.onboardingActiveMainGroup = '';
    regDraft.onboardingOthersOpen = false;
  }

  saveMultiPageNavState({ authMode: 'register', regWizardStep: 2, regInstType: regDraft.instType, regDraft });
  changePage('inst-setup');
};

openPublicProfile = function (instId, tabName) {
  currentProfileId = instId || currentProfileId || 'INST-101';
  currentProfileTab = tabName || 'Overview';
  profileCourseMode = 'All';
  saveMultiPageNavState({ currentProfileId, currentProfileTab });
  showPage('profile');
};

runHeroSearch = function () {
  const q = ($('heroSearchInput')?.value || '').trim();
  const t = $('heroSearchType')?.value || 'All';
  const loc = $('heroSearchLocation')?.value || 'All';
  saveMultiPageNavState({ dirSearch: q, dirType: t, dirLocation: loc });
  showPage('directory');
  if ($('dirSearch')) $('dirSearch').value = q;
  if ($('dirTypeFilter')) $('dirTypeFilter').value = t;
  if ($('dirLocationFilter')) $('dirLocationFilter').value = loc;
  renderDirectory();
};

filterDirectoryByType = function (type) {
  saveMultiPageNavState({ dirType: type, dirSearch: '', dirLocation: 'All' });
  showPage('directory');
  if ($('dirTypeFilter')) $('dirTypeFilter').value = type;
  renderDirectory();
};

function initMultiPageRoute() {
  if (!isDedicatedMultiPageDocument()) return;
  const bodyPage = document.body.getAttribute('data-page');
  const bodyAuthMode = document.body.getAttribute('data-auth-mode') || '';
  const saved = loadMultiPageNavState() || {};

  // Parse URL query parameters if available
  let params = null;
  try {
    if (window.location && window.location.search && typeof URLSearchParams !== 'undefined') {
      params = new URLSearchParams(window.location.search);
    }
  } catch (e) { }

  const savedLocalDraft = typeof loadOnboardingDraft === 'function' ? loadOnboardingDraft() : null;
  if (savedLocalDraft && typeof savedLocalDraft === 'object') {
    Object.assign(regDraft, savedLocalDraft);
  }
  if (saved.regDraft && typeof saved.regDraft === 'object') {
    Object.assign(regDraft, saved.regDraft);
  }
  if (saved.regWizardStep) regWizardStep = saved.regWizardStep;
  if (saved.currentProfileId) currentProfileId = saved.currentProfileId;
  if (saved.currentProfileTab) currentProfileTab = saved.currentProfileTab;
  if (saved.accountTab) accountTab = saved.accountTab;
  if (saved.studentModule) studentModule = saved.studentModule;
  if (saved.teacherModule) teacherModule = saved.teacherModule;
  if (saved.adminActiveModule) active = saved.adminActiveModule;
  if (saved.regInstType) {
    regDraft.instType = normalizeOnboardingBlockType(saved.regInstType);
  }

  if (params) {
    if (params.get('id')) currentProfileId = params.get('id');
    if (params.get('tab')) currentProfileTab = params.get('tab');
    if (params.get('path') && ['student', 'teacher', 'institution'].includes(params.get('path'))) {
      regDraft.onboardingPath = params.get('path');
    }
    if (params.get('type')) {
      const normalized = normalizeOnboardingBlockType(params.get('type'));
      const cfg = getOnboardingConfig(normalized);
      regDraft.instType = normalized;
      regDraft.instGovernanceType = cfg.institutionTypes[0];
      regDraft.onboardingPath = 'institution';
      regDraft.instTypePicked = true;
      regDraft.instActiveTab = Number(params.get('step')) || 1;
    }
  }

  if (bodyPage === 'user-profile') {
    _spaChangePage('user-profile');
    renderUserPersonalProfilePage();
    return;
  }

  if (bodyPage === 'inst-setup') {
    if (regWizardStep < 2) regWizardStep = 2;
    if (regWizardStep === 5 && !lastRegisteredUser) {
      regWizardStep = 2;
      authMode = 'register';
    }
    _spaChangePage('inst-setup');
    renderInstitutionSetupPage();
    return;
  }

  if (bodyPage === 'auth') {
    authMode = bodyAuthMode || saved.authMode || 'login';
    if (authMode === 'register') regWizardStep = 1;
    renderAuth();
    _spaChangePage('auth');
    return;
  }

  if (bodyPage === 'directory') {
    if (saved.dirSearch !== undefined && $('dirSearch')) $('dirSearch').value = saved.dirSearch;
    if (saved.dirType && $('dirTypeFilter')) $('dirTypeFilter').value = saved.dirType;
    if (saved.dirLocation && $('dirLocationFilter')) $('dirLocationFilter').value = saved.dirLocation;
    _spaChangePage('directory');
    return;
  }

  _spaChangePage(bodyPage);
}

initMultiPageRoute();
if (typeof initBanglaAutoLocalizer === 'function') initBanglaAutoLocalizer();
