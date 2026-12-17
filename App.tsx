import React, { useState, useEffect } from 'react';
import { View, StyleSheet, StatusBar, useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ThemeMode, DarkThemeColors, LightThemeColors } from './src/theme/colors';
import {
  Language,
  UserProgress,
  Question,
  UserProfile,
  QuizQuestionResult,
  ExamHistoryEntry,
} from './src/types';
import { OnboardingScreen } from './src/screens/OnboardingScreen';
import { AuthScreen } from './src/screens/AuthScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { QuizScreen } from './src/screens/QuizScreen';
import { AiTutorScreen } from './src/screens/AiTutorScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { TicketsScreen } from './src/screens/TicketsScreen';
import { RoadSignsScreen } from './src/screens/RoadSignsScreen';
import { AutodromeScreen } from './src/screens/AutodromeScreen';
import { CheatsheetsScreen } from './src/screens/CheatsheetsScreen';
import { TrafficRulesScreen } from './src/screens/TrafficRulesScreen';
import { ExamCentersScreen } from './src/screens/ExamCentersScreen';
import { TopicsScreen } from './src/screens/TopicsScreen';
import { LessonsScreen } from './src/screens/LessonsScreen';
import { ResultsScreen } from './src/screens/ResultsScreen';
import { BottomNavBar, MainTab } from './src/components/BottomNavBar';
import { ExamEngine } from './src/data/realExamBank';
import { AiService } from './src/services/aiService';
import { deleteRegisteredAccount } from './src/services/accountStorage';

type ScreenState =
  | 'onboarding'
  | 'auth'
  | 'home'
  | 'lessons'
  | 'results'
  | 'tickets'
  | 'topics'
  | 'signs'
  | 'autodrome'
  | 'cheatsheets'
  | 'rules'
  | 'centers'
  | 'quiz'
  | 'ai-tutor'
  | 'profile';

const USER_PROFILE_STORAGE_KEY = '@avtotest_user_profile_v1';
const ONBOARDING_DONE_KEY = '@avtotest_onboarding_done_v1';
const STUDY_PROGRESS_STORAGE_KEY = '@avtotest_study_progress_v1';
const EXAM_HISTORY_STORAGE_KEY = '@avtotest_exam_history_v1';

interface StoredStudyProgress extends UserProgress {
  studyStartedAt: string | null;
}

const defaultProgress: UserProgress = {
  totalSolved: 0,
  correctCount: 0,
  wrongCount: 0,
  dailyGoal: 20,
  savedQuestionIds: [],
  wrongQuestionIds: [],
  masteredQuestionIds: [],
};

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === 'string');

const isNonNegativeInteger = (value: unknown): value is number =>
  typeof value === 'number' && Number.isInteger(value) && value >= 0;

const isStoredStudyProgress = (value: unknown): value is StoredStudyProgress => {
  if (!value || typeof value !== 'object') return false;
  const stored = value as Record<string, unknown>;
  const numberFields = [
    'totalSolved',
    'correctCount',
    'wrongCount',
    'dailyGoal',
  ];

  return (
    numberFields.every((field) => isNonNegativeInteger(stored[field])) &&
    isStringArray(stored.savedQuestionIds) &&
    isStringArray(stored.wrongQuestionIds) &&
    isStringArray(stored.masteredQuestionIds) &&
    (stored.studyStartedAt === null ||
      (typeof stored.studyStartedAt === 'string' &&
        Number.isFinite(Date.parse(stored.studyStartedAt))))
  );
};

let studyProgressWriteQueue: Promise<void> = Promise.resolve();

const persistStudyProgress = (progress: StoredStudyProgress) => {
  studyProgressWriteQueue = studyProgressWriteQueue.then(async () => {
    try {
      await AsyncStorage.setItem(
        STUDY_PROGRESS_STORAGE_KEY,
        JSON.stringify(progress)
      );
    } catch (err) {
      console.warn('Failed to persist study progress', err);
    }
  });
  return studyProgressWriteQueue;
};

const persistExamHistory = (history: ExamHistoryEntry[]) => {
  void AsyncStorage.setItem(EXAM_HISTORY_STORAGE_KEY, JSON.stringify(history)).catch((err) => {
    console.warn('Failed to persist exam history', err);
  });
};

const defaultUserProfile: UserProfile = {
  isLoggedIn: false,
  firstName: '',
  lastName: '',
  phone: '+998 ',
  birthDate: {
    day: 15,
    month: 5,
    year: 2002,
  },
};

export default function App() {
  const systemColorScheme = useColorScheme();
  const [currentScreen, setCurrentScreen] = useState<ScreenState>('onboarding');
  const [returnScreen, setReturnScreen] = useState<ScreenState>('home');
  const [language, setLanguage] = useState<Language>('uz-lat');
  const [themeMode, setThemeMode] = useState<ThemeMode>('dark');
  const [fontScale, setFontScale] = useState<number>(1.0);
  const [isOfflineMode, setIsOfflineMode] = useState<boolean>(false);

  const [userProfile, setUserProfile] = useState<UserProfile>(defaultUserProfile);
  const [studyStartedAt, setStudyStartedAt] = useState<string | null>(null);
  const [isStudyProgressLoaded, setIsStudyProgressLoaded] = useState(false);
  const [progress, setProgress] = useState<UserProgress>(defaultProgress);
  const [examHistory, setExamHistory] = useState<ExamHistoryEntry[]>([]);

  useEffect(() => {
    const loadInitialState = async () => {
      try {
        const [savedProfile, onboardingDone] = await Promise.all([
          AsyncStorage.getItem(USER_PROFILE_STORAGE_KEY),
          AsyncStorage.getItem(ONBOARDING_DONE_KEY),
        ]);

        let isLoggedIn = false;
        if (savedProfile) {
          const parsed = JSON.parse(savedProfile);
          if (parsed && typeof parsed === 'object') {
            setUserProfile(parsed);
            isLoggedIn = Boolean(parsed.isLoggedIn);
          }
        }

        if (isLoggedIn) {
          setCurrentScreen('home');
        } else if (onboardingDone === 'true') {
          setCurrentScreen('auth');
        }
      } catch (err) {
        console.warn('Failed to load initial state from storage', err);
      }
    };
    loadInitialState();
  }, []);

  useEffect(() => {
    const loadStudyProgress = async () => {
      try {
        const [saved, savedHistory] = await Promise.all([
          AsyncStorage.getItem(STUDY_PROGRESS_STORAGE_KEY),
          AsyncStorage.getItem(EXAM_HISTORY_STORAGE_KEY),
        ]);
        if (saved) {
          const parsed: unknown = JSON.parse(saved);
          if (isStoredStudyProgress(parsed)) {
            const { studyStartedAt: savedStartedAt, ...savedProgress } = parsed;
            setProgress(savedProgress);
            setStudyStartedAt(savedStartedAt);
          } else {
            console.warn('Stored study progress has an invalid format');
          }
        }
        if (savedHistory) {
          const parsedHistory: unknown = JSON.parse(savedHistory);
          if (Array.isArray(parsedHistory)) {
            setExamHistory(parsedHistory as ExamHistoryEntry[]);
          }
        }
      } catch (err) {
        console.warn('Failed to load study progress from storage', err);
      } finally {
        setIsStudyProgressLoaded(true);
      }
    };
    loadStudyProgress();
  }, []);

  const handleSaveProfile = async (newProfile: UserProfile) => {
    setUserProfile(newProfile);
    try {
      await AsyncStorage.setItem(USER_PROFILE_STORAGE_KEY, JSON.stringify(newProfile));
    } catch (err) {
      console.warn('Failed to persist user profile', err);
    }
  };

  const handleLogoutProfile = async () => {
    setUserProfile(defaultUserProfile);
    try {
      await AsyncStorage.removeItem(USER_PROFILE_STORAGE_KEY);
    } catch (err) {
      console.warn('Failed to remove user profile', err);
    }
    setCurrentScreen('auth');
  };

  const handleDeleteAccount = async () => {
    try {
      await deleteRegisteredAccount(userProfile.phone);
      await AsyncStorage.multiRemove([
        USER_PROFILE_STORAGE_KEY,
        STUDY_PROGRESS_STORAGE_KEY,
        EXAM_HISTORY_STORAGE_KEY,
      ]);
      setUserProfile(defaultUserProfile);
      setProgress(defaultProgress);
      setExamHistory([]);
      setStudyStartedAt(null);
      setCurrentScreen('auth');
    } catch (err) {
      console.warn('Failed to delete account and local data', err);
      alert(
        language === 'ru'
          ? 'Не удалось удалить аккаунт. Попробуйте ещё раз.'
          : language === 'uz-cyr'
            ? 'Аккаунтни ўчириб бўлмади. Қайта уриниб кўринг.'
            : 'Akkauntni o‘chirib bo‘lmadi. Qayta urinib ko‘ring.'
      );
    }
  };

  const [currentTicketNum, setCurrentTicketNum] = useState<number>(1);
  const [activeQuestions, setActiveQuestions] = useState<Question[]>(() =>
    ExamEngine.getTicketQuestions(1, 'uz-lat')
  );
  const [activeTicketTitle, setActiveTicketTitle] = useState<string>('Bilet 1');

  useEffect(() => {
    if (
      !isStudyProgressLoaded ||
      currentScreen !== 'quiz' ||
      studyStartedAt !== null
    ) {
      return;
    }

    const startedAt = new Date().toISOString();
    setStudyStartedAt(startedAt);
    void persistStudyProgress({ ...progress, studyStartedAt: startedAt });
  }, [currentScreen, isStudyProgressLoaded, progress, studyStartedAt]);

  // Hozirgi aktiv ranglar palitrasi (Dark / Light / System)
  const isDark =
    themeMode === 'dark' || (themeMode === 'system' && systemColorScheme === 'dark');
  const themeColors = isDark ? DarkThemeColors : LightThemeColors;

  const handleToggleOfflineMode = (enabled: boolean) => {
    setIsOfflineMode(enabled);
    AiService.setOfflineMode(enabled);
  };

  const handleLanguageChange = (newLang: Language) => {
    setLanguage(newLang);
    setActiveQuestions(ExamEngine.getTicketQuestions(currentTicketNum, newLang));
  };

  const handleOnboardingComplete = (selectedLang: Language) => {
    handleLanguageChange(selectedLang);
    AsyncStorage.setItem(ONBOARDING_DONE_KEY, 'true').catch(() => {});
    setCurrentScreen(userProfile.isLoggedIn ? 'home' : 'auth');
  };

  const getTicketName = (num: number, lang: Language) => {
    if (lang === 'ru') return `Билет ${num}`;
    if (lang === 'uz-cyr') return `Билет ${num}`;
    return `Bilet ${num}`;
  };

  const handleStartTicket = (ticketNumber: number) => {
    setCurrentTicketNum(ticketNumber);
    const qList = ExamEngine.getTicketQuestions(ticketNumber, language);
    setActiveQuestions(qList);
    setActiveTicketTitle(getTicketName(ticketNumber, language));
    setCurrentScreen('quiz');
  };

  const handleStartRealExam = () => {
    const examQuestions = ExamEngine.getRealExamQuestions(language);
    setActiveQuestions(examQuestions);
    const title =
      language === 'ru'
        ? 'Реальный экзамен (20 вопросов)'
        : language === 'uz-cyr'
        ? 'Реал Имтиҳон (20 савол)'
        : 'Real Imtihon (20 savol)';
    setActiveTicketTitle(title);
    setCurrentScreen('quiz');
  };

  const handleStartTrickyQuestions = () => {
    const qList = ExamEngine.getTrickyQuestions(language);
    setActiveQuestions(qList);
    const title =
      language === 'ru'
        ? 'Сложные и частые вопросы'
        : language === 'uz-cyr'
        ? 'Чалғитувчи ва мураккаб саволлар'
        : 'Chalg\'ituvchi va murakkab savollar';
    setActiveTicketTitle(title);
    setCurrentScreen('quiz');
  };

  const handleStartNumberQuestions = () => {
    const qList = ExamEngine.getNumberQuestions(language);
    setActiveQuestions(qList);
    const title =
      language === 'ru'
        ? 'Числовые вопросы (Скорости и дистанции)'
        : language === 'uz-cyr'
        ? 'Рақамли саволлар (Тезлик ва масофалар)'
        : 'Raqamli savollar (Tezlik va masofalar)';
    setActiveTicketTitle(title);
    setCurrentScreen('quiz');
  };

  const handleStartMarathon = () => {
    const qList = ExamEngine.getMarathonQuestions(50, language);
    setActiveQuestions(qList);
    const title =
      language === 'ru'
        ? 'Марафон (50 вопросов)'
        : language === 'uz-cyr'
        ? 'Марафон (50 талик тест)'
        : 'Marafon (50 talik test)';
    setActiveTicketTitle(title);
    setCurrentScreen('quiz');
  };

  const handleStartTopicQuiz = (topicId: string, topicName: string) => {
    const qList = ExamEngine.getTopicQuestions(topicId, language);
    setActiveQuestions(qList);
    setActiveTicketTitle(topicName);
    setCurrentScreen('quiz');
  };

  const handleQuizFinish = (results: QuizQuestionResult[]) => {
    const masteredQuestionIds = new Set(progress.masteredQuestionIds);
    const wrongQuestionIds = new Set(progress.wrongQuestionIds);
    let correctCount = 0;
    let wrongCount = 0;

    results.forEach(({ questionId, isCorrect }) => {
      if (isCorrect) {
        correctCount += 1;
        masteredQuestionIds.add(questionId);
        wrongQuestionIds.delete(questionId);
      } else {
        wrongCount += 1;
        masteredQuestionIds.delete(questionId);
        wrongQuestionIds.add(questionId);
      }
    });

    const updatedProgress: UserProgress = {
      ...progress,
      totalSolved: progress.totalSolved + results.length,
      correctCount: progress.correctCount + correctCount,
      wrongCount: progress.wrongCount + wrongCount,
      masteredQuestionIds: Array.from(masteredQuestionIds),
      wrongQuestionIds: Array.from(wrongQuestionIds),
    };

    setProgress(updatedProgress);
    void persistStudyProgress({
      ...updatedProgress,
      studyStartedAt,
    });

    if (results.length > 0) {
      const isRealExam = /imtihon|экзамен|imтиҳon/i.test(activeTicketTitle);
      const historyEntry: ExamHistoryEntry = {
        id: `${Date.now()}_${currentTicketNum}`,
        kind: isRealExam ? 'real-exam' : 'other',
        title: activeTicketTitle,
        correctCount,
        totalCount: results.length,
        completedAt: new Date().toISOString(),
        ticketNumber: isRealExam ? undefined : (activeQuestions[0]?.ticketNumber ?? currentTicketNum),
      };
      if (!isRealExam && historyEntry.ticketNumber) {
        historyEntry.kind = 'ticket';
      }
      const updatedHistory = [historyEntry, ...examHistory].slice(0, 30);
      setExamHistory(updatedHistory);
      persistExamHistory(updatedHistory);
    }
    setCurrentScreen('home');
  };

  const handleResetProgress = () => {
    setProgress(defaultProgress);
    setExamHistory([]);
    setStudyStartedAt(null);
    void persistStudyProgress({
      ...defaultProgress,
      studyStartedAt: null,
    });
    void AsyncStorage.removeItem(EXAM_HISTORY_STORAGE_KEY).catch((err) => {
      console.warn('Failed to reset exam history', err);
    });
    const msg =
      language === 'ru'
        ? 'Прогресс успешно сброшен!'
        : language === 'uz-cyr'
        ? 'Прогресс муваффақиятли қайта бошланди!'
        : 'Progres muvaffaqiyatli qayta boshlandi!';
    alert(msg);
  };

  return (
    <View style={[styles.container, { backgroundColor: themeColors.background }]}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={themeColors.background}
      />

      {/* 1. ONBOARDING (KIRISH VA TIL TANLASH) */}
      {currentScreen === 'onboarding' && (
        <OnboardingScreen
          initialLanguage={language}
          themeColors={themeColors}
          isDark={isDark}
          onToggleTheme={() => setThemeMode(isDark ? 'light' : 'dark')}
          onLanguageChange={handleLanguageChange}
          onComplete={handleOnboardingComplete}
        />
      )}

      {/* 1.5. LOGIN VA RO'YXATDAN O'TISH */}
      {currentScreen === 'auth' && (
        <AuthScreen
          language={language}
          themeColors={themeColors}
          isDark={isDark}
          onToggleTheme={() => setThemeMode(isDark ? 'light' : 'dark')}
          onAuthSuccess={(profile) => {
            handleSaveProfile(profile);
            setCurrentScreen('home');
          }}
        />
      )}

      {/* 2. ASOSIY BOSHQARUV PANELI (HOME) */}
      {currentScreen === 'home' && (
        <HomeScreen
          progress={progress}
          studyStartedAt={studyStartedAt}
          language={language}
          userProfile={userProfile}
          themeColors={themeColors}
          fontScale={fontScale}
          onStartQuiz={() => handleStartTicket(1)}
          onOpenAiTutor={() => setCurrentScreen('ai-tutor')}
          onOpenProfile={() => setCurrentScreen('profile')}
          onSelectTopic={(topicId) => {
            switch (topicId) {
              case 'mavzular':
                setCurrentScreen('topics');
                break;
              case 'biletlar':
                setCurrentScreen('tickets');
                break;
              case '50-100':
                handleStartMarathon();
                break;
              case 'real-exam':
                handleStartRealExam();
                break;
              case 'tricky':
                handleStartTrickyQuestions();
                break;
              case 'saved':
                handleStartTicket(1);
                break;
              case 'signs':
                setCurrentScreen('signs');
                break;
              case 'numbers':
                handleStartNumberQuestions();
                break;
              case 'cheatsheet':
                setCurrentScreen('cheatsheets');
                break;
              case 'avtodrom-exercises':
              case 'avtodrom':
                setCurrentScreen('autodrome');
                break;
              case 'rules':
              case 'darslik':
                setCurrentScreen('rules');
                break;
              case 'centers':
                setCurrentScreen('centers');
                break;
              case 'oktagon':
                handleStartRealExam();
                break;
              default:
                handleStartTicket(1);
                break;
            }
          }}
        />
      )}

      {/* 3. MAVZULAR RO'YXATI */}
      {currentScreen === 'topics' && (
        <TopicsScreen
          language={language}
          onBack={() => setCurrentScreen('home')}
          onSelectTopic={handleStartTopicQuiz}
        />
      )}

      {/* 4. BILETLAR (1 - 62) */}
      {currentScreen === 'tickets' && (
        <TicketsScreen
          language={language}
          onBack={() => setCurrentScreen('home')}
          onSelectTicket={handleStartTicket}
        />
      )}

      {/* 5. YO'L BELGILARI KATALOGI */}
      {currentScreen === 'signs' && (
        <RoadSignsScreen
          language={language}
          onBack={() => setCurrentScreen(returnScreen)}
        />
      )}

      {/* 6. AVTODROM AMALIYOT MASHQLARI */}
      {currentScreen === 'autodrome' && (
        <AutodromeScreen
          language={language}
          onBack={() => setCurrentScreen(returnScreen)}
        />
      )}

      {/* 7. SHPARGALKALAR VA MUHIM ESLATMALAR */}
      {currentScreen === 'cheatsheets' && (
        <CheatsheetsScreen
          language={language}
          onBack={() => setCurrentScreen(returnScreen)}
        />
      )}

      {/* 8. YO'L HARAKATI QOIDALARI */}
      {currentScreen === 'rules' && (
        <TrafficRulesScreen
          language={language}
          onBack={() => setCurrentScreen(returnScreen)}
        />
      )}

      {/* 9. RASMIY IMTIHON MARKAZLARI */}
      {currentScreen === 'centers' && (
        <ExamCentersScreen
          language={language}
          onBack={() => setCurrentScreen('home')}
        />
      )}

      {/* 10. TEST YECHISH (QUIZ) */}
      {currentScreen === 'quiz' && (
        <QuizScreen
          key={`${activeTicketTitle}_${language}`}
          questions={activeQuestions}
          language={language}
          ticketTitle={activeTicketTitle}
          onBack={() => setCurrentScreen('home')}
          onFinish={handleQuizFinish}
        />
      )}

      {/* 11. AI USTOZ BILAN SUHBAT */}
      {currentScreen === 'ai-tutor' && (
        <AiTutorScreen
          language={language}
          onBack={() => setCurrentScreen('home')}
        />
      )}

      {/* 12. PROFIL VA SOZLAMALAR */}
      {currentScreen === 'profile' && (
        <ProfileScreen
          language={language}
          userProfile={userProfile}
          themeMode={themeMode}
          themeColors={themeColors}
          fontScale={fontScale}
          isOfflineMode={isOfflineMode}
          onSelectLanguage={handleLanguageChange}
          onSelectThemeMode={setThemeMode}
          onSelectFontScale={setFontScale}
          onToggleOfflineMode={handleToggleOfflineMode}
          onSaveProfile={handleSaveProfile}
          onLogoutProfile={handleLogoutProfile}
          onDeleteAccount={handleDeleteAccount}
          onBack={() => setCurrentScreen('home')}
          onResetProgress={handleResetProgress}
        />
      )}

      {/* 13. DARSLAR */}
      {currentScreen === 'lessons' && (
        <LessonsScreen
          language={language}
          userProfile={userProfile}
          themeColors={themeColors}
          fontScale={fontScale}
          onOpenProfile={() => setCurrentScreen('profile')}
          onSelectTopic={(topicId) => {
            setReturnScreen('lessons');
            if (topicId === 'signs') setCurrentScreen('signs');
            else if (topicId === 'rules') setCurrentScreen('rules');
            else if (topicId === 'cheatsheet') setCurrentScreen('cheatsheets');
            else if (topicId === 'avtodrom') setCurrentScreen('autodrome');
            else setCurrentScreen('topics');
          }}
        />
      )}

      {/* 14. NATIJALAR */}
      {currentScreen === 'results' && (
        <ResultsScreen
          language={language}
          progress={progress}
          userProfile={userProfile}
          themeColors={themeColors}
          fontScale={fontScale}
          examHistory={examHistory}
          onOpenProfile={() => setCurrentScreen('profile')}
          onStartTicket={handleStartTicket}
          onStartRealExam={handleStartRealExam}
        />
      )}

      {/* PASTKI NAVIGATSIYA PANELI */}
      {(currentScreen === 'home' ||
        currentScreen === 'lessons' ||
        currentScreen === 'results' ||
        currentScreen === 'profile') && (
        <BottomNavBar
          activeTab={currentScreen as MainTab}
          language={language}
          themeColors={themeColors}
          onSelectTab={(tab) => setCurrentScreen(tab)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
