import React from 'react';
import { View, Text, StyleSheet, Platform, ViewStyle } from 'react-native';

interface AppleStickerProps {
  emoji: string;
  size?: number;
  bgColor?: string;
  style?: ViewStyle;
}

/**
 * iPhone (iOS) stiker uslubidagi komponent:
 * Yumshoq shaffof qatlam, nozik oq hoshiya, 3D soya va Apple Color Emoji shrifti.
 */
export const AppleSticker: React.FC<AppleStickerProps> = ({
  emoji,
  size = 22,
  bgColor = 'rgba(255, 255, 255, 0.14)',
  style,
}) => {
  const boxSize = Math.round(size * 1.75);

  return (
    <View
      style={[
        styles.stickerBox,
        {
          width: boxSize,
          height: boxSize,
          borderRadius: Math.round(boxSize * 0.34),
          backgroundColor: bgColor,
        },
        style,
      ]}
    >
      <Text
        style={[
          styles.emojiText,
          {
            fontSize: size,
            lineHeight: Math.round(size * 1.2),
          },
        ]}
      >
        {emoji}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  stickerBox: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.22)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 4,
  },
  emojiText: {
    textAlign: 'center',
    ...Platform.select({
      web: {
        fontFamily: '"Apple Color Emoji", "SF Pro Display", "Segoe UI Emoji", "Noto Color Emoji", sans-serif',
      },
      ios: {
        fontFamily: 'Apple Color Emoji',
      },
      default: {},
    }),
  },
});
