import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { ThemeColors } from '../theme/colors';
import { Language } from '../types';

export type MainTab = 'home' | 'lessons' | 'ai-tutor' | 'results' | 'profile';

interface BottomNavBarProps {
  activeTab: MainTab;
  language: Language;
  themeColors: ThemeColors;
  onSelectTab: (tab: MainTab) => void;
}

const TAB_LABELS: Record<Language, { home: string; lessons: string; results: string; profile: string }> = {
  'uz-lat': {
    home: 'Bosh sahifa',
    lessons: 'Darslar',
    results: 'Natijalar',
    profile: 'Profil',
  },
  'uz-cyr': {
    home: 'Бош саҳифа',
    lessons: 'Дарслар',
    results: 'Натижалар',
    profile: 'Профил',
  },
  ru: {
    home: 'Главная',
    lessons: 'Уроки',
    results: 'Результаты',
    profile: 'Профиль',
  },
};

export const BottomNavBar: React.FC<BottomNavBarProps> = ({
  activeTab,
  language,
  themeColors,
  onSelectTab,
}) => {
  const labels = TAB_LABELS[language];

  return (
    <View style={styles.wrapper}>
      <View style={[styles.bar, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
        {/* Bosh sahifa */}
        <TouchableOpacity
          style={styles.tabBtn}
          onPress={() => onSelectTab('home')}
          activeOpacity={0.75}
        >
          <Text style={[styles.tabIcon, { opacity: activeTab === 'home' ? 1 : 0.55 }]}>🏠</Text>
          <Text
            style={[
              styles.tabLabel,
              { color: activeTab === 'home' ? '#22D3EE' : themeColors.textMuted },
            ]}
            numberOfLines={1}
          >
            {labels.home}
          </Text>
        </TouchableOpacity>

        {/* Darslar */}
        <TouchableOpacity
          style={styles.tabBtn}
          onPress={() => onSelectTab('lessons')}
          activeOpacity={0.75}
        >
          <Text style={[styles.tabIcon, { opacity: activeTab === 'lessons' ? 1 : 0.55 }]}>📘</Text>
          <Text
            style={[
              styles.tabLabel,
              { color: activeTab === 'lessons' ? '#22D3EE' : themeColors.textMuted },
            ]}
            numberOfLines={1}
          >
            {labels.lessons}
          </Text>
        </TouchableOpacity>

        {/* Markazdagi bo'sh joy (suzuvchi AI tugmasi uchun) */}
        <View style={styles.centerSpacer} />

        {/* Natijalar */}
        <TouchableOpacity
          style={styles.tabBtn}
          onPress={() => onSelectTab('results')}
          activeOpacity={0.75}
        >
          <Text style={[styles.tabIcon, { opacity: activeTab === 'results' ? 1 : 0.55 }]}>📈</Text>
          <Text
            style={[
              styles.tabLabel,
              { color: activeTab === 'results' ? '#22D3EE' : themeColors.textMuted },
            ]}
            numberOfLines={1}
          >
            {labels.results}
          </Text>
        </TouchableOpacity>

        {/* Profil */}
        <TouchableOpacity
          style={styles.tabBtn}
          onPress={() => onSelectTab('profile')}
          activeOpacity={0.75}
        >
          <Text style={[styles.tabIcon, { opacity: activeTab === 'profile' ? 1 : 0.55 }]}>👤</Text>
          <Text
            style={[
              styles.tabLabel,
              { color: activeTab === 'profile' ? '#22D3EE' : themeColors.textMuted },
            ]}
            numberOfLines={1}
          >
            {labels.profile}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Markazdagi romb shaklidagi AI Ustoz tugmasi */}
      <TouchableOpacity
        style={styles.aiDiamondWrap}
        onPress={() => onSelectTab('ai-tutor')}
        activeOpacity={0.85}
      >
        <View style={styles.aiDiamond}>
          <Text style={styles.aiDiamondIcon}>🤖</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
    paddingHorizontal: 14,
    paddingBottom: Platform.OS === 'ios' ? 18 : 10,
    paddingTop: 12,
    backgroundColor: 'transparent',
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 64,
    borderRadius: 24,
    borderWidth: 1,
    paddingHorizontal: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 10,
  },
  tabBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
  },
  tabIcon: {
    fontSize: 18,
    marginBottom: 2,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
  centerSpacer: {
    width: 64,
  },
  aiDiamondWrap: {
    position: 'absolute',
    top: -4,
    alignSelf: 'center',
    zIndex: 10,
  },
  aiDiamond: {
    width: 54,
    height: 54,
    borderRadius: 16,
    backgroundColor: '#38BDF8',
    transform: [{ rotate: '45deg' }],
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.35)',
    shadowColor: '#38BDF8',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.55,
    shadowRadius: 10,
    elevation: 12,
  },
  aiDiamondIcon: {
    fontSize: 24,
    transform: [{ rotate: '-45deg' }],
  },
});
