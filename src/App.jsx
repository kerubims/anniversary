import { useState } from "react";
import "./App.css";
import ScrollAnimation, { PINK_THRESHOLD } from "./components/ScrollAnimation";
import PhotoGallery from "./components/PhotoGallery";
import Timeline from "./components/Timeline";
import FlipCards from "./components/FlipCards";
import LoveCounter from "./components/LoveCounter";
import MusicPlayer from "./components/MusicPlayer";
import BucketList from "./components/BucketList";
import QuoteCarousel from "./components/QuoteCarousel";
import FloatingHearts from "./components/FloatingHearts";
import IntroScreen from "./components/IntroScreen";
import DesktopOnly from "./components/DesktopOnly";

function App() {
  const [isPink, setIsPink] = useState(false);

  const handleProgressChange = (progress) => {
    setIsPink(progress >= PINK_THRESHOLD);
  };

  return (
    <div className={`app-wrapper ${isPink ? "theme-pink" : ""}`}>
      {/* Desktop-only guard */}
      <DesktopOnly />

      {/* Intro Screen Overlay */}
      <IntroScreen />
      {/* Floating particles background */}
      <FloatingHearts />

      {/* Floating music player */}
      <MusicPlayer />

      {/* Section 1: Scroll Frame Animation Hero */}
      <ScrollAnimation onProgressChange={handleProgressChange} />

      {/* Section 2: Photo Gallery */}
      <PhotoGallery />

      {/* Section 3: Journey Timeline */}
      <Timeline />

      {/* Section 4: Quotes */}
      <QuoteCarousel />

      {/* Section 5: Flip Cards */}
      <FlipCards />

      {/* Section 6: Bucket List */}
      <BucketList />

      {/* Section 7: Love Counter & Letter */}
      <LoveCounter />

      {/* Footer */}
      <footer className="footer">
        <p className="footer-text">Forever & Always</p>
        <p>
          Made with <span className="heart">❤️</span> for my special one
        </p>
        <p style={{ marginTop: "10px", fontSize: "0.75rem" }}>
          Happy 2nd Anniversary — 11 Juni 2026
        </p>
      </footer>
    </div>
  );
}

export default App;
