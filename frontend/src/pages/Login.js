import AuthForm from '../components/AuthForm';

export default function LoginPage({ setUser }) {
  return <AuthForm type="login" setUser={setUser} />;
}