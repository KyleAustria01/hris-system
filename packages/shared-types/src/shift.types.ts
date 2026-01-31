// ============================================
// HRIS Shared Types - Shift Management Module
// ============================================

export interface Shift {
  id: string;
  name: string;
  code: string;
  description?: string;
  
  // Timing
  startTime: string; // HH:mm format
  endTime: string;
  breakStartTime?: string;
  breakEndTime?: string;
  
  // Duration
  workingHours: number;
  breakDuration: number;
  isNightShift: boolean;
  isFlexible: boolean;
  
  // Grace Period
  graceMinutesIn: number;
  graceMinutesOut: number;
  
  // Overtime
  overtimeAllowed: boolean;
  maxOvertimeHours?: number;
  
  // Color for UI
  color: string;
  
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ShiftAssignment {
  id: string;
  employeeId: string;
  shiftId: string;
  
  // Effective Period
  effectiveFrom: Date;
  effectiveTo?: Date;
  
  // Rotation
  isRotating: boolean;
  rotationPatternId?: string;
  
  // Days
  applicableDays: number[]; // 0=Sunday, 6=Saturday
  
  status: 'ACTIVE' | 'INACTIVE' | 'UPCOMING';
  createdAt: Date;
  updatedAt: Date;
}

export interface ShiftRotationPattern {
  id: string;
  name: string;
  description?: string;
  
  // Pattern Definition
  rotationCycleDays: number; // e.g., 7 for weekly rotation
  shiftSequence: ShiftInRotation[];
  
  isActive: boolean;
}

export interface ShiftInRotation {
  order: number;
  shiftId: string;
  durationDays: number;
}

export interface ShiftSwapRequest {
  id: string;
  requesterId: string;
  targetEmployeeId: string;
  
  // Swap Details
  requesterDate: Date;
  requesterShiftId: string;
  targetDate: Date;
  targetShiftId: string;
  
  reason: string;
  
  // Approval
  status: ShiftSwapStatus;
  targetEmployeeApproval: 'PENDING' | 'APPROVED' | 'REJECTED';
  managerApproval: 'PENDING' | 'APPROVED' | 'REJECTED';
  managerId?: string;
  
  approvedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export enum ShiftSwapStatus {
  PENDING_TARGET = 'PENDING_TARGET',
  PENDING_MANAGER = 'PENDING_MANAGER',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  CANCELLED = 'CANCELLED',
  EXPIRED = 'EXPIRED'
}

export interface ShiftCalendar {
  employeeId: string;
  date: Date;
  shiftId: string;
  shiftName: string;
  startTime: string;
  endTime: string;
  isHoliday: boolean;
  isWeekend: boolean;
  notes?: string;
}

export interface OvertimeRequest {
  id: string;
  employeeId: string;
  date: Date;
  shiftId: string;
  
  // Overtime Details
  plannedStartTime: string;
  plannedEndTime: string;
  plannedHours: number;
  actualStartTime?: string;
  actualEndTime?: string;
  actualHours?: number;
  
  reason: string;
  projectCode?: string;
  
  // Approval
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'COMPLETED';
  approvedBy?: string;
  approvedAt?: Date;
  
  createdAt: Date;
  updatedAt: Date;
}
