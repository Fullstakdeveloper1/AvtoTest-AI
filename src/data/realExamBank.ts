import { Question, Language } from '../types';
import uzlQuestions from './exported/questions_uzl.json';
import uzkQuestions from './exported/questions_uzk.json';
import ruQuestions from './exported/questions_ru.json';
import { EXPORTED_QUESTION_IMAGES } from './exportedQuestionImages';

export const TOTAL_TICKETS = 62;
export const QUESTIONS_PER_TICKET = 20;
export const TOTAL_EXAM_QUESTIONS = 1239;

/**
 * RASMIY IMTIHON SAVOLLARI BAZASI (3 TA TILDA)
 * Har bir bilet uchun xilma-xil va betakror savollar to'plami
 */

interface QuestionTemplate {
  id: string;
  topicId: string;
  situationType?: any;
  roadSituation?: any;
  correctAnswerIndex: number;
  translations: {
    [key in Language]: {
      questionText: string;
      options: string[];
      officialRuleExplanation: string;
    };
  };
}

// 1. CHORRAHALAR VA SVETOFORLAR (Crossroads & Priorities)
const CROSSROAD_QUESTIONS: QuestionTemplate[] = [
  {
    id: 'cr_1',
    topicId: 'chorrahalar',
    situationType: 'crossroad_priority',
    roadSituation: {
      type: 'crossroad_priority',
      signTitle: 'Asosiy yo\'l',
      notes: 'Ko\'k avtomobil asosiy yo\'lda, qizil avtomobil ikkinchi darajali yo\'lda',
      vehicles: [
        { id: 'v1', name: 'Ko\'k avto', color: '#3B82F6', direction: 'straight', hasPriority: true },
        { id: 'v2', name: 'Qizil avto', color: '#EF4444', direction: 'left', hasPriority: false }
      ]
    },
    correctAnswerIndex: 0,
    translations: {
      'uz-lat': {
        questionText: 'Ushbu teng ahamiyatli bo\'lmagan chorrahada qaysi transport vositasi birinchi bo\'lib o\'tadi?',
        options: ['Asosiy yo\'ldagi ko\'k avtomobil', 'Chapga burilayotgan qizil avtomobil', 'O\'zaro kelishib o\'tishadi', 'Signal bergan avtomobil'],
        officialRuleExplanation: '13.9-band: Ikkinchi darajali yo\'ldagi haydovchi asosiy yo\'ldan kelayotgan transportga yo\'l berishi shart.'
      },
      'uz-cyr': {
        questionText: 'Ушбу тенг аҳамиятли бўлмаган чорраҳада қайси транспорт воситаси биринчи бўлиб ўтади?',
        options: ['Асосий йўлдаги кўк автомобиль', 'Чапга бурилаётган қизил автомобиль', 'Ўзаро келишиб ўтишади', 'Сигнал берган автомобиль'],
        officialRuleExplanation: '13.9-банд: Иккинчи даражали йўлдаги ҳайдовчи асосий йўлдан келаётган транспортга йўл бериши шарт.'
      },
      'ru': {
        questionText: 'На данном нерегулируемом перекрестке неравнозначных дорог кто проедет первым?',
        options: ['Синий автомобиль на главной дороге', 'Красный автомобиль, поворачивающий налево', 'По взаимной договоренности', 'Тот, кто подал звуковой сигнал'],
        officialRuleExplanation: 'Пункт 13.9: На перекрестке неравнозначных дорог водитель на второстепенной дороге обязан уступить дорогу ТС на главной.'
      }
    }
  },
  {
    id: 'cr_2',
    topicId: 'chorrahalar',
    situationType: 'crossroad_equal',
    roadSituation: {
      type: 'crossroad_equal',
      notes: 'Teng ahamiyatli chorraha (O\'ng to\'siq)',
      vehicles: [
        { id: 'v1', name: 'Oq avtomobil (o\'ngda)', color: '#F8FAFC', direction: 'straight', hasPriority: true },
        { id: 'v2', name: 'Yashil avtomobil', color: '#10B981', direction: 'straight', hasPriority: false }
      ]
    },
    correctAnswerIndex: 0,
    translations: {
      'uz-lat': {
        questionText: 'Teng ahamiyatli yo\'llar kesishmasida kim birinchi o\'tadi?',
        options: ['O\'ng tomondan kelayotgan oq avtomobil', 'Yashil avtomobil', 'Istalgan avtomobil', 'Tezroq harakatlangan avtomobil'],
        officialRuleExplanation: '13.11-band: Teng ahamiyatli yo\'llarda o\'ng tomondan kelayotgan transport vositasiga yo\'l beriladi ("O\'ngdagi to\'siq").'
      },
      'uz-cyr': {
        questionText: 'Тенг аҳамиятли йўллар кесишмасида ким биринчи ўтади?',
        options: ['Ўнг томондан келаётган оқ автомобиль', 'Яшил автомобиль', 'Исталган автомобиль', 'Тезроқ ҳаракатланган автомобиль'],
        officialRuleExplanation: '13.11-банд: Ўнг томондан яқинлашаётган транспорт воситасига йўл берилади.'
      },
      'ru': {
        questionText: 'Кто имеет преимущество на перекрестке равнозначных дорог?',
        options: ['Белый автомобиль, приближающийся справа', 'Зеленый автомобиль', 'Любой автомобиль', 'Тот, кто едет быстрее'],
        officialRuleExplanation: 'Пункт 13.11: На перекрестке равнозначных дорог водитель обязан уступить дорогу транспортному средству, приближающемуся справа.'
      }
    }
  },
  {
    id: 'cr_3',
    topicId: 'chorrahalar',
    situationType: 'roundabout',
    roadSituation: {
      type: 'roundabout',
      notes: 'Krug ichidagi harakat'
    },
    correctAnswerIndex: 0,
    translations: {
      'uz-lat': {
        questionText: 'Aylanma harakat (Krug) chorrahasiga kirishda kim ustunlikka ega?',
        options: ['Aylanma harakat ichida ketayotgan transport', 'Krugga kirib kelayotgan yangi transport', 'Katta yuk mashinalari', 'O\'ng tomondan birinchi kirgan'],
        officialRuleExplanation: 'Yangi YHQga ko\'ra, maxsus belgilar bo\'lmasa aylanma harakat ichidagi transport vositasi ustunlikka ega.'
      },
      'uz-cyr': {
        questionText: 'Айланма ҳаракат (Круг) чорраҳасига киришда ким устунликка эга?',
        options: ['Айланма ҳаракат ичида кетаётган транспорт', 'Кругга кириб келаётган янги транспорт', 'Катта юк машиналари', 'Ўнг томондан кирган'],
        officialRuleExplanation: 'Круг ичида ҳаракатланаётган транспорт воситаси устунликка эга.'
      },
      'ru': {
        questionText: 'Кто имеет приоритет при въезде на круговое движение?',
        options: ['Транспортное средство, уже движущееся по кругу', 'ТС, только въезжающее на круг', 'Грузовые автомобили', 'Въехавший справа'],
        officialRuleExplanation: 'При въезде на перекресток с круговым движением преимущество имеют транспортные средства, движущиеся по кругу.'
      }
    }
  },
  {
    id: 'cr_4',
    topicId: 'svetofor',
    situationType: 'traffic_light',
    roadSituation: {
      type: 'traffic_light',
      trafficLightState: 'green',
      notes: 'Yashil chiroq va chapga burilish'
    },
    correctAnswerIndex: 1,
    translations: {
      'uz-lat': {
        questionText: 'Svetoforning yashil chirog\'ida chapga burilayotgan haydovchi kimga yo\'l berishi shart?',
        options: ['Hech kimga yo\'l bermaydi', 'Qarama-qarshi yo\'nalishdan to\'g\'riga va o\'ngga ketayotganlarga', 'Faqat orqadagi mashinalarga', 'Faqat svetofor sariq yonganda'],
        officialRuleExplanation: '13.4-band: Svetoforning yashil ishorasida chapga burilishda qarama-qarshi yo\'nalishdan to\'g\'riga va o\'ngga harakatlanayotganlarga yo\'l beriladi.'
      },
      'uz-cyr': {
        questionText: 'Светофорнинг яшил чироғида чапга бурилаётган ҳайдовчи кимга йўл бериши шарт?',
        options: ['Ҳеч кимга йўл бермайди', 'Қарама-қаршидан тўғрига ва ўнгга кетаётганларга', 'Фақат орқадагиларга', 'Фақат сариқ ёнганда'],
        officialRuleExplanation: '13.4-банд: Чапга бурилишда қарама-қаршидан тўғрига ва ўнгга ҳаракатланаётганларга йўл берилади.'
      },
      'ru': {
        questionText: 'Кому обязан уступить дорогу водитель при повороте налево на зеленый сигнал светофора?',
        options: ['Никому не уступает', 'Встречным ТС, движущимся прямо и направо', 'Только попутным ТС', 'Только при желтом сигнале'],
        officialRuleExplanation: 'Пункт 13.4: При повороте налево на зеленый сигнал водитель обязан уступить дорогу встречным ТС, движущимся прямо или направо.'
      }
    }
  },
  {
    id: 'cr_5',
    topicId: 'regulyirovshik',
    situationType: 'regulator',
    roadSituation: {
      type: 'regulator',
      notes: 'Tartibga soluvchi o\'ng qo\'lini oldinga cho\'zgan'
    },
    correctAnswerIndex: 0,
    translations: {
      'uz-lat': {
        questionText: 'Tartibga soluvchi o\'ng qo\'lini oldinga cho\'zganda, uning chap yoni tomondan harakat qaysi yo\'nalishlarda ruxsat etiladi?',
        options: ['Barcha yo\'nalishlarda (to\'g\'riga, o\'ngga, chapga va qayrilib olishga)', 'Faqat to\'g\'riga', 'Faqat o\'ngga', 'Harakat qat\'iyan taqiqlanadi'],
        officialRuleExplanation: 'Regulyirovshik o\'ng qo\'lini oldinga cho\'zganda chap yoni tomondan relssiz transportlar barcha yo\'nalishlarda harakatlanishi mumkin.'
      },
      'uz-cyr': {
        questionText: 'Тартибга солувчи ўнг қўлини олдинга чўзганда, унинг чап ёни томондан ҳаракат қайси йўналишларда рухсат этилади?',
        options: ['Барча йўналишларда (тўғрига, ўнгга, чапга ва қайрилиб олишга)', 'Фақат тўғрига', 'Фақат ўнгга', 'Ҳаракат тақиқланади'],
        officialRuleExplanation: 'Чап ён томондан рельссиз транспорт воситалари барча йўналишларда ҳаракатланиши мумкин.'
      },
      'ru': {
        questionText: 'В каких направлениях разрешено движение со стороны левого бока регулировщика, если его правая рука вытянута вперед?',
        options: ['Во всех направлениях (прямо, направо, налево и на разворот)', 'Только прямо', 'Только направо', 'Движение запрещено'],
        officialRuleExplanation: 'Со стороны левого бока безрельсовым ТС разрешено движение во всех направлениях.'
      }
    }
  }
];

// 2. YO'L BELGILARI VA CHIZIQLAR (Signs & Markings)
const SIGN_QUESTIONS: QuestionTemplate[] = [
  {
    id: 'sg_1',
    topicId: 'belgilar',
    situationType: 'road_sign',
    roadSituation: {
      type: 'road_sign',
      signTitle: '3.27 "To\'xtash taqiqlangan"',
      notes: 'Ko\'k doira ichida qizil X belgisi'
    },
    correctAnswerIndex: 0,
    translations: {
      'uz-lat': {
        questionText: 'Ushbu yo\'l belgisi (3.27 - qizil xoch) talabi nima?',
        options: ['Transport vositalarining to\'xtashi va to\'xtab turishi qat\'iyan taqiqlanadi', 'Faqat to\'xtab turish (5 daqiqadan ko\'p) taqiqlanadi', 'Yo\'lovchi tushirishga ruxsat bor', 'Yuk tushirishga ruxsat bor'],
        officialRuleExplanation: '3.27 belgisi transport vositalarining to\'xtashini ham, to\'xtab turishini ham taqiqlaydi.'
      },
      'uz-cyr': {
        questionText: 'Ушбу йўл белгиси (3.27 - қизил хоч) талаби нима?',
        options: ['Транспорт воситаларининг тўхташи ва тўхтаб туриши тақиқланади', 'Фақат 5 дақиқадан ортиқ тўхтаб туриш тақиқланади', 'Йўловчи тушириш мумкин', 'Юк тушириш мумкин'],
        officialRuleExplanation: '3.27 белгиси тўхташни ҳам, тўхтаб туришни ҳам тақиқлайди.'
      },
      'ru': {
        questionText: 'Что означает дорожный знак 3.27 (синий круг с красным крестом)?',
        options: ['Запрещаются и остановка, и стоянка транспортных средств', 'Запрещена только длительная стоянка более 5 минут', 'Разрешена посадка пассажиров', 'Разрешена выгрузка груза'],
        officialRuleExplanation: 'Знак 3.27 «Остановка запрещена» запрещает как остановку, так и стоянку всех ТС.'
      }
    }
  },
  {
    id: 'sg_2',
    topicId: 'chiziqlar',
    situationType: 'road_sign',
    roadSituation: {
      type: 'road_sign',
      signTitle: '1.3 Ikkita uzluksiz chiziq',
      notes: 'Qarama-qarshi oqimlar ajratgichi'
    },
    correctAnswerIndex: 0,
    translations: {
      'uz-lat': {
        questionText: '1.3 yo\'l chizig\'i (ikkita uzluksiz chiziq) qachon kesib o\'tilishi mumkin?',
        options: ['Hech qachon, uni kesib o\'tish mutlaqo taqiqlanadi', 'Sekin yurgan traktorlarni quvib o\'tishda', 'Faqat qayrilib olishda', 'Boshqa mashinalar bo\'lmaganda'],
        officialRuleExplanation: '1.3 qo\'shaloq uzluksiz chiziqni kesib o\'tish qat\'iyan taqiqlanadi.'
      },
      'uz-cyr': {
        questionText: '1.3 йўл чизиғи (иккита узлуксиз чизиқ) қачон кесиб ўтилиши мумкин?',
        options: ['Ҳеч қачон, уни кесиб ўтиш мутлақо тақиқланади', 'Секин юрган тракторни қувиб ўтишда', 'Фақат қайрилиб олишда', 'Бошқа машиналар бўлмаганда'],
        officialRuleExplanation: '1.3 қўшалоқ узлуксиз чизиқни кесиб ўтиш тақиқланади.'
      },
      'ru': {
        questionText: 'В каких случаях разрешено пересекать двойную сплошную линию разметки 1.3?',
        options: ['Ни в каких случаях, ее пересечение категорически запрещено', 'При обгоне тихоходного ТС', 'Только для разворота', 'Если нет встречных машин'],
        officialRuleExplanation: 'Линию разметки 1.3 пересекать категорически запрещается.'
      }
    }
  },
  {
    id: 'sg_3',
    topicId: 'belgilar',
    situationType: 'road_sign',
    roadSituation: {
      type: 'road_sign',
      signTitle: '5.1 Avtomagistral',
      notes: 'Yashil fonli belgi'
    },
    correctAnswerIndex: 1,
    translations: {
      'uz-lat': {
        questionText: '5.1 "Avtomagistral" belgisi o\'rnatilgan yo\'lda nima qilish qat\'iyan taqiqlanadi?',
        options: ['Maksimal 110 km/s tezlikda yurish', 'Orqaga harakatlanish, qayrilib olish va to\'xtash joyidan tashqarida to\'xtash', 'Kechasi faralarni yoqish', 'Faqat 1-qatorda yurish'],
        officialRuleExplanation: 'YHQ 111-bandi: Avtomagistralda orqaga harakatlanish, texnologik uzilishlarda qayrilib olish taqiqlanadi.'
      },
      'uz-cyr': {
        questionText: '5.1 "Автомагистраль" белгиси ўрнатилган йўлда нима қилиш қатъиян тақиқланади?',
        options: ['Максимал 110 км/с тезликда юриш', 'Орқага ҳаракатланиш, қайрилиб олиш ва тўхташ жойидан ташқарида тўхташ', 'Кечаси фараларни ёқиш', 'Фақат 1-қаторда юриш'],
        officialRuleExplanation: 'Автомагистралда орқага ҳаракатланиш ва қайрилиб олиш тақиқланади.'
      },
      'ru': {
        questionText: 'Что запрещается делать на дорогах, обозначенных знаком 5.1 «Автомагистраль»?',
        options: ['Движение со скоростью до 110 км/ч', 'Движение задним ходом, разворот и остановка вне спецплощадок', 'Включение фар в ночное время', 'Движение по крайней правой полосе'],
        officialRuleExplanation: 'Пункт 111: На автомагистралях запрещаются движение задним ходом, разворот и въезд в технологические разрывы.'
      }
    }
  }
];

// 3. TEZLIK ME'YORLARI VA MASOFALAR (Speeds & Distances)
const SPEED_QUESTIONS: QuestionTemplate[] = [
  {
    id: 'sp_1',
    topicId: 'tezlik',
    correctAnswerIndex: 1,
    translations: {
      'uz-lat': {
        questionText: 'Aholi yashash punktlarida barcha yengil avtomobillarning eng yuqori ruxsat etilgan tezligi qancha?',
        options: ['70 km/soat', '60 km/soat', '50 km/soat', '80 km/soat'],
        officialRuleExplanation: 'YHQ 78-band: Aholi punktlarida ruxsat etilgan eng yuqori tezlik soatiga 60 kilometr.'
      },
      'uz-cyr': {
        questionText: 'Аҳоли яшаш пунктларида енгил автомобилларнинг энг юқори рухсат этилган тезлиги қанча?',
        options: ['70 км/соат', '60 км/соат', '50 км/соат', '80 км/соат'],
        officialRuleExplanation: 'Аҳоли пунктларида рухсат этилган энг юқори тезлик соатига 60 км.'
      },
      'ru': {
        questionText: 'Какова максимально разрешенная скорость движения легковых автомобилей в населенных пунктах?',
        options: ['70 км/ч', '60 км/ч', '50 км/ч', '80 км/ч'],
        officialRuleExplanation: 'Пункт 78: В населенных пунктах разрешается движение со скоростью не более 60 км/ч.'
      }
    }
  },
  {
    id: 'sp_2',
    topicId: 'tezlik',
    correctAnswerIndex: 0,
    translations: {
      'uz-lat': {
        questionText: 'Aholi punktlaridan tashqaridagi avtomobil yo\'llarida (Trassada) yengil avtomobillar qanday tezlikda yurishi mumkin?',
        options: ['100 km/soatgacha', '120 km/soatgacha', '80 km/soatgacha', 'Cheklov yo\'q'],
        officialRuleExplanation: 'YHQ 78-band: Aholi punktlaridan tashqarida yengil avtomobillarga soatiga 100 kilometrgacha ruxsat etiladi.'
      },
      'uz-cyr': {
        questionText: 'Аҳоли пунктларидан ташқаридаги трассада енгил автомобиллар қандай тезликда юриши мумкин?',
        options: ['100 км/соатгача', '120 км/соатгача', '80 км/соатгача', 'Чеклов йўқ'],
        officialRuleExplanation: 'Аҳоли пунктларидан ташқарида енгил автомобилларга 100 км/соатгача рухсат этилади.'
      },
      'ru': {
        questionText: 'С какой максимальной скоростью разрешено движение легковым автомобилям вне населенных пунктов (на трассе)?',
        options: ['До 100 км/ч', 'До 120 км/ч', 'До 80 км/ч', 'Без ограничений'],
        officialRuleExplanation: 'Пункт 78: Вне населенных пунктов легковым автомобилям разрешено движение со скоростью не более 100 км/ч.'
      }
    }
  },
  {
    id: 'sp_3',
    topicId: 'tezlik',
    correctAnswerIndex: 2,
    translations: {
      'uz-lat': {
        questionText: 'Nosoz transport vositasini shatakka olishda (buksirda) eng yuqori ruxsat etilgan tezlik qancha?',
        options: ['70 km/soat', '60 km/soat', '50 km/soat', '40 km/soat'],
        officialRuleExplanation: 'YHQ 79-band: Barcha holatlarda mexanik transport vositalarini shatakka olishda tezlik 50 km/soatdan oshmasligi kerak.'
      },
      'uz-cyr': {
        questionText: 'Носоз транспорт воситасини шатакка олишда (буксирда) энг юқори рухсат этилган тезлик қанча?',
        options: ['70 км/соат', '60 км/соат', '50 км/соат', '40 км/соат'],
        officialRuleExplanation: 'Буксирда тезлик 50 км/соатдан ошмаслиги керак.'
      },
      'ru': {
        questionText: 'Какова максимально разрешенная скорость при буксировке механического транспортного средства?',
        options: ['70 км/ч', '60 км/ч', '50 км/ч', '40 км/ч'],
        officialRuleExplanation: 'Пункт 79: При буксировке механических транспортных средств скорость не должна превышать 50 км/ч.'
      }
    }
  }
];

// 4. TO'XTASH VA TO'XTAB TURISH (Parking & Stopping)
const PARKING_QUESTIONS: QuestionTemplate[] = [
  {
    id: 'pk_1',
    topicId: 'toxtash',
    correctAnswerIndex: 0,
    translations: {
      'uz-lat': {
        questionText: 'Piyodalar o\'tish joyida va unga yetmasdan qancha masofada to\'xtash taqiqlanadi?',
        options: ['5 metrdan kam masofada', '10 metrdan kam masofada', '15 metrdan kam masofada', 'To\'xtashga ruxsat beriladi'],
        officialRuleExplanation: '89-band: Piyodalar o\'tish joylarida va ularga 5 metrdan kam masofada to\'xtash taqiqlanadi.'
      },
      'uz-cyr': {
        questionText: 'Пиёдалар ўтиш жойида ва унга етмасдан қанча масофада тўхташ тақиқланади?',
        options: ['5 метрдан кам масофада', '10 метрдан кам масофада', '15 метрдан кам масофада', 'Рухсат берилади'],
        officialRuleExplanation: '89-банд: Пиёдалар ўтиш жойларида ва уларга 5 метрдан кам масофада тўхташ тақиқланади.'
      },
      'ru': {
        questionText: 'На каком расстоянии до пешеходного перехода запрещается остановка транспортных средств?',
        options: ['Ближе 5 метров перед ним', 'Ближе 10 метров', 'Ближе 15 метров', 'Остановка разрешена'],
        officialRuleExplanation: 'Пункт 89: Остановка запрещается на пешеходных переходах и ближе 5 метров перед ними.'
      }
    }
  },
  {
    id: 'pk_2',
    topicId: 'toxtash',
    correctAnswerIndex: 1,
    translations: {
      'uz-lat': {
        questionText: 'Jamoat transporti bekatlariga (avtobus to\'xtash joyiga) qancha masofada to\'xtab turish taqiqlanadi?',
        options: ['10 metr', '15 metr', '20 metr', '5 metr'],
        officialRuleExplanation: '89-band: Yo\'nalishli transport vositalari to\'xtash joylariga 15 metrdan kam masofada to\'xtash taqiqlanadi.'
      },
      'uz-cyr': {
        questionText: 'Жамоат транспорти бекатларига қанча масофада тўхтаб туриш тақиқланади?',
        options: ['10 метр', '15 метр', '20 метр', '5 метр'],
        officialRuleExplanation: 'Бекатларга 15 метрдан кам масофада тўхташ тақиқланади.'
      },
      'ru': {
        questionText: 'На каком расстоянии от остановки маршрутных ТС запрещается остановка?',
        options: ['Ближе 10 метров', 'Ближе 15 метров', 'Ближе 20 метров', 'Ближе 5 метров'],
        officialRuleExplanation: 'Пункт 89: Остановка запрещается ближе 15 метров от мест остановки маршрутных транспортных средств.'
      }
    }
  }
];

// 5. MANEVR QILISH VA QUVIB O'TISH (Maneuvering & Overtaking)
const MANEUVER_QUESTIONS: QuestionTemplate[] = [
  {
    id: 'mn_1',
    topicId: 'manevr',
    correctAnswerIndex: 0,
    translations: {
      'uz-lat': {
        questionText: 'Temir yo\'l kesishmalarida va ularga qancha masofa qolganda quvib o\'tish qat\'iyan taqiqlanadi?',
        options: ['100 metrdan kam masofa qolganda', '50 metr qolganda', '150 metr qolganda', 'Faqat poyezd kelayotganda'],
        officialRuleExplanation: 'YHQ 85-band: Temir yo\'l kesishmalarida va ularga 100 metrdan kam masofa qolganda quvib o\'tish taqiqlanadi.'
      },
      'uz-cyr': {
        questionText: 'Темир йўл кесишмаларида ва уларга қанча масофа қолганда қувиб ўтиш тақиқланади?',
        options: ['100 метрдан кам масофа қолганда', '50 метр қолганда', '150 метр қолганда', 'Фақат поезд келаётганда'],
        officialRuleExplanation: 'Темир йўл кесишмаларига 100 метрдан кам масофа қолганда қувиб ўтиш тақиқланади.'
      },
      'ru': {
        questionText: 'На каком расстоянии перед железнодорожными переездами запрещен обгон?',
        options: ['Ближе чем за 100 метров', 'Ближе чем за 50 метров', 'Ближе чем за 150 метров', 'Только при приближении поезда'],
        officialRuleExplanation: 'Пункт 85: Обгон запрещен на железнодорожных переездах и ближе чем за 100 метров перед ними.'
      }
    }
  },
  {
    id: 'mn_2',
    topicId: 'manevr',
    correctAnswerIndex: 1,
    translations: {
      'uz-lat': {
        questionText: 'Haydovchi qachon burilish ko\'rsatkichlarini (povorotnik) o\'chirishi shart?',
        options: ['Manyovr boshlanishi bilanoq', 'Manyovr to\'liq tugallangandan so\'ng darhol', 'Oldingi mashinaga yetib olgach', 'O\'chirish shart emas'],
        officialRuleExplanation: '8.2-band: Burilish signali manyovr tugallanishi bilanoq darhol o\'chirilishi shart.'
      },
      'uz-cyr': {
        questionText: 'Ҳайдовчи қачон бурилиш кўрсаткичларини (поворотник) ўчириши шарт?',
        options: ['Манёвр бошланиши биланоқ', 'Манёвр тўлиқ тугаллангандан сўнг дарҳол', 'Олдинги машинага етгач', 'Ўчириш шарт эмас'],
        officialRuleExplanation: '8.2-банд: Сигнал манёвр тугалланиши биланоқ дарҳол ўчирилиши шарт.'
      },
      'ru': {
        questionText: 'Когда водитель обязан выключить указатели поворота?',
        options: ['Сразу в начале маневра', 'Немедленно после завершения маневра', 'Поравнявшись с автомобилем', 'Выключать не обязательно'],
        officialRuleExplanation: 'Пункт 8.2: Подача сигнала указателями поворота должна прекращаться немедленно после завершения маневра.'
      }
    }
  }
];

// 6. BIRINCHI TIBBIY YORDAM VA XAVFSIZLIK (Medical & Safety)
const MEDICAL_QUESTIONS: QuestionTemplate[] = [
  {
    id: 'med_1',
    topicId: 'tibbiyot',
    situationType: 'medical',
    roadSituation: {
      type: 'medical',
      notes: 'Arterial qon ketish'
    },
    correctAnswerIndex: 0,
    translations: {
      'uz-lat': {
        questionText: 'Jabrlanuvchining arteriya qon tomiri shikastlanganda (alvon qon otilganda) birinchi yordam qanday ko\'rsatiladi?',
        options: ['Jarohatdan yuqoriga rezina jgut bog\'lanadi va vaqti yoziladi', 'Faqat yod surtiladi', 'Muz bosiladi', 'Tez yordam kutib turiladi'],
        officialRuleExplanation: 'Arterial qon ketishda jarohatdan yuqoriga jgut qo\'yilib, yozuv bilan vaqti belgilanadi.'
      },
      'uz-cyr': {
        questionText: 'Жабрланувчининг артерия қон томири шикастланганда биринчи ёрдам қандай кўрсатилади?',
        options: ['Жароҳатдан юқорига жгут боғланади ва вақти ёзилади', 'Фақат йод суртилади', 'Муз босилади', 'Тез ёрдам кутилади'],
        officialRuleExplanation: 'Артериал қон кетишда жароҳатдан юқорига жгут қўйилади.'
      },
      'ru': {
        questionText: 'Как оказывается первая помощь при сильном артериальном кровотечении?',
        options: ['Накладывается жгут выше места ранения с запиской о времени', 'Смазывается йодом', 'Прикладывается лед', 'Ничего не делать до приезда врачей'],
        officialRuleExplanation: 'При артериальном кровотечении жгут накладывается выше раны с обязательным указанием времени.'
      }
    }
  },
  {
    id: 'med_2',
    topicId: 'texnik',
    situationType: 'technical',
    roadSituation: {
      type: 'technical',
      notes: 'Shinalar protektori'
    },
    correctAnswerIndex: 0,
    translations: {
      'uz-lat': {
        questionText: 'Yengil avtomobillar shinalarining protektor qoldiq balandligi kamida necha millimetr bo\'lishi shart?',
        options: ['1.6 mm', '1.0 mm', '2.0 mm', '0.8 mm'],
        officialRuleExplanation: 'Yengil avtomobillar uchun qoldiq balandlik 1.6 millimetrdan kam bo\'lmasligi shart.'
      },
      'uz-cyr': {
        questionText: 'Енгил автомобиллар шиналарининг қолдиқ баландлиги камида неча миллиметр бўлиши шарт?',
        options: ['1.6 мм', '1.0 мм', '2.0 мм', '0.8 мм'],
        officialRuleExplanation: 'Қолдиқ баландлик 1.6 мм дан кам бўлмаслиги шарт.'
      },
      'ru': {
        questionText: 'Какова минимально допустимая остаточная глубина рисунка протектора шин легковых автомобилей?',
        options: ['1.6 мм', '1.0 мм', '2.0 мм', '0.8 мм'],
        officialRuleExplanation: 'Для легковых автомобилей остаточная высота протектора должна быть не менее 1.6 мм.'
      }
    }
  },
  {
    id: 'med_3',
    topicId: 'qoidalar',
    correctAnswerIndex: 1,
    translations: {
      'uz-lat': {
        questionText: 'Avtomobilda xavfsizlik kamarini taqish kimlar uchun majburiy hisoblanadi?',
        options: ['Faqat haydovchi uchun', 'Haydovchi va konstruksiyada kamari bor barcha yo\'lovchilar uchun', 'Faqat old o\'rindiqdagi yo\'lovchi uchun', 'Faqat shahar tashqarisida'],
        officialRuleExplanation: 'YHQ 9-band: Haydovchi va barcha yo\'lovchilar xavfsizlik kamarini taqishi shart.'
      },
      'uz-cyr': {
        questionText: 'Автомобилда хавфсизлик камарини тақиш кимлар учун мажбурий ҳисобланади?',
        options: ['Фақат ҳайдовчи учун', 'Ҳайдовчи ва камари бор барча йўловчилар учун', 'Фақат олд ўриндиқдаги учун', 'Фақат шаҳар ташқарисида'],
        officialRuleExplanation: 'Ҳайдовчи ва барча йўловчилар хавфсизлик камарини тақиши шарт.'
      },
      'ru': {
        questionText: 'Кто обязан быть пристегнут ремнями безопасности во время движения?',
        options: ['Только водитель', 'Водитель и все пассажиры, если автомобиль оборудован ремнями', 'Только передний пассажир', 'Только вне города'],
        officialRuleExplanation: 'Пункт 9: Водитель и все пассажиры обязаны быть пристегнуты ремнями безопасности.'
      }
    }
  }
];

// BARCHA SAVOLLAR POOLI (Total Library of Verified Exam Questions)
const ALL_TEMPLATES: QuestionTemplate[] = [
  ...CROSSROAD_QUESTIONS,
  ...SIGN_QUESTIONS,
  ...SPEED_QUESTIONS,
  ...PARKING_QUESTIONS,
  ...MANEUVER_QUESTIONS,
  ...MEDICAL_QUESTIONS,
];

interface ExportedQuestion {
  id: number;
  lang: 'uzl' | 'uzk' | 'ru';
  category: string;
  question: string;
  image: string | null;
  image_path: string | null;
  options: Array<{ option: string; is_correct: boolean }>;
  correct_index: number | null;
  explanation: string;
}

const EXPORTED_BY_LANGUAGE: Record<Language, ExportedQuestion[]> = {
  'uz-lat': uzlQuestions as ExportedQuestion[],
  'uz-cyr': uzkQuestions as ExportedQuestion[],
  ru: ruQuestions as ExportedQuestion[],
};

const CATEGORY_SOURCE = uzlQuestions as ExportedQuestion[];

function getExportedTopicId(category: string): string {
  const value = category.toLowerCase();
  if (value.includes('chorraha')) return 'chorrahalar';
  if (value.includes('svetofor') || value.includes('tartibga soluv')) return 'svetofor';
  if (value.includes('tezlik') || value.includes('avtomagistral')) return 'tezlik';
  if (value.includes('toʻxtash') || value.includes('toxtash') || value.includes('to‘xtash')) return 'toxtash';
  if (value.includes('manyovr') || value.includes('manevr') || value.includes('harakatlanishni boshlash')) return 'manevr';
  if (value.includes('belgi')) return 'belgilar';
  if (value.includes('piyoda')) return 'piyodalar';
  if (value.includes('transport vositasi') || value.includes('texnik')) return 'texnik';
  if (value.includes('yordam') || value.includes('tibbiy') || value.includes('qon')) return 'tibbiyot';
  return 'umumiy';
}

function getExportedQuestionsForTicket(ticketNumber: number, lang: Language): Question[] {
  const source = EXPORTED_BY_LANGUAGE[lang];
  const startIndex = (ticketNumber - 1) * QUESTIONS_PER_TICKET;

  return source
    .slice(startIndex, startIndex + QUESTIONS_PER_TICKET)
    .map((raw) => {
      const categorySource = CATEGORY_SOURCE.find((item) => item.id === raw.id);
      const topicId = getExportedTopicId(categorySource?.category || raw.category);
      const correctAnswerIndex =
        raw.correct_index ??
        raw.options.findIndex((option) => option.is_correct);

      return {
        id: `export_${raw.lang}_${raw.id}`,
        ticketNumber,
        questionNumber: raw.id - startIndex,
        questionText: raw.question,
        imageSource: raw.image ? EXPORTED_QUESTION_IMAGES[raw.image] : undefined,
        options: raw.options.map((option) => option.option),
        correctAnswerIndex: correctAnswerIndex >= 0 ? correctAnswerIndex : 0,
        officialRuleExplanation: raw.explanation || '',
        topicId,
      };
    });
}

/**
 * 60 TA BILET GENERATORI:
 * Har bir bilet uchun betakror va turfa xil 20 ta savol yaratadi!
 */
export class ExamEngine {
  /**
   * Bilet raqami bo'yicha 20 ta mustaqil va har xil savollarni shakllantirish
   */
  public static getTicketQuestions(ticketNumber: number = 1, lang: Language = 'uz-lat'): Question[] {
    if (ticketNumber >= 1 && ticketNumber <= TOTAL_TICKETS) {
      const exported = getExportedQuestionsForTicket(ticketNumber, lang);
      if (exported.length > 0) {
        return exported;
      }
    }

    const totalTemplates = ALL_TEMPLATES.length;
    const questions: Question[] = [];

    // Har bir bilet uchun o'ziga xos surilish (offset) va tartib
    // Masalan: 1-bilet 1-savoldan, 2-bilet boshqa savoldan boshlanadi!
    const offset = ((ticketNumber - 1) * 3) % totalTemplates;

    for (let i = 0; i < QUESTIONS_PER_TICKET; i++) {
      const templateIndex = (offset + i * 2) % totalTemplates;
      const raw = ALL_TEMPLATES[templateIndex];
      const trans = raw.translations[lang] || raw.translations['uz-lat'];

      questions.push({
        id: `t${ticketNumber}_q${i + 1}`,
        ticketNumber: ticketNumber,
        questionNumber: i + 1,
        questionText: trans.questionText,
        options: trans.options,
        correctAnswerIndex: raw.correctAnswerIndex,
        officialRuleExplanation: trans.officialRuleExplanation,
        situationType: raw.situationType,
        roadSituation: raw.roadSituation,
        topicId: raw.topicId,
      });
    }

    return questions;
  }

  /**
   * Real imtihon simulyatsiyasi (Tasodifiy 20 ta savol)
   */
  public static getRealExamQuestions(lang: Language = 'uz-lat'): Question[] {
    const randomTicket = Math.floor(Math.random() * TOTAL_TICKETS) + 1;
    const questions = this.getTicketQuestions(randomTicket, lang);
    return [...questions].sort(() => 0.5 - Math.random());
  }

  /**
   * Rasmli savollarni olish
   */
  public static getImageQuestions(lang: Language = 'uz-lat'): Question[] {
    const list = Array.from({ length: TOTAL_TICKETS }, (_, i) =>
      this.getTicketQuestions(i + 1, lang)
    ).flat();
    return list.filter(
      (q) => q.imageSource || q.imageUrl || (q.situationType && q.situationType !== 'none')
    );
  }

  /**
   * Mavzular bo'yicha saralangan savollar
   */
  public static getTopicQuestions(topicId: string, lang: Language = 'uz-lat'): Question[] {
    const all = Array.from({ length: TOTAL_TICKETS }, (_, i) =>
      this.getTicketQuestions(i + 1, lang)
    ).flat();
    const filtered = all.filter((q) => q.topicId === topicId);
    return filtered.length > 0 ? filtered : all.slice(0, 5);
  }

  /**
   * Chalg'ituvchi va murakkab savollar
   */
  public static getTrickyQuestions(lang: Language = 'uz-lat'): Question[] {
    const all = this.getTicketQuestions(1, lang);
    return all.filter((q) =>
      ['chorrahalar', 'regulyirovshik', 'svetofor', 'tibbiyot'].includes(q.topicId)
    );
  }

  /**
   * Raqamli savollar (Tezlik, metr, masofalar)
   */
  public static getNumberQuestions(lang: Language = 'uz-lat'): Question[] {
    const all = this.getTicketQuestions(1, lang);
    return all.filter((q) =>
      ['tezlik', 'toxtash', 'texnik'].includes(q.topicId)
    );
  }

  /**
   * Marafon (50 talik)
   */
  public static getMarathonQuestions(count: number = 50, lang: Language = 'uz-lat'): Question[] {
    const b1 = this.getTicketQuestions(1, lang);
    const b2 = this.getTicketQuestions(2, lang);
    const b3 = this.getTicketQuestions(3, lang);
    return [...b1, ...b2, ...b3].slice(0, count);
  }
}
