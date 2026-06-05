import { useEffect, useRef } from 'react';

interface SparkMeshProps {
  simplified?: boolean;
}

export default function SparkMesh({ simplified = false }: SparkMeshProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let time = 0;
    let animId: number;
    const cellSize = 60;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = width;
      canvas!.height = height;
    }

    resize();
    window.addEventListener('resize', resize);

    function drawPetal(
      x: number,
      y: number,
      size: number,
      rotation: number,
      r: number,
      g: number,
      b: number,
      a: number
    ) {
      ctx!.save();
      ctx!.translate(x, y);
      ctx!.rotate(rotation);

      const len = size;
      const wid = size * 0.3;

      ctx!.beginPath();
      ctx!.moveTo(-wid / 2, 0);
      ctx!.bezierCurveTo(-wid * 0.1, -len * 0.5, 0, -len, 0, -len);
      ctx!.bezierCurveTo(0, -len, wid * 0.1, -len * 0.5, wid / 2, 0);
      ctx!.arc(0, 0, wid / 2, 0, Math.PI, false);
      ctx!.closePath();

      const grad = ctx!.createLinearGradient(0, 0, 0, -len);
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0)`);
      grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, ${a})`);

      ctx!.fillStyle = grad;
      ctx!.fill();
      ctx!.restore();
    }

    function drawSparks(t: number) {
      const numCols = Math.ceil(width / cellSize) + 1;
      const numRows = Math.ceil(height / cellSize) + 1;

      for (let row = 0; row < numRows; row++) {
        for (let col = 0; col < numCols; col++) {
          const x = (col - 0.5) * cellSize;
          const y = (row - 0.5) * cellSize;
          const td = t * 1.5 + col * 0.1 + row * 0.2;
          const pulse = 0.8 + 0.2 * Math.sin(td);
          const baseSize = cellSize * 0.35 * pulse;

          const r = 255;
          const g = 100 + 20 * Math.sin(td * 0.7);
          const b = Math.abs(Math.sin(td * 0.3)) * 40;

          // Simplified mode: much lower opacity for subtle effect
          const a = simplified ? 0.025 * pulse : 0.08 * pulse;

          for (let i = 0; i < 4; i++) {
            drawPetal(x, y, baseSize, (i * Math.PI) / 2, r, g, b, a);
          }
        }
      }
    }

    function drawBloomAndSpikes(t: number) {
      // Skip entirely for simplified mode
      if (simplified) return;

      const numCols = Math.ceil(width / cellSize) + 1;
      const numRows = Math.ceil(height / cellSize) + 1;

      for (let row = 0; row < numRows; row++) {
        for (let col = 0; col < numCols; col++) {
          const td = t * 1.5 + col * 0.1 + row * 0.2;

          // Much more sparse flickering (was 0.97, now 0.985)
          if (Math.abs(Math.sin(td * 0.3 + col * 0.7 + row * 0.5)) < 0.985) continue;

          const x = (col - 0.5) * cellSize;
          const y = (row - 0.5) * cellSize;
          const flicker = Math.sin(td * 3) * 0.5 + 0.5;
          const bloomSize = cellSize * (0.5 + flicker * 0.5);

          // Bloom glow
          const bloomGrad = ctx!.createRadialGradient(x, y, 0, x, y, bloomSize);
          bloomGrad.addColorStop(0, 'rgba(255, 102, 0, 0.15)');
          bloomGrad.addColorStop(1, 'rgba(255, 102, 0, 0)');
          ctx!.fillStyle = bloomGrad;
          ctx!.fillRect(x - bloomSize, y - bloomSize, bloomSize * 2, bloomSize * 2);

          // White center
          const coreSize = bloomSize * 0.2;
          ctx!.fillStyle = 'rgba(255, 255, 255, 0.4)';
          ctx!.fillRect(x - coreSize / 2, y - coreSize / 2, coreSize, coreSize);

          // Spiky cross flare
          if (flicker > 0.8) {
            const spikeLen = bloomSize * 0.6;
            const spikeCount = 4;
            const spikeLineWidth = 2;

            for (let i = 0; i < spikeCount; i++) {
              const angle = (i * Math.PI) / 2;
              const x1 = x + Math.cos(angle) * coreSize * 0.5;
              const y1 = y + Math.sin(angle) * coreSize * 0.5;
              const x2 = x + Math.cos(angle) * spikeLen;
              const y2 = y + Math.sin(angle) * spikeLen;

              const spikeGrad = ctx!.createLinearGradient(x1, y1, x2, y2);
              spikeGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
              spikeGrad.addColorStop(1, 'rgba(255, 255, 255, 0.8)');

              ctx!.strokeStyle = spikeGrad;
              ctx!.lineWidth = spikeLineWidth;
              ctx!.beginPath();
              ctx!.moveTo(x1, y1);
              ctx!.lineTo(x2, y2);
              ctx!.stroke();
            }
          }
        }
      }
    }

    function animate() {
      animId = requestAnimationFrame(animate);
      ctx!.clearRect(0, 0, width, height);
      drawSparks(time);
      drawBloomAndSpikes(time);
      // Slower speed: 0.008 instead of 0.016
      time += 0.008;
    }

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [simplified]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
