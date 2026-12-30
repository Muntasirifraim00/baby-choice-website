/* Showrooms: pins on the map and the list open the same shop */
{
const $$ = s => [...document.querySelectorAll(s)], map = document.querySelector('.mp-mi');
const open = (i, tap) => { $$('.mp-p').forEach((p, k) => { p.classList.toggle('on', k === i); p.setAttribute('aria-pressed', k === i) }); $$('.mp-s').forEach((s, k) => { const on = k === i; s.classList.toggle('on', on); s.querySelector('.mp-t').setAttribute('aria-expanded', on); s.querySelector('.mp-d').hidden = !on }); const p = $$('.mp-p')[i]; map.style.transformOrigin = `${p.style.left} calc(${p.style.top} + 12%)`; map.classList.toggle('zm', !!tap) };
$$('.mp-p').forEach((p, i) => p.onclick = () => open(i, 1)); $$('.mp-t').forEach((t, i) => t.onclick = () => open(i, 1)); open(0);
}
