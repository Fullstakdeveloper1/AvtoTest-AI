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

interface CheatsheetsScreenProps {
  language: Language;
  onBack: () => void;
}

export const CheatsheetsScreen: React.FC<CheatsheetsScreenProps> = ({ language, onBack }) => {
  const cheatsheets = [
    {
      id: 'regulator',
      icon: '👮',
      badge: 'YHQ #1',
      titles: {
        'uz-lat': 'Regulyirovshik qo\'llari qoidasi',
        'uz-cyr': 'Регулировщик қўллари қоидаси',
        'ru': 'Жесты регулировщика (Памятка)',
      },
      content: {
        'uz-lat': [
          '🛑 Qo\'l yuqoriga ko\'tarilgan: Barcha transport va piyodalar to\'xtashi shart (Qizil chiroq tengi).',
          '🧱 Ko\'krak va orqa tomon: Devor! Harakatlanish qat\'iyan taqiqlanadi.',
          '➡️ Qo\'llar yonga yozilgan: Yon tomondagilar to\'g\'riga va o\'ngga harakatlanishi mumkin.',
          '📐 O\'ng qo\'l oldinga cho\'zilgan: Chap tomondagilar barcha yo\'nalishlarga (tramvay faqat chapga).',
        ],
        'uz-cyr': [
          '🛑 Қўл юқорига кўтарилган: Барча транспорт ва пиёдалар тўхташи шарт.',
          '🧱 Кўкрак ва орқа томон: Девор! Ҳаракатланиш қатъиян тақиқланади.',
          '➡️ Қўллар ёнга ёзилган: Ён томондагилар тўғрига ва ўнгга ҳаракатланиши мумкин.',
          '📐 Ўнг қўл олдинга чўзилган: Чап томондагилар барча йўналишларга ҳаракатланиши мумкин.',
        ],
        'ru': [
          '🛑 Рука поднята вверх: Движение всех транспортных средств и пешеходов запрещено.',
          '🧱 Грудь и спина: Стена! Движение всех транспортных средств запрещено.',
          '➡️ Руки вытянуты в стороны или опущены: Со стороны левого и правого бока разрешено прямо и направо.',
          '📐 Правая рука вытянута вперед: Со стороны левого бока разрешено движение во всех направлениях.',
        ],
      },
    },
    {
      id: 'speed',
      icon: '⚡',
      badge: 'Tezlik',
      titles: {
        'uz-lat': 'Ruxsat etilgan tezlik me\'yorlari',
        'uz-cyr': 'Рухсат этилган тезлик меъёрлари',
        'ru': 'Таблица скоростных режимов',
      },
      content: {
        'uz-lat': [
          '🏙️ Aholi punktlarida (Shahar ichida): maksimal 60 km/soat.',
          '🏫 Maktab va bolalar bog\'chalari atrofida: maksimal 30 km/soat.',
          '🛣️ Aholi punktidan tashqarida (Trassa): yengil avtomobillar 100 km/soat, yuk avtomobillari 70 km/soat.',
          '🚀 Avtomagistralda: maksimal 110 km/soat (eng pasti 40 km/soat).',
          '🛞 Turar-joy zonalarida (hovlilarda): maksimal 20 km/soat.',
        ],
        'uz-cyr': [
          '🏙️ Аҳоли пунктларида (Шаҳар ичида): максимал 60 км/соат.',
          '🏫 Мактаб ва боғчалар атрофида: максимал 30 км/соат.',
          '🛣️ Аҳоли пунктидан ташқарида (Трасса): енгил автомобиллар 100 км/соат.',
          '🚀 Автомагистралда: максимал 110 км/соат.',
          '🛞 Ҳовлиларда: максимал 20 км/соат.',
        ],
        'ru': [
          '🏙️ В населенных пунктах: не более 60 км/ч.',
          '🏫 Вблизи школ и детских садов: не более 30 км/ч.',
          '🛣️ Вне населенных пунктов: легковым автомобилям не более 100 км/ч.',
          '🚀 На автомагистралях: не более 110 км/ч (минимум 40 км/ч).',
          '🛞 В жилых зонах и дворовых территориях: не более 20 км/ч.',
        ],
      },
    },
    {
      id: 'distance',
      icon: '📏',
      badge: 'Masofalar',
      titles: {
        'uz-lat': 'To\'xtash taqiqlangan muhim masofalar',
        'uz-cyr': 'Тўхташ тақиқланган муҳим масофалар',
        'ru': 'Дистанции запрета остановки',
      },
      content: {
        'uz-lat': [
          '🚶 Piyodalar o\'tish joyiga: kamida 5 metr yetmasdan.',
          '🚌 Jamoat transporti bekatlariga: 15 metrdan kam masofada.',
          '🚂 Temir yo\'l kesishmasiga: to\'xtab turish uchun 50 metrdan kam masofada.',
          '👁️ Xavfli burilishlarda ko\'rinish masofasi: kamida 100 metr bo\'lishi shart.',
        ],
        'uz-cyr': [
          '🚶 Пиёдалар ўтиш жойига: камида 5 метр етмасдан.',
          '🚌 Жамоат транспорти бекатларига: 15 метрдан кам масофада.',
          '🚂 Темир йўл кесишмасига: тўхтаб туриш учун 50 метрдан кам масофада.',
          '👁️ Кўриниш масофаси: камида 100 метр бўлиши шарт.',
        ],
        'ru': [
          '🚶 До пешеходного перехода: не ближе 5 метров.',
          '🚌 До остановки маршрутных транспортных средств: не ближе 15 метров.',
          '🚂 До железнодорожного переезда (для стоянки): не ближе 50 метров.',
          '👁️ На опасных поворотах при видимости дороги: менее 100 метров.',
        ],
      },
    },
  ];

  const getHeaderTitle = () => {
    if (language === 'ru') return 'Шпаргалки и Памятки ПДД';
    if (language === 'uz-cyr') return 'Шпаргалкалар ва Муҳим эслатмалар';
    return 'Shpargalkalar va Muhim eslatmalar';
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
        {cheatsheets.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.cardTop}>
              <View style={styles.iconCircle}>
                <Text style={{ fontSize: 24 }}>{item.icon}</Text>
              </View>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{item.badge}</Text>
              </View>
            </View>

            <Text style={styles.title}>{item.titles[language] || item.titles['uz-lat']}</Text>

            <View style={styles.bulletList}>
              {(item.content[language] || item.content['uz-lat']).map((line, idx) => (
                <View key={idx} style={styles.bulletRow}>
                  <Text style={styles.bulletText}>{line}</Text>
                </View>
              ))}
            </View>
          </View>
        ))}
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
    gap: 16,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: Colors.cardElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  badgeText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '800',
  },
  title: {
    color: Colors.textPrimary,
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 14,
  },
  bulletList: {
    gap: 10,
  },
  bulletRow: {
    backgroundColor: Colors.cardElevated,
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  bulletText: {
    color: Colors.textPrimary,
    fontSize: 13,
    lineHeight: 19,
  },
});
