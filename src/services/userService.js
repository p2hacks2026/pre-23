import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { db } from "../firebase/config";

const userRef = (uid) => {
  if (typeof uid !== "string" || uid.trim() === "") {
    throw new Error("ユーザーIDが指定されていません。");
  }

  return doc(db, "users", uid);
};

export function updateCurrentEmotion(uid, currentEmotion) {
  if (!Number.isInteger(currentEmotion)) {
    throw new Error("currentEmotionは整数で指定してください。");
  }

  return setDoc(
    userRef(uid),
    { currentEmotion, updatedAt: serverTimestamp() },
    { merge: true }
  );
}

export function updateName(uid, name) {
  if (typeof name !== "string") {
    throw new Error("nameは文字列で指定してください。");
  }

  return setDoc(
    userRef(uid),
    { name, updatedAt: serverTimestamp() },
    { merge: true }
  );
}

export async function getUser(uid) {
  const snapshot = await getDoc(userRef(uid));
  return snapshot.exists() ? { ...snapshot.data(), uid } : null;
}
