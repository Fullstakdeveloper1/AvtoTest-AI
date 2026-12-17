import React from 'react';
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

interface TopicsScreenProps {
  language: Language;
  onBack: () => void;
  onSelectTopic: (topicId: string, topicName: string) => void;
}

export const TopicsScreen: React.FC<TopicsScreenProps> = ({
  language,
  onBack,
  onSelectTopic,
}) => {
  const topicsList = [
    {
      id: 'chorrahalar',
      icon: '🔀',
      color: Colors.accentPurple,
      count: 140,
      titles: {
        'uz-lat': 'Chorrahada harakatlanish tartibi',
        'uz-cyr': 'Чорраҳада ҳаракатланиш тартиби',
        'ru': 'Проезд перекрестков (все типы)',
      },
      desc: {
        'uz-lat': 'Teng va teng bo\'lmagan chorrahalar, aylanma harakat',
        'uz-cyr': 'Тенг ва тенг бўлмаган чорраҳалар, айланма ҳаракат',
        'ru': 'Равнозначные, неравнозначные и круговые перекрестки',
      },
    },
    {
      id: 'belgilar',
      icon: '🚸',
      color: Colors.cyan,
      count: 220,
      titles: {
        'uz-lat': 'Yo\'l belgilari va chiziqlari',
        'uz-cyr': 'Йўл белгилари ва чизиқлари',
        'ru': 'Дорожные знаки и разметка',
      },
      desc: {
        'uz-lat': 'Taqiqlovchi, buyuruvchi, axborot belgilari',
        'uz-cyr': 'Тақиқловчи, буюрувчи, ахборот белгилари',
        'ru': 'Запрещающие, предписывающие и информационные знаки',
      },
    },
    {
      id: 'tezlik',
      icon: '⚡',
      color: Colors.accentAmber,
      count: 95,
      titles: {
        'uz-lat': 'Tezlik me\'yorlari va masofa',
        'uz-cyr': 'Тезлик меъёрлари ва масофа',
        'ru': 'Скоростные режимы и дистанция',
      },
      desc: {
        'uz-lat': 'Aholi punktlarida, trassada, magistralda tezliklar',
        'uz-cyr': 'Аҳоли пунктларида, трассада тезликлар',
        'ru': 'Ограничения скорости в городе и на автомагистралях',
      },
    },
    {
      id: 'manevr',
      icon: '🔄',
      color: Colors.accentGreen,
      count: 110,
      titles: {
        'uz-lat': 'Manevr qilish va quvib o\'tish',
        'uz-cyr': 'Манёвр қилиш ва қувиб ўтиш',
        'ru': 'Маневрирование и обгон',
      },
      desc: {
        'uz-lat': 'Burilish, qayrilib olish, orqaga harakatlanish',
        'uz-cyr': 'Бурилиш, қайрилиб олиш, орқага ҳаракатланиш',
        'ru': 'Повороты, развороты и правила обгона',
      },
    },
    {
      id: 'svetofor',
      icon: '🚦',
      color: '#EC4899',
      count: 85,
      titles: {
        'uz-lat': 'Svetofor va Regulyirovshik ishoralari',
        'uz-cyr': 'Светофор ва Регулировщик ишоралари',
        'ru': 'Сигналы светофора и регулировщика',
      },
      desc: {
        'uz-lat': 'Qo\'shimcha seksiyalar, miltillovchi ishoralar',
        'uz-cyr': 'Қўшимча секциялар, милтилловчи ишоралар',
        'ru': 'Дополнительные секции и жесты регулировщика',
      },
    },
    {
      id: 'toxtash',
      icon: '🛑',
      color: Colors.accentRose,
      count: 90,
      titles: {
        'uz-lat': 'To\'xtash va to\'xtab turish qoidalari',
        'uz-cyr': 'Тўхташ ва тўхтаб туриш қоидалари',
        'ru': 'Остановка и стоянка',
      },
      desc: {
        'uz-lat': 'Taqiqlangan joylar, avariya to\'xtashi',
        'uz-cyr': 'Тақиқланган жойлар, авария тўхташи',
        'ru': 'Запрещенные места, вынужденная остановка',
      },
    },
    {
      id: 'tibbiyot',
      icon: '🩺',
      color: '#06B6D4',
      count: 50,
      titles: {
        'uz-lat': 'Birinchi tibbiy yordam',
        'uz-cyr': 'Биринчи тиббий ёрдам',
        'ru': 'Первая медицинская помощь',
      },
      desc: {
        'uz-lat': 'Qon to\'xtatish, jgut, sun\'iy nafas, jarohatlar',
        'uz-cyr': 'Қон тўхтатиш, жгут, сунъий нафас',
        'ru': 'Кровотечения, жгуты, сердечно-легочная реанимация',
      },
    },
    {
      id: 'texnik',
      icon: '⚙️',
      color: '#8B5CF6',
      count: 65,
      titles: {
        'uz-lat': 'Avtomobilning texnik holati',
        'uz-cyr': 'Автомобилнинг техник ҳолати',
        'ru': 'Техническое состояние ТС',
      },
      desc: {
        'uz-lat': 'Foydalanish taqiqlangan nosozliklar',
        'uz-cyr': 'Фойдаланиш тақиқланган носозликлар',
        'ru': 'Неисправности, при которых запрещена эксплуатация',
      },
    },
  ];

  const getHeaderTitle = () => {
    if (language === 'ru') return 'Темы и Разделы ПДД';
    if (language === 'uz-cyr') return 'ЙҲҚ Мавзулари ва Бўлимлари';
    return 'YHQ Mavzulari va Bo\'limlari';
  };

  const getQuestionsLabel = (cnt: number) => {
    if (language === 'ru') return `${cnt} вопросов`;
    if (language === 'uz-cyr') return `${cnt} та савол`;
    return `${cnt} ta savol`;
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

      <ScrollView contentContainerStyle={styles.scrollList} showsVerticalScrollIndicator={false}>
        <View style={styles.infoBanner}>
          <Text style={styles.infoBannerTitle}>
            {language === 'ru' ? '🎯 Тематическое обучение' : '🎯 Mavzulashtirilgan o\'rganish'}
          </Text>
          <Text style={styles.infoBannerSub}>
            {language === 'ru'
              ? 'Выберите тему, чтобы отработать конкретные вопросы и устранить пробелы в знаниях.'
              : 'Qaysi mavzuda ko\'proq qiynalayotgan bo\'lsangiz, o\'sha mavzuni tanlab alohida mashq qiling.'}
          </Text>
        </View>

        <View style={styles.cardsGrid}>
          {topicsList.map((item) => {
            const title = item.titles[language] || item.titles['uz-lat'];
            return (
              <TouchableOpacity
                key={item.id}
                style={styles.topicCard}
                onPress={() => onSelectTopic(item.id, title)}
                activeOpacity={0.8}
              >
                <View style={[styles.iconWrap, { backgroundColor: `${item.color}20` }]}>
                  <Text style={{ fontSize: 26 }}>{item.icon}</Text>
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.topicTitle}>{title}</Text>
                  <Text style={styles.topicDesc}>{item.desc[language] || item.desc['uz-lat']}</Text>
                </View>

                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{getQuestionsLabel(item.count)}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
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
  scrollList: {
    padding: 16,
    paddingBottom: 40,
    gap: 14,
  },
  infoBanner: {
    backgroundColor: '#1E1B4B',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  infoBannerTitle: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 4,
  },
  infoBannerSub: {
    color: '#C7D2FE',
    fontSize: 12,
    lineHeight: 18,
  },
  cardsGrid: {
    gap: 12,
  },
  topicCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 12,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topicTitle: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 3,
  },
  topicDesc: {
    color: Colors.textSecondary,
    fontSize: 12,
  },
  badge: {
    backgroundColor: Colors.cardElevated,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  badgeText: {
    color: Colors.cyan,
    fontSize: 11,
    fontWeight: '700',
  },
});
