import * as THREE from 'three';
import type { Project } from '@/types';

const projectTextureCache = new Map<string, THREE.CanvasTexture>();

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapProjectTitle(title: string, maxChars = 20): [string, string] {
  const words = title.split(' ');
  const line1Parts: string[] = [];
  const line2Parts: string[] = [];
  let overflowed = false;

  for (const word of words) {
    const candidate = [...line1Parts, word].join(' ');
    if (!overflowed && candidate.length <= maxChars) {
      line1Parts.push(word);
    } else {
      overflowed = true;
      line2Parts.push(word);
    }
  }

  return [line1Parts.join(' '), line2Parts.join(' ')];
}

const NEON_PALETTES = [
  { primary: '#38BDF8', secondary: '#7DD3FC', accent: '#BAE6FD' },
  { primary: '#7DD3FC', secondary: '#38BDF8', accent: '#3ECF8E' },
  { primary: '#BAE6FD', secondary: '#38BDF8', accent: '#7DD3FC' },
  { primary: '#38BDF8', secondary: '#BAE6FD', accent: '#7DD3FC' },
  { primary: '#3ECF8E', secondary: '#38BDF8', accent: '#BAE6FD' },
  { primary: '#38BDF8', secondary: '#BAE6FD', accent: '#0EA5E9' },
  { primary: '#7DD3FC', secondary: '#3ECF8E', accent: '#BAE6FD' },
  { primary: '#BAE6FD', secondary: '#38BDF8', accent: '#7DD3FC' },
];

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Generates futuristic dark-mode UI artwork for each project screen:
 * glowing data visualizations, neon accent grids, analytics previews,
 * bold editorial titles with smooth rounded glass corners and neon borders.
 */
export function createProjectPreviewTexture(project: Project): THREE.CanvasTexture {
  const existing = projectTextureCache.get(project.id);
  if (existing) {
    existing.needsUpdate = true;
    return existing;
  }

  const width = 1024;
  const height = 640;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const idx = parseInt(project.indexLabel, 10) - 1;
    const palette = NEON_PALETTES[idx % NEON_PALETTES.length]!;
    const seed = idx * 7 + 3;

    // Deep obsidian background
    ctx.fillStyle = '#06060A';
    ctx.fillRect(0, 0, width, height);

    // Subtle radial ambient glow
    const ambientGlow = ctx.createRadialGradient(
      width * 0.5, height * 0.35, 30,
      width * 0.5, height * 0.35, 420
    );
    ambientGlow.addColorStop(0, `${palette.primary}18`);
    ambientGlow.addColorStop(0.5, `${palette.secondary}08`);
    ambientGlow.addColorStop(1, 'rgba(6,6,10,0)');
    ctx.fillStyle = ambientGlow;
    ctx.fillRect(0, 0, width, height);

    // Fine architectural grid with neon dots at intersections
    ctx.strokeStyle = 'rgba(255,255,255,0.025)';
    ctx.lineWidth = 0.5;
    for (let x = 48; x < width; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 48; y < height; y += 48) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
    // Grid intersection dots
    ctx.fillStyle = `${palette.primary}12`;
    for (let x = 48; x < width; x += 96) {
      for (let y = 48; y < height; y += 96) {
        ctx.beginPath();
        ctx.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Smooth rounded glass outer border with neon glow
    ctx.save();
    ctx.shadowColor = palette.primary;
    ctx.shadowBlur = 18;
    ctx.strokeStyle = `${palette.primary}60`;
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, 14, 14, width - 28, height - 28, 24);
    ctx.stroke();
    ctx.restore();

    // Inner thin white border
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    drawRoundedRect(ctx, 22, 22, width - 44, height - 44, 20);
    ctx.stroke();

    // Top status bar
    ctx.fillStyle = 'rgba(255,255,255,0.025)';
    drawRoundedRect(ctx, 36, 36, width - 72, 42, 10);
    ctx.fill();

    // Status dot
    ctx.fillStyle = project.isMaintained ? palette.primary : '#66666E';
    ctx.beginPath();
    ctx.arc(58, 57, 5, 0, Math.PI * 2);
    ctx.fill();

    // Top bar text
    ctx.fillStyle = '#8A8A8A';
    ctx.font = '500 14px "JetBrains Mono", monospace';
    ctx.fillText(`WORK // ${project.indexLabel}`, 74, 62);

    ctx.textAlign = 'right';
    ctx.fillStyle = project.isMaintained ? palette.accent : '#8A8A8A';
    ctx.fillText(project.status.toUpperCase(), width - 50, 62);
    ctx.textAlign = 'left';

    // Bold editorial title
    const [line1, line2] = wrapProjectTitle(project.title, 18);
    ctx.fillStyle = '#F5F5F5';
    ctx.font = '700 48px "Space Grotesk", sans-serif';
    ctx.fillText(line1, 44, 142);
    if (line2) {
      ctx.fillText(line2, 44, 196);
    }

    // Tagline
    const tagY = line2 ? 238 : 194;
    ctx.fillStyle = palette.accent;
    ctx.font = '500 15px "JetBrains Mono", monospace';
    ctx.fillText(project.tagline.toUpperCase(), 44, tagY);

    // --- Futuristic architecture overview panel (no fabricated stats) ---
    const vizX = 580;
    const vizY = 110;
    const vizW = 400;
    const vizH = 400;
    ctx.fillStyle = 'rgba(8,8,12,0.88)';
    ctx.strokeStyle = `${palette.secondary}28`;
    ctx.lineWidth = 1;
    drawRoundedRect(ctx, vizX, vizY, vizW, vizH, 18);
    ctx.fill();
    ctx.stroke();

    // Panel header
    ctx.fillStyle = `${palette.secondary}A8`;
    ctx.font = '600 12px "JetBrains Mono", monospace';
    ctx.fillText('SYSTEM ARCHITECTURE', vizX + 20, vizY + 32);

    // Concentric orbital wireframe motif
    const cx = vizX + vizW / 2;
    const cy = vizY + 148;
    [88, 62, 36].forEach((r, ri) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = ri === 1 ? palette.primary : `${palette.secondary}44`;
      ctx.lineWidth = ri === 1 ? 2 : 1.2;
      ctx.stroke();
    });

    ctx.fillStyle = '#F8FAFC';
    ctx.textAlign = 'center';
    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillText(`PRJ // ${project.indexLabel}`, cx, cy + 7);
    ctx.textAlign = 'left';

    // Divider
    ctx.strokeStyle = `${palette.accent}40`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(vizX + 20, vizY + 266);
    ctx.lineTo(vizX + vizW - 20, vizY + 266);
    ctx.stroke();

    // Authentic repository / live deployment status rows
    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 11px "JetBrains Mono", monospace';
    ctx.fillText('DEPLOYMENT', vizX + 22, vizY + 296);
    ctx.fillStyle = '#F8FAFC';
    ctx.font = '600 13px "JetBrains Mono", monospace';
    ctx.fillText(project.status.toUpperCase(), vizX + 22, vizY + 318);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 11px "JetBrains Mono", monospace';
    ctx.fillText('CORE STACK', vizX + 22, vizY + 350);
    ctx.fillStyle = palette.accent;
    ctx.font = '600 13px "JetBrains Mono", monospace';
    const stackLine = project.stack.join(' · ');
    ctx.fillText(
      stackLine.length > 38 ? `${stackLine.slice(0, 37)}…` : stackLine,
      vizX + 22,
      vizY + 372
    );

    // Clip tagline cleanly inside left column
    void seededRandom(seed);

    // Feature modules (left side, below tagline)
    const moduleStartY = tagY + 28;
    const features = project.features.slice(0, 4);
    features.forEach((feat, fi) => {
      const col = fi % 2;
      const row = Math.floor(fi / 2);
      const bx = 44 + col * 262;
      const by = moduleStartY + row * 72;
      ctx.fillStyle = 'rgba(12,12,16,0.85)';
      ctx.strokeStyle = 'rgba(255,255,255,0.07)';
      ctx.lineWidth = 1;
      drawRoundedRect(ctx, bx, by, 248, 58, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = palette.primary;
      ctx.font = '600 12px "JetBrains Mono", monospace';
      ctx.fillText(`0${fi + 1}`, bx + 14, by + 22);

      ctx.fillStyle = '#E8E8E8';
      ctx.font = '500 14px "Space Grotesk", sans-serif';
      const clipped = feat.length > 24 ? `${feat.slice(0, 23)}…` : feat;
      ctx.fillText(clipped, bx + 14, by + 42);
    });

    // Bottom tech stack pills
    let pillX = 44;
    const pillY = height - 76;
    project.stack.slice(0, 5).forEach((tech) => {
      ctx.font = '500 12px "JetBrains Mono", monospace';
      const tw = ctx.measureText(tech).width + 22;
      ctx.fillStyle = 'rgba(255,255,255,0.03)';
      ctx.strokeStyle = `${palette.secondary}20`;
      ctx.lineWidth = 1;
      drawRoundedRect(ctx, pillX, pillY, tw, 30, 15);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#D0D0D0';
      ctx.fillText(tech, pillX + 11, pillY + 20);
      pillX += tw + 8;
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  projectTextureCache.set(project.id, texture);
  return texture;
}
