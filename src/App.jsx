import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { HiMenuAlt2, HiX, HiOutlineHome, HiOutlineClipboardList, HiOutlineChartBar, HiOutlineLightBulb, HiOutlineUserGroup, HiOutlineBell, HiOutlineCog } from 'react-icons/hi';
import Dashboard from './pages/Dashboard';
import Trainsets from './pages/Trainsets';
import Maintenance from './pages/Maintenance';
import Analytics from './pages/Analytics';
import WhatIf from './pages/WhatIf';
import Admin from './pages/Admin';
import ChatBot from './components/ChatBot';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: <HiOutlineHome size={22} /> },
  { path: '/trainsets', label: 'Trainsets', icon: <HiOutlineClipboardList size={22} /> },
  { path: '/maintenance', label: 'Maintenance', icon: <HiOutlineCog size={22} /> },
  { path: '/analytics', label: 'Analytics', icon: <HiOutlineChartBar size={22} /> },
  { path: '/whatif', label: 'What-If Simulation', icon: <HiOutlineLightBulb size={22} /> },
  { path: '/admin', label: 'Admin', icon: <HiOutlineUserGroup size={22} /> },
];

import { useLocation } from 'react-router-dom';

function Sidebar({ open, onClose }) {
  const location = useLocation();
  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          initial={{ x: -300 }}
          animate={{ x: 0 }}
          exit={{ x: -300 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed z-40 top-0 left-0 h-full w-60 bg-white text-gray-900 flex flex-col py-8 px-3 shadow-lg md:hidden border-r border-gray-200"
        >
          <div className="flex items-center justify-between mb-8 px-2">
            <div className="text-xl font-extrabold tracking-wide text-green-700">Metro Systems</div>
            <button onClick={onClose} className="text-gray-700 text-3xl focus:outline-none ml-2">
              <HiX />
            </button>
          </div>
          <nav className="flex-1 flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg font-medium transition-all ${location.pathname === item.path ? 'bg-green-100 text-green-700' : 'hover:bg-green-50 text-gray-800'}`}
                onClick={onClose}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
          <div className="flex items-center justify-between mt-8 px-4">
            <HiOutlineBell size={22} className="text-gray-500 hover:text-green-600 cursor-pointer" />
            <HiOutlineCog size={22} className="text-gray-500 hover:text-green-600 cursor-pointer" />
          </div>
          <div className="text-xs text-gray-400 mt-4 text-center">© 2025 MetroMinds</div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  return (
    <div className="flex min-h-screen relative">
      {/* Hamburger for mobile */}
      <button
        className="fixed z-50 top-4 left-4 md:hidden bg-green-700 text-white p-2 rounded-full shadow-lg focus:outline-none"
        onClick={() => setSidebarOpen(true)}
        aria-label="Open sidebar"
      >
        <HiMenuAlt2 size={28} />
      </button>
      {/* Sidebar for desktop */}
      <aside className="hidden md:flex w-60 bg-white text-gray-900 flex-col py-8 px-3 border-r border-gray-200">
        <div className="text-xl font-extrabold mb-8 text-center tracking-wide text-green-700">Metro Systems</div>
        <nav className="flex-1 flex flex-col gap-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-2 rounded-lg font-medium transition-all ${location.pathname === item.path ? 'bg-green-100 text-green-700' : 'hover:bg-green-50 text-gray-800'}`}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="flex items-center justify-between mt-8 px-4">
          <HiOutlineBell size={22} className="text-gray-500 hover:text-green-600 cursor-pointer" />
          <HiOutlineCog size={22} className="text-gray-500 hover:text-green-600 cursor-pointer" />
        </div>
        <div className="text-xs text-gray-400 mt-4 text-center">© 2025 MetroMinds</div>
      </aside>
      {/* Sliding Sidebar for mobile */}
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <main className="flex-1 bg-gradient-to-br from-green-50 to-blue-50 p-4 md:p-8 overflow-y-auto">
        {children}
        <ChatBot />
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/trainsets" element={<Trainsets />} />
          <Route path="/maintenance" element={<Maintenance />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/whatif" element={<WhatIf />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
