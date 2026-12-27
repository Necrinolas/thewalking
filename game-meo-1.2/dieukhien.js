// Điều khiển: phím WASD và nút cảm ứng kiểu Minecraft PE cũ
const DieuKhien = (() => {
const KEYS = { KeyW:'up', KeyS:'down', KeyA:'left', KeyD:'right' };
let keys = [];
const ngon = new Map();  // mỗi ngón tay -> nút đang đè ('up', 'up left', ...)

addEventListener('keydown', e => {
  const d = KEYS[e.code];  // theo vị trí phím: không phụ thuộc Caps Lock, bộ gõ
  if (!d || e.ctrlKey || e.metaKey || e.altKey) return;  // chừa phím tắt trình duyệt
  e.preventDefault();
  if (!keys.includes(d)) keys.push(d);
});
addEventListener('keyup', e => { keys = keys.filter(d => d !== KEYS[e.code]); });

const pad = document.getElementById('pad');
function veNut() {
  const dang = [...ngon.values()];
  for (const b of pad.children) b.classList.toggle('on', dang.includes(b.dataset.d));
  // hai nút chéo chỉ hiện khi đang đi tới
  pad.classList.toggle('tien', dang.some(d => d && d.startsWith('up')));
}
function track(e) { // trượt ngón tay từ nút này sang nút khác, không cần nhấc lên
  const el = document.elementFromPoint(e.clientX, e.clientY);
  ngon.set(e.pointerId, el && el.parentNode === pad ? el.dataset.d : null);
  veNut();
}
pad.addEventListener('pointerdown', e => {
  e.preventDefault();
  try { pad.setPointerCapture(e.pointerId); } catch (_) {}
  track(e);
});
pad.addEventListener('pointermove', e => { if (ngon.has(e.pointerId)) track(e); });
for (const ev of ['pointerup', 'pointercancel'])
  addEventListener(ev, e => { if (ngon.delete(e.pointerId)) veNut(); });
addEventListener('contextmenu', e => e.preventDefault());
const release = () => { keys = []; ngon.clear(); veNut(); };
addEventListener('blur', release);
addEventListener('orientationchange', release);

// Mỗi trục lấy phím được giữ sau cùng, nên bấm ngược hướng thì hướng mới thắng
function truc(ds, am, duong) {
  for (let i = ds.length - 1; i >= 0; i--) {
    if (ds[i] === am) return -1;
    if (ds[i] === duong) return 1;
  }
  return 0;
}
function huong() {
  const cham = [...ngon.values()].filter(Boolean).flatMap(d => d.split(' '));
  const ds = cham.length ? cham : keys;
  const x = truc(ds, 'left', 'right'), y = truc(ds, 'up', 'down');
  return x || y ? { x, y } : null;
}

return { huong };
})();
