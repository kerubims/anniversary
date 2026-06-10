import { useState, useEffect, useRef } from "react";

const quotes = [
  {
    text: "Aku tidak sempurna, tapi aku selalu berusaha jadi yang terbaik buatmu.",
    author: "— Untuk kamu",
  },
  {
    text: "Cinta itu bukan tentang menemukan orang yang sempurna, tapi belajar melihat orang yang tidak sempurna dengan cara yang sempurna.",
    author: "— Sam Keen",
  },
  {
    text: "Bersama kamu, rumah bukan lagi sebuah tempat. Rumah adalah di mana pun kamu berada.",
    author: "— Untukmu, sayang",
  },
  {
    text: "The best thing to hold onto in life is each other.",
    author: "— Audrey Hepburn",
  },
  {
    text: "Aku gak butuh dunia yang sempurna. Aku cuma butuh dunia yang ada kamu di dalamnya.",
    author: "— Dari hatiku",
  },
];

function QuoteCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const sectionRef = useRef(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % quotes.length);
        setIsAnimating(false);
      }, 400);
    }, 5000);

    return () => clearInterval(intervalRef.current);
  }, []);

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

  const goToQuote = (index) => {
    if (index === currentIndex) return;
    clearInterval(intervalRef.current);
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentIndex(index);
      setIsAnimating(false);
    }, 400);
    // Restart auto-play
    intervalRef.current = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % quotes.length);
        setIsAnimating(false);
      }, 400);
    }, 5000);
  };

  return (
    <section className="quote-section" ref={sectionRef}>
      <h2 className="section-title reveal">Kata-Kata Untuk Kamu 💬</h2>
      <p className="section-subtitle reveal">
        Beberapa kata yang menggambarkan perasaanku
      </p>
      <div className="section-divider reveal" />

      <div className="quote-card reveal">
        <p
          className="quote-text"
          style={{
            opacity: isAnimating ? 0 : 1,
            transform: isAnimating ? "translateY(15px)" : "translateY(0)",
            transition: "all 0.4s ease",
          }}
        >
          {quotes[currentIndex].text}
        </p>
        <p
          className="quote-author"
          style={{
            opacity: isAnimating ? 0 : 1,
            transition: "opacity 0.3s ease",
          }}
        >
          {quotes[currentIndex].author}
        </p>
      </div>

      <div className="quote-dots">
        {quotes.map((_, index) => (
          <div
            key={index}
            className={`quote-dot ${index === currentIndex ? "active" : ""}`}
            onClick={() => goToQuote(index)}
          />
        ))}
      </div>
    </section>
  );
}

export default QuoteCarousel;
