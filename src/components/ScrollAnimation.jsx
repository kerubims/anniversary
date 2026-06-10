import { useEffect, useRef, useState, useCallback } from "react";

const TOTAL_FRAMES = 120;
const FRAME_PATH = "/frames/ezgif-frame-";
const PINK_THRESHOLD = 72 / 120; // Frame 073 = index 72

// Multi-sentence scroll messages
const scrollMessages = [
  { text: "Terima kasih sayang...", start: 0, end: 0.25 },
  { text: "Untuk 2 tahun yang indah bersama", start: 0.2, end: 0.45 },
  { text: "Happy 2nd Anniversary ❤️", start: 0.4, end: 0.65 },
  { text: "11 Juni 2024 — Selamanya", start: 0.6, end: 0.9 },
];

function getMessageOpacity(progress, msg) {
  const fadeInDuration = 0.05;
  const fadeOutDuration = 0.05;

  if (progress < msg.start || progress > msg.end) return 0;

  // Fade in
  if (progress < msg.start + fadeInDuration) {
    return (progress - msg.start) / fadeInDuration;
  }
  // Fade out
  if (progress > msg.end - fadeOutDuration) {
    return (msg.end - progress) / fadeOutDuration;
  }
  return 1;
}

function ScrollAnimation({ onProgressChange }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const [scrollProgress, setScrollProgress] = useState(0);
  const currentFrameRef = useRef(0);
  const animFrameRef = useRef(null);

  const handleProgressChange = useCallback(
    (progress) => {
      if (onProgressChange) onProgressChange(progress);
    },
    [onProgressChange],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Preload all frames
    const images = [];
    let loadedCount = 0;

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const num = String(i).padStart(3, "0");
      img.src = `${FRAME_PATH}${num}.jpg`;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === 1) {
          canvas.width = img.width;
          canvas.height = img.height;
          ctx.drawImage(img, 0, 0);
        }
      };
      images.push(img);
    }
    imagesRef.current = images;

    const handleScroll = () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);

      animFrameRef.current = requestAnimationFrame(() => {
        const section = sectionRef.current;
        if (!section) return;

        const rect = section.getBoundingClientRect();
        const sectionHeight = section.offsetHeight - window.innerHeight;
        let progress = Math.abs(Math.min(rect.top, 0)) / sectionHeight;
        progress = Math.max(0, Math.min(1, progress));

        setScrollProgress(progress);
        handleProgressChange(progress);

        // Map progress to frame index
        const frameIndex = Math.min(
          TOTAL_FRAMES - 1,
          Math.floor(progress * TOTAL_FRAMES),
        );

        if (frameIndex !== currentFrameRef.current) {
          currentFrameRef.current = frameIndex;
          const img = imagesRef.current[frameIndex];
          if (img && img.complete) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [handleProgressChange]);

  return (
    <section className="scroll-animation-wrapper" ref={sectionRef}>
      <div className="scroll-animation-sticky">
        {/* Canvas — right side */}
        <canvas ref={canvasRef} className="scroll-canvas" />

        {/* Left-side black fade gradient */}
        <div className="scroll-fade-left" />

        {/* Bottom fade for smooth transition */}
        <div className="scroll-fade-bottom" />

        {/* Left-aligned scroll text */}
        <div className="scroll-text-container">
          {scrollMessages.map((msg, i) => {
            const opacity = getMessageOpacity(scrollProgress, msg);
            if (opacity <= 0) return null;
            return (
              <div
                key={i}
                className="scroll-message"
                style={{
                  opacity,
                  transform: `translateY(${(1 - opacity) * 20}px)`,
                }}
              >
                {msg.text}
              </div>
            );
          })}
        </div>

        {/* Scroll indicator */}
        {scrollProgress < 0.08 && (
          <div
            className="scroll-indicator"
            style={{ opacity: 1 - scrollProgress * 12 }}
          >
            <span>Scroll Down</span>
            <div className="scroll-indicator-line" />
          </div>
        )}
      </div>
    </section>
  );
}

export { PINK_THRESHOLD };
export default ScrollAnimation;
