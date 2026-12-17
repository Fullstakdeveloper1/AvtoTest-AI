import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Modal,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, ThemeColors } from '../theme/colors';
import { Language, UserProfile } from '../types';
import { CreativeBackground } from '../components/CreativeBackground';

interface LessonsScreenProps {
  language: Language;
  userProfile?: UserProfile;
  themeColors: ThemeColors;
  fontScale?: number;
  onOpenProfile: () => void;
  onSelectTopic: (topicId: string) => void;
}

const LABELS: Record<Language, Record<string, string>> = {
  'uz-lat': {
    eyebrow: 'BILIMLAR MARKAZI',
    title: 'Darslar',
    continueEyebrow: 'DAVOM ETTIRING',
    continueTitle: 'Yo‘l harakati asoslari',
    continueSub: 'Keyingi dars: Chorrahalarda ustunlik qoidalari',
    startBtn: 'Darsni boshlash',
    all: 'Barchasi',
    started: 'Boshlangan',
    completed: 'Yakunlangan',
    planEyebrow: 'O‘QUV REJASI',
    byTopics: 'Mavzular bo‘yicha',
    lessonsCount: '84 dars',
  },
  'uz-cyr': {
    eyebrow: 'БИЛИМЛАР МАРКАЗИ',
    title: 'Дарслар',
    continueEyebrow: 'ДАВОМ ЭТТИРИНГ',
    continueTitle: 'Йўл ҳаракати асослари',
    continueSub: 'Кейинги дарс: Чорраҳаларда устунлик қоидалари',
    startBtn: 'Дарсни бошлаш',
    all: 'Барчаси',
    started: 'Бошланган',
    completed: 'Якунланган',
    planEyebrow: 'ЎҚУВ РЕЖАСИ',
    byTopics: 'Мавзулар бўйича',
    lessonsCount: '84 дарс',
  },
  ru: {
    eyebrow: 'ЦЕНТР ЗНАНИЙ',
    title: 'Уроки',
    continueEyebrow: 'ПРОДОЛЖАЙТЕ',
    continueTitle: 'Основы дорожного движения',
    continueSub: 'Следующий урок: Приоритет на перекрестках',
    startBtn: 'Начать урок',
    all: 'Все',
    started: 'Начатые',
    completed: 'Завершенные',
    planEyebrow: 'УЧЕБНЫЙ ПЛАН',
    byTopics: 'По темам',
    lessonsCount: '84 урока',
  },
};

export const LessonsScreen: React.FC<LessonsScreenProps> = ({
  language,
  userProfile,
  themeColors,
  fontScale = 1,
  onOpenProfile,
  onSelectTopic,
}) => {
  const t = LABELS[language];
  const [filter, setFilter] = useState<'all' | 'started' | 'completed'>('all');
  const [lessonProgress, setLessonProgress] = useState<Record<string, number>>({});
  const [lessonSeconds, setLessonSeconds] = useState<Record<string, number>>({});
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [sessionSeconds, setSessionSeconds] = useState<number>(0);

  useEffect(() => {
    AsyncStorage.getItem('@avtotest_lesson_progress_v1')
      .then((raw) => {
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') setLessonProgress(parsed);
        }
      })
      .catch(() => {});
    AsyncStorage.getItem('@avtotest_lesson_seconds_v1')
      .then((raw) => {
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') setLessonSeconds(parsed);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!activeLessonId) return;
    const timer = setInterval(() => {
      setSessionSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [activeLessonId]);

  const formatDuration = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    if (mins === 0) {
      return language === 'ru' ? `${secs} сек` : `${secs} son`;
    }
    return language === 'ru' ? `${mins} мин ${secs} сек` : `${mins} daq ${secs} son`;
  };

  const handleOpenLesson = (topicId: string) => {
    setSessionSeconds(0);
    setActiveLessonId(topicId);
  };

  const handleCloseLesson = (goToQuiz = false) => {
    if (!activeLessonId) return;
    const id = activeLessonId;
    const nextProgress = {
      ...lessonProgress,
      [id]: Math.min(100, (lessonProgress[id] || 0) + 25),
    };
    const nextSeconds = {
      ...lessonSeconds,
      [id]: (lessonSeconds[id] || 0) + sessionSeconds,
    };
    setLessonProgress(nextProgress);
    setLessonSeconds(nextSeconds);
    AsyncStorage.setItem('@avtotest_lesson_progress_v1', JSON.stringify(nextProgress)).catch(() => {});
    AsyncStorage.setItem('@avtotest_lesson_seconds_v1', JSON.stringify(nextSeconds)).catch(() => {});
    setActiveLessonId(null);
    if (goToQuiz) {
      onSelectTopic(id);
    }
  };
  const avatarLetter = userProfile?.firstName
    ? userProfile.firstName.charAt(0).toUpperCase()
    : 'A';

  const lessons = [
    {
      id: 'signs',
      num: '01',
      icon: '🛑',
      title: language === 'ru' ? 'Дорожные знаки' : language === 'uz-cyr' ? 'Йўл белгилари' : 'Yo‘l belgilari',
      meta: language === 'ru' ? '24 урока · 18 мин' : '24 dars · 18 daqiqa',
      percent: lessonProgress['signs'] || 0,
      color: '#22D3EE',
    },
    {
      id: 'rules',
      num: '02',
      icon: '✅',
      title: language === 'ru' ? 'Безопасность движения' : language === 'uz-cyr' ? 'Ҳаракат хавфсизлиги' : 'Harakat xavfsizligi',
      meta: language === 'ru' ? '18 уроков · 14 мин' : '18 dars · 14 daqiqa',
      percent: lessonProgress['rules'] || 0,
      color: '#10B981',
    },
    {
      id: 'cheatsheet',
      num: '03',
      icon: '🩺',
      title: language === 'ru' ? 'Первая помощь' : language === 'uz-cyr' ? 'Биринчи тиббий ёрдам' : 'Birinchi tibbiy yordam',
      meta: language === 'ru' ? '12 уроков · 11 мин' : '12 dars · 11 daqiqa',
      percent: lessonProgress['cheatsheet'] || 0,
      color: '#F43F5E',
    },
    {
      id: 'avtodrom',
      num: '04',
      icon: '⚙️',
      title: language === 'ru' ? 'Устройство автомобиля' : language === 'uz-cyr' ? 'Автомобиль тузилиши' : 'Avtomobil tuzilishi',
      meta: language === 'ru' ? '16 уроков · 20 мин' : '16 dars · 20 daqiqa',
      percent: lessonProgress['avtodrom'] || 0,
      color: '#F59E0B',
    },
  ];

  const filtered = lessons.filter((l) => {
    if (filter === 'started') return l.percent > 0 && l.percent < 100;
    if (filter === 'completed') return l.percent === 100;
    return true;
  });

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      <CreativeBackground themeColors={themeColors} variant="home" />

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
        {/* DAVOM ETTIRING KARTASI */}
        <View style={[styles.heroCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
          <Text style={styles.eyebrow}>{t.continueEyebrow}</Text>
          <Text style={[styles.heroTitle, { color: themeColors.textPrimary, fontSize: 20 * fontScale }]}>
            {t.continueTitle}
          </Text>
          <Text style={[styles.heroSub, { color: themeColors.textSecondary, fontSize: 13 * fontScale }]}>
            {t.continueSub}
          </Text>
          <TouchableOpacity
            style={styles.startBtn}
            onPress={() => onSelectTopic('rules')}
            activeOpacity={0.85}
          >
            <Text style={styles.startBtnText}>{t.startBtn} ›</Text>
          </TouchableOpacity>
        </View>

        {/* FILTRLAR */}
        <View style={styles.filterRow}>
          {(['all', 'started', 'completed'] as const).map((key) => {
            const active = filter === key;
            const label = key === 'all' ? t.all : key === 'started' ? t.started : t.completed;
            return (
              <TouchableOpacity
                key={key}
                style={[
                  styles.filterPill,
                  {
                    backgroundColor: active ? 'rgba(99, 102, 241, 0.22)' : themeColors.card,
                    borderColor: active ? Colors.primary : themeColors.border,
                  },
                ]}
                onPress={() => setFilter(key)}
              >
                <Text style={[styles.filterText, { color: active ? '#FFFFFF' : themeColors.textSecondary }]}>
                  {label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* MAVZULAR BO'YICHA */}
        <View style={styles.planHeader}>
          <View>
            <Text style={styles.eyebrow}>{t.planEyebrow}</Text>
            <Text style={[styles.planTitle, { color: themeColors.textPrimary }]}>{t.byTopics}</Text>
          </View>
          <View style={[styles.countBadge, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
            <Text style={[styles.countText, { color: themeColors.textSecondary }]}>{t.lessonsCount}</Text>
          </View>
        </View>

        {filtered.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[styles.lessonCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
            onPress={() => handleOpenLesson(item.id)}
            activeOpacity={0.8}
          >
            <Text style={[styles.lessonNum, { color: themeColors.textMuted }]}>{item.num}</Text>
            <View style={[styles.lessonIconBox, { backgroundColor: `${item.color}20` }]}>
              <Text style={{ fontSize: 18 }}>{item.icon}</Text>
            </View>
            <View style={styles.lessonMid}>
              <Text style={[styles.lessonTitle, { color: themeColors.textPrimary }]}>{item.title}</Text>
              <Text style={[styles.lessonMeta, { color: themeColors.textMuted }]}>
                {item.meta} · ⏱ {formatDuration(lessonSeconds[item.id] || 0)}
              </Text>
            </View>
            <Text style={[styles.percentText, { color: themeColors.textMuted }]}>›</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* BATAFSIL DARS MODALI */}
      <Modal
        visible={activeLessonId !== null}
        animationType="slide"
        transparent
        onRequestClose={() => handleCloseLesson(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={[styles.modalCard, { backgroundColor: themeColors.cardElevated, borderColor: themeColors.border }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: themeColors.textPrimary }]}>
                {lessons.find((l) => l.id === activeLessonId)?.title || ''}
              </Text>
              <View style={styles.timerBadge}>
                <Text style={styles.timerText}>⏱ {formatDuration(sessionSeconds)}</Text>
              </View>
            </View>

            <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
              <Text style={[styles.modalContentText, { color: themeColors.textSecondary }]}>
                {activeLessonId === 'signs'
                  ? "🛑 Yo'l belgilari 7 ta asosiy guruhga bo'linadi:\n\n1. Ogohlantiruvchi belgilar (uchburchak, qizil hoshiyali) — haydovchini oldindagi xavf haqida ogohlantiradi.\n2. Imtiyoz belgilari — chorraha va tor joylarda o'tish ustunligini belgilaydi («Asosiy yo'l», «Yo'l bering»).\n3. Taqiqlovchi belgilar (doira, qizil hoshiyali) — harakatga cheklov kiritadi (tezlik, to'xtash, kirish taqiqlangan).\n4. Buyuruvchi belgilar (ko'k doira) — faqat ko'rsatilgan yo'nalishda harakatlanishni buyuradi."
                  : activeLessonId === 'rules'
                  ? "✅ Harakat xavfsizligi asoslari:\n\n• Aholi punktlarida maksimal tezlik: 60 km/soat (maktab va bog'chalar oldida 30 km/soat).\n• Aholi punktlaridan tashqarida yengil avtomobillar uchun: 100 km/soat, avtomagistrallarda: 110 km/soat.\n• Xavfsizlik kamari haydovchi va old o'rindiqdagi yo'lovchi uchun majburiy.\n• Har qanday manyovrdan oldin burilish ko'rsatkichini yoqish shart."
                  : activeLessonId === 'cheatsheet'
                  ? "🩺 Birinchi tibbiy yordam qoidalari:\n\n• Arterial qon ketishda (yorqin qizil, otilib chiqadi) — jarohatdan yuqoriga jgut qo'yiladi va vaqt yozib qo'yiladi (yozda 1 soat, qishda 30 daqiqa).\n• Venoz qon ketishda — bosib turuvchi bog'lam qo'yiladi.\n• Suyak singanda — kamida 2 ta qo'shni bo'g'imni qamrab oluvchi shina qo'yiladi."
                  : "⚙️ Avtomobil tuzilishi va texnik holat:\n\n• Tormoz tizimi soz bo'lishi shart — ishchi tormoz ishlamasa harakatlanish taqiqlanadi.\n• Shinalar protektorining qoldiq chuqurligi yengil avtomobillar uchun kamida 1.6 mm bo'lishi kerak.\n• Rul boshqaruvi lyufti 10 gradusdan oshmasligi lozim."}
              </Text>
            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity
                style={[styles.modalBtnSecondary, { borderColor: themeColors.border }]}
                onPress={() => handleCloseLesson(false)}
              >
                <Text style={[styles.modalBtnSecondaryText, { color: themeColors.textPrimary }]}>
                  {language === 'ru' ? 'Завершить' : 'Yakunlash'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalBtnPrimary}
                onPress={() => handleCloseLesson(true)}
              >
                <Text style={styles.modalBtnPrimaryText}>
                  {language === 'ru' ? 'К разделу ›' : 'Bo‘limga o‘tish ›'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
  heroCard: {
    borderRadius: 22,
    padding: 20,
    borderWidth: 1,
    marginTop: 8,
  },
  heroTitle: {
    fontWeight: '800',
    marginTop: 6,
  },
  heroSub: {
    marginTop: 6,
  },
  startBtn: {
    backgroundColor: '#6366F1',
    alignSelf: 'flex-start',
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 14,
    marginTop: 16,
  },
  startBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 16,
  },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
  },
  filterText: {
    fontSize: 13,
    fontWeight: '600',
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 12,
  },
  planTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginTop: 2,
  },
  countBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 1,
  },
  countText: {
    fontSize: 12,
    fontWeight: '600',
  },
  lessonCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    marginBottom: 10,
  },
  lessonNum: {
    fontSize: 12,
    fontWeight: '700',
    width: 24,
  },
  lessonIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  lessonMid: {
    flex: 1,
    paddingRight: 10,
  },
  lessonTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  lessonMeta: {
    fontSize: 12,
    marginTop: 2,
    marginBottom: 8,
  },
  progressBg: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  percentText: {
    fontSize: 13,
    fontWeight: '700',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    padding: 18,
  },
  modalCard: {
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    maxHeight: '82%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
    flex: 1,
    paddingRight: 8,
  },
  timerBadge: {
    backgroundColor: 'rgba(34, 211, 238, 0.16)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  timerText: {
    color: '#22D3EE',
    fontSize: 12,
    fontWeight: '700',
  },
  modalBody: {
    marginBottom: 14,
  },
  modalContentText: {
    fontSize: 14,
    lineHeight: 22,
  },
  modalFooter: {
    flexDirection: 'row',
    gap: 10,
  },
  modalBtnSecondary: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
  },
  modalBtnSecondaryText: {
    fontSize: 14,
    fontWeight: '700',
  },
  modalBtnPrimary: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: '#6366F1',
    alignItems: 'center',
  },
  modalBtnPrimaryText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});
