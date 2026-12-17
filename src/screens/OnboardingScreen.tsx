import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { Colors, ThemeColors, DarkThemeColors } from '../theme/colors';
import { CreativeBackground } from '../components/CreativeBackground';
import { Language } from '../types';
import { getTranslation } from '../i18n/translations';

interface OnboardingScreenProps {
  initialLanguage?: Language;
  themeColors?: ThemeColors;
  isDark?: boolean;
  onToggleTheme?: () => void;
  onLanguageChange?: (lang: Language) => void;
  onComplete: (lang: Language) => void;
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  initialLanguage = 'uz-lat',
  themeColors = DarkThemeColors,
  isDark = true,
  onToggleTheme,
  onLanguageChange,
  onComplete,
}) => {
  const [step, setStep] = useState<number>(1);
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(initialLanguage);

  const t = getTranslation(selectedLanguage);

  const languages = [
    { id: 'uz-lat', title: "O'zbekcha", flag: '🇺🇿' },
    { id: 'uz-cyr', title: "Ўзбекча", flag: '🇺🇿' },
    { id: 'ru', title: "Русский", flag: '🇷🇺' },
  ];

  const handleSelectLang = (lang: Language) => {
    setSelectedLanguage(lang);
    if (onLanguageChange) {
      onLanguageChange(lang);
    }
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      onComplete(selectedLanguage);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      <CreativeBackground themeColors={themeColors} variant="profile" />
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={themeColors.background} />

      {/* Yuqori progress barlari */}
      <View style={styles.header}>
        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, step >= 1 && styles.progressBarActive]} />
          <View style={[styles.progressBar, step >= 2 && styles.progressBarActive]} />
          <View style={[styles.progressBar, step >= 3 && styles.progressBarActive]} />
        </View>
        {onToggleTheme && (
          <TouchableOpacity
            style={{
              width: 34,
              height: 34,
              borderRadius: 17,
              backgroundColor: themeColors.card,
              borderWidth: 1,
              borderColor: themeColors.border,
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 8,
            }}
            onPress={onToggleTheme}
            activeOpacity={0.8}
          >
            <Text style={{ fontSize: 16 }}>{isDark ? '☀️' : '🌙'}</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.helpButton}>
          <Text style={styles.helpText}>🎧 {t.help}</Text>
        </TouchableOpacity>
      </View>

      {/* 1-QADAM: TILNI TANLASH */}
      {step === 1 && (
        <View style={styles.content}>
          <View style={styles.iconCircle}>
            <Text style={{ fontSize: 44 }}>🌐</Text>
          </View>
          <Text style={[styles.title, { color: themeColors.textPrimary }]}>{t.chooseLangTitle}</Text>
          <Text style={[styles.subtitle, { color: themeColors.textSecondary }]}>{t.chooseLangSub}</Text>

          <View style={styles.optionsList}>
            {languages.map((item) => {
              const isSelected = selectedLanguage === item.id;
              return (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.languageCard,
                    {
                      backgroundColor: isDark ? '#334155' : '#FFFFFF',
                      borderColor: isDark ? '#475569' : '#E2E8F0',
                    },
                    isSelected && {
                      backgroundColor: isDark ? '#1E293B' : '#EEF2FF',
                      borderColor: '#6366F1',
                    },
                  ]}
                  onPress={() => handleSelectLang(item.id as Language)}
                  activeOpacity={0.8}
                >
                  <View style={styles.languageLeft}>
                    <Text style={styles.flagText}>{item.flag}</Text>
                    <Text
                      style={[
                        styles.languageTitle,
                        { color: themeColors.textPrimary },
                        isSelected && styles.languageTitleSelected,
                      ]}
                    >
                      {item.title}
                    </Text>
                  </View>
                  {isSelected && (
                    <View style={styles.selectedBadge}>
                      <Text style={styles.selectedBadgeCheck}>✓</Text>
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.disclaimerText}>
            {t.termsNotice}
          </Text>
        </View>
      )}

      {/* 2-QADAM: BARCHA TESTLAR VA AI */}
      {step === 2 && (
        <View style={styles.content}>
          <View style={[styles.iconCircle, { backgroundColor: '#2E1A47' }]}>
            <Text style={{ fontSize: 44 }}>📖</Text>
            <View style={styles.sparkleBadge}>
              <Text style={{ fontSize: 14 }}>✨</Text>
            </View>
          </View>
          <Text style={[styles.title, { color: themeColors.textPrimary }]}>{t.allTestsTitle}</Text>
          <Text style={[styles.subtitle, { color: themeColors.textSecondary }]}>{t.allTestsSub}</Text>

          <View style={styles.statsRow}>
            <View style={[styles.statCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
              <Text style={[styles.statNumber, { color: Colors.cyan }]}>1239</Text>
              <Text style={[styles.statLabel, { color: themeColors.textSecondary }]}>{t.statQuestions}</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
              <Text style={[styles.statNumber, { color: Colors.primary }]}>62</Text>
              <Text style={[styles.statLabel, { color: themeColors.textSecondary }]}>{t.statTickets}</Text>
            </View>
            <View style={[styles.statCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
              <Text style={[styles.statNumber, { color: Colors.accentAmber }]}>AI 24/7</Text>
              <Text style={[styles.statLabel, { color: themeColors.textSecondary }]}>{t.statTutor}</Text>
            </View>
          </View>
        </View>
      )}

      {/* 3-QADAM: REKLAMASIZ */}
      {step === 3 && (
        <View style={styles.content}>
          <View style={[styles.iconCircle, { backgroundColor: '#133529' }]}>
            <Text style={{ fontSize: 44 }}>🔕</Text>
          </View>
          <Text style={[styles.title, { color: themeColors.textPrimary }]}>{t.noAdsTitle}</Text>
          <Text style={[styles.subtitle, { color: themeColors.textSecondary }]}>{t.noAdsSub}</Text>

          <View style={[styles.featureCard, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
            <View style={styles.noAdsIcon}>
              <Text style={{ fontSize: 24 }}>🚫</Text>
            </View>
            <View style={{ flex: 1, marginLeft: 14 }}>
              <Text style={[styles.featureTitle, { color: themeColors.textPrimary }]}>{t.noAdsCardTitle}</Text>
              <Text style={[styles.featureSub, { color: themeColors.textSecondary }]}>{t.noAdsCardSub}</Text>
            </View>
          </View>
        </View>
      )}

      {/* Pastki tugmalar */}
      <View style={styles.footer}>
        {step > 1 && (
          <TouchableOpacity
            style={[styles.backButton, { backgroundColor: themeColors.card, borderWidth: 1, borderColor: themeColors.border }]}
            onPress={handleBack}
          >
            <Text style={[styles.backButtonText, { color: themeColors.textPrimary }]}>{t.back}</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={[styles.primaryButton, step === 1 && { flex: 1 }]}
          onPress={handleNext}
          activeOpacity={0.85}
        >
          <Text style={styles.primaryButtonText}>
            {step === 3 ? t.letsGo : t.next}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: 20,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 12,
    marginBottom: 20,
  },
  progressContainer: {
    flexDirection: 'row',
    gap: 8,
    flex: 1,
    marginRight: 16,
  },
  progressBar: {
    height: 4,
    flex: 1,
    backgroundColor: Colors.border,
    borderRadius: 2,
  },
  progressBarActive: {
    backgroundColor: Colors.primary,
  },
  helpButton: {
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  helpText: {
    color: Colors.cyan,
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 28,
    backgroundColor: Colors.cardElevated,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    position: 'relative',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  sparkleBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
    paddingHorizontal: 16,
  },
  optionsList: {
    width: '100%',
    gap: 12,
    marginBottom: 24,
  },
  languageCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#475569',
    paddingVertical: 18,
    paddingHorizontal: 18,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#64748B',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
  },
  languageCardSelected: {
    borderColor: Colors.primary,
    backgroundColor: '#1E293B',
  },
  languageLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  flagText: {
    fontSize: 24,
  },
  languageTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  languageTitleSelected: {
    fontWeight: '700',
  },
  selectedBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedBadgeCheck: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  disclaimerText: {
    color: Colors.textMuted,
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
    marginTop: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.card,
    paddingVertical: 20,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statNumber: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 6,
  },
  statLabel: {
    color: Colors.textSecondary,
    fontSize: 13,
    fontWeight: '500',
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 18,
    borderRadius: 20,
    width: '100%',
  },
  noAdsIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: Colors.cardElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  featureSub: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  footer: {
    flexDirection: 'row',
    gap: 14,
    paddingBottom: 24,
    paddingTop: 12,
  },
  backButton: {
    flex: 0.45,
    backgroundColor: Colors.cardElevated,
    paddingVertical: 18,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  backButtonText: {
    color: Colors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  primaryButton: {
    flex: 1,
    backgroundColor: Colors.primary,
    paddingVertical: 18,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },
});
