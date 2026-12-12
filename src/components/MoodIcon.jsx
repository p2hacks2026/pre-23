import happyIcon from '../assets/emotions/mood-happy.webp';
import angryIcon from '../assets/emotions/mood-angry.webp';
import sadIcon from '../assets/emotions/mood-sad.webp';
import funIcon from '../assets/emotions/mood-fun.webp';

export const CURRENT_EMOTION = Object.freeze({
  HAPPY: 1,
  ANGRY: 2,
  SAD: 3,
  FUN: 4,
});

const CURRENT_EMOTION_BY_MOOD = Object.freeze({
  嬉しい: CURRENT_EMOTION.HAPPY,
  怒ってる: CURRENT_EMOTION.ANGRY,
  悲しい: CURRENT_EMOTION.SAD,
  楽しい: CURRENT_EMOTION.FUN,
  嬉しい: CURRENT_EMOTION.HAPPY,
  怒ってる: CURRENT_EMOTION.ANGRY,
  悲しい: CURRENT_EMOTION.SAD,
  楽しい: CURRENT_EMOTION.FUN,
});

export function getCurrentEmotion(mood) {
  return CURRENT_EMOTION_BY_MOOD[mood] ?? CURRENT_EMOTION.HAPPY;
}

const MOOD_ICONS = {
  [CURRENT_EMOTION.HAPPY]: { src: happyIcon, alt: '嬉しい顔と緑色の感嘆符' },
  [CURRENT_EMOTION.ANGRY]: { src: angryIcon, alt: '怒った顔と赤色の感嘆符' },
  [CURRENT_EMOTION.SAD]: { src: sadIcon, alt: '悲しい顔と青色の感嘆符' },
  [CURRENT_EMOTION.FUN]: { src: funIcon, alt: '楽しい顔とオレンジ色の感嘆符' },
};

function MoodIcon({ currentEmotion = CURRENT_EMOTION.HAPPY, size = 32, className = '' }) {
  const icon = MOOD_ICONS[currentEmotion] ?? MOOD_ICONS[CURRENT_EMOTION.HAPPY];
  return (
    <img
      className={`mood-icon ${className}`.trim()}
      src={icon.src}
      alt={icon.alt}
      width={size}
      height={size}
      draggable="false"
    />
  );
}

export default MoodIcon;

