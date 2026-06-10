import { useState, useEffect } from "react";

const DESKTOP_MIN_WIDTH = 1024;

function DesktopOnly() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < DESKTOP_MIN_WIDTH);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  if (!isMobile) return null;

  return (
    <div className="desktop-only-overlay">
      <div className="desktop-only-content">
        <div className="desktop-only-icon">💻</div>
        <h2 className="desktop-only-title">Buka di Laptop atau PC</h2>
        <p className="desktop-only-desc">
          heh dibilang bukanya di laptopmu atau pc kantor kok ndak nurut seehhh. 😤
        </p>
        <div className="desktop-only-hint">
          min. lebar layar 1024px
        </div>
      </div>
    </div>
  );
}

export default DesktopOnly;
