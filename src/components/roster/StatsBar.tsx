import { Users, Activity, Layers, AlertCircle } from 'lucide-react';
import { useRoster } from '@/context/RosterContext';

const iconMap = [Users, Activity, Layers, AlertCircle];

export default function StatsBar() {
  const { stats } = useRoster();

  const cards = [
    { label: 'Total Members', value: stats.totalMembers.toLocaleString() },
    { label: 'Active Shifts', value: stats.activeShifts.toLocaleString() },
    { label: 'Processes Covered', value: stats.processesCovered.toLocaleString() },
    { label: 'Unassigned Slots', value: stats.unassignedSlots.toLocaleString() },
  ];

  return (
    <div
      className="grid grid-cols-4 gap-[8px] px-[16px] py-[10px]"
      style={{ backgroundColor: '#0c1015' }}
    >
      {cards.map((card, idx) => {
        const Icon = iconMap[idx];
        return (
          <div
            key={card.label}
            className="flex items-center gap-[10px] px-[12px] py-[10px] rounded-md border"
            style={{
              backgroundColor: '#111820',
              borderColor: 'rgba(255,255,255,0.08)',
            }}
          >
            <div
              className="flex items-center justify-center w-[32px] h-[32px] rounded-sm flex-shrink-0"
              style={{ backgroundColor: 'rgba(255,45,146,0.1)' }}
            >
              <Icon className="w-[16px] h-[16px]" style={{ color: '#FF2D92' }} />
            </div>
            <div className="flex flex-col">
              <span
                className="text-[10px] uppercase tracking-wider"
                style={{ color: 'rgba(232,238,245,0.45)' }}
              >
                {card.label}
              </span>
              <span
                className="text-[20px] font-bold leading-tight"
                style={{ color: '#FF2D92' }}
              >
                {card.value}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
