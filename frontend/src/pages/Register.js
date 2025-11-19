import AuthForm from '../components/AuthForm';

export default function RegisterPage({ setUser }) {
  return <AuthForm type="register" setUser={setUser} />;
}