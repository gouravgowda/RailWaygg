"use client";

import { useEffect, useRef, useState } from "react";

const TOTAL_FRAMES = 40;
const FRAME_PATH = "/ezgif-frame-";

// Preload all frames for smooth animation
const preloadImages = () => {
  const images: HTMLImageElement[] = [];
  for (let i = 1; i <= TOTAL_FRAMES; i++) {
    const img = new Image();
    img.src = `${FRAME_PATH}${String(i).padStart(3, "0")}.jpg`;
    images.push(img);
  }
  return images;
};

export default function TrainAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [animationComplete, setAnimationComplete] = useState(false);
  const [textOpacity, setTextOpacity] = useState(0);
  const [loadedCount, setLoadedCount] = useState(0);
  const targetFrameRef = useRef(0);

  // Preload images on mount
  useEffect(() => {
    const loadedImages = preloadImages();
    let loaded = 0;
    
    loadedImages.forEach((img) => {
      img.onload = () => {
        loaded++;
        setLoadedCount(loaded);
        if (loaded === TOTAL_FRAMES) {
          setImages(loadedImages);
        }
      };
    });

    return () => {
      loadedImages.forEach((img) => {
        img.onload = null;
      });
    };
  }, []);

  // Draw current frame to canvas
  useEffect(() => {
    if (!canvasRef.current || images.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = images[currentFrame];
    if (img && img.complete) {
      // Clear and draw
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Calculate dimensions to cover canvas while cropping watermark
      const scale = Math.max(
        canvas.width / img.width,
        canvas.height / img.height
      ) * 1.08; // Slightly zoom in to crop watermark
      
      const scaledWidth = img.width * scale;
      const scaledHeight = img.height * scale;
      const x = (canvas.width - scaledWidth) / 2;
      const y = (canvas.height - scaledHeight) / 2 - 20; // Shift up to hide bottom watermark
      
      ctx.drawImage(img, x, y, scaledWidth, scaledHeight);
    }
  }, [currentFrame, images]);

  // Handle scroll-based frame animation with smooth interpolation
  useEffect(() => {
    let animationId: number;
    let currentDisplayFrame = 0;

    const smoothAnimate = () => {
      const targetFrame = targetFrameRef.current;
      
      // Smooth interpolation - lerp towards target
      const diff = targetFrame - currentDisplayFrame;
      if (Math.abs(diff) > 0.1) {
        currentDisplayFrame += diff * 0.25; // Faster smooth easing
        setCurrentFrame(Math.round(currentDisplayFrame));
      } else {
        currentDisplayFrame = targetFrame;
        setCurrentFrame(targetFrame);
      }
      
      animationId = requestAnimationFrame(smoothAnimate);
    };

    const handleScroll = () => {
      if (!containerRef.current) return;

      const container = containerRef.current;
      const rect = container.getBoundingClientRect();
      const containerHeight = container.offsetHeight - window.innerHeight;
      
      // Calculate scroll progress within the container (0 to 1)
      const scrollProgress = Math.max(0, Math.min(1, -rect.top / containerHeight));
      
      // Map scroll progress to frame number
      const frameIndex = Math.min(
        TOTAL_FRAMES - 1,
        Math.floor(scrollProgress * TOTAL_FRAMES)
      );
      
      targetFrameRef.current = frameIndex;
      
      // Animation complete when we reach the last few frames
      const isComplete = frameIndex >= TOTAL_FRAMES - 3;
      setAnimationComplete(isComplete);
      
      // Fade in text earlier and faster
      if (scrollProgress > 0.15) {
        setTextOpacity(Math.min(1, (scrollProgress - 0.15) / 0.35));
      } else {
        setTextOpacity(0);
      }
    };

    animationId = requestAnimationFrame(smoothAnimate);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial call

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Resize canvas to match container
  useEffect(() => {
    const resizeCanvas = () => {
      if (!canvasRef.current) return;
      const canvas = canvasRef.current;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, []);

  const loadingProgress = Math.round((loadedCount / TOTAL_FRAMES) * 100);

  return (
    <div
      ref={containerRef}
      style={{
        height: "150vh", // Quick scroll for fast animation
        position: "relative",
      }}
    >
      {/* Sticky canvas container */}
      <div
        style={{
          position: "sticky",
          top: 0,
          left: 0,
          width: "100%",
          height: "100vh",
          overflow: "hidden",
          background: "#000000",
        }}
      >
        {/* Loading indicator */}
        {loadedCount < TOTAL_FRAMES && (
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              textAlign: "center",
              zIndex: 20,
            }}
          >
            <div
              style={{
                width: "200px",
                height: "4px",
                background: "#1a1a1a",
                borderRadius: "2px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${loadingProgress}%`,
                  height: "100%",
                  background: "linear-gradient(90deg, #404040, #737373)",
                  transition: "width 0.2s ease",
                }}
              />
            </div>
            <p
              style={{
                marginTop: "16px",
                fontSize: "14px",
                color: "#737373",
              }}
            >
              Loading Experience... {loadingProgress}%
            </p>
          </div>
        )}

        {/* Canvas for frame animation */}
        <canvas
          ref={canvasRef}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            opacity: loadedCount === TOTAL_FRAMES ? 1 : 0,
            transition: "opacity 0.5s ease",
          }}
        />

        {/* Gradient overlay for text readability */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: `linear-gradient(
              180deg,
              rgba(0, 0, 0, ${0.3 + textOpacity * 0.3}) 0%,
              rgba(0, 0, 0, ${0.1 + textOpacity * 0.4}) 50%,
              rgba(0, 0, 0, ${0.5 + textOpacity * 0.3}) 100%
            )`,
            pointerEvents: "none",
            transition: "background 0.3s ease",
          }}
        />

        {/* Hero text overlay */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
            zIndex: 10,
            width: "90%",
            maxWidth: "900px",
          }}
        >
          {/* Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 20px",
              borderRadius: "50px",
              background: "rgba(255, 255, 255, 0.08)",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              color: "#a3a3a3",
              fontSize: "14px",
              fontWeight: "500",
              marginBottom: "32px",
              opacity: textOpacity,
              transform: `translateY(${20 - textOpacity * 20}px)`,
              transition: "all 0.5s ease",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#737373",
              }}
            />
            Trusted by 1M+ travelers
          </div>

          {/* Main headline */}
          <h1
            style={{
              fontSize: "clamp(40px, 7vw, 80px)",
              fontWeight: "700",
              lineHeight: "1.1",
              margin: "0 0 24px 0",
              opacity: textOpacity,
              transform: `translateY(${30 - textOpacity * 30}px)`,
              transition: "all 0.6s ease 0.1s",
            }}
          >
            <span style={{ color: "#ffffff" }}>Book Train Tickets</span>
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #a3a3a3 0%, #d4d4d4 50%, #ffffff 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Effortlessly
            </span>
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontSize: "clamp(16px, 2vw, 22px)",
              color: "#a3a3a3",
              maxWidth: "600px",
              margin: "0 auto 40px",
              lineHeight: "1.6",
              opacity: textOpacity,
              transform: `translateY(${40 - textOpacity * 40}px)`,
              transition: "all 0.6s ease 0.2s",
            }}
          >
            Experience seamless railway booking across Indian Railways.
            <br />
            Fast, reliable, and secure reservations at your fingertips.
          </p>

          {/* Scroll indicator */}
          {!animationComplete && textOpacity < 0.8 && (
            <div
              style={{
                position: "absolute",
                bottom: "-120px",
                left: "50%",
                transform: "translateX(-50%)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px",
                opacity: 1 - textOpacity,
                transition: "opacity 0.3s ease",
              }}
            >
              <span style={{ fontSize: "13px", color: "#737373" }}>
                Scroll to explore
              </span>
              <div
                style={{
                  width: "24px",
                  height: "40px",
                  border: "2px solid #404040",
                  borderRadius: "12px",
                  display: "flex",
                  justifyContent: "center",
                  paddingTop: "8px",
                }}
              >
                <div
                  style={{
                    width: "4px",
                    height: "8px",
                    background: "#737373",
                    borderRadius: "2px",
                    animation: "scrollBounce 1.5s infinite",
                  }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Frame counter (debug - can be removed) */}
        {/* <div style={{
          position: 'absolute',
          bottom: '20px',
          right: '20px',
          color: '#404040',
          fontSize: '12px',
          fontFamily: 'monospace'
        }}>
          Frame: {currentFrame + 1} / {TOTAL_FRAMES}
        </div> */}
      </div>

      {/* CSS for scroll bounce animation */}
      <style jsx>{`
        @keyframes scrollBounce {
          0%, 100% {
            transform: translateY(0);
            opacity: 1;
          }
          50% {
            transform: translateY(8px);
            opacity: 0.5;
          }
        }
      `}</style>
    </div>
  );
}
