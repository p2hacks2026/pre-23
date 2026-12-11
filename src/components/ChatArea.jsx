import { useEffect, useRef, useState } from 'react';
import MoodIcon, { getCurrentEmotion } from './MoodIcon';

function ChatArea({ isLeftOpen, isRightOpen, onToggleLeft, onToggleRight, activeFriend, messages, onSendMessage, selectedMood, selectedFont }) {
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
            <div className="avatar small"><MoodIcon currentEmotion={getCurrentEmotion(activeFriend.status)} size={48} /></div>
            <div><div className="chat-title">{activeFriend.name}</div><div className="chat-subtitle">現在の気分: {activeFriend.status}</div></div>
          </> : <div className="chat-title">フレンドが選択されていません</div>}
        </div>
        {!isRightOpen && <button type="button" className="pill-btn" onClick={onToggleRight}>🎨 カスタマイズ</button>}
      </header>

      <div className="message-list" style={{ fontFamily: selectedFont }} ref={messageListRef}>
        {!activeFriend ? <div className="empty-state"><div className="sticker-hero">👋</div><h3>トークするフレンドを追加しよう</h3><p>左パネルの「フレンド追加」から新しいフレンドを登録できます。</p></div>
          : messages.length === 0 ? <div className="empty-state"><div className="sticker-hero sticker-hero--card"><MoodIcon currentEmotion={getCurrentEmotion(activeFriend.status)} size={96} /></div><h3>「{activeFriend.name}」とのトークをはじめよう</h3><p>いつもの言葉に、今の気分をのせて。</p><div className="empty-hint">✧　右のパネルで、気分や文字をカスタマイズできます</div></div>
            : messages.map((message) => (
              <div key={message.id} className={`message-row ${message.sender === 'me' ? 'me' : ''}`}>
                <div className={`message-bubble mood-${message.mood}`} style={{ fontFamily: message.font ?? selectedFont }}>
                  <div className="bubble-mood">
                    <MoodIcon currentEmotion={getCurrentEmotion(message.mood)} size={34} />
                    <span className="bubble-badge">{message.mood}</span>
                  </div>
                  <p>{message.text}</p>
                </div>
              </div>
            ))}
      </div>

      <form className="message-input-area" onSubmit={handleSubmit}>
        <div className="input-tags"><span className={`mini-tag mood-tag-${selectedMood}`}>気分: {selectedMood}</span><span className="mini-tag">フォント: {selectedFont.split(',')[0].replaceAll("'", '').trim()}</span></div>
        <div className="input-box">
          <input type="text" placeholder={activeFriend ? `${activeFriend.name}へメッセージを入力...` : 'フレンドを選択してください'} value={inputText} onChange={(event) => setInputText(event.target.value)} disabled={!activeFriend} />
          <button type="submit" className="send-btn" disabled={!activeFriend || !inputText.trim()}>送信</button>
        </div>
      </form>
    </main>
  );
}

export default ChatArea;
