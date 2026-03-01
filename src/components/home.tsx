import { RosterProvider } from '@/context/RosterContext';
import ShiftRosterDashboard from '@/components/roster/ShiftRosterDashboard';

function Home() {
  return (
    <RosterProvider>
      <ShiftRosterDashboard />
    </RosterProvider>
  );
}

export default Home;
