import { useEffect, useState } from 'react';
import MoodIcon, { CURRENT_EMOTION, getCurrentEmotion } from './MoodIcon';
import { subscribeToUser } from '../services/userService';
import appLogo from '../assets/Gemini_Generated_Image_y21kcoy21kcoy21k.png';

const MOOD_EMOJI_MAP = {
  嬉しい: '😊',
  怒ってる: '😠',
  悲しい: '😢',
  楽しい: '😆',
};
const MOODS = ['すべて', ...Object.keys(MOOD_EMOJI_MAP)];

function LeftPanel({ onClose, user, friends, activeFriendId, onSelectFriend, onSearchUsers, onAddFriend, onRemoveFriend, onLogout, loggingOut, selectedEmotion }) {
  const [friendId, setFriendId] = useState('');
  const [searchResults, setSearchResults] = useState(null);
  const [searchMessage, setSearchMessage] = useState('');
  const [searching, setSearching] = useState(false);
  const [addingUid, setAddingUid] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [moodFilter, setMoodFilter] = useState('すべて');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const searchResultUids = JSON.stringify(searchResults?.map((result) => result.uid) ?? []);

  useEffect(() => {
    const userIds = JSON.parse(searchResultUids);
    if (userIds.length === 0) return undefined;

    const subscriptions = userIds.map((uid) => subscribeToUser(
      uid,
      (profile) => {
        if (!profile) return;
        setSearchResults((currentResults) => currentResults?.map((result) => (
          result.uid === uid ? { ...result, ...profile } : result
        )) ?? currentResults);
      },
      (error) => {
        console.error('検索結果の感情情報の更新に失敗しました。', error);
      }
    ));

    return () => subscriptions.forEach((unsubscribe) => unsubscribe());
  }, [searchResultUids]);

  const handleSearchSubmit = async (event) => {
    event.preventDefault();
    if (!friendId.trim() || searching) return;

    setSearching(true);
    setSearchMessage('');
    try {
      const users = await onSearchUsers(friendId);
      setSearchResults(users);
      if (users.length === 0) setSearchMessage('該当するユーザーが見つかりません。');
    } catch (error) {
      setSearchResults([]);
      setSearchMessage(error.message || 'ユーザーを検索できませんでした。');
    } finally {
      setSearching(false);
    }
  };

  const handleAddFriend = async (friendUid) => {
    setAddingUid(friendUid);
    const added = await onAddFriend(friendUid);
    setAddingUid('');
    if (added) {
      setSearchResults(null);
      setFriendId('');
    }
  };

  const filteredFriends = friends.filter((friend) => (
    friend.name.toLocaleLowerCase().includes(searchQuery.toLocaleLowerCase())
    && (moodFilter === 'すべて' || friend.status === moodFilter)
  ));

  return (
    <aside className="left-panel">
      <div className="panel-header">
        <div className="app-logo"><img className="app-logo-image" src={appLogo} alt="コトバノイロ" /></div>
        <button type="button" className="icon-btn" onClick={onClose} title="左パネルを閉じる" aria-label="左パネルを閉じる">◀</button>
      </div>

      <div className="left-panel-content">
      <section className="panel-section">
        <button
          type="button"
          className="card profile-card"
          onClick={() => setIsProfileOpen((open) => !open)}
          aria-expanded={isProfileOpen}
          aria-controls="profile-details"
        >
          <div className="avatar"><MoodIcon currentEmotion={selectedEmotion} size={64} /></div>
          <div className="profile-info">
            <div className="profile-name">{user.displayName || user.name || 'なまえ'}</div>
            <div className="profile-sub">プロフィール・フレンドIDを表示</div>
          </div>
          <span aria-hidden="true">{isProfileOpen ? '⌄' : '›'}</span>
        </button>
        {isProfileOpen && (
          <div className="profile-details" id="profile-details">
            <span className="section-label">あなたのフレンドID</span>
            <strong>{user.friendId || '読み込み中...'}</strong>
          </div>
        )}
      </section>

      <section className="panel-section">
        <label className="section-label" htmlFor="friend-id">フレンド検索（フレンドID）</label>
        <form className="input-group" onSubmit={handleSearchSubmit}>
          <input id="friend-id" type="text" placeholder="8文字のフレンドIDを入力..." value={friendId} onChange={(event) => setFriendId(event.target.value)} maxLength={8} />
          <button type="submit" className="action-btn" disabled={searching} title="ユーザーを検索" aria-label="ユーザーを検索">{searching ? '…' : '検索'}</button>
        </form>
      </section>

      {searchResults && (
        <section className="panel-section">
          <label className="section-label">検索結果（{searchResults.length}件）</label>
          <div className="friend-list">
            {searchResults.map((result) => (
              <div key={result.uid} className="card friend-card">
                <span className="avatar"><MoodIcon currentEmotion={result.currentEmotion ?? CURRENT_EMOTION.HAPPY} size={46} /></span>
                <span className="friend-info">
                  <span className="friend-name">{result.name || '名前未設定'}</span>
                  <span className="friend-msg">フレンドID: {result.friendId}</span>
                </span>
                <button
                  type="button"
                  className="action-btn"
                  onClick={() => handleAddFriend(result.uid)}
                  disabled={Boolean(addingUid)}
                  aria-label={`${result.name || '名前未設定'}をフレンドに追加`}
                >
                  {addingUid === result.uid ? '…' : '+'}
                </button>
              </div>
            ))}
            {searchMessage && <div className="empty-list-msg">{searchMessage}</div>}
          </div>
        </section>
      )}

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
            <div className="empty-list-msg">{friends.length === 0 ? 'フレンドがいません。上から検索して追加してください。' : '条件に一致するフレンドがいません。'}</div>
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
      </div>

      <div className="panel-footer">
        <button type="button" className="logout-btn" onClick={onLogout} disabled={loggingOut}>
          {loggingOut ? 'ログアウト中...' : 'ログアウト'}
        </button>
      </div>
    </aside>
  );
}

export default LeftPanel;
