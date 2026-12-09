import angryIcon from "../assets/emotions/angry.png";
import funIcon from "../assets/emotions/fun.jpg";
import happyIcon from "../assets/emotions/happy.jpg";
import sadIcon from "../assets/emotions/sad.jpg";
import { getEmotionTheme } from "../utils/emotionTheme";

const emotionImages = {
  angry: angryIcon,
  fun: funIcon,
  happy: happyIcon,
  sad: sadIcon,
};

export function getIconByEmotionId(emotionId) {
  const theme = getEmotionTheme(emotionId);
  if (!theme) {
    return null;
  }

  return {
    ...theme,
    iconSrc: emotionImages[emotionId],
  };
}
