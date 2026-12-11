import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth, logout } from "../firebase/auth";

const ALLOWED_DOMAIN = "@fun.ac.jp";

export function useAuthUser() {
  const [user, setUser] = useState(undefined); // undefined = 確認中
  const [message, setMessage] = useState("");

  useEffect(() => {
    return onAuthStateChanged(auth, (u) => {
      if (u && !(u.emailVerified && u.email?.endsWith(ALLOWED_DOMAIN))) {
        setMessage("学内アカウントでログインしてください");
        logout();
        return;
      }
      if (u) setMessage("");
      setUser(u);
    });
  }, []);

  return { user, message };
}