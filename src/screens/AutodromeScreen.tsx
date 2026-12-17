import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Colors } from '../theme/colors';
import { Language } from '../types';

interface AutodromeScreenProps {
  language: Language;
  onBack: () => void;
}

export const AutodromeScreen: React.FC<AutodromeScreenProps> = ({ language, onBack }) => {
  const [activeExercise, setActiveExercise] = useState<number>(0);

  const exercises = [
    {
      id: 'estakada',
      icon: '⛰️',
      titles: {
        'uz-lat': '1. Estakada (Tepalikka ko\'tarilish)',
        'uz-cyr': '1. Эстакада (Тепаликка кўтарилиш)',
        'ru': '1. Эстакада (Горка)',
      },
      goal: {
        'uz-lat': 'Tepalikdagi STOP chizig\'ida to\'xtash va avtomobilni orqaga 20 sm dan ortiq sirpantirmasdan harakatni boshlash.',
        'uz-cyr': 'Тепаликдаги STOP чизиғида тўхташ ва автомобилни орқага 20 см дан ортиқ сирпантирмасдан ҳаракатни бошлаш.',
        'ru': 'Остановка на подъеме перед линией СТОП и плавный старт без отката назад более 20 см.',
      },
      steps: [
        {
          'uz-lat': '1-qadam: Nishablikka ko\'tarilib, STOP chizig\'iga 30-50 sm yetmasdan to\'xtang.',
          'uz-cyr': '1-қадам: Нишабликка кўтарилиб, STOP чизиғига 30-50 см етмасдан тўхтанг.',
          'ru': 'Шаг 1: Поднимитесь на эстакаду и остановитесь за 30-50 см до линии СТОП.',
        },
        {
          'uz-lat': '2-qadam: Qo\'l tormozini (ruchkik) torting va neytralga oling.',
          'uz-cyr': '2-қадам: Қўл тормозини тортинг ва нейтралга олинг.',
          'ru': 'Шаг 2: Затяните стояночный тормоз и переключитесь на нейтраль.',
        },
        {
          'uz-lat': '3-qadam: 1-uzatmani yoqing, gaz pedalini bosib oborotni 2000-2500 ga yetkazing.',
          'uz-cyr': '3-қадам: 1-узатмани ёқинг, газни 2000-2500 га етказинг.',
          'ru': 'Шаг 3: Включите 1-ю передачу, плавно добавьте газ до 2000-2500 об/мин.',
        },
        {
          'uz-lat': '4-qadam: Tizim tishlashganini (avto cho\'kayotganini) sezgach, qo\'l tormozini tushiring va harakatlaning.',
          'uz-cyr': '4-қадам: Машина чўкаётганини сезгач, қўл тормозини туширинг ва ҳаракатланинг.',
          'ru': 'Шаг 4: Почувствовав сцепление, плавно отпустите ручник и начните подъем.',
        },
      ],
      penalty: {
        'uz-lat': 'Xatolar: Dvigatel o\'chishi (-20 ball), Orqaga 20 sm dan ortiq ketishi (-25 ball).',
        'uz-cyr': 'Хатолар: Двигатель ўчиши (-20 балл), Орқага 20 см дан ортиқ кетиши (-25 балл).',
        'ru': 'Штрафы: Заглох двигатель (-20 баллов), Откат назад более 20 см (-25 баллов).',
      },
    },
    {
      id: 'parking',
      icon: '🅿️',
      titles: {
        'uz-lat': '2. Parallel to\'xtash (Parkovka)',
        'uz-cyr': '2. Параллель тўхташ (Парковка)',
        'ru': '2. Параллельная парковка',
      },
      goal: {
        'uz-lat': 'Ikki avtomobil orasidagi tor joyga orqa bilan kirib, chiziqlarni bosmasdan to\'xtash.',
        'uz-cyr': 'Икки автомобиль орасидаги тор жойга орқа билан кириб тўхташ.',
        'ru': 'Заезд задним ходом в ограниченное пространство параллельно краю проезжей части.',
      },
      steps: [
        {
          'uz-lat': '1-qadam: O\'ng tomondagi ustunlarga parallel ravishda 50 sm masofada to\'xtang.',
          'uz-cyr': '1-қадам: Ўнг томондаги устунларга параллел 50 см масофада тўхтанг.',
          'ru': 'Шаг 1: Остановитесь параллельно фишкам на расстоянии около 50 см.',
        },
        {
          'uz-lat': '2-qadam: Orqa uzatmani yoqing, rulni oxirigacha o\'ngga burib, 45 gradus burchak hosil qiling.',
          'uz-cyr': '2-қадам: Рулни ўнгга буриб, 45 градус бурчак ҳосил қилинг.',
          'ru': 'Шаг 2: Включите задний ход, выкрутите руль вправо и двигайтесь под углом 45°.',
        },
        {
          'uz-lat': '3-qadam: Rulni to\'g\'irlab orqaga yuring, old qanot to\'siqdan o\'tgach rulni chapga burib tekislang.',
          'uz-cyr': '3-қадам: Рулни чапга буриб машинани текислаб тўхтатинг.',
          'ru': 'Шаг 3: Выкрутите руль влево и плавно выровняйте автомобиль в створе.',
        },
      ],
      penalty: {
        'uz-lat': 'Xatolar: Chiziqni bosish (-25 ball), Gabaritdan chiqib qolish (-25 ball).',
        'uz-cyr': 'Хатолар: Чизиқни босиш (-25 балл), Габаритдан чиқиб қолиш (-25 балл).',
        'ru': 'Штрафы: Наезд на линию разметки (-25 баллов), Неполный заезд (-25 баллов).',
      },
    },
    {
      id: 'garage',
      icon: '🏢',
      titles: {
        'uz-lat': '3. 90° Boksga (Garajga) kirish',
        'uz-cyr': '3. 90° Боксга (Гаражга) кириш',
        'ru': '3. Въезд в бокс (Гараж) 90°',
      },
      goal: {
        'uz-lat': 'Tor koridordan orqa uzatmada 90 daraja burilib garaj ichiga kirish.',
        'uz-cyr': 'Тор коридордан орқа узатмада 90 даража бурилиб гараж ичига кириш.',
        'ru': 'Маневрирование задним ходом под углом 90 градусов в ограниченное пространство бокса.',
      },
      steps: [
        {
          'uz-lat': '1-qadam: Garaj eshigidan 1-1.5 metr oldinga o\'tib tekis to\'xtang.',
          'uz-cyr': '1-қадам: Гараж эшигидан 1-1.5 метр олдинга ўтиб тўхтанг.',
          'ru': 'Шаг 1: Проедьте вперед гаража на 1-1.5 метра.',
        },
        {
          'uz-lat': '2-qadam: Orqa uzatmani yoqing, rulni garaj tomonga oxirigacha burib sekin kiring.',
          'uz-cyr': '2-қадам: Рулни гараж томонга буриб секин киринг.',
          'ru': 'Шаг 2: Включите заднюю передачу и выкрутите руль в сторону бокса.',
        },
        {
          'uz-lat': '3-qadam: Ikkala yon ko\'zgu orqali masofani tenglashtirib, avtomobilni to\'g\'rilang.',
          'uz-cyr': '3-қадам: Иккала ён кўзгу орқали масофани тенглаштириб тўхтанг.',
          'ru': 'Шаг 3: Контролируя по боковым зеркалам, выровняйте автомобиль по центру.',
        },
      ],
      penalty: {
        'uz-lat': 'Xatolar: Ustunni urib yuborish (-100 ball - Yiqiladi), Stop chiziqqa yetmaslik (-25 ball).',
        'uz-cyr': 'Хатолар: Устунни уриб юбориш (-100 балл - Йиқилади), Тўхташ чизиғига етмаслик (-25 балл).',
        'ru': 'Штрафы: Сбитие стойки (-100 баллов - Не сдан), Не пересек линию окончания (-25 баллов).',
      },
    },
    {
      id: 'zmeyka',
      icon: '🐍',
      titles: {
        'uz-lat': '4. Ilon izi (Zmeyka)',
        'uz-cyr': '4. Илон изи (Змейка)',
        'ru': '4. Змейка (Маневрирование)',
      },
      goal: {
        'uz-lat': 'Ketma-ket to\'siqlarni chiziqlarga tegmasdan ravon aylanib o\'tish.',
        'uz-cyr': 'Кетма-кет тўсиқларни чизиқларга тегмасдан равон айланиб ўтиш.',
        'ru': 'Плавное прохождение змейки между препятствиями на 1-й передаче.',
      },
      steps: [
        {
          'uz-lat': '1-qadam: Past tezlikda 1-uzatmada harakatlaning.',
          'uz-cyr': '1-қадам: Паст тезликда 1-узатмада ҳаракатланинг.',
          'ru': 'Шаг 1: Двигайтесь на минимальной скорости на 1-й передаче.',
        },
        {
          'uz-lat': '2-qadam: Rulni to\'siq yaqinlashganda oldindan burishni boshlang.',
          'uz-cyr': '2-қадам: Рулни тўсиқ яқинлашганда олдиндан буринг.',
          'ru': 'Шаг 2: Начинайте опережающее руление при подходе к фишке.',
        },
      ],
      penalty: {
        'uz-lat': 'Xatolar: Chiziqni bosish (-25 ball), To\'xtab qolish (-20 ball).',
        'uz-cyr': 'Хатолар: Чизиқни босиш (-25 балл), Тўхтаб қолиш (-20 балл).',
        'ru': 'Штрафы: Наезд на линию (-25 баллов), Необоснованная остановка (-20 баллов).',
      },
    },
  ];

  const curr = exercises[activeExercise];

  const getHeaderTitle = () => {
    if (language === 'ru') return 'Автодром: Практические упражнения';
    if (language === 'uz-cyr') return 'Автодром: Амалий машқлар';
    return 'Avtodrom: Amaliy mashqlar';
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backBtnText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{getHeaderTitle()}</Text>
        <View style={{ width: 36 }} />
      </View>

      {/* EXERCISE TABS */}
      <View style={styles.tabScrollWrap}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, gap: 10 }}>
          {exercises.map((ex, idx) => (
            <TouchableOpacity
              key={ex.id}
              style={[
                styles.tabBtn,
                activeExercise === idx && styles.tabBtnActive,
              ]}
              onPress={() => setActiveExercise(idx)}
            >
              <Text style={{ fontSize: 18 }}>{ex.icon}</Text>
              <Text style={[styles.tabBtnText, activeExercise === idx && styles.tabBtnTextActive]}>
                {ex.titles[language] || ex.titles['uz-lat']}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={styles.contentWrap} showsVerticalScrollIndicator={false}>
        {/* EXERCISE CARD */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.iconCircle}>
              <Text style={{ fontSize: 32 }}>{curr.icon}</Text>
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={styles.cardTitle}>{curr.titles[language] || curr.titles['uz-lat']}</Text>
              <Text style={styles.goalText}>{curr.goal[language] || curr.goal['uz-lat']}</Text>
            </View>
          </View>

          {/* STEPS */}
          <Text style={styles.sectionHeader}>
            {language === 'ru' ? 'Пошаговая инструкция:' : 'Bosqichma-bosqich bajarish tartibi:'}
          </Text>

          <View style={styles.stepsList}>
            {curr.steps.map((st, i) => (
              <View key={i} style={styles.stepItem}>
                <View style={styles.stepNumBubble}>
                  <Text style={styles.stepNumText}>{i + 1}</Text>
                </View>
                <Text style={styles.stepText}>{st[language] || st['uz-lat']}</Text>
              </View>
            ))}
          </View>

          {/* PENALTIES */}
          <View style={styles.penaltyBox}>
            <Text style={{ fontSize: 18 }}>⚠️</Text>
            <Text style={styles.penaltyText}>{curr.penalty[language] || curr.penalty['uz-lat']}</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.cardElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backBtnText: {
    color: Colors.textPrimary,
    fontSize: 24,
    lineHeight: 28,
  },
  headerTitle: {
    color: Colors.textPrimary,
    fontSize: 17,
    fontWeight: '800',
  },
  tabScrollWrap: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  tabBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.card,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tabBtnActive: {
    backgroundColor: Colors.cardElevated,
    borderColor: Colors.cyan,
  },
  tabBtnText: {
    color: Colors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  tabBtnTextActive: {
    color: Colors.textPrimary,
    fontWeight: '700',
  },
  contentWrap: {
    padding: 18,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: Colors.cardElevated,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardTitle: {
    color: Colors.textPrimary,
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 4,
  },
  goalText: {
    color: Colors.cyanLight,
    fontSize: 13,
    lineHeight: 18,
  },
  sectionHeader: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 12,
  },
  stepsList: {
    gap: 12,
    marginBottom: 20,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: Colors.cardElevated,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 12,
  },
  stepNumBubble: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  stepText: {
    flex: 1,
    color: Colors.textPrimary,
    fontSize: 14,
    lineHeight: 20,
  },
  penaltyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4C1D24',
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.accentRose,
    gap: 10,
  },
  penaltyText: {
    flex: 1,
    color: '#FFE4E6',
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '600',
  },
});
