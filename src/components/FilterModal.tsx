import { X, Calendar } from 'lucide-react';
import { useEffect } from 'react';

interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  period: string;
  onPeriodChange: (period: string) => void;
  periods: {
    current: { label: string; days: number };
    previous: { label: string; days: number };
    older: { label: string; days: number };
  };
}

export default function FilterModal({ isOpen, onClose, period, onPeriodChange, periods }: FilterModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handlePeriodSelect = (selectedPeriod: string) => {
    onPeriodChange(selectedPeriod);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl shadow-2xl animate-slide-up">
        <div className="sticky top-0 bg-white border-b border-gray-200/80 px-5 py-4 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar size={18} className="text-brand-800" aria-hidden="true" />
              <h2 className="text-base font-semibold text-gray-900">Selecionar Período</h2>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-[4px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-800/40"
              aria-label="Fechar filtro"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="px-5 py-4 max-h-[70vh] overflow-y-auto">
          <div className="space-y-2">
            {Object.entries(periods).map(([key, value]) => (
              <button
                key={key}
                onClick={() => handlePeriodSelect(key)}
                className={`w-full text-left px-4 py-3.5 rounded-lg border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-800/40 ${
                  period === key
                    ? 'bg-brand-50 border-brand-800 text-brand-800'
                    : 'bg-white border-gray-200/80 text-gray-700 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{value.label}</span>
                  {period === key && (
                    <div className="w-2 h-2 rounded-full bg-brand-800" aria-hidden="true" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="sticky bottom-0 bg-white border-t border-gray-200/80 px-5 py-4">
          <button
            onClick={onClose}
            className="w-full bg-brand-800 text-white px-4 py-3 rounded-lg text-sm font-medium hover:bg-brand-700 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-800/40"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
