import { useState } from "react";
import { useAuthUser } from "../hooks/useAuthUser";
import { LoginPage } from "./LoginPage";

export function AuthGate({ children }) {
  const { user, message } = useAuthUser();
  const [selectedMood, setSelectedMood] = useState("嬉しい");

  if (user === undefined) return <p>読み込み中...</p>;
  if (user === null) return <LoginPage message={message} selectedMood={selectedMood} onSelectMood={setSelectedMood} />;
  return typeof children === 'function' ? children(selectedMood) : children;
}
