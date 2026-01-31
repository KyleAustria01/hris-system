// ============================================
// HRIS Shared Types - Attendance Module
// ============================================

export interface Attendance {
  id: string;
  employeeId: string;
  date: Date;
  
  // Clock In/Out
  clockInTime?: Date;
  clockOutTime?: Date;
  clockInLocation?: GeoLocation;
  clockOutLocation?: GeoLocation;
  clockInMethod: ClockMethod;
  clockOutMethod?: ClockMethod;
  
  // Time Calculations
  totalWorkingHours?: number;
  overtimeHours?: number;
  breakDuration?: number;
  lateMinutes?: number;
  earlyLeaveMinutes?: number;
  
  // Status
  status: AttendanceStatus;
  remarks?: string;
  
  // Approval
  approvedBy?: string;
  approvedAt?: Date;
  
  // System Fields
  createdAt: Date;
  updatedAt: Date;
}

export interface GeoLocation {
  latitude: number;
  longitude: number;
  accuracy?: number;
  address?: string;
}

export enum ClockMethod {
  BIOMETRIC = 'BIOMETRIC',
  WEB = 'WEB',
  MOBILE = 'MOBILE',
  MANUAL = 'MANUAL',
  RFID = 'RFID'
}

export enum AttendanceStatus {
  PRESENT = 'PRESENT',
  ABSENT = 'ABSENT',
  HALF_DAY = 'HALF_DAY',
  LATE = 'LATE',
  ON_LEAVE = 'ON_LEAVE',
  HOLIDAY = 'HOLIDAY',
  WEEKEND = 'WEEKEND',
  WORK_FROM_HOME = 'WORK_FROM_HOME'
}

export interface AttendancePolicy {
  id: string;
  name: string;
  workingHoursPerDay: number;
  graceMinutes: number;
  halfDayHours: number;
  overtimeThreshold: number;
  weekendDays: number[]; // 0=Sunday, 6=Saturday
  isFlexibleTiming: boolean;
  minCheckInTime?: string; // HH:mm format
  maxCheckOutTime?: string;
  breakDurationMinutes: number;
}

export interface AttendanceSummary {
  employeeId: string;
  month: number;
  year: number;
  totalWorkingDays: number;
  presentDays: number;
  absentDays: number;
  halfDays: number;
  lateDays: number;
  leaveDays: number;
  holidays: number;
  totalOvertimeHours: number;
  averageWorkingHours: number;
}
