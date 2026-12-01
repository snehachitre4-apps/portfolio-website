// Mouse effects in the room:
// - evening: a soft light follows the mouse (--px, --py, --pointer-on)
// - always: gentle parallax depth (--tx, --ty from -1 to 1)
// Mouse only: touch screens and reduced-motion visitors get a still room.
import { pointerOffset } from '../lib/parallax';

const room = document.querySelector<HTMLElement>('[data-room]');
const finePointer = window.matchMedia('(pointer: fine)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (room) {
  let frame = 0;

  room.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse' || !finePointer.matches || reducedMotion.matches) return;
    const { clientX, clientY } = event;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const box = room.getBoundingClientRect();
      const x = clientX - box.left;
      const y = clientY - box.top;
      const offset = pointerOffset(x, y, box.width, box.height);
      room.style.setProperty('--px', `${x}px`);
      room.style.setProperty('--py', `${y}px`);
      room.style.setProperty('--pointer-on', '1');
      room.style.setProperty('--tx', offset.x.toFixed(3));
      room.style.setProperty('--ty', offset.y.toFixed(3));
    });
  });

  room.addEventListener('pointerleave', () => {
    cancelAnimationFrame(frame);
    room.style.setProperty('--pointer-on', '0');
    room.style.setProperty('--tx', '0');
    room.style.setProperty('--ty', '0');
  });
}
