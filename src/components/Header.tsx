import { Bell, Search, Menu, User, LogOut, ChevronDown } from 'lucide-react';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';

export default function Header() {
  return (
    <header
      className="fixed top-0 left-0 lg:left-56 right-0 h-16 bg-white border-b border-gray-200/70 flex items-center justify-between px-6 lg:px-8 z-40"
      role="banner"
    >
      <div className="flex items-center">
        <button
          className="lg:hidden p-2 -ml-2 mr-3 text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-[4px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-800/40"
          aria-label="Abrir menu de navegação"
        >
          <Menu size={20} />
        </button>
        <span className="lg:hidden text-base font-semibold text-brand-800 mr-4">
          Single
        </span>

        <nav
          className="hidden lg:block"
          aria-label="Breadcrumb"
        >
          <ol className="flex items-center text-[13px]">
            <li>
              <a href="#" className="text-gray-400 hover:text-gray-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-800/40 rounded-sm">
                Home
              </a>
            </li>
            <li className="text-gray-300 mx-2" aria-hidden="true">/</li>
            <li>
              <a href="#" className="text-gray-400 hover:text-gray-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-800/40 rounded-sm">
                Ponto Eletrônico
              </a>
            </li>
            <li className="text-gray-300 mx-2" aria-hidden="true">/</li>
            <li aria-current="page">
              <span className="text-brand-800 font-medium">Espelho de Ponto</span>
            </li>
          </ol>
        </nav>
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden md:flex items-center bg-gray-50 rounded-[4px] px-3 py-[7px] text-[13px] text-gray-400 border border-gray-100 min-w-[200px]">
          <Search size={15} className="mr-2" aria-hidden="true" />
          <span>Buscar...</span>
        </div>

        <button
          className="relative p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-[4px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-800/40"
          aria-label="Notificações — 1 não lida"
        >
          <Bell size={19} />
          <span
            className="absolute top-[7px] right-[7px] w-[7px] h-[7px] bg-red-500 rounded-full ring-2 ring-white"
            aria-hidden="true"
          />
        </button>

        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <button
              className="flex items-center gap-3 ml-2 pl-4 border-l border-gray-200/80 hover:bg-gray-50 -mr-2 pr-2 py-1 rounded-[4px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-800/40"
              aria-label="Menu do usuário"
            >
              <div
                className="w-8 h-8 rounded-[4px] bg-brand-800 flex items-center justify-center text-white text-[13px] font-semibold"
                aria-hidden="true"
              >
                M
              </div>
              <div className="hidden md:block text-left">
                <p className="text-[13px] font-medium text-gray-800 leading-tight">Marcio Silva</p>
                <p className="text-[11px] text-gray-400 leading-tight">Colaborador</p>
              </div>
              <ChevronDown size={14} className="hidden md:block text-gray-400" aria-hidden="true" />
            </button>
          </DropdownMenu.Trigger>

          <DropdownMenu.Portal>
            <DropdownMenu.Content
              className="min-w-[180px] bg-white rounded-md shadow-[0_4px_16px_rgba(0,0,0,0.1)] border border-gray-200/80 p-1 z-50"
              sideOffset={8}
              align="end"
            >
              <DropdownMenu.Item
                className="flex items-center gap-3 px-3 py-2.5 text-[13px] text-gray-700 hover:bg-gray-50 rounded-[4px] outline-none cursor-pointer focus:bg-brand-50 focus:text-brand-800 transition-colors"
              >
                <User size={15} aria-hidden="true" />
                <span>Perfil</span>
              </DropdownMenu.Item>
              <DropdownMenu.Separator className="h-px bg-gray-200/60 my-1" />
              <DropdownMenu.Item
                className="flex items-center gap-3 px-3 py-2.5 text-[13px] text-gray-700 hover:bg-gray-50 rounded-[4px] outline-none cursor-pointer focus:bg-brand-50 focus:text-brand-800 transition-colors"
              >
                <LogOut size={15} aria-hidden="true" />
                <span>Sair</span>
              </DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
      </div>
    </header>
  );
}
