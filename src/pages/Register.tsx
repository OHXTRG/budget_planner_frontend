import { Link, useNavigate } from 'react-router-dom';
import Field from '../components/Field';

export default function Register() {
  const navigate = useNavigate();
  return (
    <>
      <h1 className="mb-3 mt-2 text-2xl font-bold">Create your account</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          navigate('/plan'); // TODO: call the register API / thunk, then go to plan setup
        }}
      >
        <Field id="name" label="Name" autoComplete="name" required />
        <Field id="email" label="Email" type="email" autoComplete="email" required />
        <Field id="password" label="Password (6+ characters)" type="password" autoComplete="new-password" minLength={6} required />
        <button className="btn">Register</button>
      </form>
      <p className="mt-3 text-mut">
        Already registered?{' '}
        <Link to="/login" className="text-ac">
          Log in
        </Link>
      </p>
    </>
  );
}
