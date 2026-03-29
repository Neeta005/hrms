import React from 'react';

export enum EmployeeStatus {
  ACTIVE = 'Active',
  ON_LEAVE = 'On Leave',
  TERMINATED = 'Terminated',
  PROBATION = 'Probation'
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  status: EmployeeStatus;
  avatar: string;
  email: string;
  joinDate: string;
  performanceScore: number;
}

export interface Candidate {
  id: string;
  name: string;
  role: string;
  stage: 'Applied' | 'Screening' | 'Interview' | 'Offer' | 'Hired';
  rating: number;
  avatar: string;
}

export interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
}