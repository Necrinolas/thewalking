// Khởi động: canvas và vòng lặp game
const canvas = document.getElementById('c'), ctx = canvas.getContext('2d');
let k = 1;
function resize() {
  const dpr = devicePixelRatio || 1;
  k = Math.max(1, Math.floor((Math.min(innerWidth, innerHeight) - 20) * dpr / WORLD));
  canvas.width = canvas.height = WORLD * k;
  canvas.style.width = canvas.style.height = WORLD * k / dpr + 'px';
  ctx.imageSmoothingEnabled = false;
}
addEventListener('resize', resize);
resize();

let last = null;
function loop(now) {
  const dt = last === null ? 0 : Math.min((now - last) / 1000, 0.05);
  last = now;
  Meo.capNhat(Menu.dangMo() ? null : DieuKhien.huong(), dt);  // mở menu thì đứng yên
  BanDo.ve(ctx, k);
  Meo.ve(ctx, k);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
