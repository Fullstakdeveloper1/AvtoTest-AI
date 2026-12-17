import AsyncStorage from '@react-native-async-storage/async-storage';

export const REGISTERED_USERS_KEY = '@avtotest_registered_users_v1';

const normalizePhone = (value: string): string => value.replace(/\s+/g, '').trim();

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
