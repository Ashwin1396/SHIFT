import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { useRoster } from '@/context/RosterContext';
import ShiftCell from '@/components/roster/ShiftCell';
import { DAYS_OF_WEEK } from '@/types/roster';

export default function RosterGrid() {
  const {
    paginatedMembers,
    weekDates,
    weekOffset,
    setWeekOffset,
    selectedMemberIds,
    toggleMemberSelection,
    selectAllVisible,
    openDrawer,
    setAddMemberModalOpen,
  } = useRoster();

  const formatDateHeader = (dateStr: string, dayIdx: number) => {
    const d = new Date(dateStr + 'T00:00:00');
    const month = d.toLocaleString('en', { month: 'short' });
    const day = d.getDate();
    return `${DAYS_OF_WEEK[dayIdx]} ${month} ${day}`;
  };

  const weekLabel = () => {
    if (weekDates.length < 7) return '';
    const start = new Date(weekDates[0] + 'T00:00:00');
    const end = new Date(weekDates[6] + 'T00:00:00');
    return `${start.toLocaleDateString('en', { month: 'short', day: 'numeric' })} – ${end.toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' })}`;
  };

  const allVisibleIds = paginatedMembers.map((m) => m.id);
  const allSelected = allVisibleIds.length > 0 && allVisibleIds.every((id) => selectedMemberIds.has(id));

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      {/* Week navigation + Add Member */}
      <div
        className="flex items-center justify-between px-[12px] py-[8px] border-b"
        style={{
          backgroundColor: '#111820',
          borderColor: 'rgba(255,255,255,0.08)',
        }}
      >
        <div className="flex items-center gap-[8px]">
          <button
            onClick={() => setWeekOffset(weekOffset - 1)}
            className="flex items-center justify-center w-[24px] h-[24px] rounded-sm border"
            style={{
              borderColor: 'rgba(255,255,255,0.08)',
              color: 'rgba(232,238,245,0.6)',
              backgroundColor: 'transparent',
            }}
          >
            <ChevronLeft className="w-[14px] h-[14px]" />
          </button>
          <span className="text-[11px] font-medium min-w-[180px] text-center" style={{ color: '#e8eef5' }}>
            {weekLabel()}
          </span>
          <button
            onClick={() => setWeekOffset(weekOffset + 1)}
            className="flex items-center justify-center w-[24px] h-[24px] rounded-sm border"
            style={{
              borderColor: 'rgba(255,255,255,0.08)',
              color: 'rgba(232,238,245,0.6)',
              backgroundColor: 'transparent',
            }}
          >
            <ChevronRight className="w-[14px] h-[14px]" />
          </button>
          {weekOffset !== 0 && (
            <button
              onClick={() => setWeekOffset(0)}
              className="text-[10px] px-[6px] py-[2px] rounded-sm"
              style={{ color: '#FF2D92', backgroundColor: 'rgba(255,45,146,0.08)' }}
            >
              Today
            </button>
          )}
        </div>
        <button
          onClick={() => setAddMemberModalOpen(true)}
          className="flex items-center gap-[4px] text-[10px] px-[8px] py-[4px] rounded-sm border"
          style={{
            borderColor: 'rgba(255,255,255,0.08)',
            color: 'rgba(232,238,245,0.55)',
            backgroundColor: 'transparent',
          }}
        >
          <Plus className="w-[10px] h-[10px]" />
          Add Member
        </button>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto" style={{ backgroundColor: '#0c1015' }}>
        <table className="w-full border-collapse" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          <thead>
            <tr>
              {/* Checkbox header */}
              <th
                className="sticky top-0 left-0 z-20 text-center px-[6px] py-[8px]"
                style={{
                  backgroundColor: '#111820',
                  borderColor: 'rgba(255,255,255,0.08)',
                  borderWidth: '1px',
                  width: '36px',
                  minWidth: '36px',
                }}
              >
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={() => selectAllVisible(allVisibleIds)}
                  className="w-[12px] h-[12px] accent-[#FF2D92] cursor-pointer"
                />
              </th>
              {/* Member info header */}
              <th
                className="sticky top-0 left-[36px] z-20 text-left px-[8px] py-[8px] text-[10px] uppercase tracking-wider font-semibold"
                style={{
                  backgroundColor: '#111820',
                  borderColor: 'rgba(255,255,255,0.08)',
                  borderWidth: '1px',
                  color: 'rgba(232,238,245,0.45)',
                  minWidth: '180px',
                  width: '180px',
                }}
              >
                Member
              </th>
              {/* Day columns */}
              {weekDates.map((date, idx) => (
                <th
                  key={date}
                  className="sticky top-0 z-10 text-center px-[4px] py-[8px] text-[10px] uppercase tracking-wider font-semibold"
                  style={{
                    backgroundColor: '#111820',
                    borderColor: 'rgba(255,255,255,0.08)',
                    borderWidth: '1px',
                    color: 'rgba(232,238,245,0.45)',
                    minWidth: '110px',
                  }}
                >
                  {formatDateHeader(date, idx)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedMembers.map((member) => {
              const isChecked = selectedMemberIds.has(member.id);
              return (
                <tr
                  key={member.id}
                  style={{
                    backgroundColor: isChecked ? 'rgba(255,45,146,0.03)' : 'transparent',
                  }}
                >
                  {/* Checkbox */}
                  <td
                    className="text-center px-[6px] py-[4px] sticky left-0 z-10"
                    style={{
                      backgroundColor: isChecked ? 'rgba(255,45,146,0.06)' : '#0c1015',
                      borderColor: 'rgba(255,255,255,0.08)',
                      borderWidth: '1px',
                      width: '36px',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleMemberSelection(member.id)}
                      className="w-[12px] h-[12px] accent-[#FF2D92] cursor-pointer"
                    />
                  </td>
                  {/* Member info */}
                  <td
                    className="px-[8px] py-[4px] sticky left-[36px] z-10"
                    style={{
                      backgroundColor: isChecked ? 'rgba(255,45,146,0.06)' : '#0c1015',
                      borderColor: 'rgba(255,255,255,0.08)',
                      borderWidth: '1px',
                      minWidth: '180px',
                    }}
                  >
                    <div className="flex flex-col">
                      <span className="text-[11px] font-medium truncate" style={{ color: '#e8eef5' }}>
                        {member.name}
                      </span>
                      <span className="text-[9px]" style={{ color: 'rgba(232,238,245,0.35)' }}>
                        {member.employeeId} · {member.role}
                      </span>
                    </div>
                  </td>
                  {/* Shift cells */}
                  {weekDates.map((date) => (
                    <ShiftCell
                      key={date}
                      shift={member.shifts[date]}
                      onClick={() => openDrawer(member.id, date)}
                    />
                  ))}
                </tr>
              );
            })}
            {paginatedMembers.length === 0 && (
              <tr>
                <td
                  colSpan={9}
                  className="text-center py-[40px] text-[12px]"
                  style={{ color: 'rgba(232,238,245,0.3)' }}
                >
                  No members found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
