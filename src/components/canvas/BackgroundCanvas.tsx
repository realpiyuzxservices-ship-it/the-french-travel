import { useEffect, useRef } from 'react';

export default function BackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Custom scroll tracking
  const scrollData = useRef({ current: 0, target: 0 });
  const frameCount = 300;
  const imagesRef = useRef<(HTMLImageElement | null)[]>(new Array(frameCount).fill(null));

  // Function to load a single image
  const loadImage = (index: number) => {
    if (imagesRef.current[index]) return imagesRef.current[index];
    const img = new Image();
    const paddedNum = (index + 1).toString().padStart(3, '0');
    img.src = `/extracted/ezgif-frame-${paddedNum}.jpg`;
    imagesRef.current[index] = img;
    return img;
  };

  // Load first frame initially
  useEffect(() => {
    const firstImg = loadImage(0);
    firstImg.onload = () => renderFrame(0);
  }, []);

  const renderFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let img = imagesRef.current[index];
    if (!img) {
      img = loadImage(index);
    }
    if (!img || !img.complete) return;

    // Handle full cover rendering (like object-fit: cover)
    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.width;
    const ih = img.height;

    const canvasRatio = cw / ch;
    const imgRatio = iw / ih;

    let drawW, drawH, drawX, drawY;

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

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  };

  useEffect(() => {
    const target = document.getElementById('prototype-frame');
    if (!target) return;

    const handleScroll = () => {
      // Calculate progress from 0 to 1
      const maxScroll = target.scrollHeight - target.clientHeight;
      if (maxScroll <= 0) return;
      scrollData.current.target = target.scrollTop / maxScroll;
    };

    target.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // Resize handler
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        // Re-render current frame on resize
        const frameIndex = Math.floor(scrollData.current.current * (frameCount - 1));
        renderFrame(frameIndex);
      }
    };
    
    window.addEventListener('resize', handleResize);
    handleResize();

    // Animation loop for smooth interpolation
    let animationFrameId: number;
    const renderLoop = () => {
      // Damping factor for smooth scrubbing
      scrollData.current.current += (scrollData.current.target - scrollData.current.current) * 0.1;
      
      const progress = scrollData.current.current;
      const frameIndex = Math.max(0, Math.min(frameCount - 1, Math.floor(progress * (frameCount - 1))));
      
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
      {/* Optional dark overlay to ensure text remains readable */}
      <div className="absolute inset-0 bg-black/40" />
    </div>
  );
}
