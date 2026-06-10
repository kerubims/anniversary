import { useMemo } from "react";

const heartEmojis = ["❤️", "💕", "💗", "💖", "🩷", "✨", "💫", "🌸"];

function FloatingHearts() {
  const hearts = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      id: i,
      emoji: heartEmojis[Math.floor(Math.random() * heartEmojis.length)],
      left: `${Math.random() * 100}%`,
      animationDuration: `${8 + Math.random() * 12}s`,
      animationDelay: `${Math.random() * 10}s`,
      fontSize: `${0.6 + Math.random() * 1}rem`,
    }));
  }, []);

  return (
    <div className="hearts-container">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="floating-heart"
          style={{
            left: heart.left,
            animationDuration: heart.animationDuration,
            animationDelay: heart.animationDelay,
            fontSize: heart.fontSize,
          }}
        >
          {heart.emoji}
        </span>
      ))}
    </div>
  );
}

export default FloatingHearts;
