import { useEffect, useRef, useState } from 'react';
import MoodIcon, { getCurrentEmotion } from './MoodIcon';
import { getMessageMood } from '../models/message';

function ChatArea({
  isLeftOpen,
  isRightOpen,
  onToggleLeft,
  onToggleRight,
  activeFriend,
  currentUserId,
  messages,
  onSendMessage,
  selectedMood,
  selectedFont,
  notice,
}) {
  const [inputText, setInputText] = useState('');
  const [sending, setSending] = useState(false);
  const messageListRef = useRef(null);
  const canSend = activeFriend?.memberCount === 2;

  useEffect(() => {
    if (messageListRef.current) {
      messageListRef.current.scrollTop = messageListRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!inputText.trim() || !canSend || sending) return;

    setSending(true);
    try {
      const sent = await onSendMessage(inputText);
      if (sent) setInputText('');
    } finally {
      setSending(false);
    }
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
        {!activeFriend ? (
          <div className="empty-state"><div className="sticker-hero">👋</div><h3>トークするフレンドを追加しよう</h3><p>左パネルからユーザーを検索してフレンドに追加できます。</p></div>
        ) : !canSend ? (
          <div className="empty-state"><div className="sticker-hero">👋</div><h3>このフレンドはルームから退出しました</h3><p>もう一度追加すると、新しいルームで会話できます。</p></div>
        ) : messages.length === 0 ? (
          <div className="empty-state">
            <div className="sticker-hero sticker-hero--card"><MoodIcon currentEmotion={getCurrentEmotion(activeFriend.status)} size={96} /></div>
            <h3>「{activeFriend.name}」とのトークをはじめよう</h3>
            <p>いつもの言葉に、今の気分をのせて。</p>
            <div className="empty-hint">✧ 右のパネルで、気分や文字をカスタマイズできます</div>
          </div>
        ) : messages.map((message) => {
          const mood = getMessageMood(message.emotionId);
          return (
            <div key={message.id} className={`message-row ${message.senderUid === currentUserId ? 'me' : ''}`}>
              <div className={`message-bubble mood-${mood}`} style={{ fontFamily: message.font ?? selectedFont }}>
                <div className="bubble-mood">
                  <MoodIcon currentEmotion={message.emotionId} size={34} />
                  <span className="bubble-badge">{message.senderUid === currentUserId ? '自分' : '相手'}・{mood}</span>
                </div>
                <p>{message.text}</p>
              </div>
            </div>
          );
        })}
      </div>

      {notice && <p className="chat-notice" role="status">{notice}</p>}

      <form className="message-input-area" onSubmit={handleSubmit}>
        <div className="input-tags"><span className={`mini-tag mood-tag-${selectedMood}`}>気分: {selectedMood}</span><span className="mini-tag">フォント: {selectedFont.split(',')[0].replaceAll("'", '').trim()}</span></div>
        <div className="input-box">
          <input type="text" placeholder={activeFriend ? `${activeFriend.name}へメッセージを入力...` : 'フレンドを選択してください'} value={inputText} onChange={(event) => setInputText(event.target.value)} disabled={!canSend || sending} />
          <button type="submit" className="send-btn" disabled={!canSend || !inputText.trim() || sending}>{sending ? '送信中...' : '送信'}</button>
        </div>
      </form>
    </main>
  );
}

export default ChatArea;
