import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
} from "firebase/firestore";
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

export async function ensureUserDocument(authUser) {
  const uid = authUser?.uid;
  const ref = userRef(uid);
  const snapshot = await getDoc(ref);
  const email = typeof authUser.email === "string" ? authUser.email.toLowerCase() : "";

  if (snapshot.exists()) {
    const existingUser = snapshot.data();
    const updates = {};
    if (email && existingUser.email !== email) updates.email = email;
    if (!existingUser.name && authUser.displayName) updates.name = authUser.displayName;
    if (Object.keys(updates).length > 0) {
      await setDoc(ref, updates, { merge: true });
    }
    return { ...existingUser, ...updates, uid };
  }

  const initialUser = {
    uid,
    name: authUser.displayName ?? "",
    email,
    createdAt: serverTimestamp(),
  };

  await setDoc(ref, initialUser);
  return initialUser;
}

export async function searchUsersByEmail(prefix, currentUid) {
  if (typeof prefix !== "string" || prefix.trim().length < 3) {
    throw new Error("メールアドレスを3文字以上入力してください。");
  }
  if (typeof currentUid !== "string" || currentUid.trim() === "") {
    throw new Error("ログインユーザーが確認できません。");
  }

  const normalizedPrefix = prefix.trim().toLowerCase();
  const usersQuery = query(
    collection(db, "users"),
    where("email", ">=", normalizedPrefix),
    where("email", "<=", `${normalizedPrefix}\uf8ff`),
    limit(10)
  );
  const snapshot = await getDocs(usersQuery);
  return snapshot.docs
    .map((userDoc) => ({ ...userDoc.data(), uid: userDoc.id }))
    .filter((user) => user.uid !== currentUid);
}

export async function getUser(uid) {
  const snapshot = await getDoc(userRef(uid));
  return snapshot.exists() ? { ...snapshot.data(), uid } : null;
}
