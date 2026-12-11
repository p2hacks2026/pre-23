import { useState } from 'react';
import MoodIcon, { CURRENT_EMOTION, getCurrentEmotion } from './MoodIcon';

const MOODS = [
  { label: '嬉しい', currentEmotion: CURRENT_EMOTION.HAPPY, color: '#e2f5c8' },
  { label: '怒ってる', currentEmotion: CURRENT_EMOTION.ANGRY, color: '#fad4d4' },
  { label: '悲しい', currentEmotion: CURRENT_EMOTION.SAD, color: '#d4e8fa' },
  { label: '楽しい', currentEmotion: CURRENT_EMOTION.FUN, color: '#fdf0c2' },
];
const MOOD_FONTS = [
  { mood: '嬉しい', label: 'キウイ丸', value: "'Kiwi Maru', serif" },
  { mood: '怒ってる', label: 'Stick', value: "'Stick', sans-serif" },
  { mood: '悲しい', label: 'Klee One', value: "'Klee One', sans-serif" },
  { mood: '楽しい', label: 'はちまるポップ', value: "'Hachi Maru Pop', sans-serif" },
];

function RightPanel({ onClose, selectedMood, onSelectMood, selectedFont, setSelectedFont }) {
  const [currentEmotion, setCurrentEmotion] = useState(() => getCurrentEmotion(selectedMood));

  const handleSelectMood = (mood) => {
    setCurrentEmotion(mood.currentEmotion);
    onSelectMood(mood.label);
  };

  return (
    <aside className="right-panel">
      <div className="panel-header"><h3>トークのカスタマイズ</h3><button type="button" className="icon-btn" onClick={onClose} title="右パネルを閉じる" aria-label="右パネルを閉じる">▶</button></div>

      <section className="panel-section">
        <label className="section-label">自分の気分（送信メッセージ）</label>
        <div className="mood-grid">
          {MOODS.map((mood) => <button key={mood.label} type="button" className={`mood-card ${selectedMood === mood.label ? 'active' : ''}`} style={{ backgroundColor: mood.color }} aria-pressed={selectedMood === mood.label} onClick={() => handleSelectMood(mood)}><MoodIcon currentEmotion={selectedMood === mood.label ? currentEmotion : mood.currentEmotion} size={48} /><span>{mood.label}</span></button>)}
        </div>
      </section>

      <section className="panel-section">
        <label className="section-label">フォント</label>
        <p className="font-note">気分に合わせて自動で切り替わります。手動でも選べます。</p>
        <div className="font-options" role="radiogroup" aria-label="フォントを選択">
          {MOOD_FONTS.map((font) => (
            <button key={font.mood} type="button" role="radio" aria-checked={selectedFont === font.value} className={`font-option ${selectedFont === font.value ? 'active' : ''}`} style={{ fontFamily: font.value }} onClick={() => setSelectedFont(font.value)}>
              <span className="font-sample">Aa</span><span>{font.label}</span>{selectedFont === font.value && <span className="font-check">✓</span>}
            </button>
          ))}
        </div>
      </section>

      <section className="panel-section">
        <label className="section-label">メッセージプレビュー</label>
        <div className="preview-box" style={{ fontFamily: selectedFont }}><div className="preview-bubble">こんにちは！</div><div className="preview-meta">選んだフォントがメッセージに反映されます。</div></div>
      </section>
    </aside>
  );
}

export default RightPanel;
