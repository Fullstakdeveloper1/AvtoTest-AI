import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { Colors } from '../theme/colors';
import { Language } from '../types';

interface RoadSignsScreenProps {
  language: Language;
  onBack: () => void;
}

export const RoadSignsScreen: React.FC<RoadSignsScreenProps> = ({ language, onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const signsData = [
    // 1. Ogohlantiruvchi
    {
      code: '1.1',
      icon: '🚂',
      category: 'warning',
      titles: {
        'uz-lat': 'Shlagbaumsiz temir yo\'l kesishmasi',
        'uz-cyr': 'Шлагбаумсиз темир йўл кесишмаси',
        'ru': 'Железнодорожный переезд без шлагбаума',
      },
      desc: {
        'uz-lat': 'Shlagbaum bilan jihozlanmagan temir yo\'l kesishmasi haqida ogohlantiradi.',
        'uz-cyr': 'Шлагбаум билан жиҳозланмаган темир йўл кесишмаси ҳақида огоҳлантиради.',
        'ru': 'Предупреждает о приближении к железнодорожному переезду без шлагбаума.',
      },
    },
    {
      code: '1.20',
      icon: '🚸',
      category: 'warning',
      titles: {
        'uz-lat': 'Piyodalar o\'tish joyi',
        'uz-cyr': 'Пиёдалар ўтиш жойи',
        'ru': 'Пешеходный переход',
      },
      desc: {
        'uz-lat': '5.16.1 yoki 5.16.2 belgilari va yo\'l chizig\'i bilan belgilangan piyodalar o\'tish joyiga yaqinlashayotganlikni bildiradi.',
        'uz-cyr': 'Пиёдалар ўтиш жойига яқинлашаётганликни билдиради.',
        'ru': 'Предупреждает о приближении к пешеходному переходу.',
      },
    },
    {
      code: '1.21',
      icon: '🧒',
      category: 'warning',
      titles: {
        'uz-lat': 'Bolalar',
        'uz-cyr': 'Болалар',
        'ru': 'Дети',
      },
      desc: {
        'uz-lat': 'Bolalar muassasasi (maktab, bog\'cha) oldidagi yo\'l qismi, bolalar chiqib qolish xavfi.',
        'uz-cyr': 'Мактаб ва боғча олдидаги йўл қисми, болалар чиқиб қолиш хавфи.',
        'ru': 'Участок дороги вблизи детских учреждений, где возможно появление детей.',
      },
    },
    // 2. Imtiyoz
    {
      code: '2.1',
      icon: '🔶',
      category: 'priority',
      titles: {
        'uz-lat': 'Asosiy yo\'l',
        'uz-cyr': 'Асосий йўл',
        'ru': 'Главная дорога',
      },
      desc: {
        'uz-lat': 'Tartibga solinmagan chorrahalardan birinchi bo\'lib o\'tish huquqini beradi.',
        'uz-cyr': 'Тартибга солинмаган чорраҳалардан биринчи бўлиб ўтиш ҳуқуқини беради.',
        'ru': 'Предоставляет право преимущественного проезда нерегулируемых перекрестков.',
      },
    },
    {
      code: '2.4',
      icon: '🔻',
      category: 'priority',
      titles: {
        'uz-lat': 'Yo\'l bering',
        'uz-cyr': 'Йўл беринг',
        'ru': 'Уступите дорогу',
      },
      desc: {
        'uz-lat': 'Kesib o\'tilayotgan yo\'ldan harakatlanayotgan transport vositalariga yo\'l berish shart.',
        'uz-cyr': 'Кесиб ўтилаётган йўлдаги транспорт воситаларига йўл бериш шарт.',
        'ru': 'Водитель должен уступить дорогу приближающимся ТС по пересекаемой дороге.',
      },
    },
    {
      code: '2.5',
      icon: '🛑',
      category: 'priority',
      titles: {
        'uz-lat': 'To\'xtamasdan harakatlanish taqiqlangan (STOP)',
        'uz-cyr': 'Тўхтамасдан ҳаракатланиш тақиқланган (STOP)',
        'ru': 'Движение без остановки запрещено (STOP)',
      },
      desc: {
        'uz-lat': 'To\'xtash chizig\'i yoki chorraha chetida qisqa vaqt to\'xtamasdan o\'tish qat\'iyan taqiqlanadi.',
        'uz-cyr': 'Тўхташ чизиғи ёки чорраҳа четида тўхтамасдан ўтиш қатъиян тақиқланади.',
        'ru': 'Запрещается движение без остановки перед стоп-линией или краем проезжей части.',
      },
    },
    // 3. Taqiqlovchi
    {
      code: '3.1',
      icon: '⛔',
      category: 'prohibitory',
      titles: {
        'uz-lat': 'Kirish taqiqlangan (G\'isht)',
        'uz-cyr': 'Кириш тақиқланган (Ғишт)',
        'ru': 'Въезд запрещен («Кирпич»)',
      },
      desc: {
        'uz-lat': 'Ushbu yo\'nalishda barcha transport vositalarining kirishi taqiqlanadi.',
        'uz-cyr': 'Ушбу йўналишда барча транспорт воситаларининг кириши тақиқланади.',
        'ru': 'Запрещается въезд всех транспортных средств в данном направлении.',
      },
    },
    {
      code: '3.24',
      icon: '⭕',
      category: 'prohibitory',
      titles: {
        'uz-lat': 'Yuqori tezlik cheklangan (60 km/s)',
        'uz-cyr': 'Юқори тезлик чекланган (60 км/с)',
        'ru': 'Ограничение максимальной скорости',
      },
      desc: {
        'uz-lat': 'Belgida ko\'rsatilganidan yuqori tezlikda harakatlanish taqiqlanadi.',
        'uz-cyr': 'Белгида кўрсатилганидан юқори тезликда ҳаракатланиш тақиқланади.',
        'ru': 'Запрещается движение со скоростью (км/ч), превышающей указанную на знаке.',
      },
    },
    {
      code: '3.27',
      icon: '❌',
      category: 'prohibitory',
      titles: {
        'uz-lat': 'To\'xtash taqiqlangan',
        'uz-cyr': 'Тўхташ тақиқланган',
        'ru': 'Остановка запрещена',
      },
      desc: {
        'uz-lat': 'Transport vositalarining to\'xtashi va to\'xtab turishi qat\'iyan taqiqlanadi.',
        'uz-cyr': 'Транспорт воситаларининг тўхташи ва тўхтаб туриши тақиқланади.',
        'ru': 'Запрещаются остановка и стоянка любых транспортных средств.',
      },
    },
    // 4. Buyuruvchi
    {
      code: '4.1.1',
      icon: '⬆️',
      category: 'mandatory',
      titles: {
        'uz-lat': 'Harakat faqat to\'g\'riga',
        'uz-cyr': 'Ҳаракат фақат тўғрига',
        'ru': 'Движение прямо',
      },
      desc: {
        'uz-lat': 'Harakatlanish faqat to\'g\'ri yo\'nalishda ruxsat etiladi.',
        'uz-cyr': 'Ҳаракатланиш фақат тўғри йўналишда рухсат этилади.',
        'ru': 'Разрешается движение только в направлении стрелки прямо.',
      },
    },
    {
      code: '4.3',
      icon: '🔄',
      category: 'mandatory',
      titles: {
        'uz-lat': 'Aylanma harakat',
        'uz-cyr': 'Айланма ҳаракат',
        'ru': 'Круговое движение',
      },
      desc: {
        'uz-lat': 'Harakat faqat strelkalar ko\'rsatgan soat strelkasiga qarshi yo\'nalishda ruxsat etiladi.',
        'uz-cyr': 'Ҳаракат фақат соат стрелкасига қарши йўналишда рухсат этилади.',
        'ru': 'Разрешается движение только в направлении стрелок по кругу.',
      },
    },
  ];

  const categories = [
    { id: 'all', titles: { 'uz-lat': 'Barchasi', 'uz-cyr': 'Барчаси', 'ru': 'Все' } },
    { id: 'priority', titles: { 'uz-lat': 'Imtiyoz', 'uz-cyr': 'Имтиёз', 'ru': 'Приоритет' } },
    { id: 'warning', titles: { 'uz-lat': 'Ogohlantiruvchi', 'uz-cyr': 'Огоҳлантирувчи', 'ru': 'Предупреждающие' } },
    { id: 'prohibitory', titles: { 'uz-lat': 'Taqiqlovchi', 'uz-cyr': 'Тақиқловчи', 'ru': 'Запрещающие' } },
    { id: 'mandatory', titles: { 'uz-lat': 'Buyuruvchi', 'uz-cyr': 'Буюрувчи', 'ru': 'Предписывающие' } },
  ];

  const filteredSigns = signsData.filter((item) => {
    const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
    const title = item.titles[language] || item.titles['uz-lat'];
    const matchesSearch =
      title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.code.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const getHeaderTitle = () => {
    if (language === 'ru') return 'Дорожные знаки Узбекистана';
    if (language === 'uz-cyr') return 'Ўзбекистон йўл белгилари';
    return 'O\'zbekiston yo\'l belgilari';
  };

  const getSearchPlaceholder = () => {
    if (language === 'ru') return 'Поиск знака по номеру или названию...';
    if (language === 'uz-cyr') return 'Белгини рақами ёки номи бўйича қидириш...';
    return 'Belgini raqami yoki nomi bo\'yicha qidirish...';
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

      {/* SEARCH BAR */}
      <View style={styles.searchBar}>
        <Text style={{ fontSize: 16 }}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder={getSearchPlaceholder()}
          placeholderTextColor={Colors.textMuted}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Text style={{ color: Colors.textMuted, fontSize: 16 }}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* FILTER TABS */}
      <View style={styles.tabsContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16, gap: 8 }}>
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={[
                styles.tabPill,
                selectedCategory === cat.id && styles.tabPillActive,
              ]}
              onPress={() => setSelectedCategory(cat.id)}
            >
              <Text style={[styles.tabText, selectedCategory === cat.id && styles.tabTextActive]}>
                {cat.titles[language] || cat.titles['uz-lat']}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* SIGNS LIST */}
      <ScrollView contentContainerStyle={styles.scrollList} showsVerticalScrollIndicator={false}>
        <Text style={styles.counterText}>
          {language === 'ru' ? `Найдено: ${filteredSigns.length} знаков` : `Jami: ${filteredSigns.length} ta belgi`}
        </Text>

        <View style={styles.cardsGrid}>
          {filteredSigns.map((item) => (
            <View key={item.code} style={styles.signCard}>
              <View style={styles.signTopRow}>
                <View style={styles.signIconWrap}>
                  <Text style={{ fontSize: 32 }}>{item.icon}</Text>
                </View>
                <View style={styles.codeBadge}>
                  <Text style={styles.codeBadgeText}>{item.code}</Text>
                </View>
              </View>

              <Text style={styles.signTitle}>
                {item.titles[language] || item.titles['uz-lat']}
              </Text>
              <Text style={styles.signDesc}>
                {item.desc[language] || item.desc['uz-lat']}
              </Text>
            </View>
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
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    color: Colors.textPrimary,
    fontSize: 14,
  },
  tabsContainer: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  tabPill: {
    backgroundColor: Colors.card,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tabPillActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  tabText: {
    color: Colors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
  },
  tabTextActive: {
    color: '#FFF',
    fontWeight: '700',
  },
  scrollList: {
    padding: 16,
    paddingBottom: 40,
  },
  counterText: {
    color: Colors.textMuted,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 12,
  },
  cardsGrid: {
    gap: 12,
  },
  signCard: {
    backgroundColor: Colors.card,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  signTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  signIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: Colors.cardElevated,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  codeBadge: {
    backgroundColor: Colors.cardElevated,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.cyan,
  },
  codeBadgeText: {
    color: Colors.cyan,
    fontSize: 13,
    fontWeight: '800',
  },
  signTitle: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 6,
  },
  signDesc: {
    color: Colors.textSecondary,
    fontSize: 13,
    lineHeight: 19,
  },
});
