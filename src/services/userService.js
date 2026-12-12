import {
  deleteField,
  doc,
  getDoc,
  runTransaction,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { db } from "../firebase/config";

const FRIEND_ID_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const FRIEND_ID_LENGTH = 8;
const FRIEND_ID_PATTERN = /^[A-HJ-NP-Z2-9]{8}$/;

const userRef = (uid) => {
  if (typeof uid !== "string" || uid.trim() === "") {
    throw new Error("ユーザーIDが指定されていません。");
  }

  return doc(db, "users", uid);
};

function createFriendIdCandidate() {
  const randomBytes = new Uint8Array(FRIEND_ID_LENGTH);
  crypto.getRandomValues(randomBytes);

  return Array.from(
    randomBytes,
    (byte) => FRIEND_ID_ALPHABET[byte % FRIEND_ID_ALPHABET.length]
  ).join("");
}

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
  const profileRef = userRef(uid);

  return runTransaction(db, async (transaction) => {
    const profileSnapshot = await transaction.get(profileRef);
    const existingUser = profileSnapshot.exists() ? profileSnapshot.data() : {};

    let friendId = typeof existingUser.friendId === "string"
      && FRIEND_ID_PATTERN.test(existingUser.friendId)
      ? existingUser.friendId
      : null;
    let friendIdRef = friendId ? doc(db, "friendIds", friendId) : null;
    let friendIdSnapshot = friendIdRef
      ? await transaction.get(friendIdRef)
      : null;
    let shouldCreateFriendId = false;

    if (friendIdSnapshot?.exists()) {
      if (friendIdSnapshot.data().uid !== uid) {
        friendId = null;
        friendIdRef = null;
        friendIdSnapshot = null;
      }
    } else if (friendId) {
      shouldCreateFriendId = true;
    }

    for (let attempt = 0; !friendId && attempt < 5; attempt += 1) {
      const candidate = createFriendIdCandidate();
      const candidateRef = doc(db, "friendIds", candidate);
      const candidateSnapshot = await transaction.get(candidateRef);

      if (!candidateSnapshot.exists()) {
        friendId = candidate;
        friendIdRef = candidateRef;
        shouldCreateFriendId = true;
      }
    }

    if (!friendId || !friendIdRef) {
      throw new Error("フレンドIDを発行できませんでした。もう一度お試しください。");
    }

    if (shouldCreateFriendId) {
      transaction.set(friendIdRef, { uid });
    }

    const profileUpdates = {};
    if (existingUser.uid !== uid) profileUpdates.uid = uid;
    if (existingUser.friendId !== friendId) profileUpdates.friendId = friendId;
    if (Object.prototype.hasOwnProperty.call(existingUser, "email")) {
      profileUpdates.email = deleteField();
    }
    if (!existingUser.name && authUser.displayName) {
      profileUpdates.name = authUser.displayName;
    }
    if (!profileSnapshot.exists()) {
      profileUpdates.name = authUser.displayName ?? "";
      profileUpdates.createdAt = serverTimestamp();
    }

    if (Object.keys(profileUpdates).length > 0) {
      transaction.set(profileRef, profileUpdates, { merge: true });
    }

    const user = { ...existingUser, uid, friendId };
    if (!user.name && authUser.displayName) user.name = authUser.displayName;
    if (!profileSnapshot.exists()) user.name = authUser.displayName ?? "";
    delete user.email;

    return user;
  });
}

export async function searchUsersByFriendId(input, currentUid) {
  if (typeof currentUid !== "string" || currentUid.trim() === "") {
    throw new Error("ログインユーザーが確認できません。");
  }

  const friendId = typeof input === "string" ? input.trim().toUpperCase() : "";
  if (!FRIEND_ID_PATTERN.test(friendId)) {
    throw new Error("8文字のフレンドIDを入力してください。");
  }

  const friendIdSnapshot = await getDoc(doc(db, "friendIds", friendId));
  if (!friendIdSnapshot.exists()) return [];

  const targetUid = friendIdSnapshot.data().uid;
  if (typeof targetUid !== "string" || targetUid === currentUid) return [];

  const targetUser = await getUser(targetUid);
  if (!targetUser || targetUser.friendId !== friendId) return [];

  return [targetUser];
}

export async function getUser(uid) {
  const snapshot = await getDoc(userRef(uid));
  if (!snapshot.exists()) return null;

  const user = snapshot.data();
  delete user.email;
  return { ...user, uid };
}
