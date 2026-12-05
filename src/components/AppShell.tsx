import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { MOCK_USER } from '../data/mock';

const links = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/transactions', label: 'Transactions' },
  { to: '/plan', label: 'Plan' },
];

function Nav({ className }: { className: string }) {
  return (
    <nav aria-label="Main" className={className}>
      {links.map((l) => (
        <NavLink
          key={l.to}
          to={l.to}
          className={({ isActive }) =>
            `flex min-h-14 flex-1 items-center justify-center px-3.5 text-sm font-semibold no-underline ${
              isActive ? 'text-ac' : 'text-mut'
            }`
          }
        >
          {l.label}
        </NavLink>
      ))}
    </nav>
  );
}

export default function AppShell() {
  const navigate = useNavigate();
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-line bg-surface pt-[env(safe-area-inset-top)]">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-1.5">
          <strong>Budget Planner</strong>
          <Nav className="hidden md:flex" />
          <div className="flex items-center gap-3">
            <span className="hidden text-mut md:inline">{MOCK_USER.name}</span>
            <button type="button" onClick={() => navigate('/login')} className="btn btn-ghost btn-sm">
              Log out
            </button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 pb-24 pt-3 md:pb-10">
        <Outlet />
      </main>
      <Nav className="fixed inset-x-0 bottom-0 z-20 flex border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] md:hidden" />
    </>
  );
}
