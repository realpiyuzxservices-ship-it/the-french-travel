import { useEffect, useRef } from 'react';

export default function BackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Smooth scroll lerp state
  const scrollData = useRef({ current: 0, target: 0 });
  const lastFrameIndex = useRef(-1);

  const frameCount = 300;
  const imagesRef = useRef<HTMLImageElement[]>([]);
  // Track which frames are fully loaded to avoid drawing incomplete images
  const loadedRef = useRef<boolean[]>(new Array(frameCount).fill(false));

  // Preload all frames
  useEffect(() => {
    const images: HTMLImageElement[] = new Array(frameCount);

    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      const paddedNum = (i + 1).toString().padStart(3, '0');
      img.src = `/extracted/ezgif-frame-${paddedNum}.jpg`;
      img.decoding = 'async'; // non-blocking decode
      img.onload = () => {
        loadedRef.current[i] = true;
        // Draw the very first frame as soon as it's ready
        if (i === 0) renderFrame(0);
      };
      images[i] = img;
    }
    imagesRef.current = images;
  }, []);

  const renderFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const img = imagesRef.current[index];
    if (!img || !loadedRef.current[index]) return;

    // Skip redundant draws
    if (lastFrameIndex.current === index) return;
    lastFrameIndex.current = index;

    // Cover-fit calculation
    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;

    if (!iw || !ih) return;

    const canvasRatio = cw / ch;
    const imgRatio = iw / ih;

    let drawW: number, drawH: number, drawX: number, drawY: number;

    if (canvasRatio > imgRatio) {
      drawW = cw;
      drawH = cw / imgRatio;
      drawX = 0;
      drawY = (ch - drawH) / 2;
    } else {
      drawW = ch * imgRatio;
      drawH = ch;
      drawX = (cw - drawW) / 2;
      drawY = 0;
    }

    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  };

  useEffect(() => {
    const target = document.getElementById('prototype-frame');
    if (!target) return;

    const handleScroll = () => {
      const maxScroll = target.scrollHeight - target.clientHeight;
      if (maxScroll <= 0) return;
      scrollData.current.target = target.scrollTop / maxScroll;
    };

    target.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        // Force re-draw by resetting last frame cache
        lastFrameIndex.current = -1;
        const frameIndex = Math.floor(scrollData.current.current * (frameCount - 1));
        renderFrame(frameIndex);
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    let animationFrameId: number;

    const renderLoop = () => {
      const diff = scrollData.current.target - scrollData.current.current;

      // Only lerp when there's a meaningful difference — avoids unnecessary draws
      if (Math.abs(diff) > 0.0001) {
        // Damping: 0.08 = smooth and lag-free; lower = more inertia
        scrollData.current.current += diff * 0.08;
      } else {
        // Snap to exact target once very close to prevent perpetual micro-updates
        scrollData.current.current = scrollData.current.target;
      }

      const progress = scrollData.current.current;
      const rawIndex = progress * (frameCount - 1);

      // Round to nearest integer for crisp frame switching, not floor (avoids jitter)
      const frameIndex = Math.max(0, Math.min(frameCount - 1, Math.round(rawIndex)));

      renderFrame(frameIndex);
      animationFrameId = requestAnimationFrame(renderLoop);
    };

    renderLoop();

    return () => {
      target.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full z-0 pointer-events-none bg-black">
      <canvas
        ref={canvasRef}
        className="block w-full h-full"
      />
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/40" />
    </div>
  );
}
