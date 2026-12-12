import { useAuthUser } from "../hooks/useAuthUser";
import { LoginPage } from "./LoginPage";

export function AuthGate({ children }) {
  const { user, message } = useAuthUser();

  if (user === undefined) return <p>読み込み中...</p>;
  if (user === null) return <LoginPage message={message} />;
  return typeof children === "function" ? children(user) : children;
}