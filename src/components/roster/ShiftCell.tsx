import { ShiftSlot } from '@/types/roster';

interface ShiftCellProps {
  shift: ShiftSlot | undefined;
  onClick: () => void;
}

const shiftStyles: Record<string, { bg: string; text: string }> = {
  morning: { bg: '#1a3a2a', text: '#3ddc84' },
  evening: { bg: '#1a2a3a', text: '#5b9cf6' },
  night: { bg: '#2a1a3a', text: '#b57bee' },
  off: { bg: '#1e2530', text: '#6b7a8d' },
};

export default function ShiftCell({ shift, onClick }: ShiftCellProps) {
  const hasShift = shift && shift.type;

  if (!hasShift) {
    return (
      <td
        onClick={onClick}
        className="cursor-pointer text-center"
        style={{
          borderColor: 'rgba(255,255,255,0.08)',
          borderWidth: '1px',
          padding: '4px 3px',
          minWidth: '110px',
          height: '40px',
        }}
      >
        <span
          className="text-[10px] inline-block w-full py-[4px] rounded-sm border border-dashed"
          style={{
            borderColor: 'rgba(255,255,255,0.1)',
            color: 'rgba(232,238,245,0.2)',
          }}
        >
          — — —
        </span>
      </td>
    );
  }

  const style = shiftStyles[shift.type!] || shiftStyles.off;

  return (
    <td
      onClick={onClick}
      className="cursor-pointer text-center"
      style={{
        borderColor: 'rgba(255,255,255,0.08)',
        borderWidth: '1px',
        padding: '4px 3px',
        minWidth: '110px',
        height: '40px',
      }}
    >
      <span
        className="text-[10px] font-medium inline-block w-full py-[4px] rounded-sm"
        style={{
          backgroundColor: style.bg,
          color: style.text,
        }}
      >
        {shift.time}
      </span>
    </td>
  );
}
