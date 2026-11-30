import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { LogOut, ExternalLink, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useSiteSettings } from '../../hooks/useSite.js';
import { assetUrl } from '../../lib/assetUrl.js';
import { NAV_ITEMS, TINTS } from '../config/nav.js';
import { cn } from '../../lib/cn.js';

const ROLE_BADGE = {
  SUPER_ADMIN: 'bg-gradient-to-br from-amber-400 to-brand-orange text-white',
  EDITOR: 'bg-gradient-to-br from-sky-400 to-brand-blue text-white',
  SALES: 'bg-gradient-to-br from-emerald-400 to-brand-green text-white',
};

function SidebarContent({ items, onNavigate }) {
  return (
    <nav className="space-y-1 p-3">
      {items.map((item) => {
        const tint = TINTS[item.tint] || TINTS.blue;
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-blue-100/80 transition-all hover:bg-white/10 hover:text-white',
                isActive && 'bg-white text-brand-blue-dark shadow-lg hover:bg-white hover:text-brand-blue-dark'
              )
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors',
                    isActive ? tint.bg : 'bg-white/10 group-hover:bg-white/15'
                  )}
                >
                  <item.icon className={cn('h-4 w-4', isActive ? tint.text : 'text-white')} />
                </span>
                {item.label}
              </>
            )}
          </NavLink>
        );
      })}
    </nav>
  );
}

export function AdminLayout() {
  const { user, logout } = useAuth();
  const { data: settings } = useSiteSettings();
  const [mobileOpen, setMobileOpen] = useState(false);
  const items = NAV_ITEMS.filter((item) => item.roles.includes(user.role));
  const logoSrc = assetUrl(settings?.logoUrl);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside className="hidden w-64 shrink-0 bg-gradient-to-b from-brand-blue-dark via-[#0f2a66] to-[#190f4d] lg:flex lg:flex-col">
        <div className="flex h-16 items-center gap-2 border-b border-white/10 px-5">
          <div className="rounded-lg bg-white p-1">{logoSrc && <img src={logoSrc} alt="" className="h-7 w-auto" />}</div>
          <span className="font-heading text-base font-bold text-white">PCI Admin</span>
        </div>
        <div className="flex-1 overflow-y-auto">
          <SidebarContent items={items} />
        </div>
        <div className="border-t border-white/10 p-4 text-xs text-blue-200/60">Pest Care India CMS</div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
          <aside className="relative flex h-full w-64 flex-col bg-gradient-to-b from-brand-blue-dark via-[#0f2a66] to-[#190f4d] shadow-xl">
            <div className="flex h-16 items-center justify-between gap-2 border-b border-white/10 px-5">
              <div className="flex items-center gap-2">
                <div className="rounded-lg bg-white p-1">{logoSrc && <img src={logoSrc} alt="" className="h-7 w-auto" />}</div>
                <span className="font-heading text-base font-bold text-white">PCI Admin</span>
              </div>
              <button type="button" onClick={() => setMobileOpen(false)} aria-label="Close menu">
                <X className="h-5 w-5 text-white" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <SidebarContent items={items} onNavigate={() => setMobileOpen(false)} />
            </div>
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="relative flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-red via-brand-orange to-brand-green" />
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-md border border-slate-200 p-2 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4 text-brand-blue-dark" />
            </button>
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 text-sm font-medium text-brand-blue hover:underline sm:inline-flex"
            >
              View site <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-slate-700">{user.name}</p>
              <p className="text-xs text-slate-400">{user.role.replace('_', ' ')}</p>
            </div>
            <div
              className={cn(
                'flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold shadow-sm',
                ROLE_BADGE[user.role] || ROLE_BADGE.EDITOR
              )}
            >
              {user.name?.[0]?.toUpperCase() || 'U'}
            </div>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
            >
              <LogOut className="h-4 w-4" /> <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
