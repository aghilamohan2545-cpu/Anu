import { useEffect, useRef, useState } from "react";

interface SparklesProps {
  intensity?: "gentle" | "magical" | "cosmic";
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  alpha: number;
  decay: number;
  color: string;
  type: "star" | "heart" | "bubble";
  angle?: number;
  spinSpeed?: number;
}

export default function Sparkles({ intensity = "magical", className = "" }: SparklesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [dimensions, setDimensions] = useState({ width: 375, height: 812 });

  // Observe container size
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const resizeObserver = new ResizeObserver((entries) => {
      if (!entries || entries.length === 0) return;
      
      // Debounce slightly with requestAnimationFrame
      window.requestAnimationFrame(() => {
        const entry = entries[0];
        const { width, height } = entry.contentRect;
        setDimensions({
          width: width || 375,
          height: height || 812,
        });
      });
    });

    resizeObserver.observe(container);
    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Scale canvas for high-DPI screens
    const dpr = window.devicePixelRatio || 1;
    canvas.width = dimensions.width * dpr;
    canvas.height = dimensions.height * dpr;
    ctx.scale(dpr, dpr);

    const particles: Particle[] = [];
    const colors = [
      "rgba(192, 132, 252, 0.5)", // purple-400
      "rgba(244, 114, 182, 0.4)", // pink-400
      "rgba(147, 197, 253, 0.4)", // blue-300
      "rgba(255, 255, 255, 0.7)", // pure white sparkle
    ];

    const maxParticles = intensity === "gentle" ? 25 : intensity === "magical" ? 45 : 75;

    // Helper to generate particle
    const createParticle = (isInitial = false): Particle => {
      const typeRand = Math.random();
      let type: "star" | "heart" | "bubble" = "star";
      if (typeRand < 0.2) type = "heart";
      else if (typeRand < 0.5) type = "bubble";

      return {
        x: Math.random() * dimensions.width,
        y: isInitial ? Math.random() * dimensions.height : dimensions.height + 20,
        size: Math.random() * (type === "heart" ? 8 : type === "bubble" ? 6 : 4) + 2,
        speedY: -(Math.random() * 0.6 + 0.2),
        speedX: (Math.random() - 0.5) * 0.4,
        alpha: Math.random() * 0.6 + 0.2,
        decay: Math.random() * 0.005 + 0.002,
        color: colors[Math.floor(Math.random() * colors.length)],
        type,
        angle: Math.random() * Math.PI * 2,
        spinSpeed: (Math.random() - 0.5) * 0.02,
      };
    };

    // Populate initial particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push(createParticle(true));
    }

    let animationId: number;

    const drawHeart = (c: CanvasRenderingContext2D, x: number, y: number, size: number) => {
      c.beginPath();
      const topCurveHeight = size * 0.3;
      c.moveTo(x, y + topCurveHeight);
      // top left curve
      c.bezierCurveTo(
        x - size / 2, y - size / 2, 
        x - size, y + size / 3, 
        x, y + size
      );
      // top right curve
      c.bezierCurveTo(
        x + size, y + size / 3, 
        x + size / 2, y - size / 2, 
        x, y + topCurveHeight
      );
      c.closePath();
    };

    const drawStar = (c: CanvasRenderingContext2D, cx: number, cy: number, spikes: number, outerRadius: number, innerRadius: number) => {
      let rot = (Math.PI / 2) * 3;
      let x = cx;
      let y = cy;
      const step = Math.PI / spikes;

      c.beginPath();
      c.moveTo(cx, cy - outerRadius);
      for (let i = 0; i < spikes; i++) {
        x = cx + Math.cos(rot) * outerRadius;
        y = cy + Math.sin(rot) * outerRadius;
        c.lineTo(x, y);
        rot += step;

        x = cx + Math.cos(rot) * innerRadius;
        y = cy + Math.sin(rot) * innerRadius;
        c.lineTo(x, y);
        rot += step;
      }
      c.lineTo(cx, cy - outerRadius);
      c.closePath();
    };

    const animate = () => {
      ctx.clearRect(0, 0, dimensions.width, dimensions.height);

      particles.forEach((p, index) => {
        // Update particle
        p.y += p.speedY;
        p.x += p.speedX;
        
        // Gentle oscillation
        if (p.angle !== undefined && p.spinSpeed !== undefined) {
          p.angle += p.spinSpeed;
          p.x += Math.sin(p.angle) * 0.15;
        }

        p.alpha -= p.decay;

        // Draw particle
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = p.type === "star" ? 8 : 4;
        ctx.shadowColor = p.color;

        if (p.type === "heart") {
          drawHeart(ctx, p.x, p.y, p.size);
          ctx.fill();
        } else if (p.type === "star") {
          // Twinkle logic
          const flicker = Math.sin(Date.now() * 0.004 + p.x) * 0.15 + 0.85;
          ctx.globalAlpha = Math.max(0, p.alpha * flicker);
          
          // Draw a soft 4-point sparkle star
          drawStar(ctx, p.x, p.y, 4, p.size, p.size / 2.5);
          ctx.fill();
        } else {
          // Bubble/Sparkle circle
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2);
          ctx.fill();

          // Shiny specular highlight
          ctx.fillStyle = "rgba(255, 255, 255, 0.6)";
          ctx.beginPath();
          ctx.arc(p.x - p.size/4, p.y - p.size/4, p.size / 6, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();

        // Recycle if faded or went off screen
        if (p.alpha <= 0 || p.y < -20 || p.x < -20 || p.x > dimensions.width + 20) {
          particles[index] = createParticle(false);
        }
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [dimensions, intensity]);

  return (
    <div
      ref={containerRef}
      id="sparkles-container"
      className={`absolute inset-0 pointer-events-none z-10 overflow-hidden ${className}`}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: "100%",
          height: "100%",
          display: "block",
        }}
      />
    </div>
  );
}
