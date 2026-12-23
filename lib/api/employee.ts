import {
  type EmployeePublic,
  type EmployeeSession,
} from "@/lib/employeeSession";
import { empRequest } from "@/lib/empApi";

export async function employeeLogin(
  otp: string,
  tin?: string,
): Promise<EmployeeSession> {
  return empRequest<EmployeeSession>("/login/", {
    method: "POST",
    token: "",
    body: { otp, tin: tin || "" },
  });
}

export async function fetchEmployeeMe(): Promise<EmployeePublic> {
  return empRequest<EmployeePublic>("/me/");
}

export async function changeOwnOtp(
  currentOtp: string,
  newOtp: string,
): Promise<boolean> {
  await empRequest<{ changed: boolean }>("/otp/change/", {
    method: "POST",
    body: { currentOtp, newOtp },
  });
  return true;
}

export async function updateOwnProfile(input: {
  profileImageUrl?: string;
  phone?: string;
  email?: string;
}): Promise<EmployeePublic> {
  const body: Record<string, string | null> = {};
  if (input.profileImageUrl !== undefined) {
    body.profileImageUrl = input.profileImageUrl;
  }
  if (input.phone !== undefined) body.phone = input.phone;
  if (input.email !== undefined) body.email = input.email;
  return empRequest<EmployeePublic>("/me/", { method: "PATCH", body });
}

export type EmpNotification = {
  id: number;
  kind: string;
  title: string;
  body: string;
  href: string;
  actionStatus: string;
  readAt: string | null;
  createdAt: string;
};

export async function fetchEmployeeNotifications(unreadOnly?: boolean) {
  const rows = await empRequest<EmpNotification[]>("/notifications/", {
    query: { unreadOnly: unreadOnly ? "true" : "" },
  });
  return rows || [];
}

export async function markOwnNotificationRead(id: number) {
  return empRequest<EmpNotification>(`/notifications/${id}/read/`, {
    method: "POST",
  });
}

export type EmpLeaveRequest = {
  id: number;
  leaveType: string;
  fromYmd: string;
  toYmd: string;
  days: number;
  reason: string;
  status: string;
  currentStepIndex: number;
  decidedBy: string;
  decidedAt: string | null;
  createdAt: string;
  employeeName: string;
};

export async function fetchMyLeaveRequests() {
  const rows = await empRequest<EmpLeaveRequest[]>("/leave/requests/");
  return rows || [];
}

export async function fetchMyLeaveTypes() {
  const rows = await empRequest<{ code: string; label: string; paid: boolean }[]>(
    "/leave/types/",
  );
  return rows || [];
}

export type EmpLeaveBalance = {
  leaveType: string;
  label: string;
  paid: boolean;
  balanceDays: number;
  pendingDays: number;
  availableDays: number;
};

export async function fetchMyLeaveBalances() {
  const rows = await empRequest<EmpLeaveBalance[]>("/leave/balances/");
  return rows || [];
}

export async function createOwnLeaveRequest(input: {
  leaveType: string;
  fromYmd: string;
  toYmd: string;
  days?: number;
  reason?: string;
}) {
  return empRequest<EmpLeaveRequest>("/leave/requests/", {
    method: "POST",
    body: input,
  });
}

export async function fetchPendingApprovalsForMe() {
  const rows = await empRequest<EmpLeaveRequest[]>("/approvals/");
  return rows || [];
}

export async function decideLeaveAsAssignee(
  id: number,
  approve: boolean,
  note?: string,
) {
  return empRequest<Pick<EmpLeaveRequest, "id" | "status" | "currentStepIndex" | "decidedBy">>(
    `/approvals/${id}/decide/`,
    { method: "POST", body: { approve, note: note || "" } },
  );
}

export type EmpPayslip = {
  id: number;
  payslipNumber: string;
  employeeName: string;
  netPayETB: number;
  grossSalaryETB: number;
  paymentStatus: string;
  periodKey: string;
  monthName: string;
  fromYmd: string;
  toYmd: string;
  createdAt: string;
};

export async function fetchMyPayslips() {
  const rows = await empRequest<EmpPayslip[]>("/payslips/");
  return rows || [];
}

export type EmpAttendance = {
  id: number;
  workDate: string;
  clockInAt: string | null;
  clockOutAt: string | null;
  status: string;
  notes: string;
};

export type EmpIncident = {
  id: number;
  kind: string;
  title: string;
  detail: string;
  occurredYmd: string;
  salaryDeduct: boolean;
  percentOfSalary: number;
  amountETB: number;
  createdAt: string;
};

export type EmpShift = {
  id: number;
  workDate: string;
  department: string;
  startTime: string;
  endTime: string;
  notes: string;
};

export async function fetchMyAttendance(limit = 60) {
  const rows = await empRequest<EmpAttendance[]>("/attendance/", {
    query: { limit },
  });
  return rows || [];
}

export async function fetchMyIncidents(limit = 40) {
  const rows = await empRequest<EmpIncident[]>("/incidents/", {
    query: { limit },
  });
  return rows || [];
}

export async function fetchMyShifts(limit = 30) {
  const rows = await empRequest<EmpShift[]>("/shifts/", { query: { limit } });
  return rows || [];
}
