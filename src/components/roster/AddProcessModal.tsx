import { useState } from 'react';
import { X } from 'lucide-react';
import { useRoster } from '@/context/RosterContext';

const COLOR_OPTIONS = [
  '#3ddc84', '#5b9cf6', '#b57bee', '#f5a623', '#e74c3c',
  '#1abc9c', '#9b59b6', '#2ecc71', '#e67e22', '#3498db',
  '#FF2D92', '#00bcd4', '#ff5722', '#8bc34a', '#ffc107',
];

export default function AddProcessModal() {
  const { addProcessModalOpen, setAddProcessModalOpen, addProcess } = useRoster();
  const [name, setName] = useState('');
  const [color, setColor] = useState('#3ddc84');

  if (!addProcessModalOpen) return null;

  const handleSave = () => {
    if (name.trim()) {
      addProcess(name.trim(), color);
      setName('');
      setColor('#3ddc84');
      setAddProcessModalOpen(false);
    }
  };

  const handleClose = () => {
    setAddProcessModalOpen(false);
    setName('');
    setColor('#3ddc84');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
      onClick={handleClose}
    >
      <div
        className="w-[340px] rounded-lg border"
        style={{
          backgroundColor: '#111820',
          borderColor: 'rgba(255,255,255,0.08)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-[16px] py-[12px] border-b"
          style={{ borderColor: 'rgba(255,255,255,0.08)' }}
        >
          <div>
            <h3 className="text-[13px] font-semibold" style={{ color: '#e8eef5' }}>
              Add New Process
            </h3>
            <p className="text-[10px] mt-[2px]" style={{ color: 'rgba(232,238,245,0.4)' }}>
              Create a new process with a name and color tag
            </p>
          </div>
          <button onClick={handleClose} style={{ color: 'rgba(232,238,245,0.4)' }}>
            <X className="w-[16px] h-[16px]" />
          </button>
        </div>

        {/* Form */}
        <div className="flex flex-col gap-[12px] p-[16px]">
          <div className="flex flex-col gap-[3px]">
            <label className="text-[9px] uppercase tracking-wider" style={{ color: 'rgba(232,238,245,0.4)' }}>
              Process Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Data Migration"
              className="text-[11px] px-[8px] py-[7px] rounded-md border outline-none focus:ring-1 focus:ring-[#FF2D92]"
              style={{
                backgroundColor: '#0c1015',
                borderColor: 'rgba(255,255,255,0.08)',
                color: '#e8eef5',
                fontFamily: "'JetBrains Mono', monospace",
              }}
            />
          </div>

          <div className="flex flex-col gap-[3px]">
            <label className="text-[9px] uppercase tracking-wider" style={{ color: 'rgba(232,238,245,0.4)' }}>
              Color Tag
            </label>
            <div className="flex flex-wrap gap-[6px]">
              {COLOR_OPTIONS.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className="w-[22px] h-[22px] rounded-sm border-2"
                  style={{
                    backgroundColor: c,
                    borderColor: color === c ? '#fff' : 'transparent',
                    opacity: color === c ? 1 : 0.6,
                  }}
                />
              ))}
            </div>
          </div>

          <button
            onClick={handleSave}
            disabled={!name.trim()}
            className="text-[11px] font-medium py-[8px] rounded-md mt-[4px] disabled:opacity-40"
            style={{ backgroundColor: '#FF2D92', color: '#fff' }}
          >
            Create Process
          </button>
        </div>
      </div>
    </div>
  );
}
