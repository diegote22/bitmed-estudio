import { useEffect, useRef } from 'react';

const COLORS = ['#8B5CF6', '#06B6D4', '#EC4899', '#8B5CF6', '#06B6D4'];

export default function CursorTrail() {
  const canvasRef = useRef(null);

  useEffect(() => {
    // No mostrar en móvil/touch
    if (window.matchMedia('(hover: none)').matches) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouse = { x: -999, y: -999 };
    let raf;
    let colorIndex = 0;

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;

      // 1-2 partículas por movimiento
      for (let i = 0; i < 2; i++) {
        const color = COLORS[colorIndex % COLORS.length];
        colorIndex++;
        particles.push({
          x:      mouse.x + (Math.random() - 0.5) * 6,
          y:      mouse.y + (Math.random() - 0.5) * 6,
          r:      Math.random() * 2.5 + 1,      // radio 1-3.5 px
          alpha:  Math.random() * 0.45 + 0.25,  // opacidad inicial suave
          decay:  Math.random() * 0.012 + 0.008,
          vx:     (Math.random() - 0.5) * 0.4,
          vy:     (Math.random() - 0.5) * 0.4 - 0.3, // deriva levemente arriba
          color,
        });
      }
      // limitar cantidad
      if (particles.length > 120) particles.splice(0, particles.length - 120);
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles = particles.filter(p => p.alpha > 0.01);

      for (const p of particles) {
        ctx.beginPath();
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2);
        gradient.addColorStop(0, `${p.color}${Math.round(p.alpha * 255).toString(16).padStart(2,'0')}`);
        gradient.addColorStop(1, `${p.color}00`);
        ctx.fillStyle = gradient;
        ctx.arc(p.x, p.y, p.r * 2, 0, Math.PI * 2);
        ctx.fill();

        p.x     += p.vx;
        p.y     += p.vy;
        p.alpha -= p.decay;
        p.r     *= 0.98;
      }

      raf = requestAnimationFrame(draw);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    draw();

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        pointerEvents: 'none',
      }}
    />
  );
}
