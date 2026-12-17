import { Question, Topic } from '../types';

export const MOCK_QUESTIONS: Question[] = [
  {
    id: 'q1',
    ticketNumber: 1,
    questionNumber: 1,
    questionText: 'Ushbu chorrahada qaysi transport vositasi birinchi bo\'lib o\'tish huquqiga ega?',
    options: [
      'Asosiy yo\'ldagi ko\'k avtomobil',
      'O\'ng tomondan yaqinlashayotgan qizil avtomobil',
      'Chorraha ichidagi tramvay',
      'Barcha haydovchilar o\'zaro kelishib o\'tishadi'
    ],
    correctAnswerIndex: 0,
    officialRuleExplanation: '13.9-band: Teng ahamiyatga ega bo\'lmagan yo\'llar kesishgan chorrahada ikkinchi darajali yo\'lda harakatlanayotgan haydovchi asosiy yo\'ldan kelayotgan transport vositasiga yo\'l berishi shart.',
    topicId: 'chorrahalar'
  },
  {
    id: 'q2',
    ticketNumber: 1,
    questionNumber: 2,
    questionText: 'Aholi yashash punktlarida barcha yengil avtomobillarning ruxsat etilgan eng yuqori harakat tezligi qancha?',
    options: [
      '70 km/soat',
      '60 km/soat',
      '50 km/soat',
      '80 km/soat'
    ],
    correctAnswerIndex: 1,
    officialRuleExplanation: 'Yo\'l harakati qoidalarining 78-bandi talabiga ko\'ra, aholi punktlarida transport vositalarining tezligi soatiga 60 kilometrdan oshmasligi kerak.',
    topicId: 'tezlik'
  },
  {
    id: 'q3',
    ticketNumber: 1,
    questionNumber: 3,
    questionText: 'Ushbu yo\'l belgisi qanday ma\'noni anglatadi? (Qizil doira ichida oq to\'rtburchak - "G\'isht")',
    options: [
      'Barcha transport vositalarining kirishi taqiqlanadi',
      'Harakatlanish taqiqlanadi',
      'Xavfli burilish',
      'Bir tomonlama harakat tugashi'
    ],
    correctAnswerIndex: 0,
    officialRuleExplanation: '3.1 "Kirish taqiqlangan" yo\'l belgisi ushbu yo\'nalishda barcha transport vositalarining kirishini qat\'iy taqiqlaydi.',
    topicId: 'belgilar'
  },
  {
    id: 'q4',
    ticketNumber: 1,
    questionNumber: 4,
    questionText: 'Haydovchi qachon burilish ko\'rsatkichlarini (povorotnik) yoqishi shart?',
    options: [
      'Faqat kechasi yoki tuman vaqtida',
      'Harakatni boshlash, qayta tizilish, burilish yoki to\'xtashdan oldin',
      'Faqat chorrahada burilayotganda',
      'Boshqa mashinalar yaqin bo\'lmaganda yoqish shart emas'
    ],
    correctAnswerIndex: 1,
    officialRuleExplanation: '8.1-band: Haydovchi harakatlanishni boshlashdan, qayta tizilishdan, burilishdan (qayrilib olishdan) va to\'xtashdan oldin tegishli yo\'nalishni ko\'rsatuvchi yorug\'lik signallarini yoqishi shart.',
    topicId: 'manevr'
  }
];

export const TOPICS: Topic[] = [
  { id: 'chorrahalar', title: 'Chorrahalar', icon: 'GitMerge', color: '#6366F1', questionCount: 140, completedCount: 85 },
  { id: 'tezlik', title: 'Tezlik me\'yorlari', icon: 'Gauge', color: '#06B6D4', questionCount: 95, completedCount: 40 },
  { id: 'belgilar', title: 'Yo\'l belgilari', icon: 'AlertTriangle', color: '#F59E0B', questionCount: 220, completedCount: 160 },
  { id: 'manevr', title: 'Manevr qilish', icon: 'CornerUpRight', color: '#10B981', questionCount: 110, completedCount: 65 },
  { id: 'imtihon', title: 'Real Imtihon', icon: 'FileCheck', color: '#EC4899', questionCount: 20, completedCount: 5 },
  { id: 'avtodrom', title: 'Avtodrom mashqlari', icon: 'Car', color: '#8B5CF6', questionCount: 50, completedCount: 30 }
];
