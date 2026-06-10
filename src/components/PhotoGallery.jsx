import { useState, useEffect, useRef, useCallback } from "react";

// Real memory assets
const memoryAssets = [
  { id: 1, type: "image", src: "/momen_kenangan/1.jpg",  caption: "hari itu rasanya dunia cuma ada kita berdua 🌷" },
  { id: 2, type: "image", src: "/momen_kenangan/2.jpg",  caption: "senyummu yang paling bikin aku tenang ☁️" },
  { id: 3, type: "image", src: "/momen_kenangan/3.jpg",  caption: "ketawa bareng kamu tuh nggak ada habisnya 😄" },
  { id: 4, type: "image", src: "/momen_kenangan/4.jpg",  caption: "jalan kemana aja, asal sama kamu 🗺️" },
  { id: 5, type: "image", src: "/momen_kenangan/5.jpg",  caption: "momen kecil ini yang paling aku kangenin 🫶" },
  { id: 6, type: "image", src: "/momen_kenangan/6.jpg",  caption: "ternyata kebahagian sesederhana ini 🌸" },
  { id: 7, type: "image", src: "/momen_kenangan/7.jpg",  caption: "sampai foto ini pun masih bikin senyum 🎞️" },
  { id: 8, type: "image", src: "/momen_kenangan/8.jpg",  caption: "makasih udah mau ada di sini, bersamaku 💌" },
  { id: 9, type: "image", src: "/momen_kenangan/9.jpg",  caption: "momen yang nggak mau aku lupain seumur hidup 📸" },
];

// --- GalleryVideo: imperative play/pause via IntersectionObserver ---
function GalleryVideo({ src }) {
  // callback ref: dipanggil setiap kali elemen video di-mount/unmount
  const videoRef = useCallback((videoEl) => {
    if (!videoEl) return;

    // Pastikan atribut native di-set secara imperatif
    videoEl.muted = true;
    videoEl.loop = true;
    videoEl.playsInline = true;
    videoEl.preload = "metadata";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          videoEl.play().catch(() => {
            // Retry sekali jika gagal (fallback untuk browser strict)
            videoEl.muted = true;
            videoEl.play().catch(() => {});
          });
        } else {
          videoEl.pause();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(videoEl);

    // Cleanup saat unmount
    return () => {
      observer.disconnect();
      videoEl.pause();
    };
  }, []);

  return (
    <div className="gallery-video-wrapper">
      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        preload="metadata"
      />
      <div className="video-badge-inline-wrap">▶</div>
    </div>
  );
}

// --- GalleryItem ---
function GalleryItem({ photo, index, onClick }) {
  const itemRef = useRef(null);

  // Reveal animation
  useEffect(() => {
    const el = itemRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add("visible"); },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={itemRef}
      className="gallery-item reveal"
      style={{ transitionDelay: `${index * 0.07}s` }}
      onClick={() => onClick(photo)}
    >
      {photo.type === "video"
        ? <GalleryVideo src={photo.src} />
        : <img src={photo.src} alt={photo.caption} loading="lazy" />
      }
      <div className="caption">{photo.caption}</div>
    </div>
  );
}

// --- Lightbox Video ---
function LightboxVideo({ src }) {
  const videoRef = useCallback((videoEl) => {
    if (!videoEl) return;
    videoEl.muted = true;
    videoEl.loop = true;
    videoEl.playsInline = true;
    videoEl.play().catch(() => {});
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      controls
      muted
      loop
      playsInline
    />
  );
}

// --- Main Gallery ---
function PhotoGallery() {
  const [lightbox, setLightbox] = useState(null);

  const openLightbox = useCallback((photo) => setLightbox(photo), []);
  const closeLightbox = useCallback(() => setLightbox(null), []);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") closeLightbox(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeLightbox]);

  return (
    <section className="section gallery-section">
      <h2 className="section-title reveal">Momen Kenangan 📸</h2>
      <p className="section-subtitle reveal">
        Setiap foto menyimpan cerita indah kita berdua
      </p>
      <div className="section-divider reveal" />

      <div className="gallery-grid">
        {memoryAssets.map((photo, index) => (
          <GalleryItem
            key={photo.id}
            photo={photo}
            index={index}
            onClick={openLightbox}
          />
        ))}
      </div>

      {/* Lightbox */}
      <div
        className={`lightbox-overlay ${lightbox ? "active" : ""}`}
        onClick={closeLightbox}
      >
        {lightbox && (
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={closeLightbox}>&times;</button>

            {lightbox.type === "video"
              ? <LightboxVideo src={lightbox.src} />
              : <img src={lightbox.src} alt={lightbox.caption} />
            }

            {lightbox.caption && (
              <div className="lightbox-caption">{lightbox.caption}</div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default PhotoGallery;
