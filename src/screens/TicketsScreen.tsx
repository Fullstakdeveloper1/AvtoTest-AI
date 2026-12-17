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
import { getTranslation } from '../i18n/translations';
import { TOTAL_TICKETS } from '../data/realExamBank';

interface TicketsScreenProps {
  language: Language;
  onBack: () => void;
  onSelectTicket: (ticketNumber: number) => void;
}

export const TicketsScreen: React.FC<TicketsScreenProps> = ({
  language,
  onBack,
  onSelectTicket,
}) => {
  const t = getTranslation(language);
  const tickets = Array.from({ length: TOTAL_TICKETS }, (_, i) => i + 1);

  const getSubText = () => {
    if (language === 'ru') return 'С иллюстрациями и ситуациями';
    if (language === 'uz-cyr') return 'Расмли & Вазиятли';
    return 'Rasmli & Vaziyatli';
  };

  const getQuestionsLabel = () => {
    if (language === 'ru') return '20 вопросов';
    if (language === 'uz-cyr') return '20 савол';
    return '20 savol';
  };

  const getBannerInfo = () => {
    if (language === 'ru') {
      return {
        title: '📋 62 Билета • 1239 Официальных вопросов',
        sub: 'В каждом билете по 20 вопросов. Для успешной сдачи необходимо дать минимум 18 правильных ответов.',
      };
    }
    if (language === 'uz-cyr') {
      return {
        title: '📋 62 та Билет • 1239 та Расмий Саволлар',
        sub: '61 та билетда 20 тадан, охирги билетда 19 та савол мавжуд. Имтиҳондан ўтиш учун камида 18 та тўғри жавоб талаб этилади.',
      };
    }
    return {
      title: '📋 62 ta Bilet • 1239 ta Rasmiy Savollar',
      sub: '61 ta biletda 20 tadan, oxirgi biletda 19 tadan savol mavjud. Imtihondan o\'tish uchun kamida 18 ta to\'g\'ri javob talab etiladi.',
    };
  };

  const banner = getBannerInfo();

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backBtnText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {language === 'ru' ? 'Все билеты (1 - 62)' : language === 'uz-cyr' ? 'Барча Билетлар (1 - 62)' : 'Barcha Biletlar (1 - 62)'}
        </Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.infoBanner}>
          <Text style={styles.infoBannerTitle}>{banner.title}</Text>
          <Text style={styles.infoBannerSub}>{banner.sub}</Text>
        </View>

        <View style={styles.ticketsGrid}>
          {tickets.map((tNum) => (
            <TouchableOpacity
              key={tNum}
              style={[
                styles.ticketCard,
                tNum === 1 && styles.ticketCardActive,
              ]}
              onPress={() => onSelectTicket(tNum)}
              activeOpacity={0.8}
            >
              <View style={styles.ticketCardTop}>
                <Text style={styles.ticketNumberText}>{tNum}</Text>
                <View style={[styles.ticketBadge, tNum === 1 && { backgroundColor: Colors.accentGreen }]}>
                  <Text style={styles.ticketBadgeText}>
                    {tNum === 1
                      ? '19/20'
                      : tNum === TOTAL_TICKETS
                        ? language === 'ru'
                          ? '19 вопросов'
                          : language === 'uz-cyr'
                            ? '19 савол'
                            : '19 savol'
                        : getQuestionsLabel()}
                  </Text>
                </View>
              </View>
              <Text style={styles.ticketTitle}>
                {t.ticket} #{tNum}
              </Text>
              <Text style={styles.ticketSub}>{getSubText()}</Text>
            </TouchableOpacity>
          ))}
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
  scrollContent: {
    padding: 18,
    paddingBottom: 40,
  },
  infoBanner: {
    backgroundColor: '#1E1B4B',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.primary,
    marginBottom: 20,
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
  ticketsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'space-between',
  },
  ticketCard: {
    width: '48%',
    backgroundColor: Colors.card,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  ticketCardActive: {
    borderColor: Colors.primary,
    backgroundColor: Colors.cardElevated,
  },
  ticketCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  ticketNumberText: {
    fontSize: 22,
    fontWeight: '900',
    color: Colors.cyan,
  },
  ticketBadge: {
    backgroundColor: Colors.cardElevated,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  ticketBadgeText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '700',
  },
  ticketTitle: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 2,
  },
  ticketSub: {
    color: Colors.textSecondary,
    fontSize: 12,
  },
});
