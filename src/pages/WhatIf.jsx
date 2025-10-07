import React, { useState } from 'react';
import { trainsets } from '../data/dummyData';

const scenarios = [
  {
    label: 'Increase Standby Trains',
    description: 'Move 3 Ready trains to Standby.',
    effect: t => t.status === 'Ready' ? { ...t, status: 'Standby' } : t,
    count: 3,
  },
  {
    label: 'Schedule Mass Maintenance',
    description: 'Send 5 Standby trains to Maintenance.',
    effect: t => t.status === 'Standby' ? { ...t, status: 'Maintenance' } : t,
    count: 5,
  },
  {
    label: 'Maximize Revenue Service',
    description: 'Move all Standby trains to Ready.',
    effect: t => t.status === 'Standby' ? { ...t, status: 'Ready' } : t,
    count: 25,
  },
];

function applyScenario(data, scenario) {
  let changed = 0;
  return data.map(t => {
    if (changed < scenario.count && scenario.effect(t) !== t) {
      changed++;
      return scenario.effect(t);
    }
    return t;
  });
}

const WhatIf = () => {
  const [selected, setSelected] = useState(null);
  const [result, setResult] = useState(trainsets);

  const handleSimulate = idx => {
    setSelected(idx);
    setResult(applyScenario(trainsets, scenarios[idx]));
  };

  const ready = result.filter(t => t.status === 'Ready').length;
  const standby = result.filter(t => t.status === 'Standby').length;
  const maintenance = result.filter(t => t.status === 'Maintenance').length;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-indigo-800">What-If Simulation</h1>
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        {scenarios.map((s, i) => (
          <button
            key={s.label}
            className={`flex-1 px-4 py-3 rounded-lg border-2 transition-all duration-200 font-semibold text-left ${selected===i ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200 bg-gray-50'} hover:border-indigo-400`}
            onClick={() => handleSimulate(i)}
          >
            <div className="text-lg">{s.label}</div>
            <div className="text-gray-500 text-sm">{s.description}</div>
          </button>
        ))}
      </div>
      <div className="flex gap-8 justify-center text-center mb-8">
        <div className="flex flex-col items-center">
          <div className="text-3xl font-bold text-blue-600">{ready}</div>
          <div className="text-gray-700">Ready for Service</div>
        </div>
        <div className="flex flex-col items-center">
          <div className="text-3xl font-bold text-yellow-500">{standby}</div>
          <div className="text-gray-700">On Standby</div>
        </div>
        <div className="flex flex-col items-center">
          <div className="text-3xl font-bold text-red-500">{maintenance}</div>
          <div className="text-gray-700">In Maintenance</div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-xl shadow-md animate-fade-in">
          <thead>
            <tr className="bg-indigo-200 text-indigo-900">
              <th className="py-2 px-4">ID</th>
              <th className="py-2 px-4">Status</th>
              <th className="py-2 px-4">Fitness</th>
              <th className="py-2 px-4">Branding</th>
              <th className="py-2 px-4">Lane</th>
            </tr>
          </thead>
          <tbody>
            {result.map(t => (
              <tr key={t.id} className="text-center border-b hover:bg-indigo-50">
                <td className="py-2 px-4 font-semibold">{t.id}</td>
                <td className="py-2 px-4">{t.status}</td>
                <td className="py-2 px-4">{t.fitness ? 'Valid' : 'Invalid'}</td>
                <td className="py-2 px-4">{t.branding}</td>
                <td className="py-2 px-4">{t.stabling}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 text-gray-600 text-sm">Scenario applied: {selected !== null ? scenarios[selected].label : 'None'}</div>
    </div>
  );
};

export default WhatIf;
