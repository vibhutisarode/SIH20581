import React from 'react';
import { trainsets } from '../data/dummyData';
import HeatMap from 'react-heatmap-grid';
// Heatmap data: lanes x status
const lanes = Array.from(new Set(trainsets.map(t => t.stabling)));
const statuses = ['Ready', 'Standby', 'Maintenance'];
const heatmapData = statuses.map(status =>
  lanes.map(lane => trainsets.filter(t => t.stabling === lane && t.status === status).length)
);

// KPIs
const totalTrains = trainsets.length;
const ready = trainsets.filter(t => t.status === 'Ready').length;
const standby = trainsets.filter(t => t.status === 'Standby').length;
const maintenance = trainsets.filter(t => t.status === 'Maintenance').length;
const avgMileage = Math.round(trainsets.reduce((a, t) => a + t.mileage, 0) / totalTrains);
const fitnessPct = Math.round(trainsets.filter(t => t.fitness).length / totalTrains * 100);
const closedJobCards = trainsets.filter(t => t.jobCard === 'Closed').length;
const openJobCards = totalTrains - closedJobCards;

// Branding exposure
const brandCounts = trainsets.reduce((acc, t) => {
  acc[t.branding] = (acc[t.branding] || 0) + 1;
  return acc;
}, {});

const Analytics = () => (
  <div>
    <h1 className="text-3xl font-bold mb-6 text-indigo-800">Analytics</h1>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
      <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center">
        <div className="text-2xl font-bold text-indigo-700">{totalTrains}</div>
        <div className="text-gray-600">Total Trainsets</div>
      </div>
      <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center">
        <div className="text-2xl font-bold text-green-600">{ready}</div>
        <div className="text-gray-600">Ready for Service</div>
      </div>
      <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center">
        <div className="text-2xl font-bold text-yellow-600">{standby}</div>
        <div className="text-gray-600">On Standby</div>
      </div>
      <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center">
        <div className="text-2xl font-bold text-red-600">{maintenance}</div>
        <div className="text-gray-600">In Maintenance</div>
      </div>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
      <div className="bg-white rounded-xl shadow p-6">
        <div className="text-lg font-semibold mb-2 text-indigo-700">Average Mileage</div>
        <div className="text-3xl font-bold mb-2">{avgMileage.toLocaleString()} km</div>
        <div className="text-gray-500 text-sm">Across all trainsets</div>
      </div>
      <div className="bg-white rounded-xl shadow p-6">
        <div className="text-lg font-semibold mb-2 text-indigo-700">Fitness Certificate Validity</div>
        <div className="text-3xl font-bold mb-2">{fitnessPct}%</div>
        <div className="text-gray-500 text-sm">Trainsets with valid fitness</div>
      </div>
      <div className="bg-white rounded-xl shadow p-6">
        <div className="text-lg font-semibold mb-2 text-indigo-700">Job Card Status</div>
        <div className="flex gap-6">
          <div>
            <div className="text-2xl font-bold text-green-700">{closedJobCards}</div>
            <div className="text-gray-500 text-sm">Closed</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-red-700">{openJobCards}</div>
            <div className="text-gray-500 text-sm">Open</div>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow p-6">
        <div className="text-lg font-semibold mb-2 text-indigo-700">Branding Exposure</div>
        <div className="flex flex-wrap gap-2">
          {Object.entries(brandCounts).map(([brand, count]) => (
            <div key={brand} className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 font-semibold text-sm">
              {brand}: {count}
            </div>
          ))}
        </div>
      </div>
    </div>
    <div className="bg-white rounded-xl shadow p-6 mt-8">
      <div className="text-lg font-semibold mb-4 text-indigo-700">Trainset Status Heat Map (Lanes × Status)</div>
      <div className="overflow-x-auto">
        <HeatMap
          xLabels={lanes}
          yLabels={statuses}
          data={heatmapData}
          squares
          cellStyle={(background, value, min, max, data, x, y) => ({
            background: `rgba(79,70,229,${value ? 0.2 + value / 6 : 0.1})`,
            color: value > 2 ? 'white' : '#3730a3',
            fontWeight: 'bold',
            borderRadius: 6,
            fontSize: 16,
          })}
          cellRender={value => value && <span>{value}</span>}
          xLabelsStyle={() => ({ color: '#3730a3', fontWeight: 'bold', fontSize: 14 })}
          yLabelsStyle={() => ({ color: '#3730a3', fontWeight: 'bold', fontSize: 14 })}
        />
      </div>
    </div>
    <div className="bg-white rounded-xl shadow p-6 mt-8">
      <div className="text-lg font-semibold mb-2 text-indigo-700">Insights</div>
      <ul className="list-disc pl-6 text-gray-700">
        <li>Fleet utilization is {(ready / totalTrains * 100).toFixed(1)}%.</li>
        <li>{fitnessPct}% of trainsets are fit for service.</li>
        <li>Most common branding: {Object.entries(brandCounts).sort((a, b) => b[1] - a[1])[0][0]}.</li>
        <li>Open job cards: {openJobCards} ({(openJobCards / totalTrains * 100).toFixed(1)}%).</li>
      </ul>
    </div>
  </div>
);

export default Analytics;
