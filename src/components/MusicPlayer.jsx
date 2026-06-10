import { useState, useRef, useEffect } from "react";

function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const handlePlayMusic = () => {
      const audio = audioRef.current;
      if (audio && !isPlaying) {
        if (audio.currentTime === 0 || audio.currentTime < 1) {
          audio.currentTime = 155; // 2:35
        }
        audio.play()
          .then(() => {
            setIsPlaying(true);
          })
          .catch((err) => {
            console.log("Autoplay failed:", err);
          });
      }
    };

    window.addEventListener("play-music", handlePlayMusic);
    return () => {
      window.removeEventListener("play-music", handlePlayMusic);
    };
  }, [isPlaying]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      if (audio.currentTime === 0 || audio.currentTime < 1) {
        audio.currentTime = 155; // 2:35
      }
      audio.play().catch(() => {
        // Autoplay blocked — user interaction needed
      });
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <>
      <audio
        ref={audioRef}
        loop
        preload="auto"
        onLoadedMetadata={(e) => {
          e.target.currentTime = 155; // Mulai di menit 2:35 (155 detik)
        }}
      >
        <source src="/shape-of-my-heart.mp3" type="audio/mpeg" />
      </audio>

      <div className="music-player" onClick={toggleMusic}>
        <span className={`music-icon ${isPlaying ? "playing" : ""}`}>💿</span>
        <span className="music-label">
          {isPlaying ? "Playing... 🎵" : "Shape of My Heart"}
        </span>
      </div>
    </>
  );
}

export default MusicPlayer;
