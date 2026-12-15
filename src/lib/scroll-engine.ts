import { ALL_SECTION_IDS } from '@/data/portfolio';
import type { NavSection } from '@/types';

interface CachedSectionAnchor {
  id: NavSection['id'];
  top: number;
}

let cachedAnchors: CachedSectionAnchor[] = [];
let cachedDocH = 1;
let metricsDirty = true;

export function invalidateScrollMetrics(): void {
  metricsDirty = true;
}

export function refreshScrollMetrics(vh: number): void {
  if (typeof document === 'undefined') return;
  cachedDocH = Math.max(1, document.documentElement.scrollHeight - vh);
  const next: CachedSectionAnchor[] = [];

  for (let i = 0; i < ALL_SECTION_IDS.length; i++) {
    const id = ALL_SECTION_IDS[i]!;
    const el = document.getElementById(id);
    if (!el) continue;
    next.push({
      id,
      top: el.offsetTop,
    });
  }

  cachedAnchors = next;
  metricsDirty = false;
}

export function getActiveNavSectionId(scrollY: number, vh: number): NavSection['id'] {
  if (metricsDirty || cachedAnchors.length === 0) {
    refreshScrollMetrics(vh);
  }
  const viewportMid = scrollY + vh * 0.35;
  let current: NavSection['id'] = 'hero';
  let bestTop = -Infinity;
  for (let i = 0; i < cachedAnchors.length; i++) {
    const a = cachedAnchors[i]!;
    if (a.top <= viewportMid && a.top > bestTop) {
      bestTop = a.top;
      current = a.id;
    }
  }
  return current;
}

export function getScrollFraction(scrollY: number, vh: number): number {
  if (metricsDirty || cachedAnchors.length === 0) {
    refreshScrollMetrics(vh);
  }
  return Math.max(0, Math.min(1, scrollY / cachedDocH));
}

export function scrollToSection(sectionId: string): void {
  if (typeof window === 'undefined') return;
  const target = document.getElementById(sectionId);
  if (!target) return;
  target.scrollIntoView({ behavior: 'auto' });
}
