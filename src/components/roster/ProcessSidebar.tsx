import { Plus } from 'lucide-react';
import { useRoster } from '@/context/RosterContext';

export default function ProcessSidebar() {
  const {
    processes,
    selectedProcessId,
    setSelectedProcessId,
    setCurrentPage,
    setAddProcessModalOpen,
  } = useRoster();

  const handleClick = (id: string) => {
    setSelectedProcessId(selectedProcessId === id ? null : id);
    setCurrentPage(1);
  };

  return (
    <aside
      className="flex flex-col w-[220px] min-w-[220px] border-r overflow-hidden"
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
          Processes
        </span>
        <button
          onClick={() => setAddProcessModalOpen(true)}
          className="flex items-center gap-[3px] text-[10px] px-[6px] py-[3px] rounded-sm border"
          style={{
            borderColor: 'rgba(255,255,255,0.08)',
            color: 'rgba(232,238,245,0.55)',
            backgroundColor: 'transparent',
          }}
        >
          <Plus className="w-[10px] h-[10px]" />
          Add
        </button>
      </div>

      {/* All option */}
      <div className="overflow-y-auto flex-1">
        <button
          onClick={() => {
            setSelectedProcessId(null);
            setCurrentPage(1);
          }}
          className="w-full text-left px-[12px] py-[7px] text-[11px] border-l-2 flex items-center justify-between"
          style={{
            backgroundColor: !selectedProcessId ? 'rgba(255,45,146,0.06)' : 'transparent',
            borderLeftColor: !selectedProcessId ? '#FF2D92' : 'transparent',
            color: !selectedProcessId ? '#e8eef5' : 'rgba(232,238,245,0.55)',
          }}
        >
          <span>All Processes</span>
          <span className="text-[9px]" style={{ color: 'rgba(232,238,245,0.35)' }}>
            {processes.length}
          </span>
        </button>

        {/* Process list */}
        {processes.map((p) => {
          const isActive = selectedProcessId === p.id;
          return (
            <button
              key={p.id}
              onClick={() => handleClick(p.id)}
              className="w-full text-left px-[12px] py-[6px] text-[10px] border-l-2 flex items-center justify-between"
              style={{
                backgroundColor: isActive ? 'rgba(255,45,146,0.06)' : 'transparent',
                borderLeftColor: isActive ? '#FF2D92' : 'transparent',
                color: isActive ? '#e8eef5' : 'rgba(232,238,245,0.55)',
              }}
            >
              <span className="truncate pr-[4px]">{p.name}</span>
              <span
                className="text-[9px] flex-shrink-0 px-[4px] py-[1px] rounded-sm"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.04)',
                  color: 'rgba(232,238,245,0.35)',
                }}
              >
                {p.memberCount}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
