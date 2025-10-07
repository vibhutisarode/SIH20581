import React, { useState } from 'react';
import { trainsets } from '../data/dummyData';

const statusColors = {
  Ready: 'bg-green-100 text-green-800',
  Standby: 'bg-yellow-100 text-yellow-800',
  Maintenance: 'bg-red-100 text-red-800',
};

const lanes = Array.from(new Set(trainsets.map(t => t.stabling)));
const brands = Array.from(new Set(trainsets.map(t => t.branding)));

const Trainsets = () => {
  const [lane, setLane] = useState('');
  const [brand, setBrand] = useState('');
  const [search, setSearch] = useState('');

  const filtered = trainsets.filter(t =>
    (lane ? t.stabling === lane : true) &&
    (brand ? t.branding === brand : true) &&
    (search ? t.id.toLowerCase().includes(search.toLowerCase()) : true)
  );

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-indigo-800">Trainsets</h1>
      <div className="flex flex-wrap gap-4 mb-6">
        <input
          className="px-3 py-2 rounded border border-indigo-200 focus:outline-none"
          placeholder="Search by ID..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select className="px-3 py-2 rounded border border-indigo-200" value={lane} onChange={e => setLane(e.target.value)}>
          <option value="">All Lanes</option>
          {lanes.map(l => <option key={l}>{l}</option>)}
        </select>
        <select className="px-3 py-2 rounded border border-indigo-200" value={brand} onChange={e => setBrand(e.target.value)}>
          <option value="">All Brands</option>
          {brands.map(b => <option key={b}>{b}</option>)}
        </select>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-xl shadow-md animate-fade-in">
          <thead>
            <tr className="bg-indigo-200 text-indigo-900">
              <th className="py-2 px-4">ID</th>
              <th className="py-2 px-4">Status</th>
              <th className="py-2 px-4">Fitness</th>
              <th className="py-2 px-4">Job Card</th>
              <th className="py-2 px-4">Branding</th>
              <th className="py-2 px-4">Mileage</th>
              <th className="py-2 px-4">Cleaning</th>
              <th className="py-2 px-4">Stabling Lane</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(t => (
              <tr key={t.id} className="text-center border-b hover:bg-indigo-50">
                <td className="py-2 px-4 font-semibold">{t.id}</td>
                <td className={`py-2 px-4 font-semibold ${statusColors[t.status]}`}>{t.status}</td>
                <td className="py-2 px-4">{t.fitness ? 'Valid' : 'Invalid'}</td>
                <td className="py-2 px-4">{t.jobCard}</td>
                <td className="py-2 px-4">{t.branding}</td>
                <td className="py-2 px-4">{t.mileage.toLocaleString()}</td>
                <td className="py-2 px-4">{t.cleaning}</td>
                <td className="py-2 px-4">{t.stabling}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 text-gray-600 text-sm">Showing {filtered.length} of {trainsets.length} trainsets.</div>
    </div>
  );
};

export default Trainsets;
