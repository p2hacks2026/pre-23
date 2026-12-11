import { useState } from 'react';
import { FirebaseError } from 'firebase/app';
import { loginWithGoogle } from '../firebase/auth';

export function useGoogleLogin() {
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const login = async () => {
        setError("");
        setLoading(true);
        try {
            await loginWithGoogle();
        } catch (e) {
            const code = e instanceof FirebaseError ? e.code : "";
            if (code === "auth/popup-closed-by-user") return;
            if (code === "auth/popup-blocked") setError("ポップアップが許可されていません");
            else setError("ログインに失敗しました");
        } finally {
            setLoading(false);

        }
    };

    return { login, error, loading };
}