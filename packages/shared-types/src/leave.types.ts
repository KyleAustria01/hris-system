// ============================================
// HRIS Shared Types - Leave Management Module
// ============================================

export interface LeaveRequest {
  id: string;
  employeeId: string;
  leaveTypeId: string;
  
  // Leave Period
  startDate: Date;
  endDate: Date;
  isHalfDay: boolean;
  halfDayPeriod?: 'FIRST_HALF' | 'SECOND_HALF';
  totalDays: number;
  
  // Request Details
  reason: string;
  attachments?: Attachment[];
  emergencyContact?: string;
  handoverTo?: string; // Employee ID
  
  // Approval Workflow
  status: LeaveStatus;
  approvalChain: ApprovalStep[];
  currentApproverId?: string;
  
  // System Fields
  appliedOn: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface LeaveType {
  id: string;
  name: string;
  code: string;
  description?: string;
  
  // Entitlement
  defaultDaysPerYear: number;
  maxAccumulation: number;
  carryForwardLimit: number;
  
  // Rules
  isPaid: boolean;
  requiresApproval: boolean;
  requiresDocumentation: boolean;
  minDaysPerApplication: number;
  maxDaysPerApplication: number;
  advanceNoticeDays: number;
  
  // Applicable To
  applicableGender?: 'MALE' | 'FEMALE' | 'ALL';
  applicableEmploymentTypes: string[];
  
  // System
  isActive: boolean;
  color?: string; // For UI display
}

export interface LeaveBalance {
  id: string;
  employeeId: string;
  leaveTypeId: string;
  year: number;
  
  // Balances
  entitledDays: number;
  usedDays: number;
  pendingDays: number;
  carriedForward: number;
  adjustments: number;
  availableDays: number;
  
  updatedAt: Date;
}

export enum LeaveStatus {
  DRAFT = 'DRAFT',
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  CANCELLED = 'CANCELLED',
  RECALLED = 'RECALLED'
}

export interface ApprovalStep {
  level: number;
  approverId: string;
  approverName: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'SKIPPED';
  comments?: string;
  actionDate?: Date;
}

export interface Attachment {
  id: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  url: string;
  uploadedAt: Date;
}

export interface LeavePolicy {
  id: string;
  name: string;
  description?: string;
  
  // Accrual Rules
  accrualType: 'YEARLY' | 'MONTHLY' | 'PRORATED';
  accrualDay?: number; // Day of month for monthly accrual
  
  // Carry Forward
  allowCarryForward: boolean;
  carryForwardDeadline?: Date;
  
  // Encashment
  allowEncashment: boolean;
  encashmentLimit?: number;
  
  // Restrictions
  minTenureForLeave: number; // In days
  blackoutDates?: Date[];
  
  isActive: boolean;
}
