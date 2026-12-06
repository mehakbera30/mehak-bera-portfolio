import { useEffect, useRef, useState } from 'react';

export default function RainyHeroBackground({
  enabled = true,
  sceneMode = 'Auto Blend',
  dimmed = false,
}) {
  const rainCanvasRef = useRef(null);
  const motesCanvasRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (sceneMode !== 'Auto Blend' || !enabled) return undefined;
    const id = setInterval(() => {
      setActiveSlide((prev) => 1 - prev);
    }, 8000);
    return () => clearInterval(id);
  }, [sceneMode, enabled]);

  useEffect(() => {
    const rainCanvas = rainCanvasRef.current;
    const motesCanvas = motesCanvasRef.current;
    if (!rainCanvas || !motesCanvas) return undefined;

    const rCtx = rainCanvas.getContext('2d');
    const mCtx = motesCanvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!enabled || reduced) {
      rCtx.clearRect(0, 0, rainCanvas.width, rainCanvas.height);
      mCtx.clearRect(0, 0, motesCanvas.width, motesCanvas.height);
      return undefined;
    }

    let rafId = null;
    let drops = [];
    let glassBeads = [];
    let splashes = [];
    let motes = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      const rRect = rainCanvas.getBoundingClientRect();
      rainCanvas.width = Math.max(1, Math.floor(rRect.width * dpr));
      rainCanvas.height = Math.max(1, Math.floor(rRect.height * dpr));
      rCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const mRect = motesCanvas.getBoundingClientRect();
      motesCanvas.width = Math.max(1, Math.floor(mRect.width * dpr));
      motesCanvas.height = Math.max(1, Math.floor(mRect.height * dpr));
      mCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const dropCount = Math.min(200, Math.max(80, Math.floor(rRect.width / 4)));
      drops = Array.from({ length: dropCount }, () => ({
        x: Math.random() * (rRect.width + 60) - 30,
        y: Math.random() * rRect.height,
        len: 14 + Math.random() * 22,
        speed: 9 + Math.random() * 9,
        wind: -1.4 - Math.random() * 0.8,
        alpha: 0.22 + Math.random() * 0.38,
        width: Math.random() > 0.72 ? 1.35 : 0.85,
      }));

      glassBeads = Array.from({ length: 26 }, () => ({
        x: Math.random() * rRect.width,
        y: Math.random() * rRect.height,
        r: 1.1 + Math.random() * 1.4,
        speed: 0.35 + Math.random() * 0.7,
        wobble: Math.random() * Math.PI * 2,
      }));

      motes = Array.from({ length: 28 }, () => ({
        x: Math.random() * mRect.width,
        y: Math.random() * mRect.height,
        r: 0.8 + Math.random() * 1.4,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -0.12 - Math.random() * 0.2,
        alpha: 0.15 + Math.random() * 0.35,
      }));

      splashes = [];
    };

    const tick = () => {
      const rw = rainCanvas.clientWidth;
      const rh = rainCanvas.clientHeight;
      rCtx.clearRect(0, 0, rw, rh);

      for (const d of drops) {
        rCtx.beginPath();
        rCtx.strokeStyle = `rgba(225, 240, 252, ${d.alpha})`;
        rCtx.lineWidth = d.width;
        rCtx.moveTo(d.x, d.y);
        rCtx.lineTo(d.x + d.wind * 1.5, d.y + d.len);
        rCtx.stroke();

        d.x += d.wind;
        d.y += d.speed;
        if (d.y > rh - 6) {
          if (Math.random() > 0.65) {
            splashes.push({
              x: d.x,
              y: rh - 3,
              r: 1,
              maxR: 4 + Math.random() * 3,
              alpha: 0.4,
            });
          }
          d.y = -20 - Math.random() * 30;
          d.x = Math.random() * (rw + 70) - 20;
        }
      }

      for (const b of glassBeads) {
        b.wobble += 0.04;
        b.y += b.speed;
        b.x += Math.sin(b.wobble) * 0.18;
        if (b.y > rh) {
          b.y = -4;
          b.x = Math.random() * rw;
        }
        rCtx.beginPath();
        rCtx.fillStyle = 'rgba(235, 245, 255, 0.42)';
        rCtx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        rCtx.fill();
      }

      for (let i = splashes.length - 1; i >= 0; i--) {
        const s = splashes[i];
        rCtx.beginPath();
        rCtx.strokeStyle = `rgba(232, 242, 252, ${s.alpha})`;
        rCtx.lineWidth = 0.8;
        rCtx.ellipse(s.x, s.y, s.r * 1.5, s.r * 0.5, 0, 0, Math.PI * 2);
        rCtx.stroke();
        s.r += 0.35;
        s.alpha -= 0.035;
        if (s.alpha <= 0 || s.r > s.maxR) splashes.splice(i, 1);
      }

      const mw = motesCanvas.clientWidth;
      const mh = motesCanvas.clientHeight;
      mCtx.clearRect(0, 0, mw, mh);
      for (const m of motes) {
        m.x += m.vx;
        m.y += m.vy;
        if (m.y < -5) {
          m.y = mh + 5;
          m.x = Math.random() * mw;
        }
        if (m.x < 0) m.x = mw;
        if (m.x > mw) m.x = 0;
        mCtx.beginPath();
        mCtx.fillStyle = `rgba(255, 206, 130, ${m.alpha})`;
        mCtx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        mCtx.fill();
      }

      rafId = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        tick();
      }
    };

    resize();
    tick();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [enabled]);

  const showImg1 =
    sceneMode === 'Study Desk' || (sceneMode === 'Auto Blend' && activeSlide === 0);
  const showImg2 =
    sceneMode === 'Candlelit Window' || (sceneMode === 'Auto Blend' && activeSlide === 1);

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 pointer-events-none overflow-hidden ${enabled ? '' : 'motion-paused'}`}
    >
      <img
        src="/images/study-desk.jpg"
        alt=""
        className={`anim-drift fixed inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 select-none ${
          showImg1 ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <img
        src="/images/rainy-window.jpg"
        alt=""
        className={`anim-drift fixed inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 select-none ${
          showImg2 ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div
        className="anim-storm fixed"
        style={{
          left: '34%',
          top: 0,
          width: '66%',
          height: '74%',
          background: 'radial-gradient(ellipse at 62% 35%, rgba(195,220,245,0.48) 0%, transparent 72%)',
        }}
      />

      <canvas
        ref={rainCanvasRef}
        className="fixed"
        style={{ left: '34%', top: 0, width: '66%', height: '72%' }}
      />
      <canvas ref={motesCanvasRef} className="fixed inset-0 w-full h-full" />

      <div
        className="anim-candle fixed rounded-full blur-2xl"
        style={{
          left: '70%',
          top: '38%',
          width: '16%',
          height: '24%',
          background: 'radial-gradient(circle, rgba(255,180,80,0.45) 0%, transparent 72%)',
        }}
      />
      <div
        className="anim-candle fixed rounded-full blur-2xl"
        style={{
          left: '22%',
          top: '30%',
          width: '15%',
          height: '22%',
          background: 'radial-gradient(circle, rgba(255,180,80,0.38) 0%, transparent 72%)',
        }}
      />
      <div
        className="anim-steam fixed rounded-full blur-md"
        style={{
          left: '56%',
          top: '56%',
          width: '4%',
          height: '8%',
          background: 'radial-gradient(circle, rgba(245,234,217,0.38) 0%, transparent 72%)',
        }}
      />

      <div
        className="fixed inset-0 transition-opacity duration-500"
        style={{
          opacity: dimmed ? 0.96 : 1,
          background: dimmed
            ? 'linear-gradient(180deg, rgba(16,12,9,0.88) 0%, rgba(20,16,13,0.94) 100%)'
            : 'linear-gradient(90deg, rgba(14,10,8,0.84) 0%, rgba(14,10,8,0.52) 52%, rgba(14,10,8,0.20) 100%), linear-gradient(180deg, rgba(14,10,8,0.65) 0%, rgba(14,10,8,0.18) 45%, rgba(20,16,13,0.88) 100%)',
        }}
      />
    </div>
  );
}
