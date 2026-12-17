import { Question, SituationType } from '../types';

/**
 * Har bir yo'l vaziyati va mavzuga mos real rasmlar datasi.
 */
export const SITUATION_IMAGES: Record<SituationType, string> = {
  crossroad_priority:
    'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=800&q=80',
  crossroad_equal:
    'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=800&q=80',
  traffic_light:
    'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=800&q=80',
  road_sign:
    'https://images.unsplash.com/photo-1508615070457-7baeba4003ab?auto=format&fit=crop&w=800&q=80',
  roundabout:
    'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
  regulator:
    'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=800&q=80',
  medical:
    'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=800&q=80',
  technical:
    'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80',
  none:
    'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
};

const KEYWORD_IMAGE_RULES: Array<{ keywords: string[]; url: string }> = [
  {
    keywords: ['svetofor', 'светофор', 'qizil chiroq', 'yashil chiroq', 'красный сигнал'],
    url: SITUATION_IMAGES.traffic_light,
  },
  {
    keywords: ['piyoda', 'пешеход', 'пиёда', 'zebra'],
    url: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80',
  },
  {
    keywords: ['temir yo\'l', 'темир йўл', 'железнодорож', 'poyezd', 'поезд'],
    url: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=800&q=80',
  },
  {
    keywords: ['aylanma', 'айланма', 'krug', 'кругов'],
    url: SITUATION_IMAGES.roundabout,
  },
  {
    keywords: ['tezlik', 'тезлик', 'скорость', 'km/soat', 'км/ч', 'avtomagistral'],
    url: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=800&q=80',
  },
  {
    keywords: ['qon', 'tibbiy', 'yordam', 'jgut', 'тиббий', 'қон', 'медицин', 'кров'],
    url: SITUATION_IMAGES.medical,
  },
  {
    keywords: ['tormoz', 'shina', 'dvigatel', 'texnik', 'тормоз', 'шин', 'двигатель'],
    url: SITUATION_IMAGES.technical,
  },
  {
    keywords: ['belgi', 'белги', 'знак', 'taqiqlovchi'],
    url: SITUATION_IMAGES.road_sign,
  },
  {
    keywords: ['chorraha', 'чорраҳа', 'перекрест', 'burilish', 'поворот'],
    url: SITUATION_IMAGES.crossroad_priority,
  },
];

export const TOPIC_IMAGES: Record<string, string> = {
  signs: SITUATION_IMAGES.road_sign,
  crossroads: SITUATION_IMAGES.crossroad_priority,
  speed: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=800&q=80',
  traffic_lights: SITUATION_IMAGES.traffic_light,
  medical: SITUATION_IMAGES.medical,
  technical: SITUATION_IMAGES.technical,
  roundabout: SITUATION_IMAGES.roundabout,
};

export function getQuestionImage(question: Question): string | undefined {
  if (question.imageUrl) {
    return question.imageUrl;
  }

  const text = (question.questionText || '').toLowerCase();
  for (const rule of KEYWORD_IMAGE_RULES) {
    if (rule.keywords.some((kw) => text.includes(kw))) {
      return rule.url;
    }
  }

  const sitType = question.roadSituation?.type || question.situationType;
  if (sitType && SITUATION_IMAGES[sitType]) {
    return SITUATION_IMAGES[sitType];
  }
  if (question.topicId && TOPIC_IMAGES[question.topicId]) {
    return TOPIC_IMAGES[question.topicId];
  }
  return SITUATION_IMAGES.crossroad_priority;
}
