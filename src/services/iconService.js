import { getEmotionTheme } from "../utils/emotionTheme";

export function getIconByEmotionId(emotionId) {
  return getEmotionTheme(emotionId);
}
