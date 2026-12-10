import happyIcon from '../assets/emotions/mood-happy.webp';
import angryIcon from '../assets/emotions/mood-angry.webp';
import sadIcon from '../assets/emotions/mood-sad.webp';
import funIcon from '../assets/emotions/mood-fun.webp';

const MOOD_ICONS = {
  嬉しい: { src: happyIcon, alt: '嬉しい顔と緑色の感嘆符' },
  怒ってる: { src: angryIcon, alt: '怒った顔と赤色の感嘆符' },
  悲しい: { src: sadIcon, alt: '悲しい顔と青色の感嘆符' },
  楽しい: { src: funIcon, alt: '楽しい顔とオレンジ色の感嘆符' },
};

function MoodIcon({ mood = '嬉しい', size = 32, className = '' }) {
  const icon = MOOD_ICONS[mood] ?? MOOD_ICONS.嬉しい;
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
