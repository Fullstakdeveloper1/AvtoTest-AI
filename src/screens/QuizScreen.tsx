import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  Modal,
} from 'react-native';
import { Colors } from '../theme/colors';
import { Question, Language, QuizQuestionResult } from '../types';
import { RoadSituationView } from '../components/RoadSituationView';
import { AiService } from '../services/aiService';
import { getTranslation } from '../i18n/translations';

interface QuizScreenProps {
  questions: Question[];
  language: Language;
  ticketTitle?: string;
  onBack: () => void;
  onFinish: (results: QuizQuestionResult[]) => void;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({
  questions,
  language,
  ticketTitle = 'Bilet 1',
  onBack,
  onFinish,
}) => {
  const t = getTranslation(language);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [answerResults, setAnswerResults] = useState<Record<string, boolean>>({});
  const [showResultModal, setShowResultModal] = useState(false);

  // 20 daqiqalik real imtihon taymeri (1200 soniya)
  const [secondsLeft, setSecondsLeft] = useState(1200);

  // Yangi bilet yoki savollar kelganda holatni 0 dan boshlash
  useEffect(() => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setAnswerResults({});
    setShowResultModal(false);
    setSecondsLeft(1200);
  }, [ticketTitle, questions]);

  useEffect(() => {
    if (showResultModal) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleFinishExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [showResultModal]);

  const formatTimer = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // AI Modal holatlari
  const [isAiModalVisible, setIsAiModalVisible] = useState(false);
  const [aiExplanation, setAiExplanation] = useState<string>('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  const currentQuestion: Question = questions[currentIndex] || questions[0];

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;
    setSelectedAnswer(index);
    setIsAnswered(true);

    const isCorrect = index === currentQuestion.correctAnswerIndex;
    setAnswerResults((prev) => ({
      ...prev,
      [currentQuestion.id]: isCorrect,
    }));

    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      handleFinishExam();
    }
  };

  const handleFinishExam = () => {
    setShowResultModal(true);
  };

  const collectAnsweredQuestions = (): QuizQuestionResult[] =>
    questions
      .filter((question) =>
        Object.prototype.hasOwnProperty.call(answerResults, question.id)
      )
      .map((question) => ({
        questionId: question.id,
        isCorrect: answerResults[question.id],
      }));

  const handleBack = () => {
    onFinish(collectAnsweredQuestions());
    onBack();
  };

  // AI dan tushuntirish so'rash
  const handleAskAi = async () => {
    setIsAiModalVisible(true);
    setIsAiLoading(true);
    try {
      const explanation = await AiService.explainQuestion(
        currentQuestion,
        selectedAnswer !== null ? selectedAnswer : -1,
        language
      );
      setAiExplanation(explanation);
    } catch (e) {
      setAiExplanation(
        language === 'ru'
          ? 'Ошибка при загрузке объяснения от AI.'
          : 'AI tushuntirishini yuklashda xatolik yuz berdi.'
      );
    } finally {
      setIsAiLoading(false);
    }
  };

  const isExamPassed = score >= 18;

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={handleBack}>
          <Text style={styles.backBtnText}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {ticketTitle} • {t.question} {currentIndex + 1}/{questions.length}
        </Text>
        <View style={styles.timerBadge}>
          <Text style={[styles.timerText, secondsLeft < 180 && { color: Colors.accentRose }]}>
            ⏱ {formatTimer(secondsLeft)}
          </Text>
        </View>
      </View>

      {/* PROGRESS BAR */}
      <View style={styles.progressBarBg}>
        <View
          style={[
            styles.progressBarFill,
            { width: `${((currentIndex + 1) / questions.length) * 100}%` },
          ]}
        />
      </View>

      <ScrollView contentContainerStyle={styles.scrollBody} showsVerticalScrollIndicator={false}>
        {/* RASMLI / SXEMALI VAZIYAT */}
        <RoadSituationView question={currentQuestion} />

        {/* SAVOL MATNI */}
        <View style={styles.questionCard}>
          <Text style={styles.questionText}>{currentQuestion.questionText}</Text>
        </View>

        {/* JAVOB VARIANTLARI */}
        <View style={styles.optionsContainer}>
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selectedAnswer === idx;
            const isCorrect = idx === currentQuestion.correctAnswerIndex;

            let optionStyle: any = styles.optionItem;
            let textStyle: any = styles.optionText;

            if (isAnswered) {
              if (isCorrect) {
                optionStyle = [styles.optionItem, styles.optionCorrect];
                textStyle = [styles.optionText, styles.optionTextCorrect];
              } else if (isSelected && !isCorrect) {
                optionStyle = [styles.optionItem, styles.optionWrong];
                textStyle = [styles.optionText, styles.optionTextWrong];
              }
            } else if (isSelected) {
              optionStyle = [styles.optionItem, styles.optionSelected];
            }

            return (
              <TouchableOpacity
                key={idx}
                style={optionStyle}
                onPress={() => handleSelectOption(idx)}
                activeOpacity={0.8}
              >
                <View style={styles.optionIndexBubble}>
                  <Text style={styles.optionIndexText}>{idx + 1}</Text>
                </View>
                <Text style={textStyle}>{option}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* JAVOB BERILGANDAN SO'NG: AI TUGMASI VA KEYINGISI */}
        {isAnswered && (
          <View style={styles.feedbackSection}>
            {/* 🤖 AI USTOZ TUGMASI */}
            <TouchableOpacity style={styles.askAiBtn} onPress={handleAskAi} activeOpacity={0.85}>
              <Text style={{ fontSize: 20 }}>🤖</Text>
              <Text style={styles.askAiBtnText}>
                {selectedAnswer === currentQuestion.correctAnswerIndex
                  ? language === 'ru'
                    ? 'Спросить AI: Почему это правильно?'
                    : language === 'uz-cyr'
                    ? 'AI дан сўраш: Нега бу тўғри?'
                    : "AI dan so'rash: Nega bu to'g'ri?"
                  : language === 'ru'
                  ? 'Спросить AI: Почему это неправильно?'
                  : language === 'uz-cyr'
                  ? 'AI дан сўраш: Нега бу нотўғри?'
                  : "AI dan so'rash: Nega bu noto'g'ri?"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.nextQuestionBtn} onPress={handleNext} activeOpacity={0.85}>
              <Text style={styles.nextQuestionBtnText}>
                {currentIndex < questions.length - 1 ? t.nextQuestion : t.finishExam}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      {/* AI TUSHUNTIRISH MODAL OYNASI */}
      <Modal
        visible={isAiModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsAiModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View style={styles.modalHeaderLeft}>
                <Text style={{ fontSize: 22 }}>🤖</Text>
                <Text style={styles.modalTitle}>{t.aiModalTitle}</Text>
              </View>
              <TouchableOpacity
                style={styles.modalCloseBtn}
                onPress={() => setIsAiModalVisible(false)}
              >
                <Text style={{ color: '#FFF', fontWeight: 'bold' }}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
              {isAiLoading ? (
                <View style={styles.loadingBox}>
                  <ActivityIndicator size="large" color={Colors.primary} />
                  <Text style={styles.loadingText}>{t.aiAnalyzing}</Text>
                </View>
              ) : (
                <Text style={styles.explanationText}>{aiExplanation}</Text>
              )}
            </ScrollView>

            <TouchableOpacity
              style={styles.modalActionBtn}
              onPress={() => setIsAiModalVisible(false)}
            >
              <Text style={styles.modalActionBtnText}>{t.gotIt}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* REAL IMTIHON NATIJALARI MODALI */}
      <Modal
        visible={showResultModal}
        animationType="fade"
        transparent={true}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.resultCard}>
            <View style={styles.resultIconCircle}>
              <Text style={{ fontSize: 48 }}>{isExamPassed ? '🎉' : '❌'}</Text>
            </View>

            <Text style={styles.resultTitle}>
              {isExamPassed ? t.examPassed : t.examFailed}
            </Text>
            <Text style={styles.resultSubtitle}>
              {isExamPassed ? t.examPassedSub : t.examFailedSub}
            </Text>

            <View style={styles.resultStatsRow}>
              <View style={styles.resultStatBox}>
                <Text style={[styles.resultStatNum, { color: Colors.accentGreen }]}>{score}</Text>
                <Text style={styles.resultStatLabel}>{t.correctCount}</Text>
              </View>
              <View style={styles.resultStatBox}>
                <Text style={[styles.resultStatNum, { color: Colors.accentRose }]}>
                  {questions.length - score}
                </Text>
                <Text style={styles.resultStatLabel}>{t.wrongCount}</Text>
              </View>
              <View style={styles.resultStatBox}>
                <Text style={[styles.resultStatNum, { color: Colors.cyan }]}>
                  {formatTimer(1200 - secondsLeft)}
                </Text>
                <Text style={styles.resultStatLabel}>{t.timeSpent}</Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.resultPrimaryBtn}
              onPress={() => {
                setShowResultModal(false);
                onFinish(collectAnsweredQuestions());
              }}
            >
              <Text style={styles.resultPrimaryBtnText}>{t.backToHome}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
    fontSize: 16,
    fontWeight: 'bold',
  },
  headerTitle: {
    color: Colors.textPrimary,
    fontSize: 15,
    fontWeight: '700',
  },
  timerBadge: {
    backgroundColor: Colors.card,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  timerText: {
    color: Colors.cyan,
    fontSize: 13,
    fontWeight: '700',
  },
  progressBarBg: {
    height: 4,
    backgroundColor: Colors.cardElevated,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: Colors.primary,
  },
  scrollBody: {
    padding: 20,
    paddingBottom: 40,
  },
  questionCard: {
    backgroundColor: Colors.card,
    borderRadius: 22,
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 20,
  },
  questionText: {
    color: Colors.textPrimary,
    fontSize: 17,
    fontWeight: '700',
    lineHeight: 25,
  },
  optionsContainer: {
    gap: 12,
    marginBottom: 20,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  optionSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.cardElevated,
  },
  optionCorrect: {
    borderColor: Colors.accentGreen,
    backgroundColor: '#064E3B',
  },
  optionWrong: {
    borderColor: Colors.accentRose,
    backgroundColor: '#4C1D24',
  },
  optionIndexBubble: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.cardElevated,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  optionIndexText: {
    color: Colors.textSecondary,
    fontSize: 14,
    fontWeight: 'bold',
  },
  optionText: {
    flex: 1,
    color: Colors.textPrimary,
    fontSize: 15,
    lineHeight: 20,
  },
  optionTextCorrect: {
    color: '#D1FAE5',
    fontWeight: 'bold',
  },
  optionTextWrong: {
    color: '#FFE4E6',
    fontWeight: 'bold',
  },
  feedbackSection: {
    gap: 12,
    marginTop: 10,
  },
  askAiBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: '#1E1B4B',
    paddingVertical: 16,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  askAiBtnText: {
    color: Colors.cyanLight,
    fontSize: 15,
    fontWeight: '700',
  },
  nextQuestionBtn: {
    backgroundColor: Colors.accentGreen,
    paddingVertical: 18,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextQuestionBtnText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '800',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: Colors.cardElevated,
    borderRadius: 28,
    padding: 24,
    maxHeight: '80%',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  modalTitle: {
    color: Colors.textPrimary,
    fontSize: 18,
    fontWeight: '800',
  },
  modalCloseBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBody: {
    marginBottom: 20,
  },
  loadingBox: {
    paddingVertical: 40,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  loadingText: {
    color: Colors.textSecondary,
    fontSize: 14,
  },
  explanationText: {
    color: Colors.textPrimary,
    fontSize: 15,
    lineHeight: 24,
  },
  modalActionBtn: {
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: 'center',
  },
  modalActionBtnText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
  resultCard: {
    backgroundColor: Colors.cardElevated,
    borderRadius: 28,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  resultIconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  resultTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: 8,
  },
  resultSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  resultStatsRow: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
    marginBottom: 24,
  },
  resultStatBox: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  resultStatNum: {
    fontSize: 20,
    fontWeight: '900',
    marginBottom: 4,
  },
  resultStatLabel: {
    color: Colors.textSecondary,
    fontSize: 12,
    fontWeight: '600',
  },
  resultPrimaryBtn: {
    backgroundColor: Colors.primary,
    width: '100%',
    paddingVertical: 16,
    borderRadius: 18,
    alignItems: 'center',
  },
  resultPrimaryBtnText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '800',
  },
});
