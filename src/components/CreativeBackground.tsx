import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { ThemeColors } from '../theme/colors';

const { width, height } = Dimensions.get('window');

interface CreativeBackgroundProps {
  themeColors: ThemeColors;
  variant?: 'home' | 'ai' | 'profile';
}

/**
 * Zamonaviy kreativ orqa fon komponenti:
 * Yumshoq nurli (ambient glow) doiralar va nozik geometrik qatlamlar orqali
 * ilovaga chuqurlik va zamonaviy ko'rinish beradi.
 */
export const CreativeBackground: React.FC<CreativeBackgroundProps> = ({
  themeColors,
  variant = 'home',
}) => {
  const isDark = themeColors.background === '#0B1120' || themeColors.background.startsWith('#0');

  const topOrbColor =
    variant === 'ai'
      ? isDark
        ? 'rgba(99, 102, 241, 0.22)'
        : 'rgba(99, 102, 241, 0.14)'
      : variant === 'profile'
      ? isDark
        ? 'rgba(6, 182, 212, 0.20)'
        : 'rgba(6, 182, 212, 0.12)'
      : isDark
      ? 'rgba(56, 189, 248, 0.18)'
      : 'rgba(56, 189, 248, 0.12)';

  const midOrbColor =
    variant === 'ai'
      ? isDark
        ? 'rgba(168, 85, 247, 0.16)'
        : 'rgba(168, 85, 247, 0.10)'
      : isDark
      ? 'rgba(99, 102, 241, 0.16)'
      : 'rgba(99, 102, 241, 0.10)';

  const bottomOrbColor = isDark
    ? 'rgba(16, 185, 129, 0.12)'
    : 'rgba(16, 185, 129, 0.08)';

  const ringBorder = isDark
    ? 'rgba(255, 255, 255, 0.04)'
    : 'rgba(15, 23, 42, 0.04)';

  return (
    <View style={styles.container} pointerEvents="none">
      {/* Yuqori o'ng nurli doira */}
      <View
        style={[
          styles.orb,
          {
            width: width * 0.85,
            height: width * 0.85,
            borderRadius: width * 0.425,
            backgroundColor: topOrbColor,
            top: -width * 0.28,
            right: -width * 0.22,
          },
        ]}
      />

      {/* O'rta chap nurli doira */}
      <View
        style={[
          styles.orb,
          {
            width: width * 0.75,
            height: width * 0.75,
            borderRadius: width * 0.375,
            backgroundColor: midOrbColor,
            top: height * 0.28,
            left: -width * 0.35,
          },
        ]}
      />

      {/* Pastki o'ng nurli doira */}
      <View
        style={[
          styles.orb,
          {
            width: width * 0.7,
            height: width * 0.7,
            borderRadius: width * 0.35,
            backgroundColor: bottomOrbColor,
            bottom: -width * 0.2,
            right: -width * 0.2,
          },
        ]}
      />

      {/* Nozik dekorativ halqalar */}
      <View
        style={[
          styles.ring,
          {
            width: width * 1.1,
            height: width * 1.1,
            borderRadius: width * 0.55,
            borderColor: ringBorder,
            top: -width * 0.45,
            left: -width * 0.2,
          },
        ]}
      />
      <View
        style={[
          styles.ring,
          {
            width: width * 0.65,
            height: width * 0.65,
            borderRadius: width * 0.325,
            borderColor: ringBorder,
            bottom: height * 0.08,
            right: -width * 0.25,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
    zIndex: 0,
  },
  orb: {
    position: 'absolute',
  },
  ring: {
    position: 'absolute',
    borderWidth: 1.5,
  },
});
