import React, { createContext, useContext, useEffect, useState } from 'react';

export type Lang = 'bn' | 'en';
export type ThemeMode = 'light' | 'dark';

const DICT = {
  en: {
    brand: 'NayaGram Control',
    navOverview: 'Overview',
    navFlags: 'Feature Switches',
    navAnnouncements: 'Announcements',
    navReleases: 'Releases & Updates',
    navCommunity: 'Community Hub',
    navMetrics: 'Privacy-Safe Stats',
    navAndroid: 'Android Sync',
    signInGoogle: 'Sign in with Google',
    signOut: 'Sign Out',
    adminAccess: 'Admin Verified',
    viewerAccess: 'Community Account',
    guestMode: 'Public Preview',
    darkMode: 'Dark',
    lightMode: 'Light',
    seedDefaults: 'Initialize NayaGram Defaults',
    seeding: 'Initializing...',
    seededOk: 'NayaGram default configuration and feature modules initialized.',
    overviewTitle: 'Platform Operations Overview',
    overviewSubtitle:
      'Manage remote feature switches, official bilingual notices, Android update policies, and community feedback from one secure console.',
    kpiActiveFlags: 'Active Modules',
    kpiLiveNotices: 'Live Notices',
    kpiTargetVersion: 'Target Android Build',
    kpiOpenFeedback: 'Open Feedback',
    privacyBannerTitle: 'Google Play Privacy-First Architecture',
    privacyBannerBody:
      'NayaGram Control never reads private Telegram chats, phone numbers, or personal messages. Android clients only fetch public configuration and active notices.',
    quickActions: 'Quick Actions',
    openFlags: 'Manage Switches',
    openRelease: 'Edit Release Policy',
    openNotice: 'Post Announcement',
    openSync: 'View Android Endpoint',
    adminSignInPrompt: 'Sign in with your verified Google owner account (nghuzayfa@gmail.com) to publish live changes to NayaGram Android.',
    flagsTitle: 'Remote Feature Switches',
    flagsSubtitle: 'Enable, pause, or roll out NayaGram Android modules instantly without rebuilding the APK.',
    addFlag: 'New Switch',
    searchFlags: 'Search by module name or key...',
    allCategories: 'All',
    catCore: 'Core',
    catPrivacy: 'Privacy',
    catAudio: 'Audio',
    catUi: 'Interface',
    catExperimental: 'Experimental',
    enabled: 'Enabled',
    paused: 'Paused',
    rollout: 'Rollout',
    minBuild: 'Min Build',
    noFlagsTitle: 'No feature switches configured yet',
    noFlagsDesc: 'Initialize the 6 standard NayaGram Android modules or add a custom switch to begin.',
    announcementsTitle: 'Official In-App Announcements',
    announcementsSubtitle: 'Publish bilingual notices that appear inside NayaGram Hub with optional action links.',
    newAnnouncement: 'New Notice',
    active: 'Live',
    draft: 'Draft',
    priorityNormal: 'Normal',
    priorityImportant: 'Important',
    priorityCritical: 'Critical',
    noAnnouncementsTitle: 'No announcements published',
    noAnnouncementsDesc: 'Create a bilingual notice to inform NayaGram users about updates, fixes, or platform news.',
    previewInApp: 'Live NayaGram Hub Preview',
    releasesTitle: 'Android Release & Update Policy',
    releasesSubtitle: 'Control latest version metadata, soft or forced update notices, and emergency maintenance mode.',
    latestVersionName: 'Latest Version Name',
    latestVersionCode: 'Latest Build Code',
    minSupportedCode: 'Minimum Supported Build',
    updateMode: 'Update Policy',
    modeNone: 'Silent (No Prompt)',
    modeSoft: 'Soft Notice',
    modeForce: 'Force Update',
    playStoreUrl: 'Google Play Store URL',
    directApkUrl: 'GitHub Releases / APK URL',
    releaseNotesEn: 'Release Notes (English)',
    releaseNotesBn: 'Release Notes (Bangla)',
    maintenanceMode: 'Emergency Maintenance Mode',
    maintenanceHint: 'Show a maintenance notice banner inside NayaGram Hub when cloud endpoints are paused.',
    maintenanceEn: 'Maintenance Notice (English)',
    maintenanceBn: 'Maintenance Notice (Bangla)',
    saveRelease: 'Publish Release Config',
    saving: 'Saving...',
    savedOk: 'Saved to Firestore.',
    communityTitle: 'Community Feedback & Feature Voting',
    communitySubtitle: 'Collect user feature ideas, bug reports, and upvotes cleanly without exposing personal data.',
    submitFeedback: 'Submit Request',
    signInToSubmit: 'Sign in to Submit or Vote',
    typeFeature: 'Feature',
    typeBug: 'Bug Report',
    typeImprovement: 'Improvement',
    statusOpen: 'Open',
    statusPlanned: 'Planned',
    statusInProgress: 'In Progress',
    statusShipped: 'Shipped',
    statusClosed: 'Closed',
    visPublic: 'Public Board',
    visPrivate: 'Private to Admin',
    noFeedbackTitle: 'No feedback items match this filter',
    noFeedbackDesc: 'Users can submit feature ideas or bug reports and upvote requests they want built next.',
    adminReplyLabel: 'Official NayaGram Response',
    saveTriage: 'Save Response',
    metricsTitle: 'Privacy-Safe Platform Ledger',
    metricsSubtitle: 'Track daily active install snapshots, top Android versions, and regions with zero PII.',
    logSnapshot: 'Log Daily Snapshot',
    adminOnlyTitle: 'Administrator Access Required',
    adminOnlyDesc: 'Aggregated platform metrics are strictly protected by Firestore security rules for verified administrators.',
    noMetricsTitle: 'No snapshots recorded yet',
    noMetricsDesc: 'Record your first daily snapshot from Play Console or release telemetry to track growth over time.',
    androidTitle: 'NayaGram Android Integration',
    androidSubtitle: 'Direct Firestore REST endpoints and ready-to-paste client helper for NayaGramAndroid Step 2.',
    copy: 'Copy',
    copied: 'Copied',
    cancel: 'Cancel',
    save: 'Save',
    delete: 'Delete',
    edit: 'Edit',
    loading: 'Loading live Firestore data...',
  },
  bn: {
    brand: 'NayaGram কন্ট্রোল',
    navOverview: 'ওভারভিউ',
    navFlags: 'ফিচার সুইচ',
    navAnnouncements: 'অফিশিয়াল নোটিশ',
    navReleases: 'ভার্সন ও আপডেট',
    navCommunity: 'ফিডব্যাক ও ভোটিং',
    navMetrics: 'প্রাইভেসি-সেফ স্ট্যাটস',
    navAndroid: 'অ্যান্ড্রয়েড সিঙ্ক',
    signInGoogle: 'Google দিয়ে সাইন ইন করুন',
    signOut: 'সাইন আউট',
    adminAccess: 'অ্যাডমিন ভেরিফাইড',
    viewerAccess: 'কমিউনিটি অ্যাকাউন্ট',
    guestMode: 'পাবলিক প্রিভিউ',
    darkMode: 'ডার্ক',
    lightMode: 'লাইট',
    seedDefaults: 'NayaGram ডিফল্ট সেটআপ চালু করুন',
    seeding: 'সেটআপ হচ্ছে...',
    seededOk: 'NayaGram-এর প্রাথমিক কনফিগারেশন ও ফিচার সুইচ যুক্ত হয়েছে।',
    overviewTitle: 'প্ল্যাটফর্ম অপারেশনস ওভারভিউ',
    overviewSubtitle:
      'একই নিরাপদ কন্ট্রোল সেন্টার থেকে NayaGram Android-এর ফিচার সুইচ, বাংলা ও ইংরেজি নোটিশ, ভার্সন আপডেট এবং ইউজার ফিডব্যাক নিয়ন্ত্রণ করুন।',
    kpiActiveFlags: 'সক্রিয় মডিউল',
    kpiLiveNotices: 'লাইভ নোটিশ',
    kpiTargetVersion: 'টার্গেট অ্যান্ড্রয়েড বিল্ড',
    kpiOpenFeedback: 'চলমান ফিডব্যাক',
    privacyBannerTitle: 'Google Play প্রাইভেসি-ফার্স্ট আর্কিটেকচার',
    privacyBannerBody:
      'NayaGram কন্ট্রোল কখনোই ব্যবহারকারীর ব্যক্তিগত চ্যাট, ফোন নম্বর বা মেসেজ সংগ্রহ করে না। অ্যান্ড্রয়েড অ্যাপ কেবল পাবলিক কনফিগারেশন ও সক্রিয় নোটিশ পড়ে।',
    quickActions: 'দ্রুত কার্যক্রম',
    openFlags: 'সুইচ নিয়ন্ত্রণ করুন',
    openRelease: 'ভার্সন পলিসি সম্পাদনা',
    openNotice: 'নতুন নোটিশ প্রকাশ',
    openSync: 'অ্যান্ড্রয়েড এন্ডপয়েন্ট দেখুন',
    adminSignInPrompt: 'NayaGram Android-এ লাইভ পরিবর্তন প্রকাশ করতে আপনার ভেরিফাইড Google অ্যাডমিন অ্যাকাউন্ট (nghuzayfa@gmail.com) দিয়ে সাইন ইন করুন।',
    flagsTitle: 'রিমোট ফিচার সুইচ',
    flagsSubtitle: 'নতুন করে APK বিল্ড না করেই NayaGram Android-এর যেকোনো মডিউল চালু, বন্ধ বা ধাপে ধাপে রোলআউট করুন।',
    addFlag: 'নতুন সুইচ',
    searchFlags: 'মডিউলের নাম বা কী দিয়ে খুঁজুন...',
    allCategories: 'সবগুলো',
    catCore: 'কোর',
    catPrivacy: 'প্রাইভেসি',
    catAudio: 'অডিও',
    catUi: 'ইন্টারফেস',
    catExperimental: 'পরীক্ষামূলক',
    enabled: 'চালু আছে',
    paused: 'বন্ধ আছে',
    rollout: 'রোলআউট',
    minBuild: 'ন্যূনতম বিল্ড',
    noFlagsTitle: 'এখনো কোনো ফিচার সুইচ যোগ করা হয়নি',
    noFlagsDesc: 'শুরু করতে NayaGram-এর ৬টি মূল মডিউল এক ক্লিকে সেটআপ করুন অথবা নতুন সুইচ তৈরি করুন।',
    announcementsTitle: 'অফিশিয়াল ইন-অ্যাপ নোটিশ',
    announcementsSubtitle: 'অ্যাপের ভেতরের NayaGram Hub-এ দেখানোর জন্য বাংলা ও ইংরেজি নোটিশ ও লিংক বাটন প্রকাশ করুন।',
    newAnnouncement: 'নতুন নোটিশ',
    active: 'লাইভ',
    draft: 'ড্রাফট',
    priorityNormal: 'সাধারণ',
    priorityImportant: 'গুরুত্বপূর্ণ',
    priorityCritical: 'জরুরি',
    noAnnouncementsTitle: 'কোনো নোটিশ প্রকাশিত হয়নি',
    noAnnouncementsDesc: 'নতুন আপডেট বা গুরুত্বপূর্ণ তথ্য জানাতে প্রথম বাংলা ও ইংরেজি নোটিশ তৈরি করুন।',
    previewInApp: 'ইন-অ্যাপ NayaGram Hub প্রিভিউ',
    releasesTitle: 'অ্যান্ড্রয়েড ভার্সন ও আপডেট পলিসি',
    releasesSubtitle: 'সর্বশেষ ভার্সন নম্বর, সফট বা জরুরি আপডেট অ্যালার্ট এবং মেইনটেন্যান্স মোড নিয়ন্ত্রণ করুন।',
    latestVersionName: 'সর্বশেষ ভার্সন নাম',
    latestVersionCode: 'সর্বশেষ বিল্ড কোড',
    minSupportedCode: 'সর্বনিম্ন সাপোর্টেড বিল্ড',
    updateMode: 'আপডেট পলিসি',
    modeNone: 'সাধারণ (নোটিশ নেই)',
    modeSoft: 'সফট নোটিশ',
    modeForce: 'জরুরি আপডেট',
    playStoreUrl: 'Google Play Store লিংক',
    directApkUrl: 'GitHub Releases / APK লিংক',
    releaseNotesEn: 'রিলিজ নোট (ইংরেজি)',
    releaseNotesBn: 'রিলিজ নোট (বাংলা)',
    maintenanceMode: 'জরুরি মেইনটেন্যান্স মোড',
    maintenanceHint: 'ক্লাউড সার্ভিস রক্ষণাবেক্ষণের সময় NayaGram Hub-এ বিশেষ বার্তা প্রদর্শন করবে।',
    maintenanceEn: 'মেইনটেন্যান্স বার্তা (ইংরেজি)',
    maintenanceBn: 'মেইনটেন্যান্স বার্তা (বাংলা)',
    saveRelease: 'রিলিজ কনফিগ প্রকাশ করুন',
    saving: 'সংরক্ষণ হচ্ছে...',
    savedOk: 'Firestore-এ সফলভাবে সংরক্ষিত হয়েছে।',
    communityTitle: 'কমিউনিটি ফিডব্যাক ও ফিচার ভোটিং',
    communitySubtitle: 'ব্যক্তিগত তথ্য ছাড়াই ব্যবহারকারীদের নতুন ফিচার অনুরোধ, বাগ রিপোর্ট ও ভোট পরিচালনা করুন।',
    submitFeedback: 'অনুরোধ জমা দিন',
    signInToSubmit: 'জমা দিতে বা ভোট দিতে সাইন ইন করুন',
    typeFeature: 'ফিচার',
    typeBug: 'বাগ রিপোর্ট',
    typeImprovement: 'উন্নয়ন',
    statusOpen: 'খোলা',
    statusPlanned: 'পরিকল্পিত',
    statusInProgress: 'কাজ চলছে',
    statusShipped: 'প্রকাশিত',
    statusClosed: 'বন্ধ',
    visPublic: 'পাবলিক বোর্ড',
    visPrivate: 'শুধু অ্যাডমিনের জন্য',
    noFeedbackTitle: 'এই ফিল্টারে কোনো ফিডব্যাক পাওয়া যায়নি',
    noFeedbackDesc: 'ব্যবহারকারীরা এখান থেকে নতুন ফিচার প্রস্তাব বা বাগ রিপোর্ট জমা দিতে ও ভোট দিতে পারবেন।',
    adminReplyLabel: 'অফিশিয়াল NayaGram উত্তর',
    saveTriage: 'উত্তর সংরক্ষণ করুন',
    metricsTitle: 'প্রাইভেসি-সেফ প্ল্যাটফর্ম স্ট্যাটস',
    metricsSubtitle: 'কোনো ব্যক্তিগত তথ্য ছাড়াই দৈনিক সক্রিয় ডিভাইস, শীর্ষ ভার্সন ও দেশের সারাংশ সংরক্ষণ করুন।',
    logSnapshot: 'দৈনিক স্ট্যাটস যোগ করুন',
    adminOnlyTitle: 'অ্যাডমিন অনুমোদন প্রয়োজন',
    adminOnlyDesc: 'প্ল্যাটফর্ম স্ট্যাটস Firestore সিকিউরিটি রুল দ্বারা শুধুমাত্র ভেরিফাইড অ্যাডমিনের জন্য সংরক্ষিত।',
    noMetricsTitle: 'এখনো কোনো স্ট্যাটস যুক্ত করা হয়নি',
    noMetricsDesc: 'অগ্রগতি পর্যবেক্ষণ করতে Play Console বা রিলিজ ডেটা থেকে প্রথম দৈনিক স্ট্যাটস যোগ করুন।',
    androidTitle: 'NayaGram Android ইন্টিগ্রেশন',
    androidSubtitle: 'ধাপ ২-এর জন্য সরাসরি Firestore REST এন্ডপয়েন্ট এবং NayaGramAndroid জাভা ক্লায়েন্ট কোড।',
    copy: 'কপি করুন',
    copied: 'কপি হয়েছে',
    cancel: 'বাতিল',
    save: 'সংরক্ষণ',
    delete: 'মুছুন',
    edit: 'সম্পাদনা',
    loading: 'Firestore থেকে লাইভ ডেটা লোড হচ্ছে...',
  },
} as const;

export type TranslationKey = keyof typeof DICT.en;

interface I18nContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  theme: ThemeMode;
  setTheme: (t: ThemeMode) => void;
  toggleTheme: () => void;
  t: (key: TranslationKey) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = localStorage.getItem('ng_control_lang');
    return saved === 'en' || saved === 'bn' ? saved : 'bn';
  });

  const [theme, setThemeState] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('ng_control_theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return 'dark';
  });

  useEffect(() => {
    localStorage.setItem('ng_control_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('ng_control_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const t = (key: TranslationKey): string => DICT[lang][key] ?? DICT.en[key];

  return (
    <I18nContext.Provider
      value={{
        lang,
        setLang: setLangState,
        toggleLang: () => setLangState((prev) => (prev === 'bn' ? 'en' : 'bn')),
        theme,
        setTheme: setThemeState,
        toggleTheme: () => setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark')),
        t,
      }}
    >
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
}
