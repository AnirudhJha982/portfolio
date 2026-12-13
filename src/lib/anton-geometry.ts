import * as THREE from 'three';

/**
 * Generates condensed ultra-heavy Anton-proportioned glyph shapes ('A', 'R', 'Y', 'N')
 * so the 3D Hero sculpture mounts synchronously on frame 1 with exact Reference 1
 * block-condensed proportions (width ~ 0.44 * height), clean holes, and beveled depth.
 */

function makeLetterShapeA(w: number, h: number, stroke: number): THREE.Shape {
  const topInset = w * 0.28;
  const inner = new THREE.Shape();
  inner.moveTo(0, 0);
  inner.lineTo(w * 0.26, 0);
  inner.lineTo(w * 0.33, h * 0.24);
  inner.lineTo(w * 0.67, h * 0.24);
  inner.lineTo(w * 0.74, 0);
  inner.lineTo(w, 0);
  inner.lineTo(w - topInset, h);
  inner.lineTo(topInset, h);
  inner.closePath();

  const hole = new THREE.Path();
  const barTop = h * 0.42;
  const peakY = h * 0.84;
  hole.moveTo(w * 0.37, barTop);
  hole.lineTo(w * 0.63, barTop);
  hole.lineTo(w * 0.55, peakY);
  hole.lineTo(w * 0.45, peakY);
  hole.closePath();
  inner.holes.push(hole);
  void stroke;
  return inner;
}

function makeLetterShapeR(w: number, h: number, stroke: number): THREE.Shape {
  const s = new THREE.Shape();
  const bowlBottom = h * 0.44;
  const archRight = w * 0.96;

  s.moveTo(0, 0);
  s.lineTo(stroke * 1.04, 0);
  s.lineTo(stroke * 1.04, bowlBottom);
  s.lineTo(w * 0.5, bowlBottom);
  s.lineTo(w * 0.68, 0);
  s.lineTo(w, 0);
  s.lineTo(w * 0.82, bowlBottom + h * 0.04);
  s.quadraticCurveTo(archRight, bowlBottom + h * 0.14, archRight, h * 0.74);
  s.quadraticCurveTo(archRight, h, w * 0.64, h);
  s.lineTo(0, h);
  s.closePath();

  const hole = new THREE.Path();
  const hLeft = stroke * 1.04;
  const hRight = archRight - stroke * 0.95;
  const hBottom = bowlBottom + stroke * 0.78;
  const hTop = h - stroke * 0.82;
  hole.moveTo(hLeft, hBottom);
  hole.lineTo(hRight * 0.84, hBottom);
  hole.quadraticCurveTo(hRight, hBottom, hRight, (hBottom + hTop) * 0.5);
  hole.quadraticCurveTo(hRight, hTop, hRight * 0.84, hTop);
  hole.lineTo(hLeft, hTop);
  hole.closePath();
  s.holes.push(hole);

  return s;
}

function makeLetterShapeN(w: number, h: number, stroke: number): THREE.Shape {
  const s = new THREE.Shape();
  const stem = stroke * 0.96;

  s.moveTo(0, 0);
  s.lineTo(stem, 0);
  s.lineTo(stem, h * 0.64);
  s.lineTo(w - stem, 0);
  s.lineTo(w, 0);
  s.lineTo(w, h);
  s.lineTo(w - stem, h);
  s.lineTo(w - stem, h * 0.36);
  s.lineTo(stem, h);
  s.lineTo(0, h);
  s.closePath();

  return s;
}

function makeLetterShapeI(w: number, h: number): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.lineTo(w, 0);
  s.lineTo(w, h);
  s.lineTo(0, h);
  s.closePath();
  return s;
}

function makeLetterShapeU(w: number, h: number, stroke: number): THREE.Shape {
  const s = new THREE.Shape();
  const stem = stroke * 1.02;
  const outerR = w * 0.44;
  const innerR = (w - 2 * stem) * 0.42;
  const innerBottom = stroke * 0.92;

  s.moveTo(0, h);
  s.lineTo(0, outerR);
  s.quadraticCurveTo(0, 0, outerR, 0);
  s.lineTo(w - outerR, 0);
  s.quadraticCurveTo(w, 0, w, outerR);
  s.lineTo(w, h);
  s.lineTo(w - stem, h);
  s.lineTo(w - stem, innerBottom + innerR);
  s.quadraticCurveTo(w - stem, innerBottom, w - stem - innerR, innerBottom);
  s.lineTo(stem + innerR, innerBottom);
  s.quadraticCurveTo(stem, innerBottom, stem, innerBottom + innerR);
  s.lineTo(stem, h);
  s.closePath();
  return s;
}

function makeLetterShapeD(w: number, h: number, stroke: number): THREE.Shape {
  const s = new THREE.Shape();
  const stem = stroke * 1.04;
  const archR = w * 0.48;

  s.moveTo(0, 0);
  s.lineTo(w - archR, 0);
  s.quadraticCurveTo(w, 0, w, archR);
  s.lineTo(w, h - archR);
  s.quadraticCurveTo(w, h, w - archR, h);
  s.lineTo(0, h);
  s.closePath();

  const hole = new THREE.Path();
  const hLeft = stem;
  const hRight = w - stroke * 0.98;
  const hBottom = stroke * 0.88;
  const hTop = h - stroke * 0.88;
  const hArchR = Math.min(archR * 0.62, (hRight - hLeft) * 0.72);

  hole.moveTo(hLeft, hBottom);
  hole.lineTo(hRight - hArchR, hBottom);
  hole.quadraticCurveTo(hRight, hBottom, hRight, hBottom + hArchR);
  hole.lineTo(hRight, hTop - hArchR);
  hole.quadraticCurveTo(hRight, hTop, hRight - hArchR, hTop);
  hole.lineTo(hLeft, hTop);
  hole.closePath();
  s.holes.push(hole);

  return s;
}

function makeLetterShapeH(w: number, h: number, stroke: number): THREE.Shape {
  const s = new THREE.Shape();
  const stem = stroke * 1.02;
  const barBottom = h * 0.44;
  const barTop = h * 0.56;

  s.moveTo(0, 0);
  s.lineTo(stem, 0);
  s.lineTo(stem, barBottom);
  s.lineTo(w - stem, barBottom);
  s.lineTo(w - stem, 0);
  s.lineTo(w, 0);
  s.lineTo(w, h);
  s.lineTo(w - stem, h);
  s.lineTo(w - stem, barTop);
  s.lineTo(stem, barTop);
  s.lineTo(stem, h);
  s.lineTo(0, h);
  s.closePath();
  return s;
}

export interface ExtrudedWordGlyph {
  char: string;
  geometry: THREE.ExtrudeGeometry;
  offsetX: number;
}

export function createCondensedAryanGeometries(): {
  glyphs: ExtrudedWordGlyph[];
  totalWidth: number;
  height: number;
} {
  const height = 4.05;
  const wA = 1.66;
  const wN = 1.62;
  const wI = 0.72;
  const wR = 1.6;
  const wU = 1.62;
  const wD = 1.64;
  const wH = 1.62;
  const stroke = 0.44;
  const gap = 0.2;

  const extrudeSettings: THREE.ExtrudeGeometryOptions = {
    depth: 0.48,
    bevelEnabled: true,
    bevelThickness: 0.045,
    bevelSize: 0.03,
    bevelSegments: 2,
    curveSegments: 6,
  };

  const defs = [
    { char: 'A', width: wA, shape: makeLetterShapeA(wA, height, stroke) },
    { char: 'N', width: wN, shape: makeLetterShapeN(wN, height, stroke) },
    { char: 'I', width: wI, shape: makeLetterShapeI(wI, height) },
    { char: 'R', width: wR, shape: makeLetterShapeR(wR, height, stroke) },
    { char: 'U', width: wU, shape: makeLetterShapeU(wU, height, stroke) },
    { char: 'D', width: wD, shape: makeLetterShapeD(wD, height, stroke) },
    { char: 'H', width: wH, shape: makeLetterShapeH(wH, height, stroke) },
  ];

  const totalWidth =
    defs.reduce((acc, d) => acc + d.width, 0) + gap * (defs.length - 1);

  let cursor = -totalWidth * 0.5;
  const glyphs: ExtrudedWordGlyph[] = defs.map((def) => {
    const geo = new THREE.ExtrudeGeometry(def.shape, extrudeSettings);
    // Normalize vertical gradient UVs across height [0..1] for fiery vertical gradient + distress
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    if (pos && uv) {
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i) / Math.max(0.01, def.width);
        const y = pos.getY(i) / height;
        uv.setXY(i, x, y);
      }
      uv.needsUpdate = true;
    }
    const offsetX = cursor;
    cursor += def.width + gap;
    return {
      char: def.char,
      geometry: geo,
      offsetX,
    };
  });

  return { glyphs, totalWidth, height };
}

/**
 * Creates a faceted diamond-blue & ice-crystal texture for the Hero ARYAN chronolith.
 */
export function createFieryDisplayTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 1024);
    grad.addColorStop(0.0, '#BAE6FD');
    grad.addColorStop(0.2, '#7DD3FC');
    grad.addColorStop(0.55, '#38BDF8');
    grad.addColorStop(1.0, '#0369A1');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 1024);

    // Subtle crystalline facets
    ctx.fillStyle = 'rgba(4, 16, 40, 0.24)';
    for (let i = 0; i < 420; i++) {
      const s1 = Math.sin(i * 19.3 + 2.1) * 43758.54;
      const s2 = Math.sin(i * 71.7 + 4.9) * 29183.17;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      const rw = 1.5 + r1 * 6.5;
      const rh = 1.5 + r2 * 4.5;
      ctx.fillRect(r1 * 504, r2 * 1018, rw, rh);
    }

    // Crisp ice highlight at cap edge
    ctx.fillStyle = 'rgba(186, 230, 253, 0.22)';
    ctx.fillRect(0, 0, 512, 16);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
