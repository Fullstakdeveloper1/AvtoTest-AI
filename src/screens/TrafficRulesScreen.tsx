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

interface TrafficRulesScreenProps {
  language: Language;
  onBack: () => void;
}

export const TrafficRulesScreen: React.FC<TrafficRulesScreenProps> = ({ language, onBack }) => {
  const [expandedChapter, setExpandedChapter] = useState<number | null>(0);
  const [search, setSearch] = useState<string>('');

  const chapters = [
    {
      id: 1,
      number: '1-BOB',
      titles: {
        'uz-lat': 'Umumiy qoidalar',
        'uz-cyr': 'Умумий қоидалар',
        'ru': 'Общие положения',
      },
      rules: {
        'uz-lat': [
          '1. Ushbu Yo\'l harakati qoidalari O\'zbekiston Respublikasi hududida yagona yo\'l harakati tartibini o\'rnatadi.',
          '2. Yo\'llarda transport vositalarining o\'ng tomonlama harakatlanish tartibi o\'rnatilgan.',
          '3. Yo\'l harakati qatnashchilari boshqa qatnashchilarga xavf tug\'dirmasliklari shart.',
        ],
        'uz-cyr': [
          '1. Ушбу Йўл ҳаракати қоидалари Ўзбекистон Республикаси ҳудудида ягона йўл ҳаракати тартибини ўрнатади.',
          '2. Йўлларда транспорт воситаларининг ўнг томонлама ҳаракатланиш тартиби ўрнатилган.',
          '3. Йўл ҳаракати қатнашчилари бошқаларга хавф туғдирмасликлари шарт.',
        ],
        'ru': [
          '1. Настоящие Правила дорожного движения устанавливают единый порядок дорожного движения на всей территории Республики Узбекистан.',
          '2. На дорогах установлено правостороннее движение транспортных средств.',
          '3. Участники дорожного движения обязаны действовать таким образом, чтобы не создавать опасности для движения.',
        ],
      },
    },
    {
      id: 8,
      number: '8-BOB',
      titles: {
        'uz-lat': 'Harakatlanishni boshlash, manyovr qilish',
        'uz-cyr': 'Ҳаракатланишни бошлаш, манёвр қилиш',
        'ru': 'Начало движения, маневрирование',
      },
      rules: {
        'uz-lat': [
          '8.1. Harakatni boshlash, qayta tizilish, burilish va to\'xtashdan oldin burilish ko\'rsatkichlarini yoqish shart.',
          '8.2. Signal manyovr boshlanishidan oldin berilishi va uni tugatgach darhol o\'chirilishi kerak.',
          '8.5. Burilishdan oldin haydovchi qatnov qismining tegishli chekka holatini egallashi shart.',
        ],
        'uz-cyr': [
          '8.1. Ҳаракатни бошлаш, қайта тизилиш, бурилиш ва тўхташдан олдин бурилиш кўрсаткичларини ёқиш шарт.',
          '8.2. Сигнал манёвр бошланишидан олдин берилиши ва тугатгач ўчирилиши керак.',
          '8.5. Бурилишдан олдин ҳайдовчи қатнов қисмининг тегишли чекка ҳолатини эгаллаши шарт.',
        ],
        'ru': [
          '8.1. Перед началом движения, перестроением, поворотом (разворотом) и остановкой водитель обязан подавать сигналы световыми указателями поворота.',
          '8.2. Подача сигнала указателями поворота должна производиться заблаговременно до начала маневра.',
          '8.5. Перед поворотом направо, налево или разворотом водитель обязан заблаговременно занять крайнее положение.',
        ],
      },
    },
    {
      id: 13,
      number: '13-BOB',
      titles: {
        'uz-lat': 'Chorrahalardan o\'tish tartibi',
        'uz-cyr': 'Чорраҳалардан ўтиш тартиби',
        'ru': 'Проезд перекрестков',
      },
      rules: {
        'uz-lat': [
          '13.1. O\'ngga yoki chapga burilayotgan haydovchi yo\'ldan o\'tayotgan piyodalar va velosipedchilarga yo\'l berishi shart.',
          '13.9. Teng ahamiyatli bo\'lmagan chorrahada ikkinchi darajali yo\'ldagi haydovchi asosiy yo\'ldagilarga yo\'l beradi.',
          '13.11. Teng ahamiyatli chorrahada o\'ng tomondan kelayotgan transport vositasiga yo\'l beriladi ("O\'ngdagi to\'siq").',
        ],
        'uz-cyr': [
          '13.1. Ўнгга ёки чапга бурилаётган ҳайдовчи пиёдалар ва велосипедчиларга йўл бериши шарт.',
          '13.9. Тенг аҳамиятли бўлмаган чорраҳада иккинчи даражали йўлдаги ҳайдовчи асосий йўлдагиларга йўл беради.',
          '13.11. Тенг аҳамиятли чорраҳада ўнг томондан келаётган воситага йўл берилади.',
        ],
        'ru': [
          '13.1. При повороте направо или налево водитель обязан уступить дорогу пешеходам и велосипедистам.',
          '13.9. На перекрестке неравнозначных дорог водитель на второстепенной дороге обязан уступить дорогу ТС на главной дороге.',
          '13.11. На перекрестке равнозначных дорог водитель обязан уступить дорогу ТС, приближающимся справа.',
        ],
      },
    },
    {
      id: 2,
      number: '2-BOB',
      titles: {
        'uz-lat': 'Haydovchilarning umumiy majburiyatlari',
        'uz-cyr': 'Ҳайдовчиларнинг умумий мажбуриятлари',
        'ru': 'Общие обязанности водителей',
      },
      rules: {
        'uz-lat': [
          '7. Haydovchi yonida haydovchilik guvohnomasi, texpasport va majburiy sug\'urta polisini olib yurishi va YPX xodimi talab qilganda taqdim etishi shart.',
          '9. Konstruksiyasida xavfsizlik kamarlari nazarda tutilgan transport vositasida harakatlanayotganda haydovchi kamarni taqib olishi shart.',
          '12. Haydovchiga transport vositasini mast holatda, reaksiya vaqtini susaytiruvchi dorilar ta\'sirida yoki charchagan holatda boshqarish taqiqlanadi.',
          '12-1. Transport vositasini boshqarish vaqtida telefondan (qo\'lni band qilmasdan gaplashish imkonini beruvchi qurilmalarsiz) foydalanish taqiqlanadi.',
        ],
        'uz-cyr': [
          '7. Ҳайдовчи ёнида ҳайдовчилик гувоҳномаси, техпаспорт ва мажбурий суғурта полисини олиб юриши ва ЙПХ ходими талаб қилганда тақдим этиши шарт.',
          '9. Конструкциясида хавфсизлик камарлари назарда тутилган транспорт воситасида ҳаракатланаётганда ҳайдовчи камарни тақиб олиши шарт.',
          '12. Ҳайдовчига транспорт воситасини маст ҳолатда, реакция вақтини сусайтирувчи дорилар таъсирида ёки чарчаган ҳолатда бошқариш тақиқланади.',
          '12-1. Транспорт воситасини бошқариш вақтида телефондан (қўлни банд қилмасдан гаплашиш имконини берувчи қурилмаларсиз) фойдаланиш тақиқланади.',
        ],
        'ru': [
          '7. Водитель обязан иметь при себе водительское удостоверение, техпаспорт и полис ОСАГО и предъявлять их по требованию сотрудника ДПС.',
          '9. При движении на транспортном средстве, оборудованном ремнями безопасности, водитель обязан быть пристегнутым.',
          '12. Водителю запрещается управлять ТС в состоянии опьянения, под воздействием лекарств, снижающих реакцию, или в болезненном/утомленном состоянии.',
          '12-1. Запрещается пользоваться телефоном во время управления ТС (кроме устройств hands-free).',
        ],
      },
    },
    {
      id: 6,
      number: '6-BOB',
      titles: {
        'uz-lat': 'Svetofor va tartibga soluvchining ishoralari',
        'uz-cyr': 'Светофор ва тартибга солувчининг ишоралари',
        'ru': 'Сигналы светофора и регулировщика',
      },
      rules: {
        'uz-lat': [
          '31. Svetoforning yashil chirog\'i harakatlanishga ruxsat beradi; sariq chiroq taqiqlaydi va ishoralar almashishi haqida ogohlantiradi; qizil chiroq harakatni taqiqlaydi.',
          '35. Tartibga soluvchining qo\'li yuqoriga ko\'tarilgan bo\'lsa, barcha transport vositalari va piyodalarning harakatlanishi taqiqlanadi.',
          '38. Tartibga soluvchining ishoralari svetofor ishoralaridan va imtiyoz belgilaridan ustun turadi.',
        ],
        'uz-cyr': [
          '31. Светофорнинг яшил чироғи ҳаракатланишга рухсат беради; сариқ чироқ тақиқлайди ва ишоралар алмашиши ҳақида огоҳлантиради; қизил чироқ ҳаракатни тақиқлайди.',
          '35. Тартибга солувчининг қўли юқорига кўтарилган бўлса, барча транспорт воситалари ва пиёдаларнинг ҳаракатланиши тақиқланади.',
          '38. Тартибга солувчининг ишоралари светофор ишораларидан ва имтиёз белгиларидан устун туради.',
        ],
        'ru': [
          '31. Зеленый сигнал светофора разрешает движение; желтый запрещает движение и предупреждает о смене сигналов; красный сигнал запрещает движение.',
          '35. Поднятая вверх рука регулировщика запрещает движение всех транспортных средств и пешеходов.',
          '38. Сигналы регулировщика имеют приоритет над сигналами светофора и дорожными знаками приоритета.',
        ],
      },
    },
    {
      id: 10,
      number: '10-BOB',
      titles: {
        'uz-lat': 'Harakatlanish tezligi',
        'uz-cyr': 'Ҳаракатланиш тезлиги',
        'ru': 'Скорость движения',
      },
      rules: {
        'uz-lat': [
          '77. Aholi punktlarida transport vositalarining tezligini soatiga 60 kilometrdan oshirmasdan harakatlanishga ruxsat etiladi.',
          '78. Maktab va maktabgacha ta\'lim tashkilotlari atrofidagi yo\'llarda (300 metrgacha) tezlik soatiga 30 kilometrdan oshmasligi kerak.',
          '79. Turar-joy dahalarida va yondosh hududlarda harakatlanish tezligi soatiga 20 kilometrdan oshmasligi kerak.',
          '80. Aholi punktlaridan tashqarida yengil avtomobillarga soatiga 100 km/soat, avtomagistrallarda esa 110 km/soat tezlikda harakatlanishga ruxsat etiladi.',
        ],
        'uz-cyr': [
          '77. Аҳоли пунктларида транспорт воситаларининг тезлигини соатига 60 километрдан оширмасдан ҳаракатланишга рухсат этилади.',
          '78. Мактаб ва мактабгача таълим ташкилотлари атрофидаги йўлларда (300 метргача) тезлик соатига 30 километрдан ошмаслиги керак.',
          '79. Турар-жой даҳаларида ва ёндош ҳудудларда ҳаракатланиш тезлиги соатига 20 километрдан ошмаслиги керак.',
          '80. Аҳоли пунктларидан ташқарида енгил автомобилларга соатига 100 км/соат, автомагистралларда эса 110 км/соат тезликда ҳаракатланишга рухсат этилади.',
        ],
        'ru': [
          '77. В населенных пунктах разрешается движение транспортных средств со скоростью не более 60 км/ч.',
          '78. На участках дорог возле школ и детских садов (на расстоянии до 300 м) скорость не должна превышать 30 км/ч.',
          '79. В жилых зонах и на дворовых территориях скорость движения не должна превышать 20 км/ч.',
          '80. Вне населенных пунктов легковым автомобилям разрешается движение со скоростью до 100 км/ч, на автомагистралях — до 110 км/ч.',
        ],
      },
    },
    {
      id: 11,
      number: '11-BOB',
      titles: {
        'uz-lat': 'Quvib o\'tish',
        'uz-cyr': 'Қувиб ўтиш',
        'ru': 'Обгон',
      },
      rules: {
        'uz-lat': [
          '83. Quvib o\'tishni boshlashdan oldin haydovchi o\'zi chiqmoqchi bo\'lgan bo\'lak yetarli masofada bo\'sh ekanligiga ishonch hosil qilishi shart.',
          '86. Tartibga solinadigan chorrahalarda, piyodalar o\'tish joylarida, temir yo\'l kesishmalarida va ulargacha 100 metrdan kam masofada quvib o\'tish taqiqlanadi.',
          '86-1. Ko\'priklar, estakadalar, tunnellar ichida va ko\'rinish cheklangan xavfli burilishlarda quvib o\'tish qat\'iyan man etiladi.',
        ],
        'uz-cyr': [
          '83. Қувиб ўтишни бошлашдан олдин ҳайдовчи ўзи чиқмоқчи бўлган бўлак етарли масофада бўш эканлигига ишонч ҳосил қилиши шарт.',
          '86. Тартибга солинадиган чорраҳаларда, пиёдалар ўтиш жойларида, темир йўл кесишмаларида ва уларгача 100 метрдан кам масофада қувиб ўтиш тақиқланади.',
          '86-1. Кўприклар, эстакадалар, туннеллар ичида ва кўриниш чекланган хавфли бурилишларда қувиб ўтиш қатъиян ман этилади.',
        ],
        'ru': [
          '83. Перед началом обгона водитель обязан убедиться в том, что полоса, на которую он намерен выехать, свободна на достаточном расстоянии.',
          '86. Обгон запрещен на регулируемых перекрестках, пешеходных переходах, ж/д переездах и ближе 100 метров перед ними.',
          '86-1. Запрещен обгон на мостах, эстакадах, в тоннелях и на участках с ограниченной видимостью.',
        ],
      },
    },
    {
      id: 14,
      number: '14-BOB',
      titles: {
        'uz-lat': 'Piyodalar o\'tish joylari va bekatlar',
        'uz-cyr': 'Пиёдалар ўтиш жойлари ва бекатлар',
        'ru': 'Пешеходные переходы и остановки',
      },
      rules: {
        'uz-lat': [
          '109. Tartibga solinmaydigan piyodalar o\'tish joyiga yaqinlashayotgan haydovchi tezlikni pasaytirishi va o\'tayotgan piyodalarga yo\'l berishi shart.',
          '112. Haydovchi yo\'lning istalgan joyida oq tayoq bilan ishora qilayotgan ko\'zi ojiz piyodalarga yo\'l berishi shart.',
        ],
        'uz-cyr': [
          '109. Тартибга солинмайдиган пиёдалар ўтиш жойига яқинлашаётган ҳайдовчи тезликни пасайтириши ва ўтаётган пиёдаларга йўл бериши шарт.',
          '112. Ҳайдовчи йўлнинг исталган жойида оқ таёқ билан ишора қилаётган кўзи ожиз пиёдаларга йўл бериши шарт.',
        ],
        'ru': [
          '109. Водитель, приближающийся к нерегулируемому пешеходному переходу, обязан снизить скорость и уступить дорогу пешеходам.',
          '112. В любых местах водитель обязан уступить дорогу слепым пешеходам, подающим сигнал белой тростью.',
        ],
      },
    },
    {
      id: 19,
      number: '19-BOB',
      titles: {
        'uz-lat': 'Tashqi yoritish asboblari',
        'uz-cyr': 'Ташқи ёритиш асбоблари',
        'ru': 'Внешние световые приборы',
      },
      rules: {
        'uz-lat': [
          '137. Qorong\'ida va ko\'rinish yetarli bo\'lmagan sharoitlarda barcha transport vositalarida yaqin yoki uzoqni yorituvchi faralar yoqilishi shart.',
          '138. Qarama-qarshi kelayotgan transport vositasigacha kamida 150 metr masofa qolganda uzoqni yorituvchi chiroqni yaqinni yorituvchi chiroqqa o\'tkazish shart.',
          '139. Kunduz kuni ham barcha avtomobillarda yaqinni yorituvchi faralar yoki kunduzgi chiroqlar yoqilgan bo\'lishi lozim.',
        ],
        'uz-cyr': [
          '137. Қоронғида ва кўриниш етарли бўлмаган шароитларда барча транспорт воситаларида яқин ёки узоқни ёритувчи фаралар ёқилиши шарт.',
          '138. Қарама-қарши келаётган транспорт воситасигача камида 150 метр масофа қолганда узоқни ёритувчи чироқни яқинни ёритувчи чироққа ўтказиш шарт.',
          '139. Кундуз куни ҳам барча автомобилларда яқинни ёритувчи фаралар ёки кундузги чироқлар ёқилган бўлиши лозим.',
        ],
        'ru': [
          '137. В темное время суток и в условиях недостаточной видимости должны быть включены фары ближнего или дальнего света.',
          '138. Дальний свет должен быть переключен на ближний на расстоянии не менее 150 метров до встречного транспортного средства.',
          '139. В светлое время суток на движущихся ТС должны быть включены фары ближнего света или ДХО.',
        ],
      },
    },
  ];

  const getHeaderTitle = () => {
    if (language === 'ru') return 'Правила дорожного движения РУз';
    if (language === 'uz-cyr') return 'Йўл ҳаракати қоидалари (ЙҲҚ)';
    return 'Yo\'l harakati qoidalari (YHQ)';
  };

  const getSearchPlaceholder = () => {
    if (language === 'ru') return 'Поиск по статьям и главам...';
    if (language === 'uz-cyr') return 'Боблар ва моддалар бўйича қидириш...';
    return 'Boblar va moddalar bo\'yicha qidirish...';
  };

  const filteredChapters = chapters.filter((c) => {
    const title = c.titles[language] || c.titles['uz-lat'];
    return title.toLowerCase().includes(search.toLowerCase()) || c.number.toLowerCase().includes(search.toLowerCase());
  });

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

      {/* SEARCH */}
      <View style={styles.searchBar}>
        <Text style={{ fontSize: 16 }}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder={getSearchPlaceholder()}
          placeholderTextColor={Colors.textMuted}
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Text style={{ color: Colors.textMuted, fontSize: 16 }}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView contentContainerStyle={styles.scrollList} showsVerticalScrollIndicator={false}>
        {filteredChapters.map((chap, idx) => {
          const isExpanded = expandedChapter === idx;
          return (
            <View key={chap.id} style={styles.chapterCard}>
              <TouchableOpacity
                style={styles.chapterHeader}
                onPress={() => setExpandedChapter(isExpanded ? null : idx)}
                activeOpacity={0.8}
              >
                <View style={{ flex: 1 }}>
                  <Text style={styles.chapterNumber}>{chap.number}</Text>
                  <Text style={styles.chapterTitle}>{chap.titles[language] || chap.titles['uz-lat']}</Text>
                </View>
                <Text style={styles.arrowIcon}>{isExpanded ? '▲' : '▼'}</Text>
              </TouchableOpacity>

              {isExpanded && (
                <View style={styles.rulesContainer}>
                  {(chap.rules[language] || chap.rules['uz-lat']).map((r, rIdx) => (
                    <View key={rIdx} style={styles.ruleBox}>
                      <Text style={styles.ruleText}>{r}</Text>
                    </View>
                  ))}
                </View>
              )}
            </View>
          );
        })}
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
    marginBottom: 12,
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
  scrollList: {
    padding: 16,
    paddingBottom: 40,
    gap: 14,
  },
  chapterCard: {
    backgroundColor: Colors.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  chapterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 18,
  },
  chapterNumber: {
    color: Colors.cyan,
    fontSize: 12,
    fontWeight: '800',
    marginBottom: 4,
  },
  chapterTitle: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: '800',
  },
  arrowIcon: {
    color: Colors.textSecondary,
    fontSize: 14,
  },
  rulesContainer: {
    paddingHorizontal: 18,
    paddingBottom: 18,
    gap: 10,
  },
  ruleBox: {
    backgroundColor: Colors.cardElevated,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  ruleText: {
    color: Colors.textPrimary,
    fontSize: 13,
    lineHeight: 20,
  },
});
