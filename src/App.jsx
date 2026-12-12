import { useEffect, useRef, useState } from 'react';
import LeftPanel from './components/LeftPanel';
import ChatArea from './components/ChatArea';
import RightPanel from './components/RightPanel';
import { CURRENT_EMOTION, getCurrentEmotion } from './components/MoodIcon';
import {
  createOrGetDirectRoom,
  leaveRoom,
  saveMessage,
  subscribeToMessages,
  subscribeToUserRooms,
} from './services/chatHistoryService';
import { searchUsersByFriendId, subscribeToUser, updateCurrentEmotion } from './services/userService';
import { logout } from './firebase/auth';
import './App.css';

const FONT_BY_MOOD = {
  嬉しい: "'Kiwi Maru', serif",
  怒ってる: "'Stick', sans-serif",
  悲しい: "'Klee One', sans-serif",
  楽しい: "'Hachi Maru Pop', sans-serif",
};

const MOOD_BY_EMOTION = {
  [CURRENT_EMOTION.HAPPY]: '嬉しい',
  [CURRENT_EMOTION.ANGRY]: '怒ってる',
  [CURRENT_EMOTION.SAD]: '悲しい',
  [CURRENT_EMOTION.FUN]: '楽しい',
};

function App({
  user,
  initialMood = '嬉しい',
  applyInitialMood = false,
  onInitialMoodApplied,
}) {
  const savedMood = MOOD_BY_EMOTION[user.currentEmotion];
  const startingMood = applyInitialMood ? initialMood : savedMood ?? initialMood;
  const [isLeftOpen, setIsLeftOpen] = useState(true);
  const [isRightOpen, setIsRightOpen] = useState(true);
  const [rooms, setRooms] = useState([]);
  const [roomProfiles, setRoomProfiles] = useState({});
  const [activeRoomId, setActiveRoomId] = useState(null);
  const [messageState, setMessageState] = useState({ roomId: null, messages: [] });
  const [messageSubscriptionVersion, setMessageSubscriptionVersion] = useState(0);
  const [notice, setNotice] = useState('');
  const [selectedMood, setSelectedMood] = useState(startingMood);
  const [selectedFont, setSelectedFont] = useState(FONT_BY_MOOD[startingMood] ?? "Kiwi Maru, serif");
  const [profileEmotionLoaded, setProfileEmotionLoaded] = useState(applyInitialMood || Boolean(savedMood));
  const [loggingOut, setLoggingOut] = useState(false);
  const pendingFriendUidRef = useRef(null);
  const initialMoodAppliedRef = useRef(false);

  useEffect(() => subscribeToUserRooms(
    user.uid,
    (userRooms) => {
      setRooms(userRooms);
      const requestedRoom = pendingFriendUidRef.current
        ? userRooms.find((room) => room.memberIds.includes(pendingFriendUidRef.current))
        : null;
      if (requestedRoom) {
        pendingFriendUidRef.current = null;
        setActiveRoomId(requestedRoom.id);
        return;
      }

      setActiveRoomId((currentRoomId) => (
        userRooms.some((room) => room.id === currentRoomId)
          ? currentRoomId
          : userRooms[0]?.id ?? null
      ));
    },
    (error) => {
      console.error('フレンド一覧の読み込みに失敗しました。', error);
      setNotice('フレンド一覧を読み込めませんでした。');
    }
  ), [user.uid]);

  useEffect(() => {
    const subscriptions = rooms.map((room) => {
      const peerUid = room.memberIds.find((memberId) => memberId !== user.uid);
      if (!peerUid) return null;

      return subscribeToUser(
        peerUid,
        (profile) => {
          setRoomProfiles((current) => ({ ...current, [room.id]: profile }));
        },
        (error) => {
        console.error('フレンド情報の読み込みに失敗しました。', error);
          setRoomProfiles((current) => ({ ...current, [room.id]: null }));
        }
      );
    }).filter(Boolean);

    return () => {
      subscriptions.forEach((unsubscribe) => unsubscribe());
    };
  }, [rooms, user.uid]);

  useEffect(() => subscribeToUser(
    user.uid,
    (profile) => {
      if (!initialMoodAppliedRef.current) {
        const mood = MOOD_BY_EMOTION[profile?.currentEmotion];
        if (mood) {
          setSelectedMood(mood);
          setSelectedFont(FONT_BY_MOOD[mood]);
        }
      }
      setProfileEmotionLoaded(true);
    },
    (error) => {
      console.error('自分の感情情報の読み込みに失敗しました。', error);
      setProfileEmotionLoaded(true);
    }
  ), [user.uid]);

  useEffect(() => {
    if (!applyInitialMood || initialMoodAppliedRef.current) return;

    initialMoodAppliedRef.current = true;
    setSelectedMood(initialMood);
    setSelectedFont(FONT_BY_MOOD[initialMood] ?? FONT_BY_MOOD['嬉しい']);
    setProfileEmotionLoaded(true);
    onInitialMoodApplied?.();
    updateCurrentEmotion(user.uid, getCurrentEmotion(initialMood)).catch((error) => {
      console.error('ログイン時の気分の保存に失敗しました。', error);
      setNotice('ログイン時に選んだ気分を保存できませんでした。');
    });
  }, [applyInitialMood, initialMood, onInitialMoodApplied, user.uid]);

  useEffect(() => {
    if (!activeRoomId) return undefined;

    let active = true;
    const unsubscribe = subscribeToMessages(
      activeRoomId,
      (messages) => {
        if (active) setMessageState({ roomId: activeRoomId, messages });
      },
      (error) => {
        if (!active) return;
        console.error('メッセージの読み込みに失敗しました。', error);
        setNotice('メッセージを読み込めませんでした。');
      }
    );

    return () => {
      active = false;
      unsubscribe();
    };
  }, [activeRoomId, messageSubscriptionVersion]);

  const friends = rooms.map((room) => {
    const peerUid = room.memberIds.find((memberId) => memberId !== user.uid);
    const profile = roomProfiles[room.id];
    return {
      id: room.id,
      peerUid,
      memberCount: room.memberIds.length,
      name: profile?.name || (peerUid ? `ユーザー ${peerUid.slice(0, 6)}` : '相手が退出しました'),
      status: MOOD_BY_EMOTION[profile?.currentEmotion] ?? '嬉しい',
      message: profile?.friendId ? `フレンドID: ${profile.friendId}` : (peerUid ? 'メッセージを送信できます' : '相手が退出しました'),
    };
  });
  const activeFriend = friends.find((friend) => friend.id === activeRoomId) ?? null;

  const handleSelectMood = (mood) => {
    setSelectedMood(mood);
    setSelectedFont(FONT_BY_MOOD[mood]);
    setProfileEmotionLoaded(true);
    updateCurrentEmotion(user.uid, getCurrentEmotion(mood)).catch((error) => {
      console.error('現在の気分の保存に失敗しました。', error);
      setNotice('気分を相手に共有できませんでした。');
    });
  };

  const handleSearchUsers = (friendId) => searchUsersByFriendId(friendId, user.uid);

  const handleAddFriend = async (friendUid) => {
    try {
      setNotice('');
      pendingFriendUidRef.current = friendUid;
      const roomId = await createOrGetDirectRoom(user.uid, friendUid);
      setActiveRoomId(roomId);
      setMessageSubscriptionVersion((version) => version + 1);
      if (rooms.some((room) => room.id === roomId)) {
        pendingFriendUidRef.current = null;
      }
      setNotice('フレンドを追加しました。二人のルームを開きました。');
      return true;
    } catch (error) {
      pendingFriendUidRef.current = null;
      console.error('フレンドの追加に失敗しました。', error);
      setNotice('ルームを作成できませんでした。通信状態とFirestoreの権限を確認してください。');
      return false;
    }
  };

  const handleRemoveFriend = async (roomId) => {
    try {
      await leaveRoom(roomId, user.uid);
      setNotice('フレンドのルームから退出しました。');
    } catch (error) {
      console.error('ルームからの退出に失敗しました。', error);
      setNotice('ルームから退出できませんでした。');
    }
  };

  const handleSendMessage = async (text) => {
    if (!activeFriend || activeFriend.memberCount !== 2) return false;

    try {
      setNotice('');
      await saveMessage(activeFriend.id, {
        text,
        senderUid: user.uid,
        emotionId: getCurrentEmotion(selectedMood),
        font: selectedFont,
      });
      return true;
    } catch (error) {
      console.error('メッセージの送信に失敗しました。', error);
      setNotice('メッセージを送信できませんでした。');
      return false;
    }
  };

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);
    setNotice('');
    try {
      await logout();
    } catch (error) {
      console.error('ログアウトに失敗しました。', error);
      setNotice('ログアウトできませんでした。もう一度お試しください。');
      setLoggingOut(false);
    }
  };

  if (!profileEmotionLoaded) return <p>読み込み中...</p>;

  return (
    <div className="app-container">
      {isLeftOpen && (
        <LeftPanel
          onClose={() => setIsLeftOpen(false)}
          user={user}
          friends={friends}
          activeFriendId={activeRoomId}
          onSelectFriend={setActiveRoomId}
          onSearchUsers={handleSearchUsers}
          onAddFriend={handleAddFriend}
          onRemoveFriend={handleRemoveFriend}
          onLogout={handleLogout}
          loggingOut={loggingOut}
          selectedEmotion={getCurrentEmotion(selectedMood)}
        />
      )}
      <ChatArea
        isLeftOpen={isLeftOpen}
        isRightOpen={isRightOpen}
        onToggleLeft={() => setIsLeftOpen((open) => !open)}
        onToggleRight={() => setIsRightOpen((open) => !open)}
        activeFriend={activeFriend}
        currentUserId={user.uid}
        messages={messageState.roomId === activeRoomId ? messageState.messages : []}
        onSendMessage={handleSendMessage}
        selectedMood={selectedMood}
        selectedFont={selectedFont}
        notice={notice}
      />
      {isRightOpen && (
        <RightPanel
          onClose={() => setIsRightOpen(false)}
          selectedMood={selectedMood}
          onSelectMood={handleSelectMood}
          selectedFont={selectedFont}
          setSelectedFont={setSelectedFont}
        />
      )}
    </div>
  );
}

export default App;


