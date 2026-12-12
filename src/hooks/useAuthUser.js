import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth, logout } from "../firebase/auth";
import { ensureUserDocument } from "../services/userService";

const ALLOWED_DOMAIN = "@fun.ac.jp";

export function useAuthUser() {
  const [user, setUser] = useState(undefined); // undefined = 確認中
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;

    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      if (!active) return;

      if (!u) {
        setUser(null);
        return;
      }

      if (u && !(u.emailVerified && u.email?.endsWith(ALLOWED_DOMAIN))) {
        setMessage("学内アカウントでログインしてください");
        setUser(null);
        logout().catch((error) => {
          console.error("ログアウトに失敗しました", error);
        });
        return;
      }

      setUser(u);
      setMessage("");

      try {
        const profile = await ensureUserDocument(u);
        if (active) {
          setUser((currentUser) => (
            currentUser?.uid === u.uid
              ? { ...currentUser, ...profile }
              : currentUser
          ));
        }
      } catch (error) {
        console.error("Firestoreへのユーザー登録に失敗しました", error);
        if (active) {
          setMessage("ユーザー情報を保存できませんでした。通信状態を確認してください。");
        }
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  return { user, message };
}
