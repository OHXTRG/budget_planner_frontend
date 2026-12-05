import { Navigate, Route, Routes } from 'react-router-dom';
import AppShell from './components/AppShell';
import AuthLayout from './components/AuthLayout';
import AddTransaction from './pages/AddTransaction';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Plan from './pages/Plan';
import Register from './pages/Register';
import Transactions from './pages/Transactions';

export default function App() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>
      <Route element={<AppShell />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/transactions" element={<Transactions />} />
        <Route path="/transactions/new" element={<AddTransaction />} />
        <Route path="/plan" element={<Plan />} />
      </Route>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
