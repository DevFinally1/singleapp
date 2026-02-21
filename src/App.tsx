import { useState } from 'react';
import { Download, Calendar, Filter } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import TimeRecordsTable from './components/TimeRecordsTable';
import FilterModal from './components/FilterModal';

export default function App() {
  const [period, setPeriod] = useState('current');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const periods = {
    current: { label: '21/01/2026 – 20/02/2026', days: 31 },
    previous: { label: '21/12/2025 – 20/01/2026', days: 31 },
    older: { label: '21/11/2025 – 20/12/2025', days: 30 },
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />
      <Header />

      <main className="lg:ml-56 pt-16 min-h-screen" role="main">
        <div className="p-6 lg:p-8">
          <div className="mb-7">
            <h1 className="text-[22px] font-semibold text-gray-900 leading-tight">
              Espelho de Ponto
            </h1>
            <p className="text-[13px] text-gray-500 mt-1">
              Consulte seus registros de ponto e saldos do período
            </p>
          </div>

          <SummaryCards />

          <div className="flex items-center justify-between mt-7 mb-4 gap-3">
            <button
              onClick={() => setIsFilterOpen(true)}
              className="md:hidden flex items-center gap-2 bg-white text-gray-700 px-4 py-2.5 rounded-[4px] text-[13px] font-medium border border-gray-200/80 hover:border-gray-300 hover:bg-gray-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-800/40"
              aria-label="Abrir filtro de período"
            >
              <Filter size={16} aria-hidden="true" />
              Filtrar
            </button>

            <div className="hidden md:flex items-center gap-2.5 text-[13px]">
              <Calendar size={15} className="text-gray-400" />
              <label htmlFor="period-select" className="text-gray-500">Período:</label>
              <select
                id="period-select"
                value={period}
                onChange={(e) => setPeriod(e.target.value)}
                className="font-medium text-gray-800 bg-white px-3 py-1.5 rounded-[4px] border border-gray-200/80 text-[13px] cursor-pointer hover:border-gray-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-800/40 transition-colors"
              >
                <option value="current">{periods.current.label}</option>
                <option value="previous">{periods.previous.label}</option>
                <option value="older">{periods.older.label}</option>
              </select>
            </div>

            <button
              className="flex items-center gap-2 bg-brand-800 text-white px-4 py-2.5 rounded-[4px] text-[13px] font-medium hover:bg-brand-700 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-800/40 focus-visible:ring-offset-2"
              aria-label="Baixar espelho de ponto"
            >
              <Download size={15} aria-hidden="true" />
              <span className="hidden sm:inline">Baixar</span>
            </button>
          </div>

          <FilterModal
            isOpen={isFilterOpen}
            onClose={() => setIsFilterOpen(false)}
            period={period}
            onPeriodChange={setPeriod}
            periods={periods}
          />

          <TimeRecordsTable period={period} totalRecords={periods[period as keyof typeof periods].days} />
        </div>
      </main>
    </div>
  );
}
