import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Modal,
  Image,
} from 'react-native';
import { ThemeColors, DarkThemeColors } from '../theme/colors';
import { CreativeBackground } from '../components/CreativeBackground';
import { UserProgress, Language, UserProfile } from '../types';

interface HomeScreenProps {
  progress: UserProgress;
  studyStartedAt?: string | null;
  language: Language;
  userProfile?: UserProfile;
  themeColors?: ThemeColors;
  fontScale?: number;
  onStartQuiz: () => void;
  onOpenAiTutor: () => void;
  onOpenProfile: () => void;
  onSelectTopic: (topicId: string) => void;
}

const HOME_TEXT: Record<Language, Record<string, string>> = {
  'uz-lat': {
    appName: 'AvtoTest AI',
    greeting: 'XAYRLI KUN',
    headline: 'Bugun yangi natija\nqilishga tayyormisiz?',
    days: 'kun',
    weeklyGoal: 'Haftalik maqsad',
    heroTitle: 'Yo‘l qoidalarini\nmukammal o‘rganing',
    heroSub: 'Bugun atigi 10 daqiqa shug‘ullansangiz, seriyangiz davom etadi.',
    continueBtn: 'Darsni davom ettirish',
    solvedLabel: 'savol yechildi',
    accuracyLabel: 'aniqlik',
    certLabel: 'bilet',
    forYou: 'SIZ UCHUN',
    quickSections: 'Tezkor bo‘limlar',
    allBtn: 'Barchasi',
    topics: 'Mavzular',
    topicsSub: '84 ta bo‘lim',
    tickets: 'Biletlar',
    ticketsSub: '62 ta bilet',
    realExam: 'Real imtihon',
    realExamSub: 'Yangi sinov',
    mistakes: 'Xatolar ustida',
    mistakesSub: 'ta savol',
    aiEyebrow: 'AI MURABBIY',
    aiTitle: 'Sizning shaxsiy ustozingiz',
    aiSub: 'Qiyin savolni yuboring — AI sizga sodda va tez tushuntirib beradi.',
  },
  'uz-cyr': {
    appName: 'AvtoTest AI',
    greeting: 'ХАЙРЛИ КУН',
    headline: 'Бугун янги натижа\nқилишга тайёрмисиз?',
    days: 'кун',
    weeklyGoal: 'Ҳафталик мақсад',
    heroTitle: 'Йўл қоидаларини\nмукаммал ўрганинг',
    heroSub: 'Бугун атиги 10 дақиқа шуғуллансангиз, сериянгиз давом этади.',
    continueBtn: 'Дарсни давом эттириш',
    solvedLabel: 'савол ечилди',
    accuracyLabel: 'аниқлик',
    certLabel: 'билет',
    forYou: 'СИЗ УЧУН',
    quickSections: 'Тезкор бўлимлар',
    allBtn: 'Барчаси',
    topics: 'Мавзулар',
    topicsSub: '84 та бўлим',
    tickets: 'Билетлар',
    ticketsSub: '62 та билет',
    realExam: 'Реал имтиҳон',
    realExamSub: 'Янги синов',
    mistakes: 'Хатолар устида',
    mistakesSub: 'та савол',
    aiEyebrow: 'AI МУРАББИЙ',
    aiTitle: 'Сизнинг шахсий устозингиз',
    aiSub: 'Қийин саволни юборинг — AI сизга содда ва тез тушунтириб беради.',
  },
  ru: {
    appName: 'AvtoTest AI',
    greeting: 'ДОБРЫЙ ДЕНЬ',
    headline: 'Готовы к новому\nрезультату сегодня?',
    days: 'дн.',
    weeklyGoal: 'Недельная цель',
    heroTitle: 'Изучите ПДД\nв совершенстве',
    heroSub: 'Занимайтесь всего 10 минут сегодня, чтобы продолжить серию.',
    continueBtn: 'Продолжить урок',
    solvedLabel: 'вопросов решено',
    accuracyLabel: 'точность',
    certLabel: 'билетов',
    forYou: 'ДЛЯ ВАС',
    quickSections: 'Быстрые разделы',
    allBtn: 'Все',
    topics: 'Темы',
    topicsSub: '84 раздела',
    tickets: 'Билеты',
    ticketsSub: '62 билета',
    realExam: 'Реальный экзамен',
    realExamSub: 'Новый тест',
    mistakes: 'Работа над ошибками',
    mistakesSub: 'вопросов',
    aiEyebrow: 'AI НАСТАВНИК',
    aiTitle: 'Ваш личный учитель',
    aiSub: 'Отправьте сложный вопрос — AI объяснит просто и быстро.',
  },
};

export const HomeScreen: React.FC<HomeScreenProps> = ({
  progress,
  language,
  userProfile,
  themeColors = DarkThemeColors,
  fontScale = 1.0,
  onStartQuiz,
  onOpenAiTutor,
  onOpenProfile,
  onSelectTopic,
}) => {
  const t = HOME_TEXT[language];
  const [notifVisible, setNotifVisible] = useState(false);
  const firstName = userProfile?.isLoggedIn && userProfile.firstName
    ? userProfile.firstName.toUpperCase()
    : 'DO‘STIM';
  const avatarLetter = userProfile?.isLoggedIn && userProfile.firstName
    ? userProfile.firstName.charAt(0).toUpperCase()
    : 'B';
  const accuracy = progress.totalSolved > 0
    ? Math.round((progress.correctCount / progress.totalSolved) * 100)
    : 0;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      <CreativeBackground themeColors={themeColors} variant="home" />
      <StatusBar
        barStyle={themeColors.background.startsWith('#0') ? 'light-content' : 'dark-content'}
        backgroundColor={themeColors.background}
      />

      {/* TOP BAR */}
      <View style={styles.topBar}>
        <View style={styles.brandRow}>
          <View style={styles.brandLogo}>
            <Image
              source={require('../../assets/icon.png')}
              style={styles.brandIcon}
              resizeMode="cover"
            />
          </View>
          <Text style={[styles.brandName, { color: themeColors.textPrimary }]}>{t.appName}</Text>
        </View>

        <View style={styles.topActions}>
          <TouchableOpacity
            style={[styles.iconCircleBtn, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
            onPress={() => onSelectTopic('rules')}
          >
            <Text style={{ fontSize: 15 }}>🔍</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.iconCircleBtn, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
            onPress={() => setNotifVisible(true)}
          >
            <Text style={{ fontSize: 15 }}>🔔</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.avatarCircle, { backgroundColor: themeColors.cardElevated, borderColor: '#22D3EE' }]}
            onPress={onOpenProfile}
          >
            <Text style={styles.avatarLetter}>{avatarLetter}</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* GREETING & STREAK */}
        <Text style={styles.greetingEyebrow}>{t.greeting}, {firstName}</Text>
        <View style={styles.headlineRow}>
          <Text style={[styles.headline, { color: themeColors.textPrimary, fontSize: 24 * fontScale }]}>
            {t.headline}
          </Text>
          <View style={[styles.streakPill, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
            <Text style={styles.streakText}>🔥 {(progress as any).currentStreakDays ?? 7} {t.days}</Text>
          </View>
        </View>

        {/* HAFTALIK MAQSAD HERO KARTASI */}
        <View style={[styles.heroCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
          <View style={styles.heroTopRow}>
            <Text style={[styles.heroGoalLabel, { color: themeColors.textSecondary }]}>{t.weeklyGoal}</Text>
            <Text style={styles.heroGoalRatio}>4 / 7 {t.days}</Text>
          </View>

          <Text style={[styles.heroTitle, { color: themeColors.textPrimary, fontSize: 21 * fontScale }]}>
            {t.heroTitle}
          </Text>
          <Text style={[styles.heroSub, { color: themeColors.textSecondary, fontSize: 13 * fontScale }]}>
            {t.heroSub}
          </Text>

          <TouchableOpacity
            style={styles.continueBtn}
            onPress={onStartQuiz}
            activeOpacity={0.85}
          >
            <Text style={styles.continueBtnText}>{t.continueBtn}  ›</Text>
          </TouchableOpacity>
        </View>

        {/* 3 TA STATISTIKA */}
        <View style={[styles.statsCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
          <View style={styles.statCol}>
            <Text style={[styles.statVal, { color: themeColors.textPrimary }]}>{progress.totalSolved}</Text>
            <Text style={[styles.statSub, { color: themeColors.textMuted }]}>{t.solvedLabel}</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: themeColors.border }]} />
          <View style={styles.statCol}>
            <Text style={[styles.statVal, { color: themeColors.textPrimary }]}>{accuracy}%</Text>
            <Text style={[styles.statSub, { color: themeColors.textMuted }]}>{t.accuracyLabel}</Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: themeColors.border }]} />
          <View style={styles.statCol}>
            <Text style={[styles.statVal, { color: themeColors.textPrimary }]}>62</Text>
            <Text style={[styles.statSub, { color: themeColors.textMuted }]}>{t.certLabel}</Text>
          </View>
        </View>

        {/* TEZKOR BO'LIMLAR */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.greetingEyebrow}>{t.forYou}</Text>
            <Text style={[styles.sectionTitle, { color: themeColors.textPrimary, fontSize: 19 * fontScale }]}>
              {t.quickSections}
            </Text>
          </View>
          <TouchableOpacity onPress={() => onSelectTopic('mavzular')}>
            <Text style={[styles.allLink, { color: themeColors.textSecondary }]}>{t.allBtn} ›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.quickGrid}>
          <TouchableOpacity
            style={[styles.quickCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
            onPress={() => onSelectTopic('mavzular')}
            activeOpacity={0.8}
          >
            <View style={[styles.quickIconBox, { backgroundColor: 'rgba(99, 102, 241, 0.18)' }]}>
              <Text style={{ fontSize: 18 }}>📘</Text>
            </View>
            <View style={styles.quickTextWrap}>
              <Text style={[styles.quickTitle, { color: themeColors.textPrimary }]}>{t.topics}</Text>
              <Text style={[styles.quickSub, { color: themeColors.textMuted }]}>{t.topicsSub}</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.quickCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
            onPress={() => onSelectTopic('biletlar')}
            activeOpacity={0.8}
          >
            <View style={[styles.quickIconBox, { backgroundColor: 'rgba(245, 158, 11, 0.18)' }]}>
              <Text style={{ fontSize: 18 }}>🎫</Text>
            </View>
            <View style={styles.quickTextWrap}>
              <Text style={[styles.quickTitle, { color: themeColors.textPrimary }]}>{t.tickets}</Text>
              <Text style={[styles.quickSub, { color: themeColors.textMuted }]}>{t.ticketsSub}</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.quickCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
            onPress={() => onSelectTopic('real-exam')}
            activeOpacity={0.8}
          >
            <View style={[styles.quickIconBox, { backgroundColor: 'rgba(16, 185, 129, 0.18)' }]}>
              <Text style={{ fontSize: 18 }}>✅</Text>
            </View>
            <View style={styles.quickTextWrap}>
              <Text style={[styles.quickTitle, { color: themeColors.textPrimary }]}>{t.realExam}</Text>
              <Text style={[styles.quickSub, { color: themeColors.textMuted }]}>{t.realExamSub}</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.quickCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
            onPress={() => onSelectTopic('xatolar')}
            activeOpacity={0.8}
          >
            <View style={[styles.quickIconBox, { backgroundColor: 'rgba(244, 63, 94, 0.18)' }]}>
              <Text style={{ fontSize: 18 }}>🎯</Text>
            </View>
            <View style={styles.quickTextWrap}>
              <Text style={[styles.quickTitle, { color: themeColors.textPrimary }]}>{t.mistakes}</Text>
              <Text style={[styles.quickSub, { color: themeColors.textMuted }]}>
                {progress.wrongCount} {t.mistakesSub}
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* AI MURABBIY BANNERI */}
        <TouchableOpacity
          style={[styles.aiBanner, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
          onPress={onOpenAiTutor}
          activeOpacity={0.85}
        >
          <View style={styles.aiIconBox}>
            <Text style={{ fontSize: 28 }}>🤖</Text>
          </View>
          <View style={styles.aiMid}>
            <Text style={styles.greetingEyebrow}>{t.aiEyebrow}</Text>
            <Text style={[styles.aiTitle, { color: themeColors.textPrimary }]}>{t.aiTitle}</Text>
            <Text style={[styles.aiSub, { color: themeColors.textSecondary }]}>{t.aiSub}</Text>
          </View>
          <View style={[styles.aiArrow, { backgroundColor: themeColors.cardElevated }]}>
            <Text style={{ color: themeColors.textPrimary, fontSize: 18 }}>›</Text>
          </View>
        </TouchableOpacity>
      </ScrollView>

      {/* BILDIRISHNOMALAR MODALI */}
      <Modal
        visible={notifVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setNotifVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={() => setNotifVisible(false)}
        >
          <View style={[styles.modalCard, { backgroundColor: themeColors.cardElevated, borderColor: themeColors.border }]}>
            <Text style={[styles.modalTitle, { color: themeColors.textPrimary }]}>
              🔔 {language === 'ru' ? 'Уведомления' : language === 'uz-cyr' ? 'Билдиришномалар' : 'Bildirishnomalar'}
            </Text>

            <TouchableOpacity
              style={[styles.notifItem, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
              onPress={() => {
                setNotifVisible(false);
                onStartQuiz();
              }}
            >
              <Text style={[styles.notifTitle, { color: themeColors.textPrimary }]}>
                {progress.totalSolved === 0
                  ? language === 'ru'
                    ? '🎯 Начните первый тест сегодня!'
                    : language === 'uz-cyr'
                    ? '🎯 Бугунги илк тестингизни бошланг!'
                    : '🎯 Bugungi ilk testingizni boshlang!'
                  : language === 'ru'
                  ? `📊 Решено ${progress.totalSolved} вопросов (${accuracy}%)`
                  : language === 'uz-cyr'
                  ? `📊 ${progress.totalSolved} та савол ечилди (${accuracy}%)`
                  : `📊 ${progress.totalSolved} ta savol yechildi (${accuracy}%)`}
              </Text>
              <Text style={[styles.notifSub, { color: themeColors.textSecondary }]}>
                {language === 'ru'
                  ? 'Нажмите, чтобы продолжить обучение'
                  : language === 'uz-cyr'
                  ? 'Давом этиш учун босинг'
                  : 'Mashg‘ulotni davom ettirish uchun bosing'}
              </Text>
            </TouchableOpacity>

            {progress.wrongCount > 0 && (
              <TouchableOpacity
                style={[styles.notifItem, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
                onPress={() => {
                  setNotifVisible(false);
                  onSelectTopic('xatolar');
                }}
              >
                <Text style={[styles.notifTitle, { color: '#F43F5E' }]}>
                  {language === 'ru'
                    ? `⚠️ ${progress.wrongCount} ошибок ждут исправления`
                    : language === 'uz-cyr'
                    ? `⚠️ ${progress.wrongCount} та хато савол мавжуд`
                    : `⚠️ ${progress.wrongCount} ta xato savol mavjud`}
                </Text>
                <Text style={[styles.notifSub, { color: themeColors.textSecondary }]}>
                  {language === 'ru'
                    ? 'Повторите ошибки перед экзаменом'
                    : language === 'uz-cyr'
                    ? 'Имтиҳондан олдин хатоларни такрорланг'
                    : 'Imtihondan oldin xatolarni takrorlang'}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 10,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  brandLogo: {
    width: 34,
    height: 34,
    borderRadius: 10,
    overflow: 'hidden',
  },
  brandIcon: {
    width: '100%',
    height: '100%',
  },
  brandName: {
    fontSize: 18,
    fontWeight: '800',
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconCircleBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarLetter: {
    color: '#22D3EE',
    fontWeight: '800',
    fontSize: 15,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  greetingEyebrow: {
    color: '#22D3EE',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  headlineRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginTop: 6,
    marginBottom: 16,
  },
  headline: {
    fontWeight: '800',
    lineHeight: 30,
    flex: 1,
    paddingRight: 10,
  },
  streakPill: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 16,
    borderWidth: 1,
  },
  streakText: {
    color: '#F59E0B',
    fontSize: 12,
    fontWeight: '700',
  },
  heroCard: {
    borderRadius: 22,
    padding: 20,
    borderWidth: 1,
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  heroGoalLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  heroGoalRatio: {
    color: '#22D3EE',
    fontSize: 12,
    fontWeight: '700',
  },
  heroTitle: {
    fontWeight: '800',
    lineHeight: 27,
  },
  heroSub: {
    marginTop: 8,
    lineHeight: 19,
  },
  continueBtn: {
    backgroundColor: '#6366F1',
    alignSelf: 'flex-start',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 14,
    marginTop: 16,
  },
  continueBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  statsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    paddingVertical: 14,
    borderWidth: 1,
    marginTop: 14,
  },
  statCol: {
    flex: 1,
    alignItems: 'center',
  },
  statVal: {
    fontSize: 18,
    fontWeight: '800',
  },
  statSub: {
    fontSize: 11,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 28,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 22,
    marginBottom: 12,
  },
  sectionTitle: {
    fontWeight: '800',
    marginTop: 2,
  },
  allLink: {
    fontSize: 13,
    fontWeight: '600',
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },
  quickCard: {
    width: '48.3%',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    padding: 13,
    borderWidth: 1,
  },
  quickIconBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  quickTextWrap: {
    flex: 1,
  },
  quickTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  quickSub: {
    fontSize: 11,
    marginTop: 2,
  },
  aiBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    marginTop: 14,
  },
  aiIconBox: {
    width: 54,
    height: 54,
    borderRadius: 16,
    backgroundColor: '#38BDF8',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  aiMid: {
    flex: 1,
    paddingRight: 8,
  },
  aiTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginTop: 2,
  },
  aiSub: {
    fontSize: 12,
    marginTop: 3,
    lineHeight: 16,
  },
  aiArrow: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 14,
  },
  notifItem: {
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    marginBottom: 10,
  },
  notifTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  notifSub: {
    fontSize: 12,
    marginTop: 4,
  },
});
