import { useState } from 'react';
import { X } from 'lucide-react';
import { useRoster } from '@/context/RosterContext';
import { ShiftType } from '@/types/roster';

export default function BulkActionBar() {
  const { selectedMemberIds, clearSelection, bulkAssign, weekDates, processes } = useRoster();
  const [shiftType, setShiftType] = useState<ShiftType>('morning');
  const [processId, setProcessId] = useState<string>('');

  if (selectedMemberIds.size === 0) return null;

  const handleBulkAssign = () => {
    if (shiftType) {
      bulkAssign(
        Array.from(selectedMemberIds),
        weekDates,
        shiftType,
        processId || null
      );
    }
  };

  return (
    <div
      className="flex items-center justify-between px-[16px] py-[8px] border-t"
      style={{
        backgroundColor: '#16202b',
        borderColor: 'rgba(255,45,146,0.3)',
      }}
    >
      <div className="flex items-center gap-[12px]">
        <span className="text-[11px] font-medium" style={{ color: '#FF2D92' }}>
          {selectedMemberIds.size} selected
        </span>

        <select
          value={shiftType || ''}
          onChange={(e) => setShiftType(e.target.value as ShiftType)}
          className="text-[10px] px-[6px] py-[4px] rounded-sm border outline-none"
          style={{
            backgroundColor: '#0c1015',
            borderColor: 'rgba(255,255,255,0.08)',
            color: '#e8eef5',
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          <option value="morning">Morning</option>
          <option value="evening">Evening</option>
          <option value="night">Night</option>
          <option value="off">Off</option>
        </select>

        {shiftType !== 'off' && (
          <select
            value={processId}
            onChange={(e) => setProcessId(e.target.value)}
            className="text-[10px] px-[6px] py-[4px] rounded-sm border outline-none"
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
        )}

        <button
          onClick={handleBulkAssign}
          className="text-[10px] font-medium px-[10px] py-[4px] rounded-sm"
          style={{ backgroundColor: '#FF2D92', color: '#fff' }}
        >
          Apply to Week
        </button>
      </div>

      <button
        onClick={clearSelection}
        className="flex items-center gap-[3px] text-[10px] px-[6px] py-[3px] rounded-sm"
        style={{ color: 'rgba(232,238,245,0.5)' }}
      >
        <X className="w-[10px] h-[10px]" />
        Cancel
      </button>
    </div>
  );
}
