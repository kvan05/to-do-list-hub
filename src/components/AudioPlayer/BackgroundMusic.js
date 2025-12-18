import React, { useState, useEffect, useRef } from 'react';

const BackgroundMusic = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // Tự động bật lần đầu nếu user đã tương tác trang (như bấm Leaderboard)
  useEffect(() => {
    const saved = localStorage.getItem('musicPlaying');
    if (saved === 'true') {
      setIsPlaying(true);
    }
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().then(() => {
          console.log('Nhạc đang chạy chill lofi rồi nè!');
        }).catch(() => {
          // Không hiện alert nữa, chỉ console thôi
          console.log('Lần đầu bấm nút để mở khóa nhạc nhé');
        });
      } else {
        audioRef.current.pause();
      }
    }
    localStorage.setItem('musicPlaying', isPlaying.toString());
  }, [isPlaying]);

  const toggleMusic = () => {
    setIsPlaying(prev => !prev);
  };

  return (
    <div style={{ position: 'fixed', bottom: 30, right: 30, zIndex: 1000 }}>
      <button
        onClick={toggleMusic}
        style={{
          padding: '14px 24px',
          backgroundColor: isPlaying ? '#f2849e' : '#444',
          color: 'white',
          border: 'none',
          borderRadius: '50px',
          cursor: 'pointer',
          boxShadow: '0 8px 20px rgba(0,0,0,0.4)',
          fontSize: '16px',
          fontWeight: 'bold',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}
      >
        {isPlaying ? '🔇 Tắt nhạc' : '🔊 Bật nhạc nền'}
        {isPlaying && <span>♪ Đang chill</span>}
      </button>

      <audio
        ref={audioRef}
        src="/src/assets/audio/background-music.mp3"
        loop
        preload="auto"
      />
    </div>
  );
};

export default BackgroundMusic;