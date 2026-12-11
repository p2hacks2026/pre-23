import { useState } from 'react';
import MoodIcon, { CURRENT_EMOTION, getCurrentEmotion } from './MoodIcon';

const MOOD_EMOJI_MAP = {
  嬉しい: '😊',
  怒ってる: '😠',
  悲しい: '😢',
  楽しい: '😆',
};
const MOODS = ['すべて', ...Object.keys(MOOD_EMOJI_MAP)];

function LeftPanel({ onClose, friends, activeFriendId, onSelectFriend, onAddFriend, onRemoveFriend }) {
  const [friendCode, setFriendCode] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [moodFilter, setMoodFilter] = useState('すべて');

  const handleAddSubmit = (event) => {
    event.preventDefault();
    if (!friendCode.trim()) return;
    onAddFriend(friendCode);
    setFriendCode('');
  };

  const filteredFriends = friends.filter((friend) => (
    friend.name.toLocaleLowerCase().includes(searchQuery.toLocaleLowerCase())
    && (moodFilter === 'すべて' || friend.status === moodFilter)
  ));

  return (
    <aside className="left-panel">
      <div className="panel-header">
        <div className="app-logo"><span className="logo-badge">💬</span><h2>トークアプリ</h2></div>
        <button type="button" className="icon-btn" onClick={onClose} title="左パネルを閉じる" aria-label="左パネルを閉じる">◀</button>
      </div>

      <section className="panel-section">
        <div className="card profile-card">
          <div className="avatar"><MoodIcon currentEmotion={CURRENT_EMOTION.HAPPY} size={64} /></div>
          <div className="profile-info"><div className="profile-name">なまえ</div><div className="profile-sub">プロフィール</div></div>
          <span aria-hidden="true">›</span>
        </div>
      </section>

      <section className="panel-section">
        <label className="section-label" htmlFor="friend-code">フレンド追加（コード / 名前）</label>
        <form className="input-group" onSubmit={handleAddSubmit}>
          <input id="friend-code" type="text" placeholder="フレンド名を入力..." value={friendCode} onChange={(event) => setFriendCode(event.target.value)} />
          <button type="submit" className="action-btn" title="フレンドを追加" aria-label="フレンドを追加">+</button>
        </form>
      </section>

      <section className="panel-section flex-grow">
        <div className="section-header-row"><label className="section-label">フレンド一覧（{filteredFriends.length} / {friends.length}人）</label></div>
        <div className="input-group mb-8">
          <input type="search" aria-label="フレンドを検索" placeholder="フレンドを検索..." value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} />
        </div>
        <div className="mood-filter-bar mb-8" aria-label="気分で絞り込む">
          {MOODS.map((mood) => (
            <button key={mood} type="button" className={`filter-chip ${moodFilter === mood ? 'active' : ''}`} aria-pressed={moodFilter === mood} onClick={() => setMoodFilter(mood)}>{mood}</button>
          ))}
        </div>
        <div className="friend-list">
          {filteredFriends.length === 0 ? (
            <div className="empty-list-msg">{friends.length === 0 ? 'フレンドがいません。上のフォームから追加してください。' : '条件に一致するフレンドがいません。'}</div>
          ) : filteredFriends.map((friend) => (
            <div key={friend.id} className={`card friend-card ${friend.id === activeFriendId ? 'selected' : ''}`}>
              <button type="button" className="friend-select" onClick={() => onSelectFriend(friend.id)} aria-pressed={friend.id === activeFriendId}>
                <span className="avatar"><MoodIcon currentEmotion={getCurrentEmotion(friend.status)} size={46} /></span>
                <span className="friend-info"><span className="friend-name">{friend.name}</span><span className="friend-msg">{friend.message}</span></span>
                <span className={`status-tag mood-tag-${friend.status}`}>{friend.status}</span>
              </button>
              <button type="button" className="delete-friend-btn" title={`${friend.name}を削除`} aria-label={`${friend.name}を削除`} onClick={() => onRemoveFriend(friend.id)}>×</button>
            </div>
          ))}
        </div>
      </section>

      <div className="panel-footer"><span className="text-btn">⚙ 設定</span></div>
    </aside>
  );
}

export default LeftPanel;
