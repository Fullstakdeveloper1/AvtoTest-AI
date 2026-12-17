import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { ThemeColors } from '../theme/colors';
import { ExamHistoryEntry, Language, UserProgress, UserProfile } from '../types';
import { CreativeBackground } from '../components/CreativeBackground';

interface ResultsScreenProps {
  language: Language;
  progress: UserProgress;
  userProfile?: UserProfile;
  themeColors: ThemeColors;
  fontScale?: number;
  examHistory: ExamHistoryEntry[];
  onOpenProfile: () => void;
  onStartTicket: (ticketNumber: number) => void;
  onStartRealExam: () => void;
}

const LABELS: Record<Language, Record<string, string>> = {
  'uz-lat': {
    eyebrow: 'SIZNING PROGRESSINGIZ',
    title: 'Natijalar',
    overall: 'UMUMIY NATIJA',
    greatJob: 'Zo‘r ketayapsiz!',
    subGreat: 'Muntazam mashqlar natijangizni oshirmoqda.',
    correct: 'To‘g‘ri javob',
    wrong: 'Xato javob',
    streak: 'Faol seriya',
    days: 'kun',
    weekly: 'HAFTALIK FAOLLIK',
    dynamics: 'O‘rganish dinamikasi',
    thisWeek: 'Bu hafta',
    recent: 'SO‘NGGI SINOVLAR',
    history: 'Imtihon tarixi',
    all: 'Barchasi',
    realExam: 'Real imtihon #18',
    signs: 'Yo‘l belgilari',
    ticket12: 'Bilet #12',
    today: 'Bugun, 14:32',
    yesterday: 'Kecha, 19:05',
    earlier: '12-may, 10:18',
  },
  'uz-cyr': {
    eyebrow: 'СИЗНИНГ ПРОГРЕССИНГИЗ',
    title: 'Натижалар',
    overall: 'УМУМИЙ НАТИЖА',
    greatJob: 'Зўр кетаяпсиз!',
    subGreat: 'Мунтазам машқлар натижангизни оширмоқда.',
    correct: 'Тўғри жавоб',
    wrong: 'Хато жавоб',
    streak: 'Фаол серия',
    days: 'кун',
    weekly: 'ҲАФТАЛИК ФАОЛЛИК',
    dynamics: 'Ўрганиш динамикаси',
    thisWeek: 'Бу ҳафта',
    recent: 'СЎНГГИ СИНОВЛАР',
    history: 'Имтиҳон тарихи',
    all: 'Барчаси',
    realExam: 'Реал имтиҳон #18',
    signs: 'Йўл белгилари',
    ticket12: 'Билет #12',
    today: 'Бугун, 14:32',
    yesterday: 'Кеча, 19:05',
    earlier: '12-май, 10:18',
  },
  ru: {
    eyebrow: 'ВАШ ПРОГРЕСС',
    title: 'Результаты',
    overall: 'ОБЩИЙ РЕЗУЛЬТАТ',
    greatJob: 'Отличный темп!',
    subGreat: 'Регулярная практика повышает точность.',
    correct: 'Верных ответов',
    wrong: 'Ошибок',
    streak: 'Активная серия',
    days: 'дн.',
    weekly: 'НЕДЕЛЬНАЯ АКТИВНОСТЬ',
    dynamics: 'Динамика обучения',
    thisWeek: 'Эта неделя',
    recent: 'ПОСЛЕДНИЕ ТЕСТЫ',
    history: 'История экзаменов',
    all: 'Все',
    realExam: 'Реальный экзамен #18',
    signs: 'Дорожные знаки',
    ticket12: 'Билет #12',
    today: 'Сегодня, 14:32',
    yesterday: 'Вчера, 19:05',
    earlier: '12 мая, 10:18',
  },
};

const WEEK_DAYS = ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya'];

const getOverallStatus = (
  language: Language,
  totalSolved: number,
  accuracy: number
): { title: string; sub: string } => {
  if (totalSolved === 0) {
    if (language === 'ru') {
      return { title: 'Начните подготовку', sub: 'Решите первый билет, чтобы увидеть реальный результат.' };
    }
    if (language === 'uz-cyr') {
      return { title: 'Тайёрланишни бошланг', sub: 'Биринчи билетни ечинг — натижа ҳақиқатда ҳисобланади.' };
    }
    return { title: 'Tayyorlanishni boshlang', sub: 'Birinchi biletingizni yeching — natija real hisoblanadi.' };
  }
  if (accuracy >= 90) {
    if (language === 'ru') return { title: 'Отличный результат!', sub: 'Точность на высоком уровне. Продолжайте в том же темпе.' };
    if (language === 'uz-cyr') return { title: 'Ажойиб натижа!', sub: 'Тўғри javobлар эътиборли даражада. Шундай давом этинг.' };
    return { title: 'Ajoyib natija!', sub: 'Aniqlik yuqori darajada. Shunday davom eting.' };
  }
  if (accuracy >= 75) {
    if (language === 'ru') return { title: 'Хороший прогресс!', sub: 'Результат растёт. Повторите ошибки для закрепления.' };
    if (language === 'uz-cyr') return { title: 'Яхши ривожланиш!', sub: 'Натижа ўсмоқда. Хатоларни такрорлаганиз маъқул.' };
    return { title: 'Yaxshi rivojlanish!', sub: 'Natija o‘smoqda. Xatolarni takrorlash foydali.' };
  }
  if (accuracy >= 50) {
    if (language === 'ru') return { title: 'Есть прогресс', sub: 'Продолжайте решать билеты и разбирать ошибки.' };
    if (language === 'uz-cyr') return { title: 'Ривожланиш бор', sub: 'Билетларни ечиш ва хатоларни таҳлил қилишни давом этинг.' };
    return { title: 'Rivojlanish bor', sub: 'Biletlarni yechish va xatolarni tahlil qilishni davom eting.' };
  }
  if (language === 'ru') return { title: 'Нужна практика', sub: 'Повторите правила и решайте больше тестовых билетов.' };
  if (language === 'uz-cyr') return { title: 'Кўпроқ машқ керак', sub: 'Қоидаларни такрорлаб, тест билетларини кўпроқ ечинг.' };
  return { title: 'Ko‘proq mashq kerak', sub: 'Qoidalarni takrorlab, test biletlarini ko‘proq yeching.' };
};

const formatHistoryDate = (value: string, language: Language): string => {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return '';
  return date.toLocaleString(
    language === 'ru' ? 'ru-RU' : language === 'uz-cyr' ? 'uz-UZ' : 'uz-UZ',
    { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }
  );
};

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  language,
  progress,
  userProfile,
  themeColors,
  fontScale = 1,
  examHistory,
  onOpenProfile,
  onStartTicket,
  onStartRealExam,
}) => {
  const t = LABELS[language];
  const accuracy =
    progress.totalSolved > 0
      ? Math.round((progress.correctCount / progress.totalSolved) * 100)
      : 0;
  const overallStatus = getOverallStatus(language, progress.totalSolved, accuracy);
  const avatarLetter = userProfile?.firstName
    ? userProfile.firstName.charAt(0).toUpperCase()
    : 'A';

  const toLocalDateKey = (date: Date): string =>
    `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

  const now = new Date();
  const currentDayIndex = (now.getDay() + 6) % 7;
  const weekStart = new Date(now);
  weekStart.setHours(0, 0, 0, 0);
  weekStart.setDate(weekStart.getDate() - currentDayIndex);

  const weeklySolved = WEEK_DAYS.map((_, index) => {
    const day = new Date(weekStart);
    day.setDate(weekStart.getDate() + index);
    const key = toLocalDateKey(day);
    return examHistory.reduce((sum, entry) => {
      const entryDate = new Date(entry.completedAt);
      return Number.isFinite(entryDate.getTime()) && toLocalDateKey(entryDate) === key
        ? sum + entry.totalCount
        : sum;
    }, 0);
  });
  const maxWeeklySolved = Math.max(1, ...weeklySolved);
  const weeklyBars = weeklySolved.map((count) =>
    count > 0 ? Math.min(88, Math.max(14, Math.round((count / maxWeeklySolved) * 88))) : 8
  );

  const activeDateKeys = new Set(
    examHistory
      .map((entry) => new Date(entry.completedAt))
      .filter((date) => Number.isFinite(date.getTime()))
      .map(toLocalDateKey)
  );
  let streakDays = 0;
  const streakCursor = new Date(now);
  streakCursor.setHours(0, 0, 0, 0);
  if (!activeDateKeys.has(toLocalDateKey(streakCursor))) {
    streakCursor.setDate(streakCursor.getDate() - 1);
  }
  while (activeDateKeys.has(toLocalDateKey(streakCursor))) {
    streakDays += 1;
    streakCursor.setDate(streakCursor.getDate() - 1);
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      <CreativeBackground themeColors={themeColors} variant="home" />

      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>{t.eyebrow}</Text>
          <Text style={[styles.headerTitle, { color: themeColors.textPrimary, fontSize: 22 * fontScale }]}>
            {t.title}
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.avatarBtn, { backgroundColor: themeColors.cardElevated, borderColor: '#22D3EE' }]}
          onPress={onOpenProfile}
        >
          <Text style={styles.avatarText}>{avatarLetter}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* UMUMIY NATIJA */}
        <View style={[styles.overallCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
          <View style={styles.overallLeft}>
            <Text style={[styles.overallEyebrow, { color: themeColors.textMuted }]}>{t.overall}</Text>
            <Text style={[styles.overallTitle, { color: themeColors.textPrimary, fontSize: 20 * fontScale }]}>
              {overallStatus.title}
            </Text>
            <Text style={[styles.overallSub, { color: themeColors.textSecondary, fontSize: 13 * fontScale }]}>
              {overallStatus.sub}
            </Text>
          </View>
          <View style={[styles.ringWrap, { borderColor: accuracy > 0 ? '#10B981' : themeColors.border }]}>
            <Text style={[styles.ringValue, { color: themeColors.textPrimary }]}>{accuracy}</Text>
            <Text style={[styles.ringMax, { color: themeColors.textMuted }]}>/ 100</Text>
          </View>
        </View>

        {/* 3 TA STATISTIKA */}
        <View style={styles.statsRow}>
          <View style={[styles.statBox, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
            <View style={[styles.statIconWrap, { backgroundColor: 'rgba(16, 185, 129, 0.16)' }]}>
              <Text style={{ fontSize: 15 }}>✅</Text>
            </View>
            <Text style={[styles.statNum, { color: themeColors.textPrimary }]}>{progress.correctCount}</Text>
            <Text style={[styles.statLabel, { color: themeColors.textMuted }]}>{t.correct}</Text>
          </View>

          <View style={[styles.statBox, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
            <View style={[styles.statIconWrap, { backgroundColor: 'rgba(244, 63, 94, 0.16)' }]}>
              <Text style={{ fontSize: 15 }}>🎯</Text>
            </View>
            <Text style={[styles.statNum, { color: themeColors.textPrimary }]}>{progress.wrongCount}</Text>
            <Text style={[styles.statLabel, { color: themeColors.textMuted }]}>{t.wrong}</Text>
          </View>

          <View style={[styles.statBox, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
            <View style={[styles.statIconWrap, { backgroundColor: 'rgba(245, 158, 11, 0.16)' }]}>
              <Text style={{ fontSize: 15 }}>🔥</Text>
            </View>
            <Text style={[styles.statNum, { color: themeColors.textPrimary }]}>
              {streakDays} {t.days}
            </Text>
            <Text style={[styles.statLabel, { color: themeColors.textMuted }]}>{t.streak}</Text>
          </View>
        </View>

        {/* HAFTALIK FAOLLIK */}
        <View style={[styles.chartCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
          <Text style={styles.eyebrow}>{t.weekly}</Text>
          <View style={styles.chartHeaderRow}>
            <Text style={[styles.chartTitle, { color: themeColors.textPrimary }]}>{t.dynamics}</Text>
            <Text style={[styles.chartSub, { color: themeColors.textSecondary }]}>{t.thisWeek} ›</Text>
          </View>

          <View style={styles.barsRow}>
            {WEEK_DAYS.map((day, idx) => {
              const isToday = idx === currentDayIndex;
              const barH = weeklyBars[idx];
              const hasActivity = weeklySolved[idx] > 0;
              return (
                <View key={day} style={styles.barCol}>
                  <View
                    style={[
                      styles.barFill,
                      {
                        height: barH,
                        backgroundColor:
                          isToday
                            ? hasActivity
                              ? '#38BDF8'
                              : 'rgba(56, 189, 248, 0.35)'
                            : hasActivity
                              ? 'rgba(56, 189, 248, 0.55)'
                              : 'rgba(148, 163, 184, 0.25)',
                      },
                    ]}
                  />
                  <Text style={[styles.barDay, { color: themeColors.textMuted }]}>{day}</Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* IMTIHON TARIXI */}
        <View style={styles.historyHeader}>
          <View>
            <Text style={styles.eyebrow}>{t.recent}</Text>
            <Text style={[styles.chartTitle, { color: themeColors.textPrimary }]}>{t.history}</Text>
          </View>
          <TouchableOpacity
            style={[styles.allPill, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
            onPress={onStartRealExam}
          >
            <Text style={[styles.allPillText, { color: themeColors.textSecondary }]}>{t.all}</Text>
          </TouchableOpacity>
        </View>

        {examHistory.length === 0 ? (
          <View style={[styles.historyItem, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
            <View style={[styles.historyIcon, { backgroundColor: 'rgba(148, 163, 184, 0.16)' }]}>
              <Text>🎫</Text>
            </View>
            <View style={styles.historyMid}>
              <Text style={[styles.historyTitle, { color: themeColors.textPrimary }]}>
                {language === 'ru'
                  ? 'Пока нет решённых билетов'
                  : language === 'uz-cyr'
                    ? 'Ҳали ечилган билетлар йўқ'
                    : 'Hali yechilgan biletlar yo‘q'}
              </Text>
            </View>
          </View>
        ) : (
          examHistory.slice(0, 10).map((entry) => {
            const scoreColor =
              entry.correctCount / Math.max(entry.totalCount, 1) >= 0.9
                ? '#10B981'
                : entry.correctCount / Math.max(entry.totalCount, 1) >= 0.7
                  ? '#F59E0B'
                  : '#F43F5E';

            return (
              <TouchableOpacity
                key={entry.id}
                style={[styles.historyItem, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
                onPress={() => {
                  if (entry.kind === 'real-exam') onStartRealExam();
                  else if (entry.kind === 'ticket' && entry.ticketNumber) onStartTicket(entry.ticketNumber);
                }}
                activeOpacity={0.8}
              >
                <View style={[styles.historyIcon, { backgroundColor: `${scoreColor}29` }]}>
                  <Text>🎫</Text>
                </View>
                <View style={styles.historyMid}>
                  <Text style={[styles.historyTitle, { color: themeColors.textPrimary }]}>{entry.title}</Text>
                  <Text style={[styles.historyDate, { color: themeColors.textMuted }]}>
                    {formatHistoryDate(entry.completedAt, language)}
                  </Text>
                </View>
                <Text style={[styles.historyScore, { color: scoreColor }]}>
                  {entry.correctCount}/{entry.totalCount}
                </Text>
              </TouchableOpacity>
            );
          })
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 10,
  },
  eyebrow: {
    color: '#22D3EE',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  headerTitle: {
    fontWeight: '800',
    marginTop: 2,
  },
  avatarBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#22D3EE',
    fontWeight: '800',
    fontSize: 16,
  },
  scroll: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  overallCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    marginTop: 8,
  },
  overallLeft: {
    flex: 1,
    paddingRight: 12,
  },
  overallEyebrow: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  overallTitle: {
    fontWeight: '800',
    marginTop: 4,
  },
  overallSub: {
    marginTop: 4,
    lineHeight: 18,
  },
  ringWrap: {
    width: 78,
    height: 78,
    borderRadius: 39,
    borderWidth: 6,
    borderColor: '#10B981',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ringValue: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
  },
  ringMax: {
    fontSize: 10,
    fontWeight: '600',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  statBox: {
    flex: 1,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    alignItems: 'center',
  },
  statIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  statNum: {
    fontSize: 16,
    fontWeight: '800',
  },
  statLabel: {
    fontSize: 11,
    marginTop: 2,
    textAlign: 'center',
  },
  chartCard: {
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    marginTop: 14,
  },
  chartHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 18,
  },
  chartTitle: {
    fontSize: 17,
    fontWeight: '700',
  },
  chartSub: {
    fontSize: 13,
  },
  barsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 100,
    paddingHorizontal: 6,
  },
  barCol: {
    alignItems: 'center',
    gap: 6,
  },
  barFill: {
    width: 24,
    borderRadius: 8,
  },
  barDay: {
    fontSize: 11,
    fontWeight: '600',
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 18,
    marginBottom: 10,
  },
  allPill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 1,
  },
  allPillText: {
    fontSize: 12,
    fontWeight: '600',
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    marginBottom: 10,
  },
  historyIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  historyMid: {
    flex: 1,
  },
  historyTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  historyDate: {
    fontSize: 12,
    marginTop: 2,
  },
  historyScore: {
    fontSize: 15,
    fontWeight: '800',
  },
});
