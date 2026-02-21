import { Clock, TrendingDown, CalendarCheck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface CardData {
  label: string;
  value: string;
  positive: boolean;
  icon: LucideIcon;
  bgColor: string;
  iconColor: string;
  topBorder: string;
}

const cards: CardData[] = [
  {
    label: 'Saldo Anterior',
    value: '50:02',
    positive: true,
    icon: Clock,
    bgColor: 'bg-brand-50',
    iconColor: 'text-brand-700',
    topBorder: 'bg-brand-800',
  },
  {
    label: 'Saldo Período',
    value: '-08:30',
    positive: false,
    icon: TrendingDown,
    bgColor: 'bg-rose-50',
    iconColor: 'text-rose-600',
    topBorder: 'bg-rose-500',
  },
  {
    label: 'Saldo Atual',
    value: '41:32',
    positive: true,
    icon: CalendarCheck,
    bgColor: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
    topBorder: 'bg-emerald-500',
  },
];

export default function SummaryCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5" role="region" aria-label="Resumo de saldos">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <article
            key={card.label}
            className="bg-white rounded-md shadow-[0_1px_3px_rgba(0,0,0,0.04)] border border-gray-100/80 relative overflow-hidden hover:shadow-[0_2px_8px_rgba(0,0,0,0.06)] transition-shadow duration-200"
            aria-label={`${card.label}: ${card.value}`}
          >
            <div className={`absolute top-0 left-0 right-0 h-[3px] ${card.topBorder}`} aria-hidden="true" />
            <div className="p-5 pt-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[13px] text-gray-500 mb-1.5">{card.label}</p>
                  <p className={`text-[26px] font-semibold leading-tight tabular-nums ${
                    card.positive ? 'text-gray-900' : 'text-rose-700'
                  }`}>
                    {card.value}
                  </p>
                </div>
                <div className={`p-2 rounded-md ${card.bgColor}`} aria-hidden="true">
                  <Icon size={20} className={card.iconColor} />
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
