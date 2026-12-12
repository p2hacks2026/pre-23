import {
  addDoc,
  arrayRemove,
  collection,
  doc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "../firebase/config";
import { createMessage } from "../models/message";

function directRoomId(firstUid, secondUid) {
  return `direct:${[firstUid, secondUid]
    .sort()
    .map((uid) => encodeURIComponent(uid))
    .join(":")}`;
}

export async function createOrGetDirectRoom(currentUid, friendUid) {
  if (typeof currentUid !== "string" || !currentUid.trim()
      || typeof friendUid !== "string" || !friendUid.trim()
      || currentUid === friendUid) {
    throw new Error("フレンドのユーザーIDが正しくありません。");
  }

  const memberIds = [currentUid, friendUid].sort();
  const roomId = directRoomId(currentUid, friendUid);
  await setDoc(
    doc(db, "rooms", roomId),
    { memberIds, createdAt: serverTimestamp() },
    { merge: true }
  );
  return roomId;
}

export async function leaveRoom(roomId, uid) {
  if (typeof roomId !== "string" || !roomId.trim()
      || typeof uid !== "string" || !uid.trim()) {
    throw new Error("ルームIDまたはユーザーIDが正しくありません。");
  }

  await updateDoc(doc(db, "rooms", roomId), {
    memberIds: arrayRemove(uid),
  });
}

export function subscribeToUserRooms(uid, onRooms, onError) {
  const roomsQuery = query(
    collection(db, "rooms"),
    where("memberIds", "array-contains", uid)
  );
  return onSnapshot(
    roomsQuery,
    (snapshot) => {
      onRooms(snapshot.docs.map((roomDoc) => ({
        id: roomDoc.id,
        ...roomDoc.data(),
      })));
    },
    onError
  );
}

export async function saveMessage(roomId, message) {
  if (typeof roomId !== "string" || !roomId.trim()) {
    throw new Error("ルームIDが指定されていません。");
  }

  const messagesRef = collection(db, "rooms", roomId, "messages");
  const messageRef = await addDoc(messagesRef, {
    ...createMessage(message),
    createdAt: serverTimestamp(),
  });

  return messageRef.id;
}

export async function loadMessages(roomId) {
  const messagesRef = collection(db, "rooms", roomId, "messages");
  const messagesQuery = query(messagesRef, orderBy("createdAt", "asc"));
  const snapshot = await getDocs(messagesQuery);

  return snapshot.docs.map((messageDoc) => ({
    id: messageDoc.id,
    ...messageDoc.data(),
  }));
}

export function subscribeToMessages(roomId, onMessages, onError) {
  const messagesRef = collection(db, "rooms", roomId, "messages");
  const messagesQuery = query(messagesRef, orderBy("createdAt", "asc"));
  return onSnapshot(
    messagesQuery,
    (snapshot) => {
      onMessages(snapshot.docs.map((messageDoc) => ({
        id: messageDoc.id,
        ...messageDoc.data(),
      })));
    },
    onError
  );
}
