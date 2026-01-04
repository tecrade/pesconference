import { useEffect, useRef } from 'react';
import './BackgroundMesh.css';

// Lightweight React wrapper around the reference MeshNetwork
class MeshNetwork {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];

    this.particleCount = options.particleCount || 120;
    this.connectionDistance = options.connectionDistance || 180;
    this.particleSpeed = options.particleSpeed || 0.5;
    this.particleSize = options.particleSize || { min: 0.8, max: 2.3 };
    this.primaryColor = options.primaryColor || '0, 169, 255'; // #00A9FF
    this.secondaryColor = options.secondaryColor || '137, 207, 243'; // #89CFF3
    this.primaryAlpha = options.primaryAlpha || { min: 0.25, max: 0.6 };
    this.connectionAlpha = options.connectionAlpha || 0.45;
    this.lineWidth = options.lineWidth || 0.8;

    this.animationFrame = null;

    this.resizeCanvas = this.resizeCanvas.bind(this);
    this.animate = this.animate.bind(this);
  }

  resizeCanvas() {
    if (!this.canvas) return;
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  Particle = class {
    constructor(canvas, particleSize, particleSpeed, primaryColor, primaryAlpha) {
      this.canvas = canvas;
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.vx = (Math.random() - 0.5) * particleSpeed;
      this.vy = (Math.random() - 0.5) * particleSpeed;
      this.originalRadius =
        Math.random() * (particleSize.max - particleSize.min) + particleSize.min;
      this.radius = this.originalRadius;
      this.primaryColor = primaryColor;
      this.primaryAlpha = primaryAlpha;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < -10) this.x = this.canvas.width + 10;
      if (this.x > this.canvas.width + 10) this.x = -10;
      if (this.y < -10) this.y = this.canvas.height + 10;
      if (this.y > this.canvas.height + 10) this.y = -10;
    }

    draw(ctx) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      const alpha =
        this.primaryAlpha.min +
        Math.random() * (this.primaryAlpha.max - this.primaryAlpha.min);
      ctx.fillStyle = `rgba(${this.primaryColor}, ${alpha})`;
      ctx.fill();
    }
  };

  init() {
    this.resizeCanvas();
    this.particles = [];
    for (let i = 0; i < this.particleCount; i++) {
      this.particles.push(
        new this.Particle(
          this.canvas,
          this.particleSize,
          this.particleSpeed,
          this.primaryColor,
          this.primaryAlpha,
        ),
      );
    }
  }

  drawConnections() {
    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const dx = this.particles[i].x - this.particles[j].x;
        const dy = this.particles[i].y - this.particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < this.connectionDistance) {
          const opacity = (1 - distance / this.connectionDistance) * this.connectionAlpha;

          this.ctx.beginPath();
          this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
          this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
          this.ctx.strokeStyle = `rgba(${this.secondaryColor}, ${opacity})`;
          this.ctx.lineWidth = (1 - distance / this.connectionDistance) * this.lineWidth;
          this.ctx.stroke();
        }
      }
    }
  }

  animate() {
    if (!this.canvas) return;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.particles.forEach((particle) => {
      particle.update();
      particle.draw(this.ctx);
    });

    this.drawConnections();
    this.animationFrame = window.requestAnimationFrame(this.animate);
  }

  start() {
    if (!this.canvas) return;
    this.init();
    this.animate();
    window.addEventListener('resize', this.resizeCanvas);
  }

  stop() {
    window.removeEventListener('resize', this.resizeCanvas);
    if (this.animationFrame) {
      window.cancelAnimationFrame(this.animationFrame);
    }
  }
}

const BackgroundMesh = () => {
  const canvasRef = useRef(null);
  const meshRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const mesh = new MeshNetwork(canvasRef.current, {
      // Denser, more visible mesh
      particleCount: 150,
      connectionDistance: 210,
      particleSpeed: 0.5,
      // Colors matched to global theme: #00A9FF and #89CFF3
      primaryColor: '0, 169, 255',
      secondaryColor: '137, 207, 243',
      // Increase size and darkness of particles/lines
      particleSize: { min: 1.2, max: 2.8 },
      primaryAlpha: { min: 0.55, max: 0.9 },
      connectionAlpha: 0.9,
      lineWidth: 1.3,
    });

    meshRef.current = mesh;
    mesh.start();

    return () => {
      mesh.stop();
      meshRef.current = null;
    };
  }, []);

  return <canvas ref={canvasRef} className="mesh-canvas" aria-hidden="true" />;
};

export default BackgroundMesh;


