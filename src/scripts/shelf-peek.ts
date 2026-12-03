// Shows an upright title card beside the book under the pointer or keyboard focus,
// so nobody has to read the spine sideways. The card is moved to <body> so the
// evening shade over the room never dims it.
const shelf = document.querySelector<HTMLElement>('.bookshelf');
const peek = shelf?.querySelector<HTMLElement>('[data-shelf-peek]');
const heading = peek?.querySelector<HTMLElement>('[data-peek-heading]');
const body = peek?.querySelector<HTMLElement>('[data-peek-body]');
if (peek) document.body.append(peek);

function show(book: HTMLElement): void {
  if (!shelf || !peek || !heading || !body) return;
  heading.textContent = book.dataset.peekTitle ?? '';
  body.textContent = book.dataset.peekText ?? '';
  peek.hidden = false;
  shelf.classList.add('peeking');
  const s = shelf.getBoundingClientRect();
  const b = book.getBoundingClientRect();
  // Beside the book, in the empty part of the shelf; flips to the left if there is no room
  const gap = 14;
  const fitsRight = b.right + gap + peek.offsetWidth <= s.right;
  peek.classList.toggle('left', !fitsRight);
  const x = fitsRight ? b.right + gap : b.left - gap - peek.offsetWidth;
  peek.style.left = `${Math.max(x, 8)}px`;
  peek.style.top = `${b.top + b.height / 2 - peek.offsetHeight / 2}px`;
}

function hide(): void {
  if (!shelf || !peek) return;
  peek.hidden = true;
  shelf.classList.remove('peeking');
}

shelf?.querySelectorAll<HTMLElement>('[data-peek-title]').forEach((book) => {
  book.addEventListener('pointerenter', () => show(book));
  book.addEventListener('pointerleave', hide);
  book.addEventListener('focus', () => show(book));
  book.addEventListener('blur', hide);
});
window.addEventListener('scroll', hide, { passive: true });
