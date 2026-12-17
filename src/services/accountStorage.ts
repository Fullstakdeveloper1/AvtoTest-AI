import AsyncStorage from '@react-native-async-storage/async-storage';
import { BirthDate } from '../types';

export const REGISTERED_USERS_KEY = '@avtotest_registered_users_v1';

const normalizePhone = (value: string): string => value.replace(/\s+/g, '').trim();

export async function updateRegisteredAccountProfile(
  previousPhone: string,
  profile: {
    firstName: string;
    lastName: string;
    phone: string;
    birthDate: BirthDate;
  }
): Promise<void> {
  const raw = await AsyncStorage.getItem(REGISTERED_USERS_KEY);
  if (raw === null) return;

  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed)) {
    throw new Error('Registered account data has an invalid format');
  }

  const previousNormalizedPhone = normalizePhone(previousPhone);
  const accountIndex = parsed.findIndex((account: unknown) =>
    account &&
    typeof account === 'object' &&
    'phone' in account &&
    typeof account.phone === 'string' &&
    normalizePhone(account.phone) === previousNormalizedPhone
  );
  if (accountIndex < 0) return;

  const nextNormalizedPhone = normalizePhone(profile.phone);
  const phoneAlreadyUsed = parsed.some((account: unknown, index: number) =>
    index !== accountIndex &&
    account &&
    typeof account === 'object' &&
    'phone' in account &&
    typeof account.phone === 'string' &&
    normalizePhone(account.phone) === nextNormalizedPhone
  );
  if (phoneAlreadyUsed) {
    throw new Error('Phone number is already registered');
  }

  const updatedAccounts = parsed.map((account: unknown, index: number) =>
    index === accountIndex && account && typeof account === 'object'
      ? {
          ...account,
          firstName: profile.firstName,
          lastName: profile.lastName,
          phone: profile.phone,
          birthDate: profile.birthDate,
        }
      : account
  );
  await AsyncStorage.setItem(
    REGISTERED_USERS_KEY,
    JSON.stringify(updatedAccounts)
  );
}

export async function deleteRegisteredAccount(phone: string): Promise<void> {
  const raw = await AsyncStorage.getItem(REGISTERED_USERS_KEY);
  if (raw === null) return;

  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed)) {
    throw new Error('Registered account data has an invalid format');
  }

  const normalizedPhone = normalizePhone(phone);
  const remainingAccounts = parsed.filter((account: unknown) => {
    if (!account || typeof account !== 'object' || !('phone' in account)) {
      return true;
    }

    const accountPhone = account.phone;
    return (
      typeof accountPhone !== 'string' ||
      normalizePhone(accountPhone) !== normalizedPhone
    );
  });

  await AsyncStorage.setItem(
    REGISTERED_USERS_KEY,
    JSON.stringify(remainingAccounts)
  );
}
