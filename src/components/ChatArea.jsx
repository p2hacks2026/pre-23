import { useEffect, useRef, useState } from 'react';

const MOOD_EMOJI_MAP = { 嬉しい: '😊', 怒ってる: '😠', 悲しい: '😢', 楽しい: '😆' };

function ChatArea({ isLeftOpen, isRightOpen, onToggleLeft, onToggleRight, activeFriend, messages, onSendMessage, selectedMood, selectedFont, selectedEffect }) {
  const [inputText, setInputText] = useState('');
  const messageListRef = useRef(null);

  useEffect(() => {
    if (messageListRef.current) {
      messageListRef.current.scrollTop = messageListRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!inputText.trim() || !activeFriend) return;
    onSendMessage(inputText);
    setInputText('');
  };

  return (
    <main className="chat-area">
      <header className="chat-header">
        <div className="header-left">
          {!isLeftOpen && <button type="button" className="icon-btn" onClick={onToggleLeft} title="左パネルを開く" aria-label="左パネルを開く">☰</button>}
          {activeFriend ? <>
            <div className="avatar small">{MOOD_EMOJI_MAP[activeFriend.status] ?? '🙂'}</div>
            <div><div className="chat-title">{activeFriend.name}</div><div className="chat-subtitle">現在の気分: {activeFriend.status}</div></div>
          </> : <div className="chat-title">フレンドが選択されていません</div>}
        </div>
        {!isRightOpen && <button type="button" className="pill-btn" onClick={onToggleRight}>🎨 カスタマイズ</button>}
      </header>

      <div className="message-list" style={{ fontFamily: selectedFont }} ref={messageListRef}>
        {!activeFriend ? <div className="empty-state"><div className="sticker-hero">👋</div><h3>トークするフレンドを追加しよう</h3><p>左パネルの「フレンド追加」から新しいフレンドを登録できます。</p></div>
          : messages.length === 0 ? <div className="empty-state"><div className="sticker-hero">🟨</div><h3>「{activeFriend.name}」とのトークをはじめよう</h3><p>いつもの気持ちに、今の気分をのせて送ってみよう。</p></div>
            : messages.map((message) => (
              <div key={message.id} className={`message-row ${message.sender === 'me' ? 'me' : ''}`}>
                <div className={`message-bubble mood-${message.mood}`}>
                  <span className="bubble-badge">{message.mood} ・ {message.effect}</span>
                  <p>{message.text}</p>
                </div>
              </div>
            ))}
      </div>

      <form className="message-input-area" onSubmit={handleSubmit}>
        <div className="input-tags"><span className="mini-tag">自分の気分: {selectedMood}</span><span className="mini-tag">エフェクト: {selectedEffect}</span></div>
        <div className="input-box">
          <input type="text" placeholder={activeFriend ? `${activeFriend.name}へメッセージを入力...` : 'フレンドを選択してください'} value={inputText} onChange={(event) => setInputText(event.target.value)} disabled={!activeFriend} />
          <button type="submit" className="send-btn" disabled={!activeFriend || !inputText.trim()}>送信</button>
        </div>
      </form>
    </main>
  );
}

export default ChatArea;
