const MOOD_BY_EMOTION = {
  1: "嬉しい",
  2: "怒ってる",
  3: "悲しい",
  4: "楽しい",
};

export function createMessage({ text, senderUid, emotionId, font }) {
  if (typeof text !== "string" || text.trim() === "") {
    throw new Error("メッセージを入力してください。");
  }
  if (text.trim().length > 2000) {
    throw new Error("メッセージは2000文字以内で入力してください。");
  }
  if (typeof senderUid !== "string" || senderUid.trim() === "") {
    throw new Error("送信者が指定されていません。");
  }
  if (!Number.isInteger(emotionId) || !MOOD_BY_EMOTION[emotionId]) {
    throw new Error("気分が正しく指定されていません。");
  }
  if (typeof font !== "string") {
    throw new Error("フォントが正しく指定されていません。");
  }

  return { text: text.trim(), senderUid, emotionId, font };
}

export function getMessageMood(emotionId) {
  return MOOD_BY_EMOTION[emotionId] ?? "嬉しい";
}