import { useEffect, useRef } from "react";

const reasons = [
  {
    emoji: "✨",
    label: "Alasan #1",
    backEmoji: "🥰",
    reason: "Kesabaran kamu yang luar biasa ngehadepin aku setiap hari.",
  },
  {
    emoji: "😊",
    label: "Alasan #2",
    backEmoji: "💫",
    reason:
      "Senyum kamu yang selalu jadi moodbooster kalau lagi mumet liat error.",
  },
  {
    emoji: "❤️",
    label: "Alasan #3",
    backEmoji: "🌹",
    reason: "Karena kamu adalah kamu. Sederhana, tapi berarti segalanya.",
  },
  {
    emoji: "🌙",
    label: "Alasan #4",
    backEmoji: "💭",
    reason:
      "Kamu selalu jadi orang pertama yang pengen aku ceritain semua hal.",
  },
  {
    emoji: "🔥",
    label: "Alasan #5",
    backEmoji: "🤝",
    reason: "Support system terbaik yang gak pernah nyerah sama aku.",
  },
  {
    emoji: "🌈",
    label: "Alasan #6",
    backEmoji: "🦋",
    reason: "Kamu bikin hari-hari biasa terasa istimewa tanpa harus mewah.",
  },
];

function FlipCards() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 },
    );

    const items = sectionRef.current?.querySelectorAll(".reveal");
    items?.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="section" ref={sectionRef}>
      <h2 className="section-title reveal">Kenapa Aku Sayang Kamu? 💝</h2>
      <p className="section-subtitle reveal">
        Hover atau tap untuk buka rahasianya
      </p>
      <div className="section-divider reveal" />

      <div className="cards-grid">
        {reasons.map((card, index) => (
          <div
            key={index}
            className="flip-card reveal"
            style={{ transitionDelay: `${index * 0.1}s` }}
            onClick={(e) => {
              // Toggle flipped class for mobile tap
              e.currentTarget.classList.toggle("flipped");
            }}
          >
            <div className="flip-card-inner">
              <div className="flip-card-front">
                <span className="card-emoji">{card.emoji}</span>
                <span className="card-label">{card.label}</span>
              </div>
              <div className="flip-card-back">
                <span className="back-emoji">{card.backEmoji}</span>
                <p>{card.reason}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FlipCards;
