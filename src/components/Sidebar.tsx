import {
  Home,
  LayoutDashboard,
  Users,
  UserCog,
  Briefcase,
  Shield,
  CalendarDays,
  HeartPulse,
  Clock,
  Timer,
  FileText,
  FileCheck2,
  Newspaper,
  MessageCircle,
  Settings,
  ChevronRight,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface NavItem {
  label: string;
  icon: LucideIcon;
  active?: boolean;
  hasSubmenu?: boolean;
}

interface NavGroup {
  items: NavItem[];
}

const mainGroups: NavGroup[] = [
  {
    items: [
      { label: 'Home', icon: Home },
      { label: 'Dashboard', icon: LayoutDashboard },
    ],
  },
  {
    items: [
      { label: 'Colaborador', icon: Users },
      { label: 'Gestor', icon: UserCog },
      { label: 'Gestão de RH', icon: Briefcase },
    ],
  },
  {
    items: [
      { label: 'Controle de Acesso', icon: Shield },
      { label: 'Férias', icon: CalendarDays },
      { label: 'Saúde', icon: HeartPulse },
      { label: 'Ponto Eletrônico', icon: Clock },
    ],
  },
  {
    items: [
      { label: 'Relógio', icon: Timer, hasSubmenu: true },
      { label: 'Espelho de Ponto', icon: FileText, hasSubmenu: true, active: true },
      { label: 'Solicitar Abono', icon: FileCheck2, hasSubmenu: true },
    ],
  },
  {
    items: [
      { label: 'Notícias', icon: Newspaper },
    ],
  },
];

const footerItems: NavItem[] = [
  { label: 'Fale com RH', icon: MessageCircle },
  { label: 'Parâmetros', icon: Settings },
];

function NavLink({ item }: { item: NavItem }) {
  const Icon = item.icon;
  return (
    <a
      href="#"
      role="listitem"
      aria-current={item.active ? 'page' : undefined}
      className={`
        flex items-center gap-3 px-4 py-[9px] text-[13px] transition-all duration-150 border-l-[3px]
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/50
        ${item.active
          ? 'bg-white/[0.10] text-white border-white/70 font-medium'
          : 'text-white/75 border-transparent hover:bg-white/[0.09] hover:text-white hover:border-white/20'
        }
      `}
    >
      <Icon
        size={18}
        className="shrink-0"
        strokeWidth={item.active ? 2 : 1.75}
        aria-hidden="true"
      />
      <span className="flex-1 truncate">{item.label}</span>
      {item.hasSubmenu && (
        <ChevronRight size={14} className="opacity-40" aria-hidden="true" />
      )}
    </a>
  );
}

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 bottom-0 w-56 bg-brand-900 text-white hidden lg:flex flex-col z-50">
      <div className="h-16 flex items-center px-5 border-b border-white/[0.08] shrink-0">
        <div className="w-7 h-7 bg-white/[0.10] rounded-[4px] flex items-center justify-center">
          <span className="text-white font-bold text-xs">S</span>
        </div>
        <span className="ml-2.5 text-[16px] font-semibold tracking-tight">Single</span>
      </div>

      <nav
        className="flex-1 overflow-y-auto py-3"
        role="navigation"
        aria-label="Menu principal"
      >
        {mainGroups.map((group, gi) => (
          <div key={gi} role="list">
            {gi > 0 && (
              <div
                className="mx-4 my-2 border-t border-white/[0.06]"
                aria-hidden="true"
              />
            )}
            {group.items.map((item) => (
              <NavLink key={item.label} item={item} />
            ))}
          </div>
        ))}
      </nav>

      <div className="shrink-0 border-t border-white/[0.08]">
        <div className="py-2" role="list" aria-label="Ações rápidas">
          {footerItems.map((item) => (
            <NavLink key={item.label} item={item} />
          ))}
        </div>
        <div className="px-5 py-3 border-t border-white/[0.06]">
          <p className="text-[11px] text-white/25 tracking-wide">Single v2.0</p>
        </div>
      </div>
    </aside>
  );
}
