import { Outlet } from 'react-router-dom';

export default function AuthLayout() {
  return (
    <main className="mx-auto max-w-105 px-4 py-8">
      <div className="rounded-2xl border border-line bg-surface p-4">
        <strong>Budget Planner</strong>
        <Outlet />
      </div>
    </main>
  );
}
