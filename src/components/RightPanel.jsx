const MOODS = [
  { label: '嬉しい', emoji: '😊', color: '#e2f5c8' },
  { label: '怒ってる', emoji: '😠', color: '#fad4d4' },
  { label: '悲しい', emoji: '😢', color: '#d4e8fa' },
  { label: '楽しい', emoji: '😆', color: '#fdf0c2' },
];
const EFFECTS = ['キラキラ', 'ふわふわ', 'ドキドキ', 'なし'];

function RightPanel({ onClose, selectedMood, setSelectedMood, selectedFont, setSelectedFont, selectedEffect, setSelectedEffect, activeFriend, onChangeFriendMood }) {
  return (
    <aside className="right-panel">
      <div className="panel-header"><h3>トークのカスタマイズ</h3><button type="button" className="icon-btn" onClick={onClose} title="右パネルを閉じる" aria-label="右パネルを閉じる">▶</button></div>

      <section className="panel-section">
        <label className="section-label">自分の気分（送信メッセージ）</label>
        <div className="mood-grid">
          {MOODS.map((mood) => <button key={mood.label} type="button" className={`mood-card ${selectedMood === mood.label ? 'active' : ''}`} style={{ backgroundColor: mood.color }} aria-pressed={selectedMood === mood.label} onClick={() => setSelectedMood(mood.label)}><span className="mood-emoji">{mood.emoji}</span><span>{mood.label}</span></button>)}
        </div>
      </section>

      {activeFriend && <section className="panel-section">
        <label className="section-label" htmlFor="friend-mood">{activeFriend.name} の気分</label>
        <select id="friend-mood" className="select-box" value={activeFriend.status} onChange={(event) => onChangeFriendMood(activeFriend.id, event.target.value)}>
          {MOODS.map((mood) => <option key={mood.label} value={mood.label}>{mood.emoji} {mood.label}</option>)}
        </select>
      </section>}

      <section className="panel-section">
        <label className="section-label" htmlFor="chat-font">フォント</label>
        <select id="chat-font" className="select-box" value={selectedFont} onChange={(event) => setSelectedFont(event.target.value)}>
          <option value="sans-serif">ゴシック体（標準）</option><option value="serif">明朝体</option><option value="monospace">等幅フォント</option>
        </select>
      </section>

      <section className="panel-section">
        <label className="section-label">エフェクト</label>
        <div className="effect-grid">{EFFECTS.map((effect) => <button key={effect} type="button" className={`effect-btn ${selectedEffect === effect ? 'active' : ''}`} aria-pressed={selectedEffect === effect} onClick={() => setSelectedEffect(effect)}>{effect}</button>)}</div>
      </section>

      <section className="panel-section">
        <label className="section-label">プレビュー</label>
        <div className="preview-box" style={{ fontFamily: selectedFont }}><div className="preview-meta">{selectedMood} ・ {selectedEffect}</div><div className="preview-bubble">こんにちは！</div></div>
      </section>
    </aside>
  );
}

export default RightPanel;
