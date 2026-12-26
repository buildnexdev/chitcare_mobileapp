import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const KEY = 'chit-member-session-v2';

const webStore = {
  async setItem(value: string) {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(KEY, value);
  },
  async getItem() {
    if (typeof localStorage === 'undefined') return null;
    return localStorage.getItem(KEY);
  },
  async removeItem() {
    if (typeof localStorage === 'undefined') return;
    localStorage.removeItem(KEY);
  },
};

export async function saveJson(value: unknown) {
  const raw = JSON.stringify(value);
  if (Platform.OS === 'web') {
    await webStore.setItem(raw);
    return;
  }
  await SecureStore.setItemAsync(KEY, raw);
}

export async function readJson<T>(): Promise<T | null> {
  const raw = Platform.OS === 'web' ? await webStore.getItem() : await SecureStore.getItemAsync(KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function clearJson() {
  if (Platform.OS === 'web') {
    await webStore.removeItem();
    return;
  }
  await SecureStore.deleteItemAsync(KEY);
}
