import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Keyboard,
} from 'react-native';
import { Colors, DarkThemeColors } from '../theme/colors';
import { CreativeBackground } from '../components/CreativeBackground';
import { AiChatMessage, Language } from '../types';
import { AiService } from '../services/aiService';

interface AiTutorScreenProps {
  language: Language;
  onBack: () => void;
}

// ======================================================
// Topic suggestion chips — tanlangan tilga qarab
// ======================================================
const getTopicChips = (lang: Language): Array<{ label: string; query: string }> => {
  if (lang === 'ru') {
    return [
      { label: '🚗 Скоростные режимы', query: 'Какие скоростные режимы в Узбекистане?' },
      { label: '🚦 Правила перекрёстков', query: 'Объясни правила проезда перекрёстков' },
      { label: '🛑 Дорожные знаки', query: 'Расскажи о категориях дорожных знаков' },
      { label: '💸 Штрафы ПДД', query: 'Какие штрафы за нарушение ПДД?' },
      { label: '👮 Регулировщик', query: 'Объясни сигналы регулировщика' },
      { label: '🚗 Правила обгона', query: 'Когда запрещён обгон?' },
      { label: '🔖 Ремень безопасности', query: 'Расскажи о ремне безопасности' },
      { label: '🏥 Первая помощь', query: 'Как оказать первую помощь при ДТП?' },
      { label: '📋 Документы водителя', query: 'Какие документы нужны водителю?' },
      { label: '📚 Советы к экзамену', query: 'Как быстро подготовиться к экзамену ПДД?' },
      { label: '🌙 Ночное вождение', query: 'Правила езды в тёмное время суток?' },
      { label: '📏 Тормозной путь', query: 'Какой тормозной путь при разных скоростях?' },
    ];
  }
  if (lang === 'uz-cyr') {
    return [
      { label: '🚗 Тезлик чегаралари', query: 'Ўзбекистондаги тезлик чегараларини тушунтир' },
      { label: '🚦 Чорраҳа қоидалари', query: 'Чорраҳада ўтиш тартибини тушунтир' },
      { label: '🛑 Йўл белгилари', query: 'Йўл белгилари гуруҳлари ҳақида айт' },
      { label: '💸 Жарималар', query: 'ЙҲҚ бузилишида жарималар қанча?' },
      { label: '👮 Тартибга солувчи', query: 'Тартибга солувчи ишораларини тушунтир' },
      { label: '🚗 Қувиб ўтиш', query: 'Қачон қувиб ўтиш тақиқланади?' },
      { label: '🔖 Камар', query: 'Хавфсизлик камари ҳақида айт' },
      { label: '🏥 Биринчи ёрдам', query: 'Авалида биринчи тиббий ёрдам қандай берилади?' },
      { label: '📋 Ҳужжатлар', query: 'Ҳайдовчи ёнида қандай ҳужжатлар бўлиши керак?' },
      { label: '📚 Имтиҳон маслаҳатлар', query: 'ЙҲҚ имтиҳонига қандай тайёрланиш керак?' },
      { label: '🔄 Айланма ҳаракат', query: 'Айланма ҳаракат қоидасини тушунтир' },
      { label: '📏 Тормоз масофаси', query: 'Турли тезликларда тўхташ масофаси қанча?' },
    ];
  }
  return [
    { label: "🚗 Tezlik chegaralari", query: "O'zbekistondagi tezlik chegaralarini tushuntir" },
    { label: '🚦 Chorraha qoidalari', query: "Chorrahada o'tish tartibini tushuntir" },
    { label: "🛑 Yo'l belgilari", query: "Yo'l belgilari guruhlari haqida gapirib ber" },
    { label: '💸 Jarimalar', query: 'YHQ buzilganda jarimalar qancha?' },
    { label: '👮 Regulyirovshik', query: 'Regulyirovshik ishoralarini tushuntir' },
    { label: "🚗 Quvib o'tish", query: "Qachon quvib o'tish taqiqlanadi?" },
    { label: '🔖 Kamar', query: "Xavfsizlik kamari haqida gapirib ber" },
    { label: '🏥 Birinchi yordam', query: 'Avto-halokatda birinchi tibbiy yordam qanday beriladi?' },
    { label: '📋 Hujjatlar', query: "Haydovchi yonida qanday hujjatlar bo'lishi kerak?" },
    { label: '📚 Imtihon maslahatlari', query: 'YHQ imtihoniga qanday tayyorlanish kerak?' },
    { label: '🔄 Aylanma harakat', query: 'Aylanma harakat qoidasini tushuntir' },
    { label: '📏 Tormoz masofasi', query: "Turli tezliklarda to'xtash masofasi qancha?" },
  ];
};

const getWelcomeContent = (lang: Language): string => {
  if (lang === 'ru') {
    return (
      'Здравствуйте! 👋 Я ваш **AI Наставник по ПДД Узбекистана**.\n\n' +
      'Задавайте мне **любые вопросы** о:\n' +
      '• 🚗 Скоростных режимах и знаках\n' +
      '• 🚦 Правилах проезда перекрёстков\n' +
      '• 💸 Штрафах и санкциях\n' +
      '• 📋 Документах водителя\n' +
      '• 📚 Подготовке к экзамену\n' +
      '• 🏥 Первой помощи при ДТП\n\n' +
      '👇 Нажмите на тему ниже или напишите свой вопрос!'
    );
  }
  if (lang === 'uz-cyr') {
    return (
      'Салом! 👋 Мен сизнинг **ЙҲҚ AI Мураббийингизман**.\n\n' +
      'Менга **исталган саволни** беринг:\n' +
      '• 🚗 Тезлик чегаралари ва белгилар\n' +
      '• 🚦 Чорраҳа қоидалари\n' +
      '• 💸 Жарималар\n' +
      '• 📋 Ҳужжатлар\n' +
      '• 📚 Имтиҳонга тайёрланиш\n' +
      '• 🏥 Биринчи тиббий ёрдам\n\n' +
      '👇 Қуйидаги мавзуни босинг ёки ўз саволингизни ёзинг!'
    );
  }
  return (
    "Salom! 👋 Men sizning **YHQ AI Murabbiyingizman**.\n\n" +
    "Menga **istalgan savolni** bering:\n" +
    "• 🚗 Tezlik chegaralari va yo'l belgilari\n" +
    '• 🚦 Chorraha qoidalari\n' +
    '• 💸 Jarimalar va sanksiyalar\n' +
    "• 📋 Haydovchi hujjatlari\n" +
    '• 📚 Imtihonga tayyorlanish\n' +
    '• 🏥 Birinchi tibbiy yordam\n\n' +
    '👇 Quyidagi mavzuni bosing yoki o\'z savolingizni yozing!'
  );
};

export const AiTutorScreen: React.FC<AiTutorScreenProps> = ({ language, onBack }) => {
  const [messages, setMessages] = useState<AiChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: getWelcomeContent(language),
      timestamp: Date.now(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<ScrollView>(null);
  const chips = getTopicChips(language);

  // Til o'zgarganda xabarlarni yangilash
  useEffect(() => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: getWelcomeContent(language),
        timestamp: Date.now(),
      },
    ]);
  }, [language]);

  // Yangi xabar kelganda pastga scroll
  useEffect(() => {
    const timer = setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 120);
    return () => clearTimeout(timer);
  }, [messages, loading]);

  const handleSend = async (textToSend?: string) => {
    const text = (textToSend || inputText).trim();
    if (!text || loading) return;

    Keyboard.dismiss();

    const userMsg: AiChatMessage = {
      id: `user_${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setLoading(true);

    try {
      const updatedHistory = [...messages, userMsg];
      const reply = await AiService.chatWithTutor(text, updatedHistory, language);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai_${Date.now()}`,
          role: 'assistant',
          content: reply,
          timestamp: Date.now(),
        },
      ]);
    } catch (_e) {
      setMessages((prev) => [
        ...prev,
        {
          id: `err_${Date.now()}`,
          role: 'assistant',
          content:
            language === 'ru'
              ? '❌ Извините, произошла ошибка. Пожалуйста, попробуйте ещё раз.'
              : language === 'uz-cyr'
              ? "❌ Kechirasiz, xatolik yuz berdi. Iltimos qaytadan urinib ko'ring."
              : "❌ Kechirasiz, xatolik yuz berdi. Iltimos qaytadan urinib ko'ring.",
          timestamp: Date.now(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: getWelcomeContent(language),
        timestamp: Date.now(),
      },
    ]);
  };

  const getHeaderTitle = () => {
    if (language === 'ru') return 'AI Наставник по ПДД';
    if (language === 'uz-cyr') return 'AI Йўл Қоидалари Мураббийи';
    return "AI Yo'l Qoidalari Murabbiyi";
  };

  const getStatusText = () => {
    if (language === 'ru') return 'Онлайн • Любые вопросы 24/7';
    if (language === 'uz-cyr') return 'Онлайн • Исталган савол 24/7';
    return "Onlayn • Istalgan savol 24/7";
  };

  const getPlaceholder = () => {
    if (language === 'ru') return 'Задайте любой вопрос о ПДД...';
    if (language === 'uz-cyr') return 'Istalgan savol bering...';
    return "Istalgan savolingizni yozing...";
  };

  const getLoadingText = () => {
    if (language === 'ru') return 'AI готовит ответ...';
    if (language === 'uz-cyr') return 'AI javob tayyorlamoqda...';
    return 'AI javob tayyorlamoqda...';
  };

  const getClearText = () => {
    if (language === 'ru') return 'Очистить';
    if (language === 'uz-cyr') return 'Tozalash';
    return 'Tozalash';
  };

  // Markdown bold formatting (**text** -> bold)
  const renderMessageText = (content: string) => {
    const parts = content.split(/(\*\*[^*]+\*\*)/g);
    return (
      <Text style={styles.messageText}>
        {parts.map((part, i) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <Text key={i} style={styles.boldText}>
                {part.slice(2, -2)}
              </Text>
            );
          }
          return <Text key={i}>{part}</Text>;
        })}
      </Text>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <CreativeBackground themeColors={DarkThemeColors} variant="ai" />
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backBtnText}>‹</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>{getHeaderTitle()}</Text>
          <View style={styles.statusIndicator}>
            <View style={styles.onlineDot} />
            <Text style={styles.statusText}>{getStatusText()}</Text>
          </View>
        </View>
        {messages.length > 1 ? (
          <TouchableOpacity style={styles.clearBtn} onPress={handleClearChat}>
            <Text style={styles.clearBtnText}>{getClearText()}</Text>
          </TouchableOpacity>
        ) : (
          <View style={{ width: 52 }} />
        )}
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardContainer}
        keyboardVerticalOffset={80}
      >
        {/* XABARLAR RO'YXATI */}
        <ScrollView
          ref={scrollRef}
          style={styles.messagesList}
          contentContainerStyle={styles.messagesContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {messages.map((item) => {
            const isUser = item.role === 'user';
            return (
              <View
                key={item.id}
                style={[styles.messageRow, isUser ? styles.rowUser : styles.rowAssistant]}
              >
                {!isUser && (
                  <View style={styles.aiAvatar}>
                    <Text style={{ fontSize: 16 }}>🤖</Text>
                  </View>
                )}
                <View style={[styles.bubble, isUser ? styles.userBubble : styles.assistantBubble]}>
                  {isUser ? (
                    <Text style={[styles.messageText, styles.userText]}>{item.content}</Text>
                  ) : (
                    <View style={{ maxWidth: '100%' }}>
                      {renderMessageText(item.content)}
                    </View>
                  )}
                </View>
              </View>
            );
          })}

          {/* YUKLANMOQDA INDIKATORI */}
          {loading && (
            <View style={[styles.messageRow, styles.rowAssistant]}>
              <View style={styles.aiAvatar}>
                <Text style={{ fontSize: 16 }}>🤖</Text>
              </View>
              <View style={styles.typingBubble}>
                <ActivityIndicator size="small" color={Colors.cyan} />
                <Text style={styles.typingText}>{getLoadingText()}</Text>
              </View>
            </View>
          )}

          {/* MAVZU TANLASH CHIPSLARI (faqat xush kelibsiz xabardan keyin) */}
          {messages.length === 1 && !loading && (
            <View style={styles.topicChipsWrap}>
              <Text style={styles.topicChipsLabel}>
                {language === 'ru' ? '📋 Выберите тему:' : language === 'uz-cyr' ? '📋 Mavzuni tanlang:' : '📋 Mavzuni tanlang:'}
              </Text>
              <View style={styles.topicChipsGrid}>
                {chips.map((chip, idx) => (
                  <TouchableOpacity
                    key={idx}
                    style={styles.topicChip}
                    onPress={() => handleSend(chip.query)}
                    activeOpacity={0.75}
                    disabled={loading}
                  >
                    <Text style={styles.topicChipText}>{chip.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}
        </ScrollView>

        {/* TEZKOR MAVZU CHIPLARI (pastki panel) */}
        {messages.length > 1 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.quickChipBar}
            contentContainerStyle={styles.quickChipBarContent}
            keyboardShouldPersistTaps="handled"
          >
            {chips.slice(0, 6).map((chip, idx) => (
              <TouchableOpacity
                key={idx}
                style={styles.quickChip}
                onPress={() => handleSend(chip.query)}
                activeOpacity={0.75}
                disabled={loading}
              >
                <Text style={styles.quickChipText}>{chip.label}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        {/* MATN KIRITISH PANELI */}
        <View style={styles.inputArea}>
          <TextInput
            style={styles.textInput}
            value={inputText}
            onChangeText={setInputText}
            placeholder={getPlaceholder()}
            placeholderTextColor={Colors.textMuted}
            multiline
            maxLength={500}
            returnKeyType="send"
            onSubmitEditing={() => handleSend()}
          />
          <TouchableOpacity
            style={[styles.sendButton, inputText.trim().length > 0 && !loading && styles.sendButtonActive]}
            onPress={() => handleSend()}
            disabled={!inputText.trim() || loading}
          >
            {loading ? (
              <ActivityIndicator size="small" color={Colors.cyan} />
            ) : (
              <Text style={[styles.sendIcon, inputText.trim().length > 0 && styles.sendIconActive]}>
                ➔
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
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
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    backgroundColor: Colors.cardElevated,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backBtnText: {
    color: Colors.textPrimary,
    fontSize: 24,
    lineHeight: 28,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 8,
  },
  headerTitle: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontWeight: '800',
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 2,
  },
  onlineDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: Colors.accentGreen,
  },
  statusText: {
    color: Colors.textSecondary,
    fontSize: 11,
  },
  clearBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: Colors.card,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  clearBtnText: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
  keyboardContainer: {
    flex: 1,
  },
  messagesList: {
    flex: 1,
  },
  messagesContent: {
    padding: 14,
    paddingBottom: 10,
  },
  messageRow: {
    flexDirection: 'row',
    marginBottom: 14,
    alignItems: 'flex-end',
  },
  rowUser: {
    justifyContent: 'flex-end',
  },
  rowAssistant: {
    justifyContent: 'flex-start',
  },
  aiAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    flexShrink: 0,
  },
  bubble: {
    maxWidth: '84%',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 20,
  },
  userBubble: {
    backgroundColor: Colors.primary,
    borderBottomRightRadius: 4,
  },
  assistantBubble: {
    backgroundColor: Colors.cardElevated,
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 23,
    color: Colors.textPrimary,
  },
  userText: {
    color: '#FFFFFF',
  },
  boldText: {
    fontWeight: '800',
    color: Colors.cyanLight,
  },
  typingBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.cardElevated,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  typingText: {
    color: Colors.textSecondary,
    fontSize: 13,
  },
  topicChipsWrap: {
    marginTop: 8,
    paddingHorizontal: 4,
  },
  topicChipsLabel: {
    color: Colors.textSecondary,
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 10,
    marginLeft: 2,
  },
  topicChipsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  topicChip: {
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  topicChipText: {
    color: Colors.cyanLight,
    fontSize: 13,
    fontWeight: '600',
  },
  quickChipBar: {
    maxHeight: 42,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.cardElevated,
  },
  quickChipBarContent: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    gap: 8,
    alignItems: 'center',
  },
  quickChip: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  quickChipText: {
    color: Colors.cyanLight,
    fontSize: 12,
    fontWeight: '600',
  },
  inputArea: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.card,
    gap: 10,
  },
  textInput: {
    flex: 1,
    backgroundColor: Colors.cardElevated,
    color: Colors.textPrimary,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
    borderWidth: 1,
    borderColor: Colors.border,
    maxHeight: 110,
    minHeight: 44,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.cardElevated,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  sendButtonActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  sendIcon: {
    color: Colors.textMuted,
    fontSize: 18,
    fontWeight: 'bold',
  },
  sendIconActive: {
    color: '#FFF',
  },
});
