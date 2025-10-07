import React, { useState } from 'react';
import { trainsets } from '../data/dummyData';

// Generate dummy maintenance logs for each trainset
const maintenanceTypes = ['Brake Check', 'HVAC Service', 'Wheel Replacement', 'Deep Cleaning', 'Software Update', 'Door Inspection'];
const statusTypes = ['Scheduled', 'In Progress', 'Completed', 'Overdue'];

const logs = trainsets.flatMap(t =>
  Array.from({ length: Math.floor(Math.random() * 3) + 1 }, (_, i) => ({
    trainId: t.id,
    type: maintenanceTypes[Math.floor(Math.random() * maintenanceTypes.length)],
    date: new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10),
    status: statusTypes[Math.floor(Math.random() * statusTypes.length)],
    lane: t.stabling,
    notes: Math.random() > 0.7 ? 'Requires supervisor review' : '',
  }))
);

const Maintenance = () => {
  const [filter, setFilter] = useState('');
  const [status, setStatus] = useState('');
  const [search, setSearch] = useState('');
  const lanes = Array.from(new Set(trainsets.map(t => t.stabling)));

  const filtered = logs.filter(l =>
    (filter ? l.lane === filter : true) &&
    (status ? l.status === status : true) &&
    (search ? l.trainId.toLowerCase().includes(search.toLowerCase()) : true)
  );

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-indigo-800">Maintenance</h1>
      <div className="flex flex-wrap gap-4 mb-6">
        <input
          className="px-3 py-2 rounded border border-indigo-200 focus:outline-none"
          placeholder="Search by Train ID..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select className="px-3 py-2 rounded border border-indigo-200" value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="">All Lanes</option>
          {lanes.map(l => <option key={l}>{l}</option>)}
        </select>
        <select className="px-3 py-2 rounded border border-indigo-200" value={status} onChange={e => setStatus(e.target.value)}>
          <option value="">All Statuses</option>
          {statusTypes.map(s => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-xl shadow-md animate-fade-in">
          <thead>
            <tr className="bg-indigo-200 text-indigo-900">
              <th className="py-2 px-4">Train ID</th>
              <th className="py-2 px-4">Type</th>
              <th className="py-2 px-4">Date</th>
              <th className="py-2 px-4">Status</th>
              <th className="py-2 px-4">Lane</th>
              <th className="py-2 px-4">Notes</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((l, idx) => (
              <tr key={idx} className="text-center border-b hover:bg-indigo-50">
                <td className="py-2 px-4 font-semibold">{l.trainId}</td>
                <td className="py-2 px-4">{l.type}</td>
                <td className="py-2 px-4">{l.date}</td>
                <td className="py-2 px-4">{l.status}</td>
                <td className="py-2 px-4">{l.lane}</td>
                <td className="py-2 px-4">{l.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 text-gray-600 text-sm">Showing {filtered.length} of {logs.length} maintenance logs.</div>
    </div>
  );
};

export default Maintenance;
