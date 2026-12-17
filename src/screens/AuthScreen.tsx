import React, { useState } from 'react';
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
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Colors, ThemeColors, DarkThemeColors } from '../theme/colors';
import { Language, UserProfile, BirthDate } from '../types';
import { CreativeBackground } from '../components/CreativeBackground';
import { AppleSticker } from '../components/AppleSticker';
import { REGISTERED_USERS_KEY } from '../services/accountStorage';

interface StoredAccount {
  firstName: string;
  lastName: string;
  phone: string;
  password: string;
  birthDate: BirthDate;
}

interface AuthScreenProps {
  language: Language;
  themeColors?: ThemeColors;
  isDark?: boolean;
  onToggleTheme?: () => void;
  onAuthSuccess: (profile: UserProfile) => void;
  onBack?: () => void;
}

const LABELS: Record<Language, Record<string, string>> = {
  'uz-lat': {
    title: 'AvtoTest AI',
    subtitle: 'Shaxsiy kabinetga kiring yoki ro‘yxatdan o‘ting',
    loginTab: 'Kirish',
    registerTab: 'Ro‘yxatdan o‘tish',
    firstName: 'Ism',
    lastName: 'Familiya',
    phone: 'Telefon raqam (Login)',
    password: 'Parol',
    birthDate: 'Tug‘ilgan sana',
    day: 'Kun',
    month: 'Oy',
    year: 'Yil',
    loginBtn: 'Kirish',
    registerBtn: 'Ro‘yxatdan o‘tish',
    errEmptyLogin: 'Telefon raqam va parolni kiriting',
    errNotFound: 'Bunday telefon raqam topilmadi. Avval ro‘yxatdan o‘ting!',
    errWrongPass: 'Parol noto‘g‘ri kiritildi',
    errEmptyReg: 'Barcha maydonlarni to‘liq to‘ldiring',
    errShortPass: 'Parol kamida 4 ta belgidan iborat bo‘lsin',
    errExists: 'Bu telefon raqam allaqachon ro‘yxatdan o‘tgan. Kirish bo‘limidan kiring!',
  },
  'uz-cyr': {
    title: 'AvtoTest AI',
    subtitle: 'Шахсий кабинетга киринг ёки рўйхатдан ўтинг',
    loginTab: 'Кириш',
    registerTab: 'Рўйхатдан ўтиш',
    firstName: 'Исм',
    lastName: 'Фамилия',
    phone: 'Телефон рақам (Логин)',
    password: 'Парол',
    birthDate: 'Туғилган сана',
    day: 'Кун',
    month: 'Ой',
    year: 'Йил',
    loginBtn: 'Кириш',
    registerBtn: 'Рўйхатдан ўтиш',
    errEmptyLogin: 'Телефон рақам ва паролни киритинг',
    errNotFound: 'Бундай телефон рақам топилмади. Аввал рўйхатдан ўтинг!',
    errWrongPass: 'Парол нотўғри киритилди',
    errEmptyReg: 'Барча майдонларни тўлиқ тўлдиринг',
    errShortPass: 'Парол камида 4 та белгидан иборат бўлсин',
    errExists: 'Бу телефон рақам аллақачон рўйхатдан ўтган. Кириш бўлимидан киринг!',
  },
  ru: {
    title: 'AvtoTest AI',
    subtitle: 'Войдите в личный кабинет или зарегистрируйтесь',
    loginTab: 'Вход',
    registerTab: 'Регистрация',
    firstName: 'Имя',
    lastName: 'Фамилия',
    phone: 'Номер телефона (Логин)',
    password: 'Пароль',
    birthDate: 'Дата рождения',
    day: 'День',
    month: 'Месяц',
    year: 'Год',
    loginBtn: 'Войти',
    registerBtn: 'Зарегистрироваться',
    errEmptyLogin: 'Введите номер телефона и пароль',
    errNotFound: 'Аккаунт с таким номером не найден. Сначала зарегистрируйтесь!',
    errWrongPass: 'Неверный пароль',
    errEmptyReg: 'Заполните все поля',
    errShortPass: 'Пароль должен содержать минимум 4 символа',
    errExists: 'Этот номер уже зарегистрирован. Войдите через вкладку «Вход»!',
  },
};

const normalizePhone = (raw: string) => raw.replace(/\s+/g, '').trim();

export const AuthScreen: React.FC<AuthScreenProps> = ({
  language,
  themeColors = DarkThemeColors,
  isDark = true,
  onToggleTheme,
  onAuthSuccess,
}) => {
  const t = LABELS[language];
  const [mode, setMode] = useState<'login' | 'register'>('register');
  const [phone, setPhone] = useState('+998 ');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [day, setDay] = useState('15');
  const [month, setMonth] = useState('5');
  const [year, setYear] = useState('2002');
  const [error, setError] = useState<string | null>(null);
  const [invalidFields, setInvalidFields] = useState<Record<string, boolean>>({});

  const loadAccounts = async (): Promise<StoredAccount[]> => {
    try {
      const raw = await AsyncStorage.getItem(REGISTERED_USERS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  const handleLogin = async () => {
    setError(null);
    const cleanPhone = normalizePhone(phone);
    const nextInvalid: Record<string, boolean> = {};
    if (!cleanPhone || cleanPhone.length < 7) nextInvalid.phone = true;
    if (!password.trim()) nextInvalid.password = true;
    if (Object.keys(nextInvalid).length > 0) {
      setInvalidFields(nextInvalid);
      setError(t.errEmptyLogin);
      return;
    }
    setInvalidFields({});

    const accounts = await loadAccounts();
    const found = accounts.find((acc) => normalizePhone(acc.phone) === cleanPhone);
    if (!found) {
      setError(t.errNotFound);
      return;
    }
    if (found.password !== password) {
      setError(t.errWrongPass);
      return;
    }

    onAuthSuccess({
      isLoggedIn: true,
      firstName: found.firstName,
      lastName: found.lastName,
      phone: found.phone,
      birthDate: found.birthDate,
    });
  };

  const handleRegister = async () => {
    setError(null);
    const cleanPhone = normalizePhone(phone);
    const nextInvalid: Record<string, boolean> = {};
    if (!firstName.trim()) nextInvalid.firstName = true;
    if (!lastName.trim()) nextInvalid.lastName = true;
    if (cleanPhone.length < 7) nextInvalid.phone = true;
    if (password.trim().length < 4) nextInvalid.password = true;

    if (Object.keys(nextInvalid).length > 0) {
      setInvalidFields(nextInvalid);
      setError(
        nextInvalid.firstName || nextInvalid.lastName || nextInvalid.phone
          ? t.errEmptyReg
          : t.errShortPass
      );
      return;
    }
    setInvalidFields({});

    const accounts = await loadAccounts();
    if (accounts.some((acc) => normalizePhone(acc.phone) === cleanPhone)) {
      setError(t.errExists);
      return;
    }

    const parsedBirthDate: BirthDate = {
      day: Math.min(31, Math.max(1, parseInt(day, 10) || 15)),
      month: Math.min(12, Math.max(1, parseInt(month, 10) || 5)),
      year: Math.min(2012, Math.max(1950, parseInt(year, 10) || 2002)),
    };

    const newAccount: StoredAccount = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      phone: phone.trim(),
      password,
      birthDate: parsedBirthDate,
    };

    try {
      await AsyncStorage.setItem(
        REGISTERED_USERS_KEY,
        JSON.stringify([...accounts, newAccount])
      );
    } catch (err) {
      console.warn('Failed to save account', err);
    }

    onAuthSuccess({
      isLoggedIn: true,
      firstName: newAccount.firstName,
      lastName: newAccount.lastName,
      phone: newAccount.phone,
      birthDate: newAccount.birthDate,
    });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      <CreativeBackground themeColors={themeColors} variant="profile" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.topRow}>
            <View style={{ width: 40 }} />
            <View style={{ width: 40 }} />
            {onToggleTheme && (
              <TouchableOpacity
                style={[styles.themeBtn, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
                onPress={onToggleTheme}
                activeOpacity={0.8}
              >
                <Text style={{ fontSize: 18 }}>{isDark ? '☀️' : '🌙'}</Text>
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.headerBox}>
            <AppleSticker emoji="🚗" size={34} bgColor="rgba(56, 189, 248, 0.2)" />
            <Text style={[styles.title, { color: themeColors.textPrimary }]}>{t.title}</Text>
            <Text style={[styles.subtitle, { color: themeColors.textSecondary }]}>
              {t.subtitle}
            </Text>
          </View>

          {/* TABLAR */}
          <View style={[styles.tabRow, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
            <TouchableOpacity
              style={[
                styles.tabBtn,
                mode === 'register' && { backgroundColor: Colors.primary },
              ]}
              onPress={() => {
                setMode('register');
                setError(null);
              }}
            >
              <Text
                style={[
                  styles.tabText,
                  { color: mode === 'register' ? '#FFFFFF' : themeColors.textSecondary },
                ]}
              >
                {t.registerTab}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.tabBtn,
                mode === 'login' && { backgroundColor: Colors.primary },
              ]}
              onPress={() => {
                setMode('login');
                setError(null);
              }}
            >
              <Text
                style={[
                  styles.tabText,
                  { color: mode === 'login' ? '#FFFFFF' : themeColors.textSecondary },
                ]}
              >
                {t.loginTab}
              </Text>
            </TouchableOpacity>
          </View>

          {/* FORMA */}
          <View style={[styles.card, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
            {mode === 'register' && (
              <>
                <Text style={[styles.label, { color: themeColors.textSecondary }]}>{t.firstName}</Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      color: themeColors.textPrimary,
                      borderColor: invalidFields.firstName ? '#F43F5E' : themeColors.border,
                      backgroundColor: themeColors.background,
                    },
                  ]}
                  value={firstName}
                  onChangeText={(val) => {
                    setFirstName(val);
                    if (invalidFields.firstName) setInvalidFields((p) => ({ ...p, firstName: false }));
                  }}
                  placeholder={t.firstName}
                  placeholderTextColor={themeColors.textMuted}
                />

                <Text style={[styles.label, { color: themeColors.textSecondary }]}>{t.lastName}</Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      color: themeColors.textPrimary,
                      borderColor: invalidFields.lastName ? '#F43F5E' : themeColors.border,
                      backgroundColor: themeColors.background,
                    },
                  ]}
                  value={lastName}
                  onChangeText={(val) => {
                    setLastName(val);
                    if (invalidFields.lastName) setInvalidFields((p) => ({ ...p, lastName: false }));
                  }}
                  placeholder={t.lastName}
                  placeholderTextColor={themeColors.textMuted}
                />
              </>
            )}

            <Text style={[styles.label, { color: themeColors.textSecondary }]}>{t.phone}</Text>
            <TextInput
              style={[
                styles.input,
                {
                  color: themeColors.textPrimary,
                  borderColor: invalidFields.phone ? '#F43F5E' : themeColors.border,
                  backgroundColor: themeColors.background,
                },
              ]}
              value={phone}
              onChangeText={(val) => {
                setPhone(val);
                if (invalidFields.phone) setInvalidFields((p) => ({ ...p, phone: false }));
              }}
              keyboardType="phone-pad"
              placeholder="+998 90 123 45 67"
              placeholderTextColor={themeColors.textMuted}
            />

            <Text style={[styles.label, { color: themeColors.textSecondary }]}>{t.password}</Text>
            <TextInput
              style={[
                styles.input,
                {
                  color: themeColors.textPrimary,
                  borderColor: invalidFields.password ? '#F43F5E' : themeColors.border,
                  backgroundColor: themeColors.background,
                },
              ]}
              value={password}
              onChangeText={(val) => {
                setPassword(val);
                if (invalidFields.password) setInvalidFields((p) => ({ ...p, password: false }));
              }}
              secureTextEntry
              placeholder="••••••"
              placeholderTextColor={themeColors.textMuted}
            />

            {mode === 'register' && (
              <>
                <Text style={[styles.label, { color: themeColors.textSecondary }]}>{t.birthDate}</Text>
                <View style={styles.dateRow}>
                  <TextInput
                    style={[styles.dateInput, { color: themeColors.textPrimary, borderColor: themeColors.border, backgroundColor: themeColors.background }]}
                    value={day}
                    onChangeText={setDay}
                    keyboardType="number-pad"
                    maxLength={2}
                    placeholder={t.day}
                    placeholderTextColor={themeColors.textMuted}
                  />
                  <TextInput
                    style={[styles.dateInput, { color: themeColors.textPrimary, borderColor: themeColors.border, backgroundColor: themeColors.background }]}
                    value={month}
                    onChangeText={setMonth}
                    keyboardType="number-pad"
                    maxLength={2}
                    placeholder={t.month}
                    placeholderTextColor={themeColors.textMuted}
                  />
                  <TextInput
                    style={[styles.dateInput, styles.yearInput, { color: themeColors.textPrimary, borderColor: themeColors.border, backgroundColor: themeColors.background }]}
                    value={year}
                    onChangeText={setYear}
                    keyboardType="number-pad"
                    maxLength={4}
                    placeholder={t.year}
                    placeholderTextColor={themeColors.textMuted}
                  />
                </View>
              </>
            )}

            {error && <Text style={styles.errorText}>{error}</Text>}

            <TouchableOpacity
              style={styles.submitBtn}
              onPress={mode === 'login' ? handleLogin : handleRegister}
              activeOpacity={0.85}
            >
              <Text style={styles.submitBtnText}>
                {mode === 'login' ? t.loginBtn : t.registerBtn}
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  flex: { flex: 1 },
  scrollContent: {
    padding: 20,
    paddingTop: 16,
    paddingBottom: 40,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  themeBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerBox: {
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    marginTop: 12,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 6,
  },
  tabRow: {
    flexDirection: 'row',
    borderRadius: 14,
    padding: 4,
    borderWidth: 1,
    marginBottom: 18,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: 'center',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '700',
  },
  card: {
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
  },
  dateRow: {
    flexDirection: 'row',
    gap: 8,
    width: '100%',
  },
  dateInput: {
    flex: 1,
    minWidth: 0,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 11,
    fontSize: 15,
    textAlign: 'center',
  },
  yearInput: {
    flex: 1.4,
  },
  errorText: {
    color: '#F43F5E',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 12,
    textAlign: 'center',
  },
  submitBtn: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 20,
  },
  submitBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
