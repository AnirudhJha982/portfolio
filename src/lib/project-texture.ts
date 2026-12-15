import * as THREE from 'three';
import type { Project } from '@/types';

const projectTextureCache = new Map<string, THREE.CanvasTexture>();

const PROJECT_SCREENSHOT_PATHS: Partial<Record<Project['previewKind'], string>> = {
  vetogrid: '/projects/vetogrid.jpg',
  'mandi-marg': '/projects/mandi-marg.jpg',
  journix: '/projects/journix.jpg',
  'railway-info': '/projects/railway-information-system.png',
  'ipl-ai-akinator': '/projects/ipl-ai-akinator.jpg',
  calculator: '/projects/calculator.jpg',
  'access-route': '/projects/access-route.jpg',
};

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
 * Draws the shared glass board chrome (obsidian base, architectural grid, glowing rounded frame,
 * and top status bar) so fallback boards and real homepage screenshots share identical framing.
 */
function drawBoardChrome(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  project: Project,
  palette: { primary: string; secondary: string; accent: string }
) {
  // Deep obsidian background
  ctx.fillStyle = '#06060A';
  ctx.fillRect(0, 0, width, height);

  // Subtle radial ambient glow
  const ambientGlow = ctx.createRadialGradient(
    width * 0.5,
    height * 0.35,
    30,
    width * 0.5,
    height * 0.35,
    width * 0.45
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
  drawRoundedRect(ctx, 16, 16, width - 32, height - 32, 26);
  ctx.stroke();
  ctx.restore();

  // Inner thin white border
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 1;
  drawRoundedRect(ctx, 26, 26, width - 52, height - 52, 22);
  ctx.stroke();

  // Top status bar
  ctx.fillStyle = 'rgba(255,255,255,0.03)';
  drawRoundedRect(ctx, 42, 40, width - 84, 48, 12);
  ctx.fill();

  // Status dot
  ctx.fillStyle = project.isMaintained ? palette.primary : '#66666E';
  ctx.beginPath();
  ctx.arc(66, 64, 5.5, 0, Math.PI * 2);
  ctx.fill();

  // Top bar text
  ctx.fillStyle = '#CBD5E1';
  ctx.font = '600 15px "JetBrains Mono", monospace';
  const shortTitle =
    project.title.length > 36 ? `${project.title.slice(0, 35)}…` : project.title;
  ctx.fillText(`WORK // ${project.indexLabel} · ${shortTitle.toUpperCase()}`, 84, 69);

  ctx.textAlign = 'right';
  ctx.fillStyle = project.isMaintained ? palette.accent : '#8A8A8A';
  ctx.fillText(project.status.toUpperCase(), width - 58, 69);
  ctx.textAlign = 'left';
}

/**
 * Renders an uploaded homepage screenshot inside the floating 3D board viewport using
 * true object-fit: contain scaling so original aspect ratio, text, and UI remain crisp
 * without stretching or cropping.
 */
function drawScreenshotFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  img: HTMLImageElement,
  project: Project,
  palette: { primary: string; secondary: string; accent: string }
) {
  drawBoardChrome(ctx, width, height, project, palette);

  const frameX = 42;
  const frameY = 102;
  const frameW = width - 84;
  const frameH = height - 144;

  // Inner dark viewport backing for clean letterbox margins around portrait or wide screens
  ctx.fillStyle = '#070D1C';
  ctx.strokeStyle = `${palette.primary}38`;
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, frameX, frameY, frameW, frameH, 18);
  ctx.fill();
  ctx.stroke();

  // Subtle ambient backlight inside viewport behind contain-fitted screenshots
  const glow = ctx.createRadialGradient(
    frameX + frameW / 2,
    frameY + frameH / 2,
    24,
    frameX + frameW / 2,
    frameY + frameH / 2,
    frameW * 0.52
  );
  glow.addColorStop(0, `${palette.primary}1A`);
  glow.addColorStop(1, 'rgba(7, 13, 28, 0)');
  ctx.fillStyle = glow;
  drawRoundedRect(ctx, frameX, frameY, frameW, frameH, 18);
  ctx.fill();

  const pad = 12;
  const availW = frameW - pad * 2;
  const availH = frameH - pad * 2;
  const naturalW = Math.max(1, img.naturalWidth || img.width);
  const naturalH = Math.max(1, img.naturalHeight || img.height);
  const scale = Math.min(availW / naturalW, availH / naturalH);
  const drawW = naturalW * scale;
  const drawH = naturalH * scale;
  const drawX = frameX + pad + (availW - drawW) / 2;
  const drawY = frameY + pad + (availH - drawH) / 2;

  ctx.save();
  drawRoundedRect(ctx, drawX, drawY, drawW, drawH, 12);
  ctx.clip();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, drawX, drawY, drawW, drawH);
  ctx.restore();

  // Crisp subtle edge highlight around the fitted screenshot
  ctx.strokeStyle = `${palette.primary}55`;
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, drawX, drawY, drawW, drawH, 12);
  ctx.stroke();
}

/**
 * Generates futuristic dark-mode UI artwork for each project screen, upgraded
 * automatically with the real homepage screenshot where provided while preserving
 * the exact curved board framing, glass borders, and lighting.
 */
export function createProjectPreviewTexture(project: Project): THREE.CanvasTexture {
  const existing = projectTextureCache.get(project.id);
  if (existing) {
    existing.needsUpdate = true;
    return existing;
  }

  const width = 1280;
  const height = 800;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  const idx = Math.max(0, parseInt(project.indexLabel, 10) - 1);
  const palette = NEON_PALETTES[idx % NEON_PALETTES.length]!;

  if (ctx) {
    const seed = idx * 7 + 3;

    drawBoardChrome(ctx, width, height, project, palette);

    // Bold editorial title
    const [line1, line2] = wrapProjectTitle(project.title, 18);
    ctx.fillStyle = '#F5F5F5';
    ctx.font = '700 54px "Space Grotesk", sans-serif';
    ctx.fillText(line1, 52, 168);
    if (line2) {
      ctx.fillText(line2, 52, 232);
    }

    // Tagline
    const tagY = line2 ? 282 : 228;
    ctx.fillStyle = palette.accent;
    ctx.font = '500 18px "JetBrains Mono", monospace';
    ctx.fillText(project.tagline.toUpperCase(), 52, tagY);

    // --- Futuristic architecture overview panel (no fabricated stats) ---
    const vizX = 720;
    const vizY = 132;
    const vizW = 500;
    const vizH = 500;
    ctx.fillStyle = 'rgba(8,8,12,0.88)';
    ctx.strokeStyle = `${palette.secondary}28`;
    ctx.lineWidth = 1;
    drawRoundedRect(ctx, vizX, vizY, vizW, vizH, 20);
    ctx.fill();
    ctx.stroke();

    // Panel header
    ctx.fillStyle = `${palette.secondary}A8`;
    ctx.font = '600 14px "JetBrains Mono", monospace';
    ctx.fillText('SYSTEM ARCHITECTURE', vizX + 24, vizY + 38);

    // Concentric orbital wireframe motif
    const cx = vizX + vizW / 2;
    const cy = vizY + 184;
    [108, 76, 44].forEach((r, ri) => {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = ri === 1 ? palette.primary : `${palette.secondary}44`;
      ctx.lineWidth = ri === 1 ? 2.4 : 1.4;
      ctx.stroke();
    });

    ctx.fillStyle = '#F8FAFC';
    ctx.textAlign = 'center';
    ctx.font = '700 26px "JetBrains Mono", monospace';
    ctx.fillText(`PRJ // ${project.indexLabel}`, cx, cy + 9);
    ctx.textAlign = 'left';

    // Divider
    ctx.strokeStyle = `${palette.accent}40`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(vizX + 24, vizY + 332);
    ctx.lineTo(vizX + vizW - 24, vizY + 332);
    ctx.stroke();

    // Authentic repository / live deployment status rows
    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 13px "JetBrains Mono", monospace';
    ctx.fillText('DEPLOYMENT', vizX + 26, vizY + 368);
    ctx.fillStyle = '#F8FAFC';
    ctx.font = '600 16px "JetBrains Mono", monospace';
    ctx.fillText(project.status.toUpperCase(), vizX + 26, vizY + 394);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 13px "JetBrains Mono", monospace';
    ctx.fillText('CORE STACK', vizX + 26, vizY + 434);
    ctx.fillStyle = palette.accent;
    ctx.font = '600 16px "JetBrains Mono", monospace';
    const stackLine = project.stack.join(' · ');
    ctx.fillText(
      stackLine.length > 38 ? `${stackLine.slice(0, 37)}…` : stackLine,
      vizX + 26,
      vizY + 462
    );

    void seededRandom(seed);

    // Feature modules (left side, below tagline)
    const moduleStartY = tagY + 34;
    const features = project.features.slice(0, 4);
    features.forEach((feat, fi) => {
      const col = fi % 2;
      const row = Math.floor(fi / 2);
      const bx = 52 + col * 324;
      const by = moduleStartY + row * 90;
      ctx.fillStyle = 'rgba(12,12,16,0.85)';
      ctx.strokeStyle = 'rgba(255,255,255,0.07)';
      ctx.lineWidth = 1;
      drawRoundedRect(ctx, bx, by, 308, 72, 14);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = palette.primary;
      ctx.font = '600 14px "JetBrains Mono", monospace';
      ctx.fillText(`0${fi + 1}`, bx + 16, by + 26);

      ctx.fillStyle = '#E8E8E8';
      ctx.font = '500 17px "Space Grotesk", sans-serif';
      const clipped = feat.length > 24 ? `${feat.slice(0, 23)}…` : feat;
      ctx.fillText(clipped, bx + 16, by + 52);
    });

    // Bottom tech stack pills
    let pillX = 52;
    const pillY = height - 88;
    project.stack.slice(0, 5).forEach((tech) => {
      ctx.font = '500 15px "JetBrains Mono", monospace';
      const tw = ctx.measureText(tech).width + 26;
      ctx.fillStyle = 'rgba(255,255,255,0.03)';
      ctx.strokeStyle = `${palette.secondary}20`;
      ctx.lineWidth = 1;
      drawRoundedRect(ctx, pillX, pillY, tw, 36, 18);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#D0D0D0';
      ctx.fillText(tech, pillX + 13, pillY + 24);
      pillX += tw + 10;
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  projectTextureCache.set(project.id, texture);

  const screenshotUrl = PROJECT_SCREENSHOT_PATHS[project.previewKind];
  if (ctx && screenshotUrl && typeof Image !== 'undefined') {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      drawScreenshotFrame(ctx, width, height, img, project, palette);
      texture.needsUpdate = true;
    };
    img.src = screenshotUrl;
  }

  return texture;
}
