import MoodIcon from './MoodIcon';

const MOODS = [
  { label: '嬉しい', color: '#e2f5c8' },
  { label: '怒ってる', color: '#fad4d4' },
  { label: '悲しい', color: '#d4e8fa' },
  { label: '楽しい', color: '#fdf0c2' },
];
const MOOD_FONTS = [
  { mood: '嬉しい', label: 'キウイ丸', value: "'Kiwi Maru', serif" },
  { mood: '怒ってる', label: 'Stick', value: "'Stick', sans-serif" },
  { mood: '悲しい', label: 'Klee One', value: "'Klee One', sans-serif" },
  { mood: '楽しい', label: 'はちまるポップ', value: "'Hachi Maru Pop', sans-serif" },
];

function RightPanel({ onClose, selectedMood, setSelectedMood, selectedFont }) {
  return (
    <aside className="right-panel">
      <div className="panel-header"><h3>トークのカスタマイズ</h3><button type="button" className="icon-btn" onClick={onClose} title="右パネルを閉じる" aria-label="右パネルを閉じる">▶</button></div>

      <section className="panel-section">
        <label className="section-label">自分の気分（送信メッセージ）</label>
        <div className="mood-grid">
          {MOODS.map((mood) => <button key={mood.label} type="button" className={`mood-card ${selectedMood === mood.label ? 'active' : ''}`} style={{ backgroundColor: mood.color }} aria-pressed={selectedMood === mood.label} onClick={() => setSelectedMood(mood.label)}><MoodIcon mood={mood.label} size={48} /><span>{mood.label}</span></button>)}
        </div>
      </section>

      <section className="panel-section">
        <label className="section-label">フォント</label>
        <p className="font-note">気分に合わせて自動で切り替わります</p>
        <div className="font-options">
          {MOOD_FONTS.map((font) => (
            <div key={font.mood} className={`font-option ${selectedMood === font.mood ? 'active' : ''}`} style={{ fontFamily: font.value }} aria-current={selectedMood === font.mood ? 'true' : undefined}>
              <span className="font-sample">Aa</span><span>{font.label}</span>{selectedMood === font.mood && <span className="font-check">✓</span>}
            </div>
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
