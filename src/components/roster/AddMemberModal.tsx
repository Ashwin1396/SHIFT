import { useState } from 'react';
import { X } from 'lucide-react';
import { useRoster } from '@/context/RosterContext';

export default function AddMemberModal() {
  const { addMemberModalOpen, setAddMemberModalOpen, addMember, processes } = useRoster();
  const [name, setName] = useState('');
  const [employeeId, setEmployeeId] = useState('');
  const [processId, setProcessId] = useState('');
  const [role, setRole] = useState('');

  if (!addMemberModalOpen) return null;

  const handleSave = () => {
    if (name.trim() && employeeId.trim() && processId && role.trim()) {
      addMember(name.trim(), employeeId.trim(), processId, role.trim());
      setName('');
      setEmployeeId('');
      setProcessId('');
      setRole('');
      setAddMemberModalOpen(false);
    }
  };

  const handleClose = () => {
    setAddMemberModalOpen(false);
    setName('');
    setEmployeeId('');
    setProcessId('');
    setRole('');
  };

  const inputStyle = {
    backgroundColor: '#0c1015',
    borderColor: 'rgba(255,255,255,0.08)',
    color: '#e8eef5',
    fontFamily: "'JetBrains Mono', monospace",
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}
      onClick={handleClose}
    >
      <div
        className="w-[380px] rounded-lg border"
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
              Add New Member
            </h3>
            <p className="text-[10px] mt-[2px]" style={{ color: 'rgba(232,238,245,0.4)' }}>
              Enter member information to get started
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
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="John Doe"
              className="text-[11px] px-[8px] py-[7px] rounded-md border outline-none focus:ring-1 focus:ring-[#FF2D92]"
              style={inputStyle}
            />
          </div>

          <div className="flex flex-col gap-[3px]">
            <label className="text-[9px] uppercase tracking-wider" style={{ color: 'rgba(232,238,245,0.4)' }}>
              Employee ID
            </label>
            <input
              type="text"
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
              placeholder="EMP-00001"
              className="text-[11px] px-[8px] py-[7px] rounded-md border outline-none focus:ring-1 focus:ring-[#FF2D92]"
              style={inputStyle}
            />
          </div>

          <div className="flex flex-col gap-[3px]">
            <label className="text-[9px] uppercase tracking-wider" style={{ color: 'rgba(232,238,245,0.4)' }}>
              Default Process
            </label>
            <select
              value={processId}
              onChange={(e) => setProcessId(e.target.value)}
              className="text-[11px] px-[8px] py-[7px] rounded-md border outline-none focus:ring-1 focus:ring-[#FF2D92]"
              style={inputStyle}
            >
              <option value="">Select a process</option>
              {processes.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-[3px]">
            <label className="text-[9px] uppercase tracking-wider" style={{ color: 'rgba(232,238,245,0.4)' }}>
              Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="text-[11px] px-[8px] py-[7px] rounded-md border outline-none focus:ring-1 focus:ring-[#FF2D92]"
              style={inputStyle}
            >
              <option value="">Select a role</option>
              {['Analyst', 'Associate', 'Senior Associate', 'Team Lead', 'Manager', 'Specialist', 'Coordinator', 'Executive'].map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={handleSave}
            disabled={!name.trim() || !employeeId.trim() || !processId || !role}
            className="text-[11px] font-medium py-[8px] rounded-md mt-[4px] disabled:opacity-40"
            style={{ backgroundColor: '#FF2D92', color: '#fff' }}
          >
            Add Member
          </button>
        </div>
      </div>
    </div>
  );
}
