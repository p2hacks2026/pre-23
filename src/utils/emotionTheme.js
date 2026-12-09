export const EMOTION_IDS = Object.freeze(["angry", "fun", "happy", "sad"]);

const emotionLabels = {
  angry: "怒りのアイコン",
  fun: "楽しい気分のアイコン",
  happy: "うれしい気分のアイコン",
  sad: "悲しい気分のアイコン",
};

export function getEmotionTheme(emotionId) {
  if (!EMOTION_IDS.includes(emotionId)) {
    return null;
  }

  return {
    emotionId,
    iconAlt: emotionLabels[emotionId],
    fontClass: `emotion-font emotion-font--${emotionId}`,
  };
}
