import type {
  MemberCollection,
  MemberDue,
  MemberGroup,
  MemberProfile,
  MemberReceipt,
  Session,
} from '../types';

export const MOCK_PASSWORD = 'member123';

export const mockProfile = (mobileNumber: string): MemberProfile => ({
  memberId: 1,
  memberCode: 'MEM-000001',
  memberName: 'Agal',
  mobileNumber,
  email: 'kumar@example.com',
  branchName: 'Main Branch',
  fatherHusbandName: 'Kumar',
  status: 'Active',
  address: '12, Gandhi Street, Chennai',
});

export const mockGroups: MemberGroup[] = [
  {
    groupId: 12,
    groupCode: 'CG-0012',
    groupName: 'Silver 5 Lakh — May',
    ticketNumber: 'A-08',
    monthlySubscription: 5000,
    chitValue: 500000,
    status: 'Running',
    startDate: '2025-05-01',
    endDate: '2027-04-30',
  },
  {
    groupId: 18,
    groupCode: 'CG-0018',
    groupName: 'Gold 10 Lakh — Aug',
    ticketNumber: 'B-03',
    monthlySubscription: 10000,
    chitValue: 1000000,
    status: 'Running',
    startDate: '2025-08-01',
    endDate: '2027-07-31',
  },
];

export const mockCollections: MemberCollection[] = [
  {
    id: 'c1',
    date: '2026-12-05',
    groupName: 'Silver 5 Lakh — May',
    amount: 5000,
    mode: 'UPI',
    status: 'Collected',
  },
  {
    id: 'c2',
    date: '2026-11-05',
    groupName: 'Silver 5 Lakh — May',
    amount: 5000,
    mode: 'Cash',
    status: 'Collected',
  },
  {
    id: 'c3',
    date: '2026-12-08',
    groupName: 'Gold 10 Lakh — Aug',
    amount: 10000,
    mode: 'NEFT',
    status: 'Collected',
  },
];

export const mockDues: MemberDue[] = [
  {
    id: 'd1',
    groupName: 'Silver 5 Lakh — May',
    installmentNo: 20,
    dueDate: '2026-12-05',
    amount: 5000,
    paid: 5000,
    balance: 0,
  },
  {
    id: 'd2',
    groupName: 'Gold 10 Lakh — Aug',
    installmentNo: 17,
    dueDate: '2026-12-08',
    amount: 10000,
    paid: 10000,
    balance: 0,
  },
  {
    id: 'd3',
    groupName: 'Gold 10 Lakh — Aug',
    installmentNo: 18,
    dueDate: '2027-01-08',
    amount: 10000,
    paid: 0,
    balance: 10000,
  },
];

export const mockReceipts: MemberReceipt[] = [
  {
    receiptId: 1042,
    receiptNumber: 'RCT-01042',
    date: '2026-12-05',
    groupName: 'Silver 5 Lakh — May',
    amount: 5000,
    mode: 'UPI',
  },
  {
    receiptId: 1018,
    receiptNumber: 'RCT-01018',
    date: '2026-11-05',
    groupName: 'Silver 5 Lakh — May',
    amount: 5000,
    mode: 'Cash',
  },
  {
    receiptId: 1055,
    receiptNumber: 'RCT-01055',
    date: '2026-12-08',
    groupName: 'Gold 10 Lakh — Aug',
    amount: 10000,
    mode: 'NEFT',
  },
];

export const mockLogin = (mobileNumber: string, password: string): Session => {
  if (!/^\d{10}$/.test(mobileNumber) || password !== MOCK_PASSWORD) {
    throw new Error('Invalid mobile number or password.');
  }
  return { token: 'mock-member-token', member: mockProfile(mobileNumber) };
};
