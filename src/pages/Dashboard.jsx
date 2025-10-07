
import AnalyticsPanel from '../components/AnalyticsPanel';
import Depot3D from '../components/Depot3D';

const summaryCards = [
  { label: 'Passenger Capacity', value: '2,000', icon: null, color: 'bg-white', text: 'text-gray-900' },
  { label: 'Total Staff', value: '345', icon: null, color: 'bg-white', text: 'text-gray-900' },
  { label: 'Repair & Maintenance', value: 'On schedule', icon: null, color: 'bg-white', text: 'text-gray-900' },
  { label: 'Stoppage', value: '3', icon: null, color: 'bg-white', text: 'text-gray-900' },
  { label: 'Power Supply', value: 'Perfect', icon: null, color: 'bg-white', text: 'text-gray-900' },
];

const crew = [
  { name: 'Mechanical & Maintenance', members: 15, color: 'bg-white' },
  { name: 'Electrical System Team', members: 22, color: 'bg-white' },
  { name: 'Cleaning Crew', members: 10, color: 'bg-white' },
];

const Dashboard = () => (
  <div className="p-6 md:p-12 bg-gray-50 min-h-screen">
    {/* Header */}
    <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-6">
      <div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2 text-gray-900 tracking-tight">Metro Rail Data Visualization</h1>
        <div className="text-base text-gray-500 mb-4">Dhaka Metro Rail &bull; January 2023</div>
        <div className="flex flex-wrap gap-4">
          {summaryCards.map(card => (
            <div key={card.label} className={`flex flex-col px-6 py-4 rounded-md border border-gray-200 shadow-sm ${card.color} min-w-[140px]`}>
              <div className={`text-2xl font-semibold mb-1 ${card.text}`}>{card.value}</div>
              <div className="text-xs text-gray-500 font-medium">{card.label}</div>
            </div>
          ))}
        </div>
      </div>
      {/* Minimal train illustration */}
      <div className="w-full md:w-80 flex justify-center">
        <svg viewBox="0 0 400 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-64 h-20">
          <rect x="20" y="60" width="360" height="24" rx="8" fill="#e5e7eb" />
          <rect x="40" y="36" width="320" height="40" rx="8" fill="#16a34a" />
          <rect x="60" y="48" width="40" height="16" rx="2" fill="#fff" />
          <rect x="110" y="48" width="40" height="16" rx="2" fill="#fff" />
          <rect x="160" y="48" width="40" height="16" rx="2" fill="#fff" />
          <rect x="210" y="48" width="40" height="16" rx="2" fill="#fff" />
          <rect x="260" y="48" width="40" height="16" rx="2" fill="#fff" />
          <rect x="310" y="48" width="40" height="16" rx="2" fill="#fff" />
          <circle cx="60" cy="84" r="6" fill="#222" />
          <circle cx="120" cy="84" r="6" fill="#222" />
          <circle cx="180" cy="84" r="6" fill="#222" />
          <circle cx="240" cy="84" r="6" fill="#222" />
          <circle cx="300" cy="84" r="6" fill="#222" />
          <circle cx="360" cy="84" r="6" fill="#222" />
        </svg>
      </div>
    </div>

    {/* Analytics cards */}
    <div className="my-8">
      <AnalyticsPanel />
    </div>

    {/* Crew/team section */}
    <div className="my-8 grid grid-cols-1 md:grid-cols-3 gap-6">
      {crew.map(team => (
        <div key={team.name} className={`rounded-md border border-gray-200 shadow-sm p-6 flex flex-col items-center ${team.color}`}>
          <div className="text-base font-semibold text-gray-800 mb-1">{team.name}</div>
          <div className="text-2xl font-bold text-gray-900 mb-1">{team.members}</div>
          <div className="text-gray-500 text-xs">members</div>
        </div>
      ))}
    </div>

    {/* 3D depot visualization */}
    <div className="my-8">
      <Depot3D />
    </div>
  </div>
);

export default Dashboard;
