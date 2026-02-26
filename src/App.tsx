import React from 'react';
import { Sidebar } from './Sidebar';
import { Dashboard } from './Dashboard';

export default function App() {
  return (
    <div className="flex min-h-screen bg-background-dark text-slate-100 selection:bg-primary/30">
      <Sidebar />
      <main className="flex-1 flex flex-col overflow-y-auto">
        <Dashboard />
      </main>
    </div>
  );
}
