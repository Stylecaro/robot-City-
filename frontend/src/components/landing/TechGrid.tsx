import React, { useEffect, useRef } from 'react';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

interface Packet {
  x: number;
  y: number;
  speed: number;
  trail: number;
  tint: string;
}

/**
 * Fondo de la portada: rejilla en perspectiva, nodos conectados y
 * paquetes de datos ascendentes. Todo en canvas para mantener el coste bajo.
 */
const TechGrid: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let frame = 0;
    let raf = 0;
    let nodes: Node[] = [];
    let packets: Packet[] = [];

    const build = () => {
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const nodeCount = Math.min(52, Math.round((width * height) / 36000));
      nodes = Array.from({ length: nodeCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height * 0.78,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: Math.random() * 1.3 + 0.6,
      }));

      const packetCount = Math.min(24, Math.round(width / 64));
      packets = Array.from({ length: packetCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        speed: Math.random() * 0.75 + 0.22,
        trail: Math.random() * 70 + 36,
        tint: Math.random() > 0.34 ? '0, 212, 255' : '165, 94, 234',
      }));
    };

    const drawGrid = () => {
      const horizon = height * 0.68;

      // líneas horizontales que avanzan hacia el espectador
      const rows = 17;
      for (let i = 0; i < rows; i += 1) {
        const phase = ((i / rows + frame * 0.00042) % (1 / rows)) * rows;
        const depth = Math.pow(phase / rows, 2.3);
        const y = horizon + depth * (height - horizon) * 1.25;
        if (y > height) continue;
        ctx.strokeStyle = `rgba(0, 212, 255, ${(0.045 + depth * 0.16).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // líneas verticales convergiendo en el punto de fuga
      const cols = 26;
      const vanish = width * 0.54;
      for (let i = 0; i <= cols; i += 1) {
        const x = (i / cols) * width;
        ctx.strokeStyle = 'rgba(126, 231, 255, 0.055)';
        ctx.beginPath();
        ctx.moveTo(vanish + (x - vanish) * 0.08, horizon);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // línea de horizonte luminosa
      const line = ctx.createLinearGradient(0, 0, width, 0);
      line.addColorStop(0, 'rgba(0, 212, 255, 0)');
      line.addColorStop(0.45, 'rgba(0, 212, 255, 0.42)');
      line.addColorStop(0.75, 'rgba(165, 94, 234, 0.34)');
      line.addColorStop(1, 'rgba(165, 94, 234, 0)');
      ctx.strokeStyle = line;
      ctx.beginPath();
      ctx.moveTo(0, horizon);
      ctx.lineTo(width, horizon);
      ctx.stroke();
    };

    const drawNodes = () => {
      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i];
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        for (let j = i + 1; j < nodes.length; j += 1) {
          const other = nodes[j];
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          const dist2 = dx * dx + dy * dy;
          if (dist2 < 20000) {
            const alpha = (1 - dist2 / 20000) * 0.16;
            ctx.strokeStyle = `rgba(126, 231, 255, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = 'rgba(190, 240, 255, 0.5)';
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawPackets = () => {
      for (const packet of packets) {
        packet.y -= packet.speed;
        if (packet.y < -packet.trail) {
          packet.y = height + packet.trail;
          packet.x = Math.random() * width;
        }
        const trail = ctx.createLinearGradient(packet.x, packet.y, packet.x, packet.y + packet.trail);
        trail.addColorStop(0, `rgba(${packet.tint}, 0.5)`);
        trail.addColorStop(1, `rgba(${packet.tint}, 0)`);
        ctx.strokeStyle = trail;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(packet.x, packet.y);
        ctx.lineTo(packet.x, packet.y + packet.trail);
        ctx.stroke();
      }
    };

    const paint = () => {
      ctx.clearRect(0, 0, width, height);
      drawGrid();
      drawNodes();
      drawPackets();
    };

    const loop = () => {
      frame += 1;
      paint();
      raf = window.requestAnimationFrame(loop);
    };

    build();
    if (reduced) {
      paint();
    } else {
      raf = window.requestAnimationFrame(loop);
    }

    const onResize = () => {
      build();
      if (reduced) paint();
    };
    window.addEventListener('resize', onResize);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="ewx-grid" aria-hidden="true" />;
};

export default TechGrid;
