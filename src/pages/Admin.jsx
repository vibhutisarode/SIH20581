import React, { useState } from 'react';

const dummyUsers = [
  { id: 1, name: 'Amit Kumar', role: 'Supervisor', email: 'amit.kumar@kmrl.in', status: 'Active' },
  { id: 2, name: 'Priya Nair', role: 'Admin', email: 'priya.nair@kmrl.in', status: 'Active' },
  { id: 3, name: 'Ravi Menon', role: 'Technician', email: 'ravi.menon@kmrl.in', status: 'Inactive' },
  { id: 4, name: 'Sana Joseph', role: 'Supervisor', email: 'sana.joseph@kmrl.in', status: 'Active' },
  { id: 5, name: 'Vikram Singh', role: 'Technician', email: 'vikram.singh@kmrl.in', status: 'Active' },
];

const auditLogs = [
  { time: '2025-09-23 20:15', user: 'Priya Nair', action: 'Added new trainset KM26' },
  { time: '2025-09-23 19:50', user: 'Amit Kumar', action: 'Changed status of KM12 to Maintenance' },
  { time: '2025-09-23 19:30', user: 'Sana Joseph', action: 'Closed job card for KM07' },
  { time: '2025-09-23 18:45', user: 'Vikram Singh', action: 'Updated cleaning status for KM18' },
  { time: '2025-09-23 18:10', user: 'Ravi Menon', action: 'Reset password for user Vikram Singh' },
];

const Admin = () => {
  const [search, setSearch] = useState('');
  const filteredUsers = dummyUsers.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-indigo-800">Admin</h1>
      <div className="mb-8">
        <div className="text-lg font-semibold mb-2 text-indigo-700">User Management</div>
        <input
          className="px-3 py-2 rounded border border-indigo-200 focus:outline-none mb-4"
          placeholder="Search users..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-xl shadow-md animate-fade-in mb-4">
            <thead>
              <tr className="bg-indigo-200 text-indigo-900">
                <th className="py-2 px-4">Name</th>
                <th className="py-2 px-4">Role</th>
                <th className="py-2 px-4">Email</th>
                <th className="py-2 px-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(u => (
                <tr key={u.id} className="text-center border-b hover:bg-indigo-50">
                  <td className="py-2 px-4 font-semibold">{u.name}</td>
                  <td className="py-2 px-4">{u.role}</td>
                  <td className="py-2 px-4">{u.email}</td>
                  <td className="py-2 px-4">{u.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow p-6 mt-8">
        <div className="text-lg font-semibold mb-2 text-indigo-700">Audit Log</div>
        <ul className="divide-y divide-indigo-100">
          {auditLogs.map((log, idx) => (
            <li key={idx} className="py-2 flex justify-between text-gray-700">
              <span>{log.time}</span>
              <span>{log.user}</span>
              <span>{log.action}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Admin;
