import React from 'react';

const analytics = [
  { label: 'Avg. Mileage/Trainset', value: '121,200 km', color: 'bg-blue-200', icon: '🚆' },
  { label: 'Branding Compliance', value: '98.7%', color: 'bg-pink-200', icon: '🎨' },
  { label: 'Fitness Cert. Validity', value: '96%', color: 'bg-green-200', icon: '✅' },
  { label: 'Cleaning Slot Utilization', value: '82%', color: 'bg-yellow-200', icon: '🧹' },
  { label: 'Avg. Shunting Moves/Night', value: '7', color: 'bg-purple-200', icon: '🔄' },
];

const AnalyticsPanel = () => (
  <div className="my-10 grid grid-cols-1 md:grid-cols-5 gap-4 animate-fade-in">
    {analytics.map((a) => (
      <div key={a.label} className={`rounded-xl p-5 shadow-md flex flex-col items-center ${a.color}`}>
        <div className="text-3xl mb-2">{a.icon}</div>
        <div className="text-2xl font-bold text-indigo-800">{a.value}</div>
        <div className="text-gray-700 text-sm mt-1 text-center">{a.label}</div>
      </div>
    ))}
  </div>
);

export default AnalyticsPanel;
