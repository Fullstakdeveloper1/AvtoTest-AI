import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Switch,
  Modal,
  Share,
  Alert,
  Linking,
  Image,
  Platform,
} from 'react-native';
import { ThemeColors, ThemeMode } from '../theme/colors';
import { Language, UserProfile } from '../types';
import { getTranslation, calculateAge } from '../i18n/translations';
import { AuthModal } from '../components/AuthModal';

interface ProfileScreenProps {
  language: Language;
  userProfile: UserProfile;
  themeMode: ThemeMode;
  themeColors: ThemeColors;
  fontScale: number;
  isOfflineMode: boolean;
  onSelectLanguage: (lang: Language) => void;
  onSelectThemeMode: (mode: ThemeMode) => void;
  onSelectFontScale: (scale: number) => void;
  onToggleOfflineMode: (enabled: boolean) => void;
  onSaveProfile: (profile: UserProfile) => void;
  onLogoutProfile?: () => void;
  onDeleteAccount: () => void;
  onBack: () => void;
  onResetProgress: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  language,
  userProfile,
  themeMode,
  themeColors,
  fontScale,
  isOfflineMode,
  onSelectLanguage,
  onSelectThemeMode,
  onSelectFontScale,
  onToggleOfflineMode,
  onSaveProfile,
  onLogoutProfile,
  onDeleteAccount,
  onBack,
  onResetProgress,
}) => {
  const [notifications, setNotifications] = useState(true);
  const [isThemeModalVisible, setIsThemeModalVisible] = useState(false);
  const [isScaleModalVisible, setIsScaleModalVisible] = useState(false);
  const [isAuthModalVisible, setIsAuthModalVisible] = useState(false);

  const t = getTranslation(language);

  const avatarLetter =
    userProfile.isLoggedIn && userProfile.firstName
      ? userProfile.firstName.trim().charAt(0).toUpperCase()
      : 'F';
  const displayName = userProfile.isLoggedIn
    ? `${userProfile.firstName} ${userProfile.lastName}`
    : t.userName;
  const userAge = userProfile.isLoggedIn
    ? calculateAge(
        userProfile.birthDate.day,
        userProfile.birthDate.month,
        userProfile.birthDate.year
      )
    : null;

  // Tilni almashtirish
  const cycleLanguage = () => {
    if (language === 'uz-lat') onSelectLanguage('uz-cyr');
    else if (language === 'uz-cyr') onSelectLanguage('ru');
    else onSelectLanguage('uz-lat');
  };

  const getLangName = (lang: Language) => {
    if (lang === 'uz-lat') return "O'zbekcha";
    if (lang === 'uz-cyr') return "Ўзбекча";
    return "Русский";
  };

  const getThemeName = (mode: ThemeMode) => {
    if (mode === 'light') return t.themeLight;
    if (mode === 'dark') return t.themeDark;
    return t.themeSystem;
  };

  const getScaleLabel = (scale: number) => {
    if (scale === 0.85) return t.scale85;
    if (scale === 1.15) return t.scale115;
    if (scale === 1.3) return t.scale130;
    return t.scale100;
  };

  // ULASHISH (SHARE)
  const handleShare = async () => {
    try {
      await Share.share({
        title: t.shareTitle,
        message: t.shareMessage,
      });
    } catch (error) {
      console.warn("Share error:", error);
    }
  };

  // OFLAYN REJIM TOGGLE
  const handleToggleOffline = (val: boolean) => {
    onToggleOfflineMode(val);
    Alert.alert(
      t.offlineMode,
      val ? t.offlineEnabledAlert : t.offlineDisabledAlert,
      [{ text: 'OK' }]
    );
  };

  // TELEGRAM GA O'TISH
  const handleOpenTelegram = () => {
    Linking.openURL('https://t.me/avtotest_ai_uz').catch(() => {
      Alert.alert('Telegram', '@avtotest_ai_uz');
    });
  };

  const [langModalVisible, setLangModalVisible] = useState(false);
  const [callModalVisible, setCallModalVisible] = useState(false);

  const handlePickAvatar = () => {
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.onchange = (e: any) => {
        const file = e?.target?.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string') {
            onSaveProfile({ ...userProfile, avatarUri: reader.result });
          }
        };
        reader.readAsDataURL(file);
      };
      input.click();
    } else {
      setIsAuthModalVisible(true);
    }
  };

  // ILOVANI BAHOLASH
  const handleRateApp = () => {
    Alert.alert(
      t.rateApp,
      language === 'ru'
        ? 'Спасибо за высокую оценку! Страница в Play Market откроется при релизе.'
        : 'Baholaganingiz uchun tashakkur! Play Market sahifasi relizda ochiladi.',
      [{ text: 'OK' }]
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      {/* HEADER */}
      <View style={[styles.header, { borderBottomColor: themeColors.border }]}>
        <TouchableOpacity
          style={[styles.backBtn, { backgroundColor: themeColors.cardElevated }]}
          onPress={onBack}
        >
          <Text style={[styles.backBtnText, { color: themeColors.textPrimary }]}>‹</Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: themeColors.textPrimary, fontSize: 18 * fontScale }]}>
          {t.profile}
        </Text>
        <View style={{ width: 36 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollBody} showsVerticalScrollIndicator={false}>
        {/* FOYDALANUVCHI BLOKI */}
        <View style={styles.profileCard}>
          <TouchableOpacity
            style={styles.avatarWrap}
            onPress={handlePickAvatar}
            activeOpacity={0.8}
          >
            <View style={[styles.avatarCircle, { backgroundColor: themeColors.cardElevated, borderColor: themeColors.cyan, overflow: 'hidden' }]}>
              {userProfile.avatarUri ? (
                <Image
                  source={{ uri: userProfile.avatarUri }}
                  style={{ width: '100%', height: '100%' }}
                  resizeMode="cover"
                />
              ) : (
                <Text style={[styles.avatarText, { color: themeColors.cyan, fontSize: 28 * fontScale }]}>
                  {avatarLetter}
                </Text>
              )}
            </View>
            <View style={[styles.editPencilBadge, { backgroundColor: themeColors.cyan }]}>
              <Text style={{ fontSize: 11 }}>📷</Text>
            </View>
          </TouchableOpacity>
          <Text style={[styles.userName, { color: themeColors.textPrimary, fontSize: 18 * fontScale }]}>
            {displayName}
          </Text>

          {userProfile.isLoggedIn ? (
            <View style={styles.userDetailsWrap}>
              <Text style={[styles.userDetailsText, { color: themeColors.textSecondary, fontSize: 13 * fontScale }]}>
                📞 {userProfile.phone}  •  🎂 {userAge} {t.yearsOld}
              </Text>
              <View style={styles.authActionsRow}>
                <TouchableOpacity
                  style={[styles.profileEditBtn, { backgroundColor: themeColors.card, borderColor: themeColors.cyan }]}
                  onPress={() => setIsAuthModalVisible(true)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.profileEditBtnText, { color: themeColors.cyan, fontSize: 13 * fontScale }]}>
                    ✏️ {t.editProfile}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.profileLogoutBtn, { backgroundColor: themeColors.card, borderColor: '#EF4444' }]}
                  onPress={() => {
                    if (Platform.OS === 'web') {
                      if (typeof window !== 'undefined' && window.confirm(t.logoutConfirm)) {
                        onLogoutProfile?.();
                      }
                    } else {
                      Alert.alert(t.logout, t.logoutConfirm, [
                        { text: t.no, style: 'cancel' },
                        { text: t.yes, style: 'destructive', onPress: onLogoutProfile },
                      ]);
                    }
                  }}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.profileLogoutBtnText, { color: '#EF4444', fontSize: 13 * fontScale }]}>
                    🚪 {t.logout}
                  </Text>
                </TouchableOpacity>
              </View>
              <TouchableOpacity
                style={[styles.profileDeleteBtn, { backgroundColor: themeColors.card, borderColor: '#EF4444' }]}
                onPress={() => {
                  const title =
                    language === 'ru'
                      ? 'Удалить аккаунт и данные?'
                      : language === 'uz-cyr'
                        ? 'Аккаунт ва маълумотлар ўчирилсинми?'
                        : 'Akkaunt va ma’lumotlar o‘chirilsinmi?';
                  const message =
                    language === 'ru'
                      ? 'Аккаунт на этом устройстве, результаты и история тестов будут удалены без возможности восстановления.'
                      : language === 'uz-cyr'
                        ? 'Ушбу қурилмадаги аккаунт, натижалар ва тестлар тарихи тиклаб бўлмайдиган тарзда ўчирилади.'
                        : 'Ushbu qurilmadagi akkaunt, natijalar va testlar tarixi qayta tiklab bo‘lmaydigan tarzda o‘chiriladi.';
                  if (Platform.OS === 'web') {
                    if (typeof window !== 'undefined' && window.confirm(`${title}\n\n${message}`)) {
                      onDeleteAccount();
                    }
                  } else {
                    Alert.alert(title, message, [
                      { text: t.no, style: 'cancel' },
                      {
                        text: language === 'ru' ? 'Удалить' : language === 'uz-cyr' ? 'Ўчириш' : 'O‘chirish',
                        style: 'destructive',
                        onPress: onDeleteAccount,
                      },
                    ]);
                  }
                }}
                activeOpacity={0.8}
              >
                <Text style={[styles.profileLogoutBtnText, { color: '#EF4444', fontSize: 13 * fontScale }]}>
                  🗑️ {language === 'ru' ? 'Удалить аккаунт и данные' : language === 'uz-cyr' ? 'Аккаунт ва маълумотларни ўчириш' : 'Akkaunt va ma’lumotlarni o‘chirish'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  void Linking.openURL('https://github.com/Fullstakdeveloper1/AvtoTest-AI/blob/main/ACCOUNT_DELETION.md')
                    .catch((err) => console.warn('Failed to open account deletion guide', err));
                }}
                activeOpacity={0.7}
              >
                <Text style={[styles.accountDeletionHelp, { color: themeColors.cyan, fontSize: 12 * fontScale }]}>
                  {language === 'ru'
                    ? 'Инструкция по удалению аккаунта'
                    : language === 'uz-cyr'
                      ? 'Аккаунтни ўчириш бўйича йўриқнома'
                      : 'Akkauntni o‘chirish bo‘yicha yo‘riqnoma'}
                </Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={[styles.loginBtn, { backgroundColor: themeColors.cyan }]}
              onPress={() => setIsAuthModalVisible(true)}
              activeOpacity={0.85}
            >
              <Text style={[styles.loginBtnText, { fontSize: 15 * fontScale }]}>➔] {t.login}</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* 1-BO'LIM: UMUMIY SOZLAMALAR */}
        <Text style={[styles.sectionHeaderTitle, { color: themeColors.textMuted }]}>
          {t.generalSettings}
        </Text>
        <View style={[styles.settingsGroup, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
          {/* ILOVA TILI */}
          <TouchableOpacity style={styles.settingItem} onPress={() => setLangModalVisible(true)} activeOpacity={0.7}>
            <View style={styles.settingLeft}>
              <View style={[styles.iconCircle, { backgroundColor: '#0284C7' }]}>
                <Text style={{ fontSize: 16 }}>🌐</Text>
              </View>
              <Text style={[styles.settingLabel, { color: themeColors.textPrimary, fontSize: 15 * fontScale }]}>
                {t.appLang}
              </Text>
            </View>
            <Text style={[styles.settingValue, { color: themeColors.textSecondary }]}>
              {getLangName(language)} ›
            </Text>
          </TouchableOpacity>

          <View style={[styles.divider, { backgroundColor: themeColors.border }]} />

          {/* BILDIRISHNOMALAR */}
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <View style={[styles.iconCircle, { backgroundColor: '#EAB308' }]}>
                <Text style={{ fontSize: 16 }}>🔔</Text>
              </View>
              <Text style={[styles.settingLabel, { color: themeColors.textPrimary, fontSize: 15 * fontScale }]}>
                {t.notifications}
              </Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: themeColors.border, true: themeColors.accentGreen }}
              thumbColor="#FFF"
            />
          </View>

          <View style={[styles.divider, { backgroundColor: themeColors.border }]} />

          {/* OFLAYN REJIM */}
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <View style={[styles.iconCircle, { backgroundColor: '#10B981' }]}>
                <Text style={{ fontSize: 16 }}>📥</Text>
              </View>
              <Text style={[styles.settingLabel, { color: themeColors.textPrimary, fontSize: 15 * fontScale }]}>
                {t.offlineMode}
              </Text>
            </View>
            <Switch
              value={isOfflineMode}
              onValueChange={handleToggleOffline}
              trackColor={{ false: themeColors.border, true: themeColors.accentGreen }}
              thumbColor="#FFF"
            />
          </View>

          <View style={[styles.divider, { backgroundColor: themeColors.border }]} />

          {/* NATIJALARNI NOLLASH */}
          <TouchableOpacity
            style={styles.settingItem}
            onPress={() => {
              const confirmMsg =
                language === 'ru'
                  ? 'Сбросить все результаты и решенные тесты?'
                  : language === 'uz-cyr'
                  ? 'Барча натижалар ва ечилган тестлар нолга туширилсинми?'
                  : 'Barcha natijalar va yechilgan testlar nolga tushirilsinmi?';
              const titleText =
                language === 'ru'
                  ? 'Сбросить результаты'
                  : language === 'uz-cyr'
                  ? 'Натижаларни ноллаш'
                  : 'Natijalarni nollash';
              if (Platform.OS === 'web') {
                if (typeof window !== 'undefined' && window.confirm(confirmMsg)) {
                  onResetProgress();
                }
              } else {
                Alert.alert(titleText, confirmMsg, [
                  { text: t.no, style: 'cancel' },
                  { text: t.yes, style: 'destructive', onPress: onResetProgress },
                ]);
              }
            }}
            activeOpacity={0.7}
          >
            <View style={styles.settingLeft}>
              <View style={[styles.iconCircle, { backgroundColor: '#EF4444' }]}>
                <Text style={{ fontSize: 16 }}>🔄</Text>
              </View>
              <Text style={[styles.settingLabel, { color: themeColors.textPrimary, fontSize: 15 * fontScale }]}>
                {language === 'ru'
                  ? 'Сбросить результаты'
                  : language === 'uz-cyr'
                  ? 'Натижаларни ноллаш'
                  : 'Natijalarni nollash'}
              </Text>
            </View>
            <Text style={[styles.settingArrow, { color: themeColors.textMuted }]}>›</Text>
          </TouchableOpacity>

          <View style={[styles.divider, { backgroundColor: themeColors.border }]} />

          {/* MAVZU (THEME) - MODAL CHIQADI */}
          <TouchableOpacity
            style={styles.settingItem}
            onPress={() => setIsThemeModalVisible(true)}
            activeOpacity={0.7}
          >
            <View style={styles.settingLeft}>
              <View style={[styles.iconCircle, { backgroundColor: '#A855F7' }]}>
                <Text style={{ fontSize: 16 }}>🌙</Text>
              </View>
              <Text style={[styles.settingLabel, { color: themeColors.textPrimary, fontSize: 15 * fontScale }]}>
                {t.theme}
              </Text>
            </View>
            <Text style={[styles.settingValue, { color: themeColors.textSecondary }]}>
              {getThemeName(themeMode)} ›
            </Text>
          </TouchableOpacity>

          <View style={[styles.divider, { backgroundColor: themeColors.border }]} />

          {/* INTERFEYS O'LCHAMI (SCALE) - MODAL CHIQADI */}
          <TouchableOpacity
            style={styles.settingItem}
            onPress={() => setIsScaleModalVisible(true)}
            activeOpacity={0.7}
          >
            <View style={styles.settingLeft}>
              <View style={[styles.iconCircle, { backgroundColor: '#06B6D4' }]}>
                <Text style={{ fontSize: 14 }}>AA</Text>
              </View>
              <Text style={[styles.settingLabel, { color: themeColors.textPrimary, fontSize: 15 * fontScale }]}>
                {t.interfaceSize}
              </Text>
            </View>
            <Text style={[styles.settingValue, { color: themeColors.textSecondary }]}>
              {Math.round(fontScale * 100)}% ›
            </Text>
          </TouchableOpacity>
        </View>

        {/* 2-BO'LIM: YORDAM */}
        <Text style={[styles.sectionHeaderTitle, { color: themeColors.textMuted }]}>
          {t.supportSection}
        </Text>
        <View style={[styles.settingsGroup, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
          {/* BIZ BILAN BOG'LANISH */}
          <TouchableOpacity
            style={styles.settingItem}
            onPress={() => setCallModalVisible(true)}
            activeOpacity={0.7}
          >
            <View style={styles.settingLeft}>
              <View style={[styles.iconCircle, { backgroundColor: '#10B981' }]}>
                <Text style={{ fontSize: 16 }}>📞</Text>
              </View>
              <Text style={[styles.settingLabel, { color: themeColors.textPrimary, fontSize: 15 * fontScale }]}>
                {t.contactUs}
              </Text>
            </View>
            <Text style={[styles.settingArrow, { color: themeColors.textMuted }]}>›</Text>
          </TouchableOpacity>

          <View style={[styles.divider, { backgroundColor: themeColors.border }]} />

          {/* TELEGRAM */}
          <TouchableOpacity style={styles.settingItem} onPress={handleOpenTelegram} activeOpacity={0.7}>
            <View style={styles.settingLeft}>
              <View style={[styles.iconCircle, { backgroundColor: '#0284C7' }]}>
                <Text style={{ fontSize: 16 }}>✈️</Text>
              </View>
              <Text style={[styles.settingLabel, { color: themeColors.textPrimary, fontSize: 15 * fontScale }]}>
                {t.telegramChannel}
              </Text>
            </View>
            <Text style={[styles.settingArrow, { color: themeColors.textMuted }]}>›</Text>
          </TouchableOpacity>

          <View style={[styles.divider, { backgroundColor: themeColors.border }]} />

          {/* BAHOLASH */}
          <TouchableOpacity style={styles.settingItem} onPress={handleRateApp} activeOpacity={0.7}>
            <View style={styles.settingLeft}>
              <View style={[styles.iconCircle, { backgroundColor: '#F59E0B' }]}>
                <Text style={{ fontSize: 16 }}>⭐</Text>
              </View>
              <Text style={[styles.settingLabel, { color: themeColors.textPrimary, fontSize: 15 * fontScale }]}>
                {t.rateApp}
              </Text>
            </View>
            <Text style={[styles.settingArrow, { color: themeColors.textMuted }]}>›</Text>
          </TouchableOpacity>

          <View style={[styles.divider, { backgroundColor: themeColors.border }]} />

          {/* ULASHISH (SHARE) */}
          <TouchableOpacity style={styles.settingItem} onPress={handleShare} activeOpacity={0.7}>
            <View style={styles.settingLeft}>
              <View style={[styles.iconCircle, { backgroundColor: '#EC4899' }]}>
                <Text style={{ fontSize: 16 }}>🔗</Text>
              </View>
              <Text style={[styles.settingLabel, { color: themeColors.textPrimary, fontSize: 15 * fontScale }]}>
                {t.shareApp}
              </Text>
            </View>
            <Text style={[styles.settingArrow, { color: themeColors.textMuted }]}>›</Text>
          </TouchableOpacity>
        </View>

        {/* 3-BO'LIM: AVTOMAKTAB */}
        <Text style={[styles.sectionHeaderTitle, { color: themeColors.textMuted }]}>
          {t.drivingSchool}
        </Text>
        <View style={[styles.settingsGroup, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
          <TouchableOpacity
            style={styles.settingItem}
            onPress={() => Alert.alert(t.joinGroup, 'Tez kunda avtomaktab o\'qituvchilari bilan onlayn guruhlar faollashtiriladi!')}
            activeOpacity={0.7}
          >
            <View style={styles.settingLeft}>
              <View style={[styles.iconCircle, { backgroundColor: '#6366F1' }]}>
                <Text style={{ fontSize: 16 }}>🎓</Text>
              </View>
              <Text style={[styles.settingLabel, { color: themeColors.textPrimary, fontSize: 15 * fontScale }]}>
                {t.joinGroup}
              </Text>
            </View>
            <Text style={[styles.settingArrow, { color: themeColors.textMuted }]}>›</Text>
          </TouchableOpacity>
        </View>

        {/* VERSIYA */}
        <View style={styles.versionFooter}>
          <Text style={[styles.versionText, { color: themeColors.textMuted }]}>
            VERSIYA 1.0.0
          </Text>
        </View>
      </ScrollView>

      {/* 1. MAVZU (THEME) MODALI */}
      <Modal
        visible={isThemeModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsThemeModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={() => setIsThemeModalVisible(false)}
        >
          <View style={[styles.modalBox, { backgroundColor: themeColors.cardElevated, borderColor: themeColors.border }]}>
            <Text style={[styles.modalTitle, { color: themeColors.textPrimary }]}>{t.selectTheme}</Text>

            {/* Qorong'u */}
            <TouchableOpacity
              style={[styles.modalOptionRow, themeMode === 'dark' && styles.modalOptionActive]}
              onPress={() => {
                onSelectThemeMode('dark');
                setIsThemeModalVisible(false);
              }}
            >
              <Text style={{ fontSize: 20 }}>🌙</Text>
              <Text style={[styles.modalOptionText, { color: themeColors.textPrimary }]}>{t.themeDark}</Text>
              {themeMode === 'dark' && <Text style={{ color: themeColors.cyan, fontWeight: 'bold' }}>✓</Text>}
            </TouchableOpacity>

            {/* Yorqin */}
            <TouchableOpacity
              style={[styles.modalOptionRow, themeMode === 'light' && styles.modalOptionActive]}
              onPress={() => {
                onSelectThemeMode('light');
                setIsThemeModalVisible(false);
              }}
            >
              <Text style={{ fontSize: 20 }}>☀️</Text>
              <Text style={[styles.modalOptionText, { color: themeColors.textPrimary }]}>{t.themeLight}</Text>
              {themeMode === 'light' && <Text style={{ color: themeColors.cyan, fontWeight: 'bold' }}>✓</Text>}
            </TouchableOpacity>

            {/* Tizim */}
            <TouchableOpacity
              style={[styles.modalOptionRow, themeMode === 'system' && styles.modalOptionActive]}
              onPress={() => {
                onSelectThemeMode('system');
                setIsThemeModalVisible(false);
              }}
            >
              <Text style={{ fontSize: 20 }}>⚙️</Text>
              <Text style={[styles.modalOptionText, { color: themeColors.textPrimary }]}>{t.themeSystem}</Text>
              {themeMode === 'system' && <Text style={{ color: themeColors.cyan, fontWeight: 'bold' }}>✓</Text>}
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* QO'NG'IROQ QILISH MODALI */}
      <Modal
        visible={callModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setCallModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={() => setCallModalVisible(false)}
        >
          <View
            style={[
              styles.modalBox,
              {
                backgroundColor: themeColors.cardElevated,
                borderColor: themeColors.border,
                borderRadius: 26,
                padding: 22,
                alignItems: 'center',
              },
            ]}
          >
            <Text
              style={{
                color: themeColors.textPrimary,
                fontSize: 21,
                fontWeight: '700',
                marginBottom: 20,
                letterSpacing: 0.3,
              }}
            >
              +998 88-729-31-32
            </Text>
            <View style={{ flexDirection: 'row', gap: 12, width: '100%' }}>
              <TouchableOpacity
                style={{
                  flex: 1,
                  paddingVertical: 13,
                  borderRadius: 22,
                  backgroundColor: themeColors.card,
                  borderWidth: 1,
                  borderColor: themeColors.border,
                  alignItems: 'center',
                }}
                onPress={() => setCallModalVisible(false)}
                activeOpacity={0.8}
              >
                <Text style={{ color: themeColors.textPrimary, fontSize: 15, fontWeight: '600' }}>
                  Cancel
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={{
                  flex: 1,
                  paddingVertical: 13,
                  borderRadius: 22,
                  backgroundColor: '#007AFF',
                  alignItems: 'center',
                }}
                onPress={() => {
                  setCallModalVisible(false);
                  Linking.openURL('tel:+998887293132');
                }}
                activeOpacity={0.85}
              >
                <Text style={{ color: '#FFFFFF', fontSize: 15, fontWeight: '700' }}>
                  Call
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* 0. TIL TANLASH MODALI */}
      <Modal
        visible={langModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setLangModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={() => setLangModalVisible(false)}
        >
          <View style={[styles.modalBox, { backgroundColor: themeColors.cardElevated, borderColor: themeColors.border }]}>
            <Text style={[styles.modalTitle, { color: themeColors.textPrimary }]}>{t.appLang}</Text>
            {(
              [
                { code: 'uz-lat' as Language, label: "🇺🇿 O'zbekcha (Lotin)" },
                { code: 'uz-cyr' as Language, label: '🇺🇿 Ўзбекча (Кирилл)' },
                { code: 'ru' as Language, label: '🇷🇺 Русский' },
              ]
            ).map((item) => {
              const isSelected = language === item.code;
              return (
                <TouchableOpacity
                  key={item.code}
                  style={[styles.modalOptionRow, isSelected && styles.modalOptionActive]}
                  onPress={() => {
                    onSelectLanguage(item.code);
                    setLangModalVisible(false);
                  }}
                >
                  <Text style={[styles.modalOptionText, { color: themeColors.textPrimary }]}>
                    {item.label}
                  </Text>
                  {isSelected && <Text style={{ color: themeColors.cyan, fontWeight: 'bold' }}>✓</Text>}
                </TouchableOpacity>
              );
            })}
          </View>
        </TouchableOpacity>
      </Modal>

      {/* 2. INTERFEYS O'LCHAMI (SCALE) MODALI */}
      <Modal
        visible={isScaleModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsScaleModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalBackdrop}
          activeOpacity={1}
          onPress={() => setIsScaleModalVisible(false)}
        >
          <View style={[styles.modalBox, { backgroundColor: themeColors.cardElevated, borderColor: themeColors.border }]}>
            <Text style={[styles.modalTitle, { color: themeColors.textPrimary }]}>{t.selectScale}</Text>

            {[0.85, 1.0, 1.15, 1.3].map((sVal) => {
              const isSelected = Math.abs(fontScale - sVal) < 0.05;
              return (
                <TouchableOpacity
                  key={sVal}
                  style={[styles.modalOptionRow, isSelected && styles.modalOptionActive]}
                  onPress={() => {
                    onSelectFontScale(sVal);
                    setIsScaleModalVisible(false);
                  }}
                >
                  <Text style={{ fontSize: 18 * sVal, color: themeColors.cyan, fontWeight: 'bold' }}>AA</Text>
                  <Text style={[styles.modalOptionText, { color: themeColors.textPrimary }]}>
                    {getScaleLabel(sVal)}
                  </Text>
                  {isSelected && <Text style={{ color: themeColors.cyan, fontWeight: 'bold' }}>✓</Text>}
                </TouchableOpacity>
              );
            })}
          </View>
        </TouchableOpacity>
      </Modal>

      {/* 3. AUTH / REGISTRATION MODAL */}
      <AuthModal
        visible={isAuthModalVisible}
        userProfile={userProfile}
        language={language}
        themeColors={themeColors}
        fontScale={fontScale}
        onClose={() => setIsAuthModalVisible(false)}
        onSaveProfile={onSaveProfile}
        onLogout={onLogoutProfile}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backBtnText: {
    fontSize: 24,
    lineHeight: 28,
  },
  headerTitle: {
    fontWeight: '800',
  },
  scrollBody: {
    padding: 20,
    paddingBottom: 40,
  },
  profileCard: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarWrap: {
    position: 'relative',
    marginBottom: 12,
  },
  avatarCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: '900',
  },
  editPencilBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userName: {
    fontWeight: '800',
    marginBottom: 14,
  },
  loginBtn: {
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 20,
    width: '100%',
    alignItems: 'center',
  },
  loginBtnText: {
    color: '#0B0F19',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 1,
  },
  userDetailsWrap: {
    alignItems: 'center',
    width: '100%',
    marginBottom: 6,
  },
  userDetailsText: {
    marginBottom: 12,
    fontWeight: '600',
  },
  authActionsRow: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
  },
  profileEditBtn: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileEditBtnText: {
    fontWeight: '700',
  },
  profileLogoutBtn: {
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 11,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileLogoutBtnText: {
    fontWeight: '700',
  },
  profileDeleteBtn: {
    width: '100%',
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 11,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  accountDeletionHelp: {
    textAlign: 'center',
    textDecorationLine: 'underline',
    marginTop: 10,
    padding: 4,
  },
  sectionHeaderTitle: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.2,
    marginBottom: 10,
    marginLeft: 4,
  },
  settingsGroup: {
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: 24,
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingLabel: {
    fontWeight: '600',
  },
  settingValue: {
    fontSize: 14,
  },
  settingArrow: {
    fontSize: 18,
  },
  divider: {
    height: 1,
    marginLeft: 56,
  },
  versionFooter: {
    alignItems: 'center',
    marginTop: 10,
  },
  versionText: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalBox: {
    width: '100%',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1.5,
    gap: 12,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 6,
    textAlign: 'center',
  },
  modalOptionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: 14,
    gap: 12,
  },
  modalOptionActive: {
    backgroundColor: 'rgba(99, 102, 241, 0.15)',
  },
  modalOptionText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
  },
});
