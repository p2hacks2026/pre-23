import {
  addDoc,
  collection,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase/config";

// Create a room and return its ID.
export async function createRoom(memberIds) {
  const roomRef = await addDoc(collection(db, "rooms"), {
    memberIds,
    createdAt: serverTimestamp(),
  });

  return roomRef.id;
}

// Save one message in a room.
export async function saveMessage(roomId, { text, senderUid, emotionId }) {
  if (typeof text !== "string") {
    throw new Error("text must be a string");
  }

  if (typeof senderUid !== "string") {
    throw new Error("senderUid must be a string");
  }

  if (typeof emotionId !== "number") {
    throw new Error("emotionId must be a number");
  }

  const messagesRef = collection(db, "rooms", roomId, "messages");
  const messageRef = await addDoc(messagesRef, {
    text,
    senderUid,
    emotionId,
    createdAt: serverTimestamp(),
  });

  return messageRef.id;
}

// Load a room's messages from oldest to newest.
export async function loadMessages(roomId) {
  const messagesRef = collection(db, "rooms", roomId, "messages");
  const messagesQuery = query(messagesRef, orderBy("createdAt", "asc"));
  const snapshot = await getDocs(messagesQuery);

  return snapshot.docs.map((messageDoc) => ({
    id: messageDoc.id,
    ...messageDoc.data(),
  }));
}
