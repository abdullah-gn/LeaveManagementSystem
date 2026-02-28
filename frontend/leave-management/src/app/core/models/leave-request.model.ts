export enum LeaveType {
  Annual = 1,
  Sick = 2,
  Personal = 3,
  Unpaid = 4
}

export enum LeaveStatus {
  Pending = 1,
  Approved = 2,
  Rejected = 3,
  Cancelled = 4
}

export interface LeaveRequest {
  id: number;
  employeeId: number;
  employeeName: string;
  startDate: Date;
  endDate: Date;
  leaveType: LeaveType;
  status: LeaveStatus;
  reason: string | null;
  totalDays: number;
  createdAt: Date;
}

export interface CreateLeaveRequest {
  employeeId: number;
  startDate: Date;
  endDate: Date;
  leaveType: LeaveType;
  reason?: string;
}

export interface UpdateLeaveRequest {
  startDate: Date;
  endDate: Date;
  leaveType: LeaveType;
  status: LeaveStatus;
  reason?: string;
}

export const LeaveTypeLabels: Record<LeaveType, string> = {
  [LeaveType.Annual]: 'Annual',
  [LeaveType.Sick]: 'Sick',
  [LeaveType.Personal]: 'Personal',
  [LeaveType.Unpaid]: 'Unpaid'
};

export const LeaveStatusLabels: Record<LeaveStatus, string> = {
  [LeaveStatus.Pending]: 'Pending',
  [LeaveStatus.Approved]: 'Approved',
  [LeaveStatus.Rejected]: 'Rejected',
  [LeaveStatus.Cancelled]: 'Cancelled'
};
