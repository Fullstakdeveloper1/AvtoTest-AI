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

interface ExamCentersScreenProps {
  language: Language;
  onBack: () => void;
}

export const ExamCentersScreen: React.FC<ExamCentersScreenProps> = ({ language, onBack }) => {
  const centers = [
    {
      id: 'tashkent-1',
      city: { 'uz-lat': 'Toshkent shahri', 'uz-cyr': 'Тошкент шаҳри', 'ru': 'г. Ташкент' },
      name: {
        'uz-lat': 'Toshkent Imtihon Markazi (Yagona Imtihon)',
        'uz-cyr': 'Тошкент Имтиҳон Маркази',
        'ru': 'Ташкентский Единый Экзаменационный Центр',
      },
      address: {
        'uz-lat': 'Chilonzor tumani, Bunyodkor shoh ko\'chasi, 29-uy',
        'uz-cyr': 'Чилонзор тумани, Бунёдкор шоҳ кўчаси, 29-уй',
        'ru': 'Чиланзарский район, проспект Бунёдкор, 29',
      },
      phone: '+998 (71) 200-00-44',
      hours: { 'uz-lat': 'Dush - Shan: 08:30 - 18:00', 'uz-cyr': 'Душ - Шан: 08:30 - 18:00', 'ru': 'Пн - Сб: 08:30 - 18:00' },
      fee: { 'uz-lat': 'Nazariy: 150 000 so\'m / Amaliy: 250 000 so\'m', 'uz-cyr': 'Назарий: 150 000 сўм / Амалий: 250 000 сўм', 'ru': 'Теория: 150 000 сум / Практика: 250 000 сум' },
    },
    {
      id: 'samarkand-1',
      city: { 'uz-lat': 'Samarqand viloyati', 'uz-cyr': 'Самарқанд вилояти', 'ru': 'Самаркандская область' },
      name: {
        'uz-lat': 'Samarqand Innovatsion Imtihon Markazi',
        'uz-cyr': 'Самарқанд Инновацион Имтиҳон Маркази',
        'ru': 'Самаркандский Инновационный Экзаменационный Центр',
      },
      address: {
        'uz-lat': 'Samarqand shahri, Spitamen ko\'chasi, 154-uy',
        'uz-cyr': 'Самарқанд шаҳри, Спитамен кўчаси, 154-уй',
        'ru': 'г. Самарканд, улица Спитамена, 154',
      },
      phone: '+998 (66) 230-10-20',
      hours: { 'uz-lat': 'Dush - Shan: 09:00 - 18:00', 'uz-cyr': 'Душ - Шан: 09:00 - 18:00', 'ru': 'Пн - Сб: 09:00 - 18:00' },
      fee: { 'uz-lat': 'Nazariy: 150 000 so\'m / Amaliy: 250 000 so\'m', 'uz-cyr': 'Назарий: 150 000 сўм / Амалий: 250 000 сўм', 'ru': 'Теория: 150 000 сум / Практика: 250 000 сум' },
    },
    {
      id: 'fergana-1',
      city: { 'uz-lat': 'Farg\'ona vodiysi', 'uz-cyr': 'Фарғона водийси', 'ru': 'Ферганская долина' },
      name: {
        'uz-lat': 'Farg\'ona Zamonaviy Imtihon Markazi',
        'uz-cyr': 'Фарғона Замонавий Имтиҳон Маркази',
        'ru': 'Ферганский Экзаменационный Центр',
      },
      address: {
        'uz-lat': 'Farg\'ona shahri, Al-Farg\'oniy ko\'chasi, 45-uy',
        'uz-cyr': 'Фарғона шаҳри, Ал-Фарғоний кўчаси, 45-уй',
        'ru': 'г. Фергана, улица Аль-Фергани, 45',
      },
      phone: '+998 (73) 222-11-00',
      hours: { 'uz-lat': 'Dush - Shan: 08:30 - 17:30', 'uz-cyr': 'Душ - Шан: 08:30 - 17:30', 'ru': 'Пн - Сб: 08:30 - 17:30' },
      fee: { 'uz-lat': 'Nazariy: 150 000 so\'m / Amaliy: 250 000 so\'m', 'uz-cyr': 'Назарий: 150 000 сўм / Амалий: 250 000 сўм', 'ru': 'Теория: 150 000 сум / Практика: 250 000 сум' },
    },
  ];

  const getHeaderTitle = () => {
    if (language === 'ru') return 'Экзаменационные центры';
    if (language === 'uz-cyr') return 'Имтиҳон марказлари';
    return 'Imtihon markazlari';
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
            {language === 'ru' ? '📍 Официальные центры сдачи экзамена' : '📍 Rasmiy Haydovchilik Imtihon Markazlari'}
          </Text>
          <Text style={styles.infoBannerSub}>
            {language === 'ru'
              ? 'На теории 20 вопросов (макс 2 ошибки, время 20 минут). На автодроме 5 упражнений.'
              : 'Nazariy imtihonda 20 ta savol beriladi (maksimal 2 ta xato, 20 daqiqa vaqt). Amaliy imtihonda 5 ta avtodrom mashqi.'}
          </Text>
        </View>

        {centers.map((c) => (
          <View key={c.id} style={styles.centerCard}>
            <View style={styles.cityBadge}>
              <Text style={styles.cityBadgeText}>{c.city[language] || c.city['uz-lat']}</Text>
            </View>

            <Text style={styles.centerName}>{c.name[language] || c.name['uz-lat']}</Text>

            <View style={styles.detailRow}>
              <Text style={{ fontSize: 16 }}>🏢</Text>
              <Text style={styles.detailText}>{c.address[language] || c.address['uz-lat']}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={{ fontSize: 16 }}>📞</Text>
              <Text style={[styles.detailText, { color: Colors.cyan }]}>{c.phone}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={{ fontSize: 16 }}>🕒</Text>
              <Text style={styles.detailText}>{c.hours[language] || c.hours['uz-lat']}</Text>
            </View>

            <View style={styles.feeBox}>
              <Text style={styles.feeLabel}>{language === 'ru' ? 'Стоимость сдачи:' : 'To\'lov miqdori:'}</Text>
              <Text style={styles.feeText}>{c.fee[language] || c.fee['uz-lat']}</Text>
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
  centerCard: {
    backgroundColor: Colors.card,
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cityBadge: {
    backgroundColor: Colors.cardElevated,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cityBadgeText: {
    color: Colors.cyan,
    fontSize: 12,
    fontWeight: '700',
  },
  centerName: {
    color: Colors.textPrimary,
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 14,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  detailText: {
    flex: 1,
    color: Colors.textSecondary,
    fontSize: 13,
  },
  feeBox: {
    backgroundColor: Colors.cardElevated,
    padding: 12,
    borderRadius: 14,
    marginTop: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  feeLabel: {
    color: Colors.textMuted,
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 2,
  },
  feeText: {
    color: Colors.accentGreen,
    fontSize: 13,
    fontWeight: '700',
  },
});
