import { useGoogleLogin } from "../hooks/useGoogleLogin";

export function LoginPage({ message }) {
  const { login, loading, error } = useGoogleLogin();

  return (
    <div>
      <button onClick={login} disabled={loading}>ログイン（仮）</button>
      {(error || message) && <p>{error || message}</p>}
    </div>
  );
}