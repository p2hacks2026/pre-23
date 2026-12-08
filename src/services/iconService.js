import angryIcon from "../assets/emotions/angry.png";
import funIcon from "../assets/emotions/fun.jpg";
import happyIcon from "../assets/emotions/happy.jpg";
import sadIcon from "../assets/emotions/sad.jpg";

const emotionIcons = {
  angry: { src: angryIcon, alt: "怒" },
  fun: { src: funIcon, alt: "楽" },
  happy: { src: happyIcon, alt: "喜" },
  sad: { src: sadIcon, alt: "哀" },
};

export function getIconByEmotionId(emotionId) {
  return emotionIcons[emotionId] ?? null;
}
