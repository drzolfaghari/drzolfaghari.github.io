import React, { useEffect, useRef } from 'react';

/**
 * پس‌زمینه متحرک و سبک الهام‌گرفته از شبکه عصبی هوش مصنوعی
 * با توقف خودکار خارج از دید و در تب‌های غیرفعال، و بدون محاسبات سنگین پرهزینه
 */
export function NeuralBackground({ isDark }) {
  const canvasRef = useRef(null);
  const isDarkRef = useRef(isDark);
  const drawFrameRef = useRef(null);

  useEffect(() => {
    isDarkRef.current = isDark;
    if (drawFrameRef.current) {
      drawFrameRef.current();
    }
  }, [isDark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = null;
    let width = 0;
    let height = 0;
    let canvasLeft = 0;
    let canvasTop = 0;
    let isVisible = true;
    let isTabActive = !document.hidden;
    const pointer = { x: -9999, y: -9999 };
    let nodes = [];

    const updateRect = () => {
      const rect = canvas.getBoundingClientRect();
      canvasLeft = rect.left;
      canvasTop = rect.top;
    };

    const setup = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      width = rect.width;
      height = rect.height;
      canvasLeft = rect.left;
      canvasTop = rect.top;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(Math.max(Math.floor((width * height) / 26000), 20), 46);
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 2 + 1.5,
      }));
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);

      const dark = isDarkRef.current;
      const nodeColor = dark ? '56, 189, 248' : '37, 99, 235';
      const lineColor = dark ? '59, 130, 246' : '37, 99, 235';
      const maxDist = 145;
      const maxDistSq = maxDist * maxDist;
      const pointerMaxDistSq = 130 * 130;

      ctx.lineWidth = 1;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        if (!prefersReducedMotion) {
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;

          // واکنش نرم نسبت به موقعیت نشانگر ماوس بدون فراخوانی غیرضروری ریشه دوم
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < pointerMaxDistSq && distSq > 1) {
            const dist = Math.sqrt(distSq);
            n.x -= (dx / dist) * 0.35;
            n.y -= (dy / dist) * 0.35;
          }
        }

        // رسم اتصالات بین گره‌های نزدیک
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistSq) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / maxDist) * (dark ? 0.22 : 0.14);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${lineColor}, ${alpha})`;
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        // رسم گره
        ctx.beginPath();
        ctx.fillStyle = `rgba(${nodeColor}, ${dark ? 0.55 : 0.38})`;
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const stopLoop = () => {
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    const tick = () => {
      if (prefersReducedMotion || !isVisible || !isTabActive) {
        animationFrameId = null;
        return;
      }
      drawStatic();
      animationFrameId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        drawStatic();
        return;
      }
      if (animationFrameId === null && isVisible && isTabActive) {
        animationFrameId = window.requestAnimationFrame(tick);
      }
    };

    drawFrameRef.current = () => {
      if (prefersReducedMotion) {
        drawStatic();
      }
    };

    const handleMouseMove = (e) => {
      if (!isVisible) return;
      pointer.x = e.clientX - canvasLeft;
      pointer.y = e.clientY - canvasTop;
    };

    const handleMouseLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const handleResize = () => {
      setup();
      drawStatic();
    };

    const handleVisibilityChange = () => {
      isTabActive = !document.hidden;
      if (isTabActive) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    let observer = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting;
          if (isVisible) {
            updateRect();
            startLoop();
          } else {
            stopLoop();
          }
        },
        { threshold: 0.01 }
      );
      observer.observe(canvas);
    }

    setup();
    drawStatic();
    startLoop();

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', updateRect, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      stopLoop();
      drawFrameRef.current = null;
      if (observer) observer.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', updateRect);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-90"
    />
  );
}
