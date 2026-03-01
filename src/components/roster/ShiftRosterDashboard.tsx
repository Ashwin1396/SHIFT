import TopNav from '@/components/roster/TopNav';
import StatsBar from '@/components/roster/StatsBar';
import ProcessSidebar from '@/components/roster/ProcessSidebar';
import RosterGrid from '@/components/roster/RosterGrid';
import ShiftAssignmentDrawer from '@/components/roster/ShiftAssignmentDrawer';
import PaginationBar from '@/components/roster/PaginationBar';
import BulkActionBar from '@/components/roster/BulkActionBar';
import AddMemberModal from '@/components/roster/AddMemberModal';
import AddProcessModal from '@/components/roster/AddProcessModal';
import { useRoster } from '@/context/RosterContext';

export default function ShiftRosterDashboard() {
  const { drawerOpen } = useRoster();

  return (
    <div
      className="flex flex-col h-screen w-screen overflow-hidden"
      style={{
        backgroundColor: '#0c1015',
        fontFamily: "'JetBrains Mono', monospace",
      }}
    >
      <TopNav />
      <StatsBar />

      {/* Main content area */}
      <div className="flex flex-1 overflow-hidden">
        <ProcessSidebar />

        {/* Center: Grid + Pagination */}
        <div className="flex flex-col flex-1 overflow-hidden">
          <RosterGrid />
          <BulkActionBar />
          <PaginationBar />
        </div>

        {/* Right drawer */}
        {drawerOpen && <ShiftAssignmentDrawer />}
      </div>

      {/* Modals */}
      <AddMemberModal />
      <AddProcessModal />
    </div>
  );
}
