import React, { useState } from 'react';

const scenarios = [
  {
    label: 'Increase Standby Trains',
    description: 'Simulate increasing standby trainsets from 4 to 7.',
    effect: { ready: -2, standby: +3, maintenance: -1 },
  },
  {
    label: 'Reduce Maintenance',
    description: 'Simulate reducing maintenance trainsets from 3 to 1.',
    effect: { ready: +1, standby: 0, maintenance: -2 },
  },
  {
    label: 'Maximize Revenue Service',
    description: 'Simulate maximizing trainsets in revenue service.',
    effect: { ready: +4, standby: -2, maintenance: -2 },
  },
];

const base = { ready: 18, standby: 4, maintenance: 3 };

function WhatIfSimulation() {
  const [selected, setSelected] = useState(null);
  const [result, setResult] = useState(base);

  const handleSimulate = (idx) => {
    setSelected(idx);
    const eff = scenarios[idx].effect;
    setResult({
      ready: Math.max(0, base.ready + (eff.ready || 0)),
      standby: Math.max(0, base.standby + (eff.standby || 0)),
      maintenance: Math.max(0, base.maintenance + (eff.maintenance || 0)),
    });
  };

  return (
    <div className="my-10 p-6 bg-white rounded-xl shadow-lg animate-fade-in">
      <h2 className="text-2xl font-bold text-indigo-700 mb-4">What-If Simulation</h2>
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
      <div className="flex gap-8 justify-center text-center">
        <div className="flex flex-col items-center">
          <div className="text-3xl font-bold text-blue-600">{result.ready}</div>
          <div className="text-gray-700">Ready for Service</div>
        </div>
        <div className="flex flex-col items-center">
          <div className="text-3xl font-bold text-yellow-500">{result.standby}</div>
          <div className="text-gray-700">On Standby</div>
        </div>
        <div className="flex flex-col items-center">
          <div className="text-3xl font-bold text-red-500">{result.maintenance}</div>
          <div className="text-gray-700">In Maintenance</div>
        </div>
      </div>
    </div>
  );
}

export default WhatIfSimulation;
