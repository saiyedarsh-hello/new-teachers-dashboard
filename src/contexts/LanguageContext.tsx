import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Language, Translations } from '../types';

const languages: Language[] = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
  { code: 'pa', name: 'ਪੰਜਾਬੀ', flag: '🇮🇳' }
];

const translations: Translations = {
  // Navigation & Main
  dashboard: {
    en: 'Teacher Dashboard',
    hi: 'शिक्षक डैशबोर्ड',
    pa: 'ਅਧਿਆਪਕ ਡੈਸ਼ਬੋਰਡ'
  },
  students: {
    en: 'Students',
    hi: 'छात्र',
    pa: 'ਵਿਦਿਆਰਥੀ'
  },
  performance: {
    en: 'Performance',
    hi: 'प्रदर्शन',
    pa: 'ਪ੍ਰਦਰਸ਼ਨ'
  },
  timetable: {
    en: 'Timetable',
    hi: 'समय सारणी',
    pa: 'ਸਮਾਂ ਸਾਰਣੀ'
  },
  announcement: {
    en: 'Announcement',
    hi: 'घोषणा',
    pa: 'ਘੋਸ਼ਣਾ'
  },
  resources: {
    en: 'Resources',
    hi: 'संसाधन',
    pa: 'ਸਰੋਤ'
  },
  homework: {
    en: 'Homework',
    hi: 'गृहकार्य',
    pa: 'ਘਰ ਦਾ ਕੰਮ'
  },
  selectClass: {
    en: 'Select Class',
    hi: 'कक्षा चुनें',
    pa: 'ਜਮਾਤ ਚੁਣੋ'
  },
  attendance: {
    en: 'Attendance',
    hi: 'उपस्थिति',
    pa: 'ਹਾਜ਼ਰੀ'
  },
  mathematics: {
    en: 'Mathematics',
    hi: 'गणित',
    pa: 'ਗਣਿਤ'
  },
  science: {
    en: 'Science',
    hi: 'विज्ञान',
    pa: 'ਵਿਗਿਆਨ'
  },
  english: {
    en: 'English',
    hi: 'अंग्रेजी',
    pa: 'ਅੰਗਰੇਜ਼ੀ'
  },
  physics: {
    en: 'Physics',
    hi: 'भौतिकी',
    pa: 'ਭੌਤਿਕ ਵਿਗਿਆਨ'
  },

  // App Component
  welcomeBack: {
    en: 'Welcome back',
    hi: 'वापसी पर स्वागत है',
    pa: 'ਵਾਪਸੀ ਤੇ ਸਵਾਗਤ ਹੈ'
  },
  overview: {
    en: 'Overview',
    hi: 'अवलोकन',
    pa: 'ਸੰਖੇਪ'
  },
  whatsHappening: {
    en: "Here's what's happening in your classes today.",
    hi: 'आज आपकी कक्षाओं में क्या हो रहा है।',
    pa: 'ਅੱਜ ਤੁਹਾਡੀਆਂ ਕਲਾਸਾਂ ਵਿੱਚ ਕੀ ਹੋ ਰਿਹਾ ਹੈ।'
  },
  recentAnnouncements: {
    en: 'Recent Announcements',
    hi: 'हाल की घोषणाएं',
    pa: 'ਹਾਲੀਆ ਘੋਸ਼ਣਾਵਾਂ'
  },
  parentTeacherMeeting: {
    en: 'Parent-teacher meeting scheduled for next Friday.',
    hi: 'अगले शुक्रवार के लिए अभिभावक-शिक्षक बैठक निर्धारित।',
    pa: 'ਅਗਲੇ ਸ਼ੁੱਕਰਵਾਰ ਲਈ ਮਾਤਾ-ਪਿਤਾ ਅਧਿਆਪਕ ਮੀਟਿੰਗ ਨਿਰਧਾਰਤ।'
  },
  scienceProject: {
    en: 'Science project submissions due next Monday.',
    hi: 'विज्ञान परियोजना प्रस्तुतियां अगले सोमवार तक जमा करनी हैं।',
    pa: 'ਸਾਇੰਸ ਪ੍ਰੋਜੈਕਟ ਸਬਮਿਸ਼ਨ ਅਗਲੇ ਸੋਮਵਾਰ ਤੱਕ ਦੇਣੀਆਂ ਹਨ।'
  },
  fieldTrip: {
    en: 'Field trip planned for next month.',
    hi: 'अगले महीने के लिए शैक्षिक भ्रमण की योजना बनाई गई।',
    pa: 'ਅਗਲੇ ਮਹੀਨੇ ਲਈ ਫੀਲਡ ਟ੍ਰਿਪ ਦੀ ਯੋਜਨਾ ਬਣਾਈ ਗਈ।'
  },

  // Homework Manager
  manager: {
    en: 'Manager',
    hi: 'प्रबंधक',
    pa: 'ਮੈਨੇਜਰ'
  },
  all: {
    en: 'All',
    hi: 'सभी',
    pa: 'ਸਾਰੇ'
  },
  pending: {
    en: 'Pending',
    hi: 'लंबित',
    pa: 'ਬਕਾਇਆ'
  },
  submitted: {
    en: 'Submitted',
    hi: 'सबमिट किया गया',
    pa: 'ਸਬਮਿਟ ਕੀਤਾ ਗਿਆ'
  },
  newAssignment: {
    en: 'New Assignment',
    hi: 'नया असाइनमेंट',
    pa: 'ਨਵਾਂ ਅਸਾਈਨਮੈਂਟ'
  },
  assignments: {
    en: 'Assignments',
    hi: 'असाइनमेंट',
    pa: 'ਅਸਾਈਨਮੈਂਟ'
  },
  assignmentsCount: {
    en: 'assignments',
    hi: 'असाइनमेंट',
    pa: 'ਅਸਾਈਨਮੈਂਟ'
  },

  // Assignment Modal
  newAssignmentTitle: {
    en: 'New Assignment',
    hi: 'नया असाइनमेंट',
    pa: 'ਨਵਾਂ ਅਸਾਈਨਮੈਂਟ'
  },
  clickToSelect: {
    en: 'Click to select or drag and drop files here',
    hi: 'फ़ाइलें चुनने के लिए क्लिक करें या यहां खींचें और छोड़ें',
    pa: 'ਫਾਈਲਾਂ ਚੁਣਨ ਲਈ ਕਲਿੱਕ ਕਰੋ ਜਾਂ ਇੱਥੇ ਖਿੱਚੋ ਅਤੇ ਛੱਡੋ'
  },
  filesSelected: {
    en: 'file(s) selected',
    hi: 'फ़ाइल(ें) चुनी गईं',
    pa: 'ਫਾਈਲ(ਾਂ) ਚੁਣੀਆਂ ਗਈਆਂ'
  },
  supportsFiles: {
    en: 'Supports: PDF, DOC, DOCX, PPT, PPTX, Images, Videos',
    hi: 'समर्थन करता है: PDF, DOC, DOCX, PPT, PPTX, चित्र, वीडियो',
    pa: 'ਸਮਰਥਨ ਕਰਦਾ ਹੈ: PDF, DOC, DOCX, PPT, PPTX, ਚਿੱਤਰ, ਵੀਡੀਓ'
  },
  selectedFiles: {
    en: 'Selected Files:',
    hi: 'चुनी गई फाइलें:',
    pa: 'ਚੁਣੀਆਂ ਗਈਆਂ ਫਾਈਲਾਂ:'
  },
  class: {
    en: 'Class',
    hi: 'कक्षा',
    pa: 'ਜਮਾਤ'
  },
  dueDate: {
    en: 'Due Date',
    hi: 'नियत तारीख',
    pa: 'ਅਖੀਰਲੀ ਤਾਰੀਖ'
  },
  cancel: {
    en: 'Cancel',
    hi: 'रद्द करें',
    pa: 'ਰੱਦ ਕਰੋ'
  },
  createAssignment: {
    en: 'Create Assignment',
    hi: 'असाइनमेंट बनाएं',
    pa: 'ਅਸਾਈਨਮੈਂਟ ਬਣਾਓ'
  },
  pleaseSelectFile: {
    en: 'Please select at least one file and set a due date',
    hi: 'कृपया कम से कम एक फाइल चुनें और नियत तारीख निर्धारित करें',
    pa: 'ਕਿਰਪਾ ਕਰਕੇ ਘੱਟੋ ਘੱਟ ਇੱਕ ਫਾਈਲ ਚੁਣੋ ਅਤੇ ਅਖੀਰਲੀ ਤਾਰੀਖ ਨਿਰਧਾਰਤ ਕਰੋ'
  },

  // Class Selector
  classLabel: {
    en: 'Class',
    hi: 'कक्षा',
    pa: 'ਜਮਾਤ'
  },

  // Sidebar
  eduBoard: {
    en: 'EduBoard',
    hi: 'एजुकेशन बोर्ड',
    pa: 'ਸਿੱਖਿਆ ਬੋਰਡ'
  },

  // General
  general: {
    en: 'General',
    hi: 'सामान्य',
    pa: 'ਆਮ'
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  languages: Language[];
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(languages[0]);

  const t = (key: string): string => {
    return translations[key]?.[language.code] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, languages, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};