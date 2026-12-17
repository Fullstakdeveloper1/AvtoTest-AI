import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { ThemeColors } from '../theme/colors';
import { Language, UserProfile } from '../types';
import { getTranslation, MONTHS_MAP, calculateAge } from '../i18n/translations';
import { updateRegisteredAccountProfile } from '../services/accountStorage';

interface AuthModalProps {
  visible: boolean;
  userProfile: UserProfile;
  language: Language;
  themeColors: ThemeColors;
  fontScale: number;
  onClose: () => void;
  onSaveProfile: (profile: UserProfile) => void;
  onLogout?: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  visible,
  userProfile,
  language,
  themeColors,
  fontScale,
  onClose,
  onSaveProfile,
  onLogout,
}) => {
  const t = getTranslation(language);
  const months = MONTHS_MAP[language] || MONTHS_MAP['uz-lat'];

  const [firstName, setFirstName] = useState(userProfile.firstName || '');
  const [lastName, setLastName] = useState(userProfile.lastName || '');
  const [phone, setPhone] = useState(userProfile.phone || '+998 ');

  // Tug'ilgan sana
  const [selectedDay, setSelectedDay] = useState<number>(userProfile.birthDate?.day || 15);
  const [selectedMonth, setSelectedMonth] = useState<number>(userProfile.birthDate?.month || 5);
  const [selectedYear, setSelectedYear] = useState<number>(userProfile.birthDate?.year || 2002);

  // Sub-modal tanlovlar (kun, oy, yil)
  const [activePicker, setActivePicker] = useState<'day' | 'month' | 'year' | null>(null);

  useEffect(() => {
    if (visible) {
      setFirstName(userProfile.firstName || '');
      setLastName(userProfile.lastName || '');
      setPhone(userProfile.phone || '+998 ');
      setSelectedDay(userProfile.birthDate?.day || 15);
      setSelectedMonth(userProfile.birthDate?.month || 5);
      setSelectedYear(userProfile.birthDate?.year || 2002);
      setActivePicker(null);
    }
  }, [visible, userProfile]);

  // Telefon raqamini chiroyli formatlash
  const handlePhoneChange = (text: string) => {
    if (!text.startsWith('+998')) {
      setPhone('+998 ');
      return;
    }
    // Faqat raqamlar va bo'shliqlarni qoldirish
    setPhone(text);
  };

  const calculatedAge = calculateAge(selectedDay, selectedMonth, selectedYear);

  // Ro'yxatdan o'tish yoki tahrirlashni saqlash
  const handleSave = async () => {
    const trimmedFirst = firstName.trim();
    const trimmedLast = lastName.trim();
    const cleanPhone = phone.replace(/[^\d+]/g, '');

    if (!trimmedFirst || !trimmedLast) {
      Alert.alert(t.authTitle, t.fillAllFields);
      return;
    }

    if (cleanPhone.length < 12) {
      Alert.alert(t.authTitle, t.phoneValidation);
      return;
    }

    const updatedProfile: UserProfile = {
      isLoggedIn: true,
      firstName: trimmedFirst,
      lastName: trimmedLast,
      phone: phone.trim(),
      birthDate: {
        day: selectedDay,
        month: selectedMonth,
        year: selectedYear,
      },
    };

    try {
      if (userProfile.isLoggedIn) {
        await updateRegisteredAccountProfile(userProfile.phone, updatedProfile);
      }
      onSaveProfile(updatedProfile);
      onClose();
    } catch (err) {
      console.warn('Failed to update registered account', err);
      Alert.alert(
        t.authTitle,
        language === 'ru'
          ? 'Не удалось сохранить аккаунт. Проверьте номер телефона и попробуйте снова.'
          : language === 'uz-cyr'
            ? 'Аккаунтни сақлаб бўлмади. Телефон рақамини текшириб, қайта уриниб кўринг.'
            : 'Akkauntni saqlab bo‘lmadi. Telefon raqamini tekshirib, qayta urinib ko‘ring.'
      );
    }
  };

  const handleConfirmLogout = () => {
    Alert.alert(
      t.logout,
      t.logoutConfirm,
      [
        { text: t.no, style: 'cancel' },
        {
          text: t.yes,
          style: 'destructive',
          onPress: () => {
            if (onLogout) onLogout();
            onClose();
          },
        },
      ]
    );
  };

  // Yillar ro'yxati (1950 dan 2012 gacha)
  const yearsList: number[] = [];
  for (let y = 2012; y >= 1950; y--) {
    yearsList.push(y);
  }

  // Kunlar ro'yxati (1 dan 31 gacha)
  const daysList: number[] = [];
  for (let d = 1; d <= 31; d++) {
    daysList.push(d);
  }

  return (
    <Modal visible={visible} transparent={true} animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.backdrop}
      >
        <View style={[styles.dialogBox, { backgroundColor: themeColors.cardElevated, borderColor: themeColors.border }]}>
          {/* HEADER */}
          <View style={[styles.headerRow, { borderBottomColor: themeColors.border }]}>
            <View>
              <Text style={[styles.title, { color: themeColors.textPrimary, fontSize: 18 * fontScale }]}>
                {userProfile.isLoggedIn ? t.editProfile : t.authTitle}
              </Text>
              <Text style={[styles.subtitle, { color: themeColors.textSecondary, fontSize: 12 * fontScale }]}>
                {userProfile.isLoggedIn
                  ? `${userProfile.firstName} ${userProfile.lastName}`
                  : (language === 'ru' ? 'Введите свои данные для входа' : "Shaxsiy ma'lumotlaringizni kiriting")}
              </Text>
            </View>
            <TouchableOpacity style={[styles.closeBtn, { backgroundColor: themeColors.card }]} onPress={onClose}>
              <Text style={[styles.closeBtnText, { color: themeColors.textPrimary }]}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.bodyScroll}>
            {/* 1. ISM */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: themeColors.textPrimary, fontSize: 14 * fontScale }]}>
                👤 {t.firstName}
              </Text>
              <TextInput
                style={[
                  styles.input,
                  {
                    backgroundColor: themeColors.card,
                    borderColor: themeColors.border,
                    color: themeColors.textPrimary,
                    fontSize: 15 * fontScale,
                  },
                ]}
                placeholder={t.firstNamePlaceholder}
                placeholderTextColor={themeColors.textMuted}
                value={firstName}
                onChangeText={setFirstName}
                autoCapitalize="words"
              />
            </View>

            {/* 2. FAMILIYA */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: themeColors.textPrimary, fontSize: 14 * fontScale }]}>
                📝 {t.lastName}
              </Text>
              <TextInput
                style={[
                  styles.input,
                  {
                    backgroundColor: themeColors.card,
                    borderColor: themeColors.border,
                    color: themeColors.textPrimary,
                    fontSize: 15 * fontScale,
                  },
                ]}
                placeholder={t.lastNamePlaceholder}
                placeholderTextColor={themeColors.textMuted}
                value={lastName}
                onChangeText={setLastName}
                autoCapitalize="words"
              />
            </View>

            {/* 3. TELEFON RAQAM */}
            <View style={styles.inputGroup}>
              <Text style={[styles.inputLabel, { color: themeColors.textPrimary, fontSize: 14 * fontScale }]}>
                📞 {t.phone}
              </Text>
              <TextInput
                style={[
                  styles.input,
                  {
                    backgroundColor: themeColors.card,
                    borderColor: themeColors.border,
                    color: themeColors.textPrimary,
                    fontSize: 15 * fontScale,
                  },
                ]}
                placeholder="+998 90 123 45 67"
                placeholderTextColor={themeColors.textMuted}
                value={phone}
                onChangeText={handlePhoneChange}
                keyboardType="phone-pad"
              />
            </View>

            {/* 4. TUG'ILGAN SANA VA YOSH (KUN / OY / YIL) */}
            <View style={styles.inputGroup}>
              <View style={styles.dateHeaderRow}>
                <Text style={[styles.inputLabel, { color: themeColors.textPrimary, fontSize: 14 * fontScale }]}>
                  🎂 {t.birthDate}
                </Text>
                <View style={[styles.ageBadge, { backgroundColor: calculatedAge >= 18 ? '#10B98125' : '#F59E0B25' }]}>
                  <Text
                    style={[
                      styles.ageBadgeText,
                      { color: calculatedAge >= 18 ? '#10B981' : '#F59E0B', fontSize: 12 * fontScale },
                    ]}
                  >
                    {calculatedAge} {t.yearsOld} {calculatedAge >= 18 ? '✓' : ''}
                  </Text>
                </View>
              </View>

              {/* KUN - OY - YIL UCHTA TUGMA */}
              <View style={styles.dateButtonsRow}>
                {/* KUN */}
                <TouchableOpacity
                  style={[
                    styles.dateSelectBtn,
                    { backgroundColor: themeColors.card, borderColor: activePicker === 'day' ? themeColors.cyan : themeColors.border },
                  ]}
                  onPress={() => setActivePicker(activePicker === 'day' ? null : 'day')}
                >
                  <Text style={[styles.dateSelectSub, { color: themeColors.textMuted, fontSize: 11 * fontScale }]}>
                    {t.day}
                  </Text>
                  <Text style={[styles.dateSelectValue, { color: themeColors.textPrimary, fontSize: 15 * fontScale }]}>
                    {selectedDay} ▾
                  </Text>
                </TouchableOpacity>

                {/* OY */}
                <TouchableOpacity
                  style={[
                    styles.dateSelectBtn,
                    { flex: 1.4, backgroundColor: themeColors.card, borderColor: activePicker === 'month' ? themeColors.cyan : themeColors.border },
                  ]}
                  onPress={() => setActivePicker(activePicker === 'month' ? null : 'month')}
                >
                  <Text style={[styles.dateSelectSub, { color: themeColors.textMuted, fontSize: 11 * fontScale }]}>
                    {t.month}
                  </Text>
                  <Text style={[styles.dateSelectValue, { color: themeColors.textPrimary, fontSize: 14 * fontScale }]} numberOfLines={1}>
                    {months[selectedMonth - 1]} ▾
                  </Text>
                </TouchableOpacity>

                {/* YIL */}
                <TouchableOpacity
                  style={[
                    styles.dateSelectBtn,
                    { backgroundColor: themeColors.card, borderColor: activePicker === 'year' ? themeColors.cyan : themeColors.border },
                  ]}
                  onPress={() => setActivePicker(activePicker === 'year' ? null : 'year')}
                >
                  <Text style={[styles.dateSelectSub, { color: themeColors.textMuted, fontSize: 11 * fontScale }]}>
                    {t.year}
                  </Text>
                  <Text style={[styles.dateSelectValue, { color: themeColors.textPrimary, fontSize: 15 * fontScale }]}>
                    {selectedYear} ▾
                  </Text>
                </TouchableOpacity>
              </View>

              {/* 4.1. KUNLAR RO'YXATI GRIDI */}
              {activePicker === 'day' && (
                <View style={[styles.pickerBox, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
                  <Text style={[styles.pickerTitle, { color: themeColors.textSecondary, fontSize: 12 * fontScale }]}>
                    {t.day} tanlang:
                  </Text>
                  <View style={styles.daysGrid}>
                    {daysList.map((d) => (
                      <TouchableOpacity
                        key={d}
                        style={[
                          styles.dayGridItem,
                          selectedDay === d && { backgroundColor: themeColors.cyan },
                        ]}
                        onPress={() => {
                          setSelectedDay(d);
                          setActivePicker(null);
                        }}
                      >
                        <Text
                          style={[
                            styles.dayGridText,
                            { color: selectedDay === d ? '#FFF' : themeColors.textPrimary },
                          ]}
                        >
                          {d}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              )}

              {/* 4.2. OYLAR RO'YXATI */}
              {activePicker === 'month' && (
                <View style={[styles.pickerBox, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
                  <Text style={[styles.pickerTitle, { color: themeColors.textSecondary, fontSize: 12 * fontScale }]}>
                    {t.month} tanlang:
                  </Text>
                  <View style={styles.monthsGrid}>
                    {months.map((mName, idx) => (
                      <TouchableOpacity
                        key={mName}
                        style={[
                          styles.monthGridItem,
                          selectedMonth === idx + 1 && { backgroundColor: themeColors.cyan },
                        ]}
                        onPress={() => {
                          setSelectedMonth(idx + 1);
                          setActivePicker(null);
                        }}
                      >
                        <Text
                          style={[
                            styles.monthGridText,
                            { color: selectedMonth === idx + 1 ? '#FFF' : themeColors.textPrimary, fontSize: 13 * fontScale },
                          ]}
                        >
                          {mName}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>
              )}

              {/* 4.3. YILLAR RO'YXATI */}
              {activePicker === 'year' && (
                <View style={[styles.pickerBox, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
                  <Text style={[styles.pickerTitle, { color: themeColors.textSecondary, fontSize: 12 * fontScale }]}>
                    {t.year} tanlang:
                  </Text>
                  <ScrollView style={{ maxHeight: 180 }} nestedScrollEnabled={true}>
                    <View style={styles.yearsGrid}>
                      {yearsList.map((yr) => (
                        <TouchableOpacity
                          key={yr}
                          style={[
                            styles.yearGridItem,
                            selectedYear === yr && { backgroundColor: themeColors.cyan },
                          ]}
                          onPress={() => {
                            setSelectedYear(yr);
                            setActivePicker(null);
                          }}
                        >
                          <Text
                            style={[
                              styles.yearGridText,
                              { color: selectedYear === yr ? '#FFF' : themeColors.textPrimary },
                            ]}
                          >
                            {yr}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </ScrollView>
                </View>
              )}
            </View>

            {/* SAQLASH TUGMASI */}
            <TouchableOpacity
              style={[styles.saveBtn, { backgroundColor: themeColors.cyan }]}
              onPress={handleSave}
              activeOpacity={0.88}
            >
              <Text style={[styles.saveBtnText, { fontSize: 16 * fontScale }]}>
                💾 {userProfile.isLoggedIn ? t.saveChanges : t.saveAndLogin}
              </Text>
            </TouchableOpacity>

            {/* HISOBDAN CHIQISH (Faqat kirgan bo'lsa) */}
            {userProfile.isLoggedIn && (
              <TouchableOpacity
                style={[styles.logoutBtn, { borderColor: '#EF4444' }]}
                onPress={handleConfirmLogout}
                activeOpacity={0.8}
              >
                <Text style={[styles.logoutBtnText, { fontSize: 14 * fontScale }]}>
                  🚪 {t.logout}
                </Text>
              </TouchableOpacity>
            )}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'flex-end',
  },
  dialogBox: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderWidth: 1,
    maxHeight: '88%',
    paddingBottom: 28,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  title: {
    fontWeight: '800',
  },
  subtitle: {
    marginTop: 2,
  },
  closeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: {
    fontSize: 16,
    fontWeight: '700',
  },
  bodyScroll: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontWeight: '700',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  dateHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  ageBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  ageBadgeText: {
    fontWeight: '700',
  },
  dateButtonsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  dateSelectBtn: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateSelectSub: {
    marginBottom: 2,
    textTransform: 'uppercase',
    fontWeight: '600',
  },
  dateSelectValue: {
    fontWeight: '700',
  },
  pickerBox: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 12,
    marginTop: 10,
  },
  pickerTitle: {
    marginBottom: 8,
    fontWeight: '600',
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    justifyContent: 'space-between',
  },
  dayGridItem: {
    width: '12.5%',
    aspectRatio: 1,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  dayGridText: {
    fontSize: 13,
    fontWeight: '700',
  },
  monthsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  monthGridItem: {
    width: '31%',
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  monthGridText: {
    fontWeight: '600',
  },
  yearsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  yearGridItem: {
    width: '22.5%',
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  yearGridText: {
    fontSize: 13,
    fontWeight: '600',
  },
  saveBtn: {
    borderRadius: 16,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    shadowColor: '#06B6D4',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  saveBtnText: {
    color: '#0B0F19',
    fontWeight: '900',
  },
  logoutBtn: {
    borderWidth: 1.5,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
  },
  logoutBtnText: {
    color: '#EF4444',
    fontWeight: '800',
  },
});
