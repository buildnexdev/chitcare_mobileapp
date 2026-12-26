export type MemberProfile = {
  memberId: number;
  memberCode: string;
  memberName: string;
  mobileNumber: string;
  email: string | null;
  branchName: string | null;
  fatherHusbandName?: string | null;
  status?: string | null;
  address?: string | null;
};

export type MemberGroup = {
  groupId: number;
  groupCode: string;
  groupName: string;
  ticketNumber: string | null;
  monthlySubscription: number;
  chitValue: number;
  status: string;
  startDate: string | null;
  endDate: string | null;
};

export type MemberCollection = {
  id: string;
  date: string;
  groupName: string;
  amount: number;
  mode: string;
  status: string;
};

export type MemberDue = {
  id: string;
  groupName: string;
  installmentNo: number;
  dueDate: string;
  amount: number;
  paid: number;
  balance: number;
};

export type MemberReceipt = {
  receiptId: number;
  receiptNumber: string;
  date: string;
  groupName: string;
  amount: number;
  mode: string;
};

export type Session = {
  token: string;
  member: MemberProfile;
};
