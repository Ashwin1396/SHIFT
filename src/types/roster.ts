export type ShiftType = 'morning' | 'evening' | 'night' | 'off' | null;

export interface ShiftSlot {
  type: ShiftType;
  time: string;
  processId: string | null;
}

export interface Member {
  id: string;
  name: string;
  employeeId: string;
  role: string;
  defaultProcessId: string;
  shifts: Record<string, ShiftSlot>; // key = "YYYY-MM-DD"
}

export interface Process {
  id: string;
  name: string;
  color: string;
  memberCount: number;
}

export interface Stats {
  totalMembers: number;
  activeShifts: number;
  processesCovered: number;
  unassignedSlots: number;
}

export const SHIFT_TIMES: Record<string, string> = {
  morning: '06:00–14:00',
  evening: '14:00–22:00',
  night: '22:00–06:00',
  off: 'OFF',
};

export const DAYS_OF_WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
