import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useRoster } from '@/context/RosterContext';
import { ShiftType } from '@/types/roster';

const shiftOptions: { value: ShiftType; label: string; color: string }[] = [
  { value: 'morning', label: 'Morning (06:00–14:00)', color: '#3ddc84' },
  { value: 'evening', label: 'Evening (14:00–22:00)', color: '#5b9cf6' },
  { value: 'night', label: 'Night (22:00–06:00)', color: '#b57bee' },
  { value: 'off', label: 'Off', color: '#6b7a8d' },
];

export default function ShiftAssignmentDrawer() {
  const {
    drawerOpen,
    drawerMemberId,
    drawerDate,
    closeDrawer,
    members,
    processes,
    assignShift,
    clearShift,
  } = useRoster();

  const [shiftType, setShiftType] = useState<ShiftType>(null);
  const [processId, setProcessId] = useState<string>('');

  const member = members.find((m) => m.id === drawerMemberId);
  const currentShift = member && drawerDate ? member.shifts[drawerDate] : null;

  useEffect(() => {
    if (currentShift) {
      setShiftType(currentShift.type);
      setProcessId(currentShift.processId || member?.defaultProcessId || '');
    } else {
      setShiftType(null);
      setProcessId(member?.defaultProcessId || '');
    }
  }, [currentShift, member, drawerOpen]);

  if (!drawerOpen || !member || !drawerDate) return null;

  const dayLabel = new Date(drawerDate + 'T00:00:00').toLocaleDateString('en', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const handleSave = () => {
    if (shiftType) {
      assignShift(member.id, drawerDate, shiftType, processId || null);
    }
    closeDrawer();
  };

  const handleClear = () => {
    clearShift(member.id, drawerDate);
    closeDrawer();
  };

  return (
    <div
      className="flex flex-col w-[280px] min-w-[280px] border-l overflow-y-auto"
      style={{
        backgroundColor: '#111820',
        borderColor: 'rgba(255,255,255,0.08)',
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-[12px] py-[10px] border-b"
        style={{ borderColor: 'rgba(255,255,255,0.08)' }}
      >
        <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'rgba(232,238,245,0.55)' }}>
          Assign Shift
        </span>
        <button
          onClick={closeDrawer}
          className="w-[20px] h-[20px] flex items-center justify-center rounded-sm"
          style={{ color: 'rgba(232,238,245,0.4)' }}
        >
          <X className="w-[14px] h-[14px]" />
        </button>
      </div>

      {/* Form */}
      <div className="flex flex-col gap-[12px] p-[12px]">
        {/* Member name */}
        <div className="flex flex-col gap-[3px]">
          <label className="text-[9px] uppercase tracking-wider" style={{ color: 'rgba(232,238,245,0.4)' }}>
            Member
          </label>
          <div
            className="text-[11px] px-[8px] py-[6px] rounded-sm"
            style={{ backgroundColor: '#0c1015', color: '#e8eef5' }}
          >
            {member.name}
            <span className="block text-[9px]" style={{ color: 'rgba(232,238,245,0.35)' }}>
              {member.employeeId}
            </span>
          </div>
        </div>

        {/* Day */}
        <div className="flex flex-col gap-[3px]">
          <label className="text-[9px] uppercase tracking-wider" style={{ color: 'rgba(232,238,245,0.4)' }}>
            Day
          </label>
          <div
            className="text-[11px] px-[8px] py-[6px] rounded-sm"
            style={{ backgroundColor: '#0c1015', color: '#e8eef5' }}
          >
            {dayLabel}
          </div>
        </div>

        {/* Shift type */}
        <div className="flex flex-col gap-[3px]">
          <label className="text-[9px] uppercase tracking-wider" style={{ color: 'rgba(232,238,245,0.4)' }}>
            Shift Type
          </label>
          <div className="flex flex-col gap-[3px]">
            {shiftOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setShiftType(opt.value)}
                className="flex items-center gap-[8px] px-[8px] py-[6px] text-[10px] rounded-sm border text-left"
                style={{
                  backgroundColor: shiftType === opt.value ? 'rgba(255,45,146,0.08)' : '#0c1015',
                  borderColor: shiftType === opt.value ? '#FF2D92' : 'rgba(255,255,255,0.08)',
                  color: opt.color,
                }}
              >
                <span
                  className="w-[8px] h-[8px] rounded-full flex-shrink-0"
                  style={{ backgroundColor: opt.color }}
                />
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Process */}
        {shiftType && shiftType !== 'off' && (
          <div className="flex flex-col gap-[3px]">
            <label className="text-[9px] uppercase tracking-wider" style={{ color: 'rgba(232,238,245,0.4)' }}>
              Process
            </label>
            <select
              value={processId}
              onChange={(e) => setProcessId(e.target.value)}
              className="text-[10px] px-[8px] py-[6px] rounded-sm border outline-none"
              style={{
                backgroundColor: '#0c1015',
                borderColor: 'rgba(255,255,255,0.08)',
                color: '#e8eef5',
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              <option value="">Select process...</option>
              {processes.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col gap-[6px] pt-[6px]">
          <button
            onClick={handleSave}
            disabled={!shiftType}
            className="text-[11px] font-medium py-[7px] rounded-md disabled:opacity-40"
            style={{
              backgroundColor: '#FF2D92',
              color: '#fff',
            }}
          >
            Save Assignment
          </button>
          <button
            onClick={handleClear}
            className="text-[11px] py-[7px] rounded-md border"
            style={{
              borderColor: 'rgba(255,255,255,0.08)',
              color: 'rgba(232,238,245,0.5)',
              backgroundColor: 'transparent',
            }}
          >
            Clear Shift
          </button>
        </div>
      </div>
    </div>
  );
}
