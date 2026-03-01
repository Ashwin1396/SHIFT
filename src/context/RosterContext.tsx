import React, { createContext, useContext, useState, useMemo, useCallback } from 'react';
import { Member, Process, ShiftType, Stats } from '@/types/roster';
import {
  generateProcesses,
  generateMembers,
  getWeekDatesForOffset,
  calculateStats,
} from '@/data/mock-data';

interface RosterContextType {
  members: Member[];
  processes: Process[];
  stats: Stats;
  weekOffset: number;
  weekDates: string[];
  selectedProcessId: string | null;
  searchQuery: string;
  currentPage: number;
  pageSize: number;
  selectedMemberIds: Set<string>;
  drawerOpen: boolean;
  drawerMemberId: string | null;
  drawerDate: string | null;
  addMemberModalOpen: boolean;
  addProcessModalOpen: boolean;

  setWeekOffset: (offset: number) => void;
  setSelectedProcessId: (id: string | null) => void;
  setSearchQuery: (query: string) => void;
  setCurrentPage: (page: number) => void;
  toggleMemberSelection: (id: string) => void;
  selectAllVisible: (ids: string[]) => void;
  clearSelection: () => void;
  openDrawer: (memberId: string, date: string) => void;
  closeDrawer: () => void;
  assignShift: (memberId: string, date: string, type: ShiftType, processId: string | null) => void;
  clearShift: (memberId: string, date: string) => void;
  bulkAssign: (memberIds: string[], dates: string[], type: ShiftType, processId: string | null) => void;
  addMember: (name: string, employeeId: string, processId: string, role: string) => void;
  addProcess: (name: string, color: string) => void;
  setAddMemberModalOpen: (open: boolean) => void;
  setAddProcessModalOpen: (open: boolean) => void;
  filteredMembers: Member[];
  paginatedMembers: Member[];
  totalFilteredCount: number;
}

const RosterContext = createContext<RosterContextType | null>(null);

export function useRoster() {
  const ctx = useContext(RosterContext);
  if (!ctx) throw new Error('useRoster must be used within RosterProvider');
  return ctx;
}

export function RosterProvider({ children }: { children: React.ReactNode }) {
  const [processes, setProcesses] = useState<Process[]>(() => generateProcesses());
  const [members, setMembers] = useState<Member[]>(() => generateMembers(processes, 500));
  const [weekOffset, setWeekOffset] = useState(0);
  const [selectedProcessId, setSelectedProcessId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(50);
  const [selectedMemberIds, setSelectedMemberIds] = useState<Set<string>>(new Set());
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMemberId, setDrawerMemberId] = useState<string | null>(null);
  const [drawerDate, setDrawerDate] = useState<string | null>(null);
  const [addMemberModalOpen, setAddMemberModalOpen] = useState(false);
  const [addProcessModalOpen, setAddProcessModalOpen] = useState(false);

  const weekDates = useMemo(() => getWeekDatesForOffset(weekOffset), [weekOffset]);

  const filteredMembers = useMemo(() => {
    let result = members;
    if (selectedProcessId) {
      result = result.filter((m) => m.defaultProcessId === selectedProcessId);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.employeeId.toLowerCase().includes(q)
      );
    }
    return result;
  }, [members, selectedProcessId, searchQuery]);

  const totalFilteredCount = filteredMembers.length;

  const paginatedMembers = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredMembers.slice(start, start + pageSize);
  }, [filteredMembers, currentPage, pageSize]);

  const stats = useMemo(
    () => calculateStats(members, processes, weekDates),
    [members, processes, weekDates]
  );

  const toggleMemberSelection = useCallback((id: string) => {
    setSelectedMemberIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const selectAllVisible = useCallback((ids: string[]) => {
    setSelectedMemberIds((prev) => {
      const allSelected = ids.every((id) => prev.has(id));
      if (allSelected) return new Set();
      return new Set(ids);
    });
  }, []);

  const clearSelection = useCallback(() => setSelectedMemberIds(new Set()), []);

  const openDrawer = useCallback((memberId: string, date: string) => {
    setDrawerMemberId(memberId);
    setDrawerDate(date);
    setDrawerOpen(true);
  }, []);

  const closeDrawer = useCallback(() => {
    setDrawerOpen(false);
    setDrawerMemberId(null);
    setDrawerDate(null);
  }, []);

  const assignShift = useCallback(
    (memberId: string, date: string, type: ShiftType, processId: string | null) => {
      setMembers((prev) =>
        prev.map((m) => {
          if (m.id !== memberId) return m;
          const time =
            type === 'off'
              ? 'OFF'
              : type === 'morning'
              ? '06:00–14:00'
              : type === 'evening'
              ? '14:00–22:00'
              : type === 'night'
              ? '22:00–06:00'
              : '';
          return {
            ...m,
            shifts: {
              ...m.shifts,
              [date]: { type, time, processId: type === 'off' ? null : processId },
            },
          };
        })
      );
    },
    []
  );

  const clearShift = useCallback((memberId: string, date: string) => {
    setMembers((prev) =>
      prev.map((m) => {
        if (m.id !== memberId) return m;
        return {
          ...m,
          shifts: {
            ...m.shifts,
            [date]: { type: null, time: '', processId: null },
          },
        };
      })
    );
  }, []);

  const bulkAssign = useCallback(
    (memberIds: string[], dates: string[], type: ShiftType, processId: string | null) => {
      setMembers((prev) =>
        prev.map((m) => {
          if (!memberIds.includes(m.id)) return m;
          const newShifts = { ...m.shifts };
          dates.forEach((date) => {
            const time =
              type === 'off'
                ? 'OFF'
                : type === 'morning'
                ? '06:00–14:00'
                : type === 'evening'
                ? '14:00–22:00'
                : type === 'night'
                ? '22:00–06:00'
                : '';
            newShifts[date] = { type, time, processId: type === 'off' ? null : processId };
          });
          return { ...m, shifts: newShifts };
        })
      );
      setSelectedMemberIds(new Set());
    },
    []
  );

  const addMember = useCallback(
    (name: string, employeeId: string, processId: string, role: string) => {
      const newMember: Member = {
        id: `mem-${String(members.length + 1).padStart(4, '0')}`,
        name,
        employeeId,
        role,
        defaultProcessId: processId,
        shifts: {},
      };
      setMembers((prev) => [newMember, ...prev]);
      setProcesses((prev) =>
        prev.map((p) =>
          p.id === processId ? { ...p, memberCount: p.memberCount + 1 } : p
        )
      );
    },
    [members.length]
  );

  const addProcess = useCallback((name: string, color: string) => {
    const newProcess: Process = {
      id: `proc-${Date.now()}`,
      name,
      color,
      memberCount: 0,
    };
    setProcesses((prev) => [...prev, newProcess]);
  }, []);

  const value: RosterContextType = {
    members,
    processes,
    stats,
    weekOffset,
    weekDates,
    selectedProcessId,
    searchQuery,
    currentPage,
    pageSize,
    selectedMemberIds,
    drawerOpen,
    drawerMemberId,
    drawerDate,
    addMemberModalOpen,
    addProcessModalOpen,

    setWeekOffset,
    setSelectedProcessId,
    setSearchQuery,
    setCurrentPage,
    toggleMemberSelection,
    selectAllVisible,
    clearSelection,
    openDrawer,
    closeDrawer,
    assignShift,
    clearShift,
    bulkAssign,
    addMember,
    addProcess,
    setAddMemberModalOpen,
    setAddProcessModalOpen,
    filteredMembers,
    paginatedMembers,
    totalFilteredCount,
  };

  return <RosterContext.Provider value={value}>{children}</RosterContext.Provider>;
}
