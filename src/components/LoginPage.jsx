import { useState } from 'react';
import { useGoogleLogin } from '../hooks/useGoogleLogin';
import MoodIcon, { CURRENT_EMOTION } from './MoodIcon';
import './LoginPage.css';

const MOODS = [
  { label: '嬉しい', currentEmotion: CURRENT_EMOTION.HAPPY },
  { label: '怒ってる', currentEmotion: CURRENT_EMOTION.ANGRY },
  { label: '悲しい', currentEmotion: CURRENT_EMOTION.SAD },
  { label: '楽しい', currentEmotion: CURRENT_EMOTION.FUN },
];

function LoginMoodSelector({ selectedMood, onSelectMood }) {
  return (
    <div className="login-mood-grid" role="group" aria-label="今日の気分を選択">
      {MOODS.map(({ label, currentEmotion }) => (
        <button
          key={label}
          type="button"
          className={`login-mood-card login-mood-card--${currentEmotion}${selectedMood === label ? ' is-selected' : ''}`}
          aria-pressed={selectedMood === label}
          onClick={() => onSelectMood(label)}
        >
          <MoodIcon currentEmotion={currentEmotion} size={42} />
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}

function LoginCard({ message }) {
  const { login, loading, error } = useGoogleLogin();

  return (
    <section className="login-card" aria-labelledby="login-title">
      <p className="login-eyebrow"><span aria-hidden="true">♙</span> ログイン</p>
      <h2 id="login-title">トークをはじめよう</h2>
      <p className="login-card-copy">未来大学アカウントでログインへ。</p>
      <button className="login-submit" type="button" onClick={login} disabled={loading}>
        {loading ? 'ログイン中…' : 'ログイン画面'} <span aria-hidden="true">→</span>
      </button>
      <p className="login-domain"><span aria-hidden="true">♙</span> fun.ac.jp のみご利用できます。</p>
      {(error || message) && <p className="login-error" role="alert">{error || message}</p>}
    </section>
  );
}

export function LoginPage({ message, selectedMood, onSelectMood }) {
  const [localMood, setLocalMood] = useState(selectedMood ?? '嬉しい');
  const mood = selectedMood ?? localMood;
  const selectMood = (nextMood) => {
    setLocalMood(nextMood);
    onSelectMood?.(nextMood);
  };

  return (
    <main className="login-page">
      <section className="login-showcase" aria-labelledby="showcase-title">
        <div className="login-brand"><span className="login-brand-icon" aria-hidden="true">▤</span> トークアプリ</div>
        <div className="login-intro">
          <p className="login-kicker">今の気持ちを、そのままトークに。</p>
          <h1 id="showcase-title">今日の気分は？</h1>
          <p className="login-description">嬉しい日も、ちょっとモヤモヤする日も。<br />今の気分にぴったりの言葉で話そう。</p>
          <LoginMoodSelector selectedMood={mood} onSelectMood={selectMood} />
        </div>
        <p className="login-footer-copy">文字も、表情も、気分しだい。<br />あなただらしいトークをはじめよう。</p>
      </section>
      <section className="login-panel" aria-label="ログイン">
        <LoginCard message={message} />
      </section>
    </main>
  );
}
