import axios from 'axios';
import {
  mockCollections,
  mockDues,
  mockGroups,
  mockLogin,
  mockProfile,
  mockReceipts,
} from '../mock/memberData';
import type {
  MemberCollection,
  MemberDue,
  MemberGroup,
  MemberProfile,
  MemberReceipt,
  Session,
} from '../types';

const API_URL = process.env.EXPO_PUBLIC_API_URL ?? 'https://chit-api.buildnexdev.in/api';
const USE_MOCK = process.env.EXPO_PUBLIC_MEMBER_MOCK === '1';

const http = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});

const unwrap = <T>(payload: unknown): T => {
  if (payload && typeof payload === 'object' && 'data' in payload) {
    return (payload as { data: T }).data;
  }
  return payload as T;
};

const messageOf = (error: unknown, fallback: string) => {
  const data = (error as { response?: { data?: { message?: string } } })?.response?.data;
  if (data?.message) return data.message;
  if (error instanceof Error && error.message) return error.message;
  return fallback;
};

export const memberApi = {
  async login(mobileNumber: string, password: string): Promise<Session> {
    if (USE_MOCK) {
      return mockLogin(mobileNumber.trim(), password);
    }
    try {
      const { data } = await http.post('/member-app/login', { mobileNumber, password });
      return unwrap<Session>(data);
    } catch (error) {
      throw new Error(messageOf(error, 'Unable to sign in.'));
    }
  },

  async profile(token: string): Promise<MemberProfile> {
    if (USE_MOCK) return mockProfile('9876543210');
    const { data } = await http.get('/member-app/profile', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return unwrap<MemberProfile>(data);
  },

  async groups(token: string): Promise<MemberGroup[]> {
    if (USE_MOCK) return mockGroups;
    const { data } = await http.get('/member-app/groups', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return unwrap<MemberGroup[]>(data);
  },

  async collections(token: string): Promise<MemberCollection[]> {
    if (USE_MOCK) return mockCollections;
    const { data } = await http.get('/member-app/collections', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return unwrap<MemberCollection[]>(data);
  },

  async dues(token: string): Promise<MemberDue[]> {
    if (USE_MOCK) return mockDues;
    const { data } = await http.get('/member-app/dues', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return unwrap<MemberDue[]>(data);
  },

  async receipts(token: string): Promise<MemberReceipt[]> {
    if (USE_MOCK) return mockReceipts;
    const { data } = await http.get('/member-app/receipts', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return unwrap<MemberReceipt[]>(data);
  },
};
