import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRoster } from '@/context/RosterContext';

export default function PaginationBar() {
  const { currentPage, pageSize, totalFilteredCount, setCurrentPage } = useRoster();

  const totalPages = Math.max(1, Math.ceil(totalFilteredCount / pageSize));
  const start = (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, totalFilteredCount);

  return (
    <div
      className="flex items-center justify-between px-[16px] py-[6px] border-t"
      style={{
        backgroundColor: '#111820',
        borderColor: 'rgba(255,255,255,0.08)',
      }}
    >
      <span className="text-[10px]" style={{ color: 'rgba(232,238,245,0.45)' }}>
        Showing {totalFilteredCount > 0 ? start : 0}–{end} of {totalFilteredCount.toLocaleString()} members
      </span>
      <div className="flex items-center gap-[6px]">
        <button
          onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
          disabled={currentPage <= 1}
          className="flex items-center gap-[3px] text-[10px] px-[8px] py-[4px] rounded-sm border disabled:opacity-30"
          style={{
            borderColor: 'rgba(255,255,255,0.08)',
            color: 'rgba(232,238,245,0.6)',
            backgroundColor: 'transparent',
          }}
        >
          <ChevronLeft className="w-[10px] h-[10px]" />
          Prev
        </button>
        <span className="text-[10px] px-[6px]" style={{ color: 'rgba(232,238,245,0.55)' }}>
          {currentPage} / {totalPages}
        </span>
        <button
          onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage >= totalPages}
          className="flex items-center gap-[3px] text-[10px] px-[8px] py-[4px] rounded-sm border disabled:opacity-30"
          style={{
            borderColor: 'rgba(255,255,255,0.08)',
            color: 'rgba(232,238,245,0.6)',
            backgroundColor: 'transparent',
          }}
        >
          Next
          <ChevronRight className="w-[10px] h-[10px]" />
        </button>
      </div>
    </div>
  );
}
