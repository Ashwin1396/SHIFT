import { Member, Process, ShiftSlot, ShiftType, Stats } from '@/types/roster';

const PROCESS_NAMES = [
  'Customer Support', 'Order Processing', 'Quality Assurance', 'Inventory Mgmt',
  'Shipping & Logistics', 'Returns Processing', 'Data Entry', 'IT Help Desk',
  'Account Management', 'Billing Operations', 'HR Services', 'Compliance Review',
  'Training & Dev', 'Procurement', 'Vendor Management', 'Facilities Mgmt',
  'Security Operations', 'Network Monitoring', 'Content Moderation', 'Fraud Detection',
  'Claims Processing', 'Payroll Services', 'Benefits Admin', 'Risk Assessment',
  'Legal Review', 'Audit Operations', 'Tax Compliance', 'Treasury Ops',
  'Credit Analysis', 'Loan Processing', 'Insurance Underwriting', 'Policy Admin',
  'Market Research', 'Product Testing', 'UX Research', 'Tech Support L1',
  'Tech Support L2', 'Tech Support L3', 'Database Admin', 'Systems Admin',
  'Cloud Operations', 'DevOps Pipeline', 'Release Mgmt', 'Change Mgmt',
  'Incident Response', 'Disaster Recovery', 'Backup Operations', 'Email Support',
  'Chat Support', 'Social Media Ops', 'Analytics & Reporting', 'Document Processing',
];

const PROCESS_COLORS = [
  '#3ddc84', '#5b9cf6', '#b57bee', '#f5a623', '#e74c3c',
  '#1abc9c', '#9b59b6', '#2ecc71', '#e67e22', '#3498db',
];

const FIRST_NAMES = [
  'Aarav', 'Priya', 'Vikram', 'Sneha', 'Rohan', 'Ananya', 'Arjun', 'Meera',
  'Karan', 'Divya', 'Siddharth', 'Pooja', 'Aditya', 'Riya', 'Nikhil', 'Neha',
  'Rajesh', 'Kavya', 'Amit', 'Swati', 'Deepak', 'Lakshmi', 'Manish', 'Shreya',
  'Suresh', 'Nisha', 'Rahul', 'Anjali', 'Vivek', 'Pallavi', 'Gaurav', 'Simran',
  'Ashwin', 'Tanvi', 'Sanjay', 'Bhavna', 'Pranav', 'Isha', 'Kartik', 'Rashmi',
  'James', 'Sarah', 'Michael', 'Emily', 'David', 'Lisa', 'Robert', 'Jennifer',
  'William', 'Jessica', 'Daniel', 'Amanda', 'Matthew', 'Stephanie', 'Andrew', 'Nicole',
];

const LAST_NAMES = [
  'Sharma', 'Patel', 'Kumar', 'Singh', 'Gupta', 'Reddy', 'Nair', 'Iyer',
  'Joshi', 'Verma', 'Malhotra', 'Chopra', 'Mehta', 'Kapoor', 'Thakur', 'Das',
  'Rao', 'Pillai', 'Menon', 'Bose', 'Sen', 'Mukherjee', 'Banerjee', 'Chatterjee',
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Davis', 'Miller', 'Wilson',
];

const ROLES = ['Analyst', 'Associate', 'Senior Associate', 'Team Lead', 'Manager', 'Specialist', 'Coordinator', 'Executive'];

const SHIFT_TYPES: ShiftType[] = ['morning', 'evening', 'night', 'off'];

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getWeekDates(weekOffset: number): string[] {
  const now = new Date();
  const dayOfWeek = now.getDay();
  const monday = new Date(now);
  monday.setDate(now.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1) + weekOffset * 7);

  const dates: string[] = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    dates.push(d.toISOString().split('T')[0]);
  }
  return dates;
}

export function generateProcesses(): Process[] {
  return PROCESS_NAMES.map((name, idx) => ({
    id: `proc-${idx + 1}`,
    name,
    color: PROCESS_COLORS[idx % PROCESS_COLORS.length],
    memberCount: Math.floor(Math.random() * 20) + 5,
  }));
}

export function generateMembers(processes: Process[], count: number = 500): Member[] {
  const members: Member[] = [];

  for (let i = 0; i < count; i++) {
    const firstName = randomFrom(FIRST_NAMES);
    const lastName = randomFrom(LAST_NAMES);
    const process = randomFrom(processes);

    const shifts: Record<string, ShiftSlot> = {};

    // Generate shifts for 4 weeks (current - 1 to current + 2)
    for (let w = -1; w <= 2; w++) {
      const dates = getWeekDates(w);
      dates.forEach((date) => {
        const hasShift = Math.random() > 0.15;
        if (hasShift) {
          const type = randomFrom(SHIFT_TYPES);
          shifts[date] = {
            type,
            time: type === 'off' ? 'OFF' : type === 'morning' ? '06:00–14:00' : type === 'evening' ? '14:00–22:00' : '22:00–06:00',
            processId: type === 'off' ? null : process.id,
          };
        } else {
          shifts[date] = { type: null, time: '', processId: null };
        }
      });
    }

    members.push({
      id: `mem-${String(i + 1).padStart(4, '0')}`,
      name: `${firstName} ${lastName}`,
      employeeId: `EMP-${String(i + 1).padStart(5, '0')}`,
      role: randomFrom(ROLES),
      defaultProcessId: process.id,
      shifts,
    });
  }

  return members;
}

export function getWeekDatesForOffset(weekOffset: number): string[] {
  return getWeekDates(weekOffset);
}

export function calculateStats(members: Member[], processes: Process[], weekDates: string[]): Stats {
  let activeShifts = 0;
  let unassignedSlots = 0;
  const coveredProcessIds = new Set<string>();

  members.forEach((member) => {
    weekDates.forEach((date) => {
      const shift = member.shifts[date];
      if (shift && shift.type && shift.type !== 'off') {
        activeShifts++;
        if (shift.processId) coveredProcessIds.add(shift.processId);
      } else if (!shift || !shift.type) {
        unassignedSlots++;
      }
    });
  });

  return {
    totalMembers: members.length,
    activeShifts,
    processesCovered: coveredProcessIds.size,
    unassignedSlots,
  };
}
