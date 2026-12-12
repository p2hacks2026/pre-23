import { useAuthUser } from "../hooks/useAuthUser";
import { useCallback, useState } from "react";
import { LoginPage } from "./LoginPage";

export function AuthGate({ children }) {
  const { user, message } = useAuthUser();
  const [selectedMood, setSelectedMood] = useState('嬉しい');
  const [hasSelectedMood, setHasSelectedMood] = useState(false);
  const clearSelectedMood = useCallback(() => setHasSelectedMood(false), []);
  const handleSelectMood = (mood) => {
    setSelectedMood(mood);
    setHasSelectedMood(true);
  };

  if (user === undefined) return <p>読み込み中...</p>;
  if (user === null) return <LoginPage message={message} selectedMood={selectedMood} onSelectMood={handleSelectMood} />;
  return typeof children === "function"
    ? children(user, selectedMood, hasSelectedMood, clearSelectedMood)
    : children;
}
