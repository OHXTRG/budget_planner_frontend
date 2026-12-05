import { Link, useNavigate } from 'react-router-dom';
import Field from '../components/Field';

export default function Login() {
  const navigate = useNavigate();
  return (
    <>
      <h1 className="mb-3 mt-2 text-2xl font-bold">Welcome back</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          navigate('/dashboard'); // TODO: call the login API / thunk, then navigate
        }}
      >
        <Field id="email" label="Email" type="email" autoComplete="email" required />
        <Field id="password" label="Password" type="password" autoComplete="current-password" required />
        <button className="btn">Log in</button>
      </form>
      <p className="mt-3 text-mut">
        New here?{' '}
        <Link to="/register" className="text-ac">
          Create an account
        </Link>
      </p>
    </>
  );
}
