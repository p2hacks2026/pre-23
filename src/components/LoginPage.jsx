import { useGoogleLogin } from '../hooks/useGoogleLogin';
import MoodIcon, { CURRENT_EMOTION } from './MoodIcon';
import appLogo from '../assets/Gemini_Generated_Image_y21kcoy21kcoy21k.png';
import './LoginPage.css';

const MOODS = [
  { label: '嬉しい', emotion: CURRENT_EMOTION.HAPPY },
  { label: '怒ってる', emotion: CURRENT_EMOTION.ANGRY },
  { label: '悲しい', emotion: CURRENT_EMOTION.SAD },
  { label: '楽しい', emotion: CURRENT_EMOTION.FUN },
];

export function LoginPage({ message, selectedMood, onSelectMood }) {
  const { login, loading, error } = useGoogleLogin();

  return (
    <main className="login-page">
      <section className="login-showcase" aria-labelledby="login-showcase-title">
        <div className="login-brand"><img className="login-brand-image" src={appLogo} alt="コトバノイロ" /></div>
        <div className="login-intro">
          <p className="login-kicker">今の気持ちを、そのままトークに。</p>
          <h1 id="login-showcase-title">今日の気分は？</h1>
          <p className="login-description">嬉しい日も、ちょっとモヤモヤする日も。<br />今の気分にぴったりの言葉で話そう。</p>
          <div className="login-mood-grid" role="group" aria-label="今日の気分を選択">
            {MOODS.map(({ label, emotion }) => (
              <button key={label} type="button" className={`login-mood-card login-mood-card--${emotion}${selectedMood === label ? ' is-selected' : ''}`} aria-pressed={selectedMood === label} onClick={() => onSelectMood(label)}>
                <MoodIcon currentEmotion={emotion} size={42} /><span>{label}</span>
              </button>
            ))}
          </div>
        </div>
        <p className="login-footer-copy">文字も、表情も、気分しだい。<br />あなただらしいトークをはじめよう。</p>
      </section>
      <section className="login-panel" aria-label="ログイン">
        <div className="login-card">
          <p className="login-eyebrow">♙ ログイン</p>
          <h2>トークをはじめよう</h2>
          <p className="login-card-copy">未来大アカウントでログインへ。</p>
          <button className="login-submit" type="button" onClick={login} disabled={loading}>{loading ? 'ログイン中…' : 'ログイン画面'} <span aria-hidden="true">→</span></button>
          <p className="login-domain">♙ fun.ac.jp のみご利用できます。</p>
          {(error || message) && <p className="login-error" role="alert">{error || message}</p>}
        </div>
      </section>
    </main>
  );
}
