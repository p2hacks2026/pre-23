import angryIcon from "../assets/emotions/mood-angry.webp";
import funIcon from "../assets/emotions/mood-fun.webp";
import happyIcon from "../assets/emotions/mood-happy.webp";
import sadIcon from "../assets/emotions/mood-sad.webp";

const emotionThemes = Object.freeze({
  angry: {
    iconSrc: angryIcon,
    iconAlt: "怒りのアイコン",
    fontClass: "emotion-font emotion-font--angry",
  },
  fun: {
    iconSrc: funIcon,
    iconAlt: "楽しい気分のアイコン",
    fontClass: "emotion-font emotion-font--fun",
  },
  happy: {
    iconSrc: happyIcon,
    iconAlt: "うれしい気分のアイコン",
    fontClass: "emotion-font emotion-font--happy",
  },
  sad: {
    iconSrc: sadIcon,
    iconAlt: "悲しい気分のアイコン",
    fontClass: "emotion-font emotion-font--sad",
  },
});

export const EMOTION_IDS = Object.freeze(Object.keys(emotionThemes));

export function getEmotionTheme(emotionId) {
  if (emotionId === undefined || emotionId === null || emotionId === "") {
    return { status: "unselected" };
  }

  const isKnownEmotionId =
    typeof emotionId === "string" &&
    Object.prototype.hasOwnProperty.call(emotionThemes, emotionId);

  if (!isKnownEmotionId) {
    return { status: "invalid", emotionId };
  }

  const theme = emotionThemes[emotionId];

  return {
    status: "selected",
    theme: {
      emotionId,
      ...theme,
    },
  };
}
