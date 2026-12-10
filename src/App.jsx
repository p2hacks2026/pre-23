import { useState } from 'react';
import LeftPanel from './components/LeftPanel';
import ChatArea from './components/ChatArea';
import RightPanel from './components/RightPanel';
import './App.css';

const INITIAL_FRIENDS = [
  { id: 1, name: 'フレンド1', status: '嬉しい', message: 'いつもの気持ちで話そう！' },
  { id: 2, name: 'フレンド2', status: '怒ってる', message: 'ちょっと聞いてよ〜' },
  { id: 3, name: 'フレンド3', status: '楽しい', message: '今日めっちゃいい天気！' },
];

function App() {
  const [isLeftOpen, setIsLeftOpen] = useState(true);
  const [isRightOpen, setIsRightOpen] = useState(true);
  const [friends, setFriends] = useState(INITIAL_FRIENDS);
  const [activeFriendId, setActiveFriendId] = useState(INITIAL_FRIENDS[0]?.id ?? null);
  const [messagesByFriend, setMessagesByFriend] = useState({});
  const [selectedMood, setSelectedMood] = useState('嬉しい');
  const [selectedFont, setSelectedFont] = useState('sans-serif');
  const [selectedEffect, setSelectedEffect] = useState('キラキラ');

  const activeFriend = friends.find((friend) => friend.id === activeFriendId) ?? null;

  const handleAddFriend = (codeOrName) => {
    const name = codeOrName.trim();
    if (!name) return;

    const newFriend = {
      id: Date.now(),
      name,
      status: '嬉しい',
      message: '新しくフレンドになりました！',
    };
    setFriends((current) => [...current, newFriend]);
    setActiveFriendId(newFriend.id);
  };

  const handleRemoveFriend = (targetId) => {
    const updatedFriends = friends.filter((friend) => friend.id !== targetId);
    setFriends(updatedFriends);
    if (targetId === activeFriendId) {
      setActiveFriendId(updatedFriends[0]?.id ?? null);
    }
    setMessagesByFriend((current) => {
      const updated = { ...current };
      delete updated[targetId];
      return updated;
    });
  };

  const handleChangeFriendMood = (friendId, newMood) => {
    setFriends((current) => current.map((friend) => (
      friend.id === friendId ? { ...friend, status: newMood } : friend
    )));
  };

  const handleSendMessage = (text) => {
    if (!activeFriend || !text.trim()) return;
    const newMessage = {
      id: Date.now(),
      text: text.trim(),
      mood: selectedMood,
      effect: selectedEffect,
      sender: 'me',
    };
    setMessagesByFriend((current) => ({
      ...current,
      [activeFriend.id]: [...(current[activeFriend.id] ?? []), newMessage],
    }));
    setFriends((current) => current.map((friend) => (
      friend.id === activeFriend.id ? { ...friend, message: text.trim() } : friend
    )));
  };

  return (
    <div className="app-container">
      {isLeftOpen && (
        <LeftPanel
          onClose={() => setIsLeftOpen(false)}
          friends={friends}
          activeFriendId={activeFriendId}
          onSelectFriend={setActiveFriendId}
          onAddFriend={handleAddFriend}
          onRemoveFriend={handleRemoveFriend}
        />
      )}
      <ChatArea
        isLeftOpen={isLeftOpen}
        isRightOpen={isRightOpen}
        onToggleLeft={() => setIsLeftOpen((open) => !open)}
        onToggleRight={() => setIsRightOpen((open) => !open)}
        activeFriend={activeFriend}
        messages={activeFriend ? messagesByFriend[activeFriend.id] ?? [] : []}
        onSendMessage={handleSendMessage}
        selectedMood={selectedMood}
        selectedFont={selectedFont}
        selectedEffect={selectedEffect}
      />
      {isRightOpen && (
        <RightPanel
          onClose={() => setIsRightOpen(false)}
          selectedMood={selectedMood}
          setSelectedMood={setSelectedMood}
          selectedFont={selectedFont}
          setSelectedFont={setSelectedFont}
          selectedEffect={selectedEffect}
          setSelectedEffect={setSelectedEffect}
          activeFriend={activeFriend}
          onChangeFriendMood={handleChangeFriendMood}
        />
      )}
    </div>
  );
}

export default App;
