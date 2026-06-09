import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          {/* Placeholders for other modules */}
          <Route path="evm" element={<div className="p-6">EVM Management (Phase 3)</div>} />
          <Route path="parties" element={<div className="p-6">Polling Parties (Phase 3)</div>} />
          <Route path="nominations" element={<div className="p-6">Nominations (Phase 3)</div>} />
          <Route path="voters" element={<div className="p-6">Voter Rolls (Phase 3)</div>} />
          <Route path="complaints" element={<div className="p-6">Complaints (Phase 3)</div>} />
          <Route path="turnout" element={<div className="p-6">Live Turnout (Phase 3)</div>} />
          <Route path="results" element={<div className="p-6">Results (Phase 3)</div>} />
          <Route path="postal" element={<div className="p-6">Postal Ballots (Phase 3)</div>} />
          <Route path="mcc" element={<div className="p-6">MCC Reports (Phase 3)</div>} />
          <Route path="slips" element={<div className="p-6">Voter Slips (Phase 3)</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
