import { useEffect, useRef, useState } from 'react';

/** Smooth, slightly irregular ground line shared by the project trail and the skill flow. */
export const groundLine = (x, amp) =>
  Math.sin(x / 170) * amp + Math.sin(x / 71 + 1.3) * amp * 0.35;

export function groundPath(width, mid, amp) {
  let d = `M0 ${(mid + groundLine(0, amp)).toFixed(1)}`;
  for (let x = 12; x <= width + 12; x += 12) d += `L${x} ${(mid + groundLine(x, amp)).toFixed(1)}`;
  return d;
}

export function useWidth() {
  const ref = useRef(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const observer = new ResizeObserver(() => setWidth(ref.current?.offsetWidth ?? 0));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, width];
}

/** Scroll so the given featured project is centred on the trail. */
export function goToStation(id) {
  const station = document.getElementById(`station-${id}`);
  const trail = document.getElementById('trail');
  if (!station || !trail) return;
  if (trail.dataset.pinned !== 'true') {
    station.scrollIntoView({ block: 'center' });
    return;
  }
  const stations = [...trail.querySelectorAll('[id^="station-"]')];
  const progress = stations.indexOf(station) / (stations.length - 1);
  const top = trail.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({
    top: top + progress * (trail.offsetHeight - window.innerHeight),
    behavior: 'smooth',
  });
}
