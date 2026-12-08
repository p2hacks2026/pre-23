import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/config";

export async function getUserInfo(uid) {
  if (!uid) {
    throw new Error("ユーザーIDが指定されていません。");
  }

  const userRef = doc(db, "users", uid);
  const snapshot = await getDoc(userRef);

  return snapshot.exists() ? snapshot.data() : null;
}
