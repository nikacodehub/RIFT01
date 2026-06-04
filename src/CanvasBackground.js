import { useEffect, useRef } from "react";

export default function CanvasBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const mouse = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    };
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    let hasMovedMouse = false;
    let lastMoveTime = 0;
    let lastFrameTime = performance.now();
    let wavePhase = 0;

    function syncInitialFocus() {
      if (hasMovedMouse && !isTouchDevice) {
        return;
      }

      const zero = document.querySelector("[data-rift-zero]");

      if (!zero) {
        mouse.x = window.innerWidth / 2;
        mouse.y = window.innerHeight / 2;
        return;
      }

      const rect = zero.getBoundingClientRect();
      mouse.x = rect.left + rect.width / 2;
      mouse.y = rect.top + rect.height / 2;
    }

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      syncInitialFocus();
    }

    function handleMouseMove(event) {
      if (isTouchDevice) {
        syncInitialFocus();
        return;
      }

      hasMovedMouse = true;
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      lastMoveTime = performance.now();
    }

    function drawDots(isMoving, idlePulse) {
      const width = canvas.width;
      const height = canvas.height;
      const baseRingGap = 16;
      const baseDotGap = 11;
      const maxRingRadius = Math.hypot(width, height) + 80;
      const ringOffset = wavePhase % baseRingGap;
      const motionAlpha = isMoving ? 1 : 0.58 + idlePulse * 0.14;

      ctx.fillStyle = "#08090d";
      ctx.fillRect(0, 0, width, height);

      for (
        let ringRadius = maxRingRadius - ringOffset;
        ringRadius > 4;
        ringRadius -= baseRingGap + (ringRadius / maxRingRadius) * 28
      ) {
        const distanceRatio = ringRadius / maxRingRadius;
        const focus = 1 - distanceRatio;
        const dotGap = baseDotGap + distanceRatio * 18;
        const pointsInRing = Math.max(8, Math.floor((Math.PI * 2 * ringRadius) / dotGap));
        const centerFade = Math.min(1, ringRadius / 95);
        const edgeFade = focus * focus;
        const alpha = centerFade * (0.08 + edgeFade * 0.5) * motionAlpha;
        const size = 0.55 + centerFade * (0.45 + edgeFade * 0.85) + idlePulse * 0.12;

        for (let i = 0; i < pointsInRing; i += 1) {
          const angle = (Math.PI * 2 * i) / pointsInRing;
          const drawX = mouse.x + Math.cos(angle) * ringRadius;
          const drawY = mouse.y + Math.sin(angle) * ringRadius;

          if (
            drawX < -baseRingGap ||
            drawX > width + baseRingGap ||
            drawY < -baseRingGap ||
            drawY > height + baseRingGap
          ) {
            continue;
          }

          ctx.beginPath();
          ctx.arc(drawX, drawY, size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(220, 220, 220, ${alpha})`;
          ctx.fill();
        }
      }
    }

    function animate(currentTime) {
      const deltaTime = currentTime - lastFrameTime;
      const timeSinceMove = currentTime - lastMoveTime;
      const isMoving = timeSinceMove < 180;
      const idlePulse = (Math.sin(currentTime * 0.0016) + 1) / 2;
      const phaseSpeed = 0.006 + idlePulse * 0.004;

      wavePhase += deltaTime * phaseSpeed;

      lastFrameTime = currentTime;
      drawDots(isMoving, idlePulse);
      requestAnimationFrame(animate);
    }

    resizeCanvas();
    drawDots(false, 0);
    requestAnimationFrame(animate);

    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return <canvas className="canvas-background" ref={canvasRef} />;
}
