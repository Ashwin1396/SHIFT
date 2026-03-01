import { Search, Download, Terminal } from 'lucide-react';
import { useRoster } from '@/context/RosterContext';

export default function TopNav() {
  const { searchQuery, setSearchQuery, setCurrentPage, members, weekDates } = useRoster();

  const handleExportCSV = () => {
    const headers = ['Employee ID', 'Name', 'Role', ...weekDates];
    const rows = members.map((m) => [
      m.employeeId,
      m.name,
      m.role,
      ...weekDates.map((d) => {
        const s = m.shifts[d];
        return s?.time || '—';
      }),
    ]);

    const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'roster-export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <header
      className="sticky top-0 z-50 flex items-center justify-between px-[16px] py-[8px] border-b"
      style={{ backgroundColor: '#111820', borderColor: 'rgba(255,255,255,0.08)' }}
    >
      {/* Left: Logo */}
      <div className="flex items-center gap-[10px]">
        <div
          className="flex items-center justify-center w-[28px] h-[28px] rounded-sm"
          style={{ backgroundColor: '#FF2D92' }}
        >
          <Terminal className="w-[16px] h-[16px] text-white" />
        </div>
        <span className="text-[14px] font-bold tracking-tight" style={{ color: '#e8eef5' }}>
          SHIFT_ROSTER
        </span>
        <span className="text-[10px] font-normal" style={{ color: 'rgba(232,238,245,0.4)' }}>
          v1.0
        </span>
      </div>

      {/* Center: Search */}
      <div className="relative flex-1 max-w-[400px] mx-[24px]">
        <Search
          className="absolute left-[8px] top-1/2 -translate-y-1/2 w-[14px] h-[14px]"
          style={{ color: 'rgba(232,238,245,0.4)' }}
        />
        <input
          type="text"
          placeholder="Search members by name or ID..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setCurrentPage(1);
          }}
          className="w-full pl-[30px] pr-[12px] py-[6px] text-[12px] rounded-md border outline-none focus:ring-1"
          style={{
            backgroundColor: '#0c1015',
            borderColor: 'rgba(255,255,255,0.08)',
            color: '#e8eef5',
            fontFamily: "'JetBrains Mono', monospace",
          }}
        />
      </div>

      {/* Right: Export + Avatar */}
      <div className="flex items-center gap-[10px]">
        <button
          onClick={handleExportCSV}
          className="flex items-center gap-[6px] px-[10px] py-[5px] text-[11px] rounded-md border"
          style={{
            backgroundColor: 'transparent',
            borderColor: 'rgba(255,255,255,0.08)',
            color: 'rgba(232,238,245,0.7)',
          }}
        >
          <Download className="w-[12px] h-[12px]" />
          Export CSV
        </button>
        <div className="flex items-center gap-[8px]">
          <div
            className="w-[28px] h-[28px] rounded-sm flex items-center justify-center text-[11px] font-bold"
            style={{ backgroundColor: '#16202b', color: '#FF2D92' }}
          >
            OM
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-medium" style={{ color: '#e8eef5' }}>
              Ops Manager
            </span>
            <span className="text-[9px]" style={{ color: 'rgba(232,238,245,0.4)' }}>
              Admin
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
