// Nhân vật đang điều khiển: di chuyển, animation, vẽ theo skin đã chọn
const Meo = (() => {
const HANG = { down:0, up:1, left:2, right:3 };  // hàng trong ảnh skin
// x, y là vị trí bàn chân
const nv = { x: 96, y: 108, dir: 'down', walk: 0, frame: 0, skin: SKINS[0] };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function giuTrongNen() {
  const w = nv.skin.anh.width / 3 || 30, h = nv.skin.anh.height / 4 || 20;
  nv.x = clamp(nv.x, w / 2, WORLD - w / 2);
  nv.y = clamp(nv.y, h, WORLD);
}

// h: {x, y} mỗi giá trị là -1, 0, 1 (hoặc null), dt: thời gian trôi qua (giây)
function capNhat(h, dt) {
  if (!h) { nv.walk = 0; nv.frame = 0; return; }
  // đi chéo dùng hình đi lên hoặc đi xuống
  nv.dir = h.y ? (h.y < 0 ? 'up' : 'down') : (h.x < 0 ? 'left' : 'right');
  const buoc = SPEED * dt / Math.hypot(h.x, h.y);  // đi chéo không nhanh hơn
  nv.x += h.x * buoc;
  nv.y += h.y * buoc;
  giuTrongNen();
  nv.walk += dt;
  nv.frame = [1,0,2,0][Math.floor(nv.walk / 0.13) % 4];
}

function ve(ctx, k) {
  ctx.fillStyle = 'rgba(0,0,0,.22)'; // bóng
  ctx.beginPath();
  ctx.ellipse(nv.x * k, (nv.y - 0.5) * k, 9 * k, 2 * k, 0, 0, Math.PI * 2);
  ctx.fill();
  const a = nv.skin.anh, w = a.width / 3, h = a.height / 4;
  if (!w) return;  // ảnh chưa tải xong
  ctx.drawImage(a, nv.frame * w, HANG[nv.dir] * h, w, h,
    Math.round((nv.x - w / 2) * k), Math.round((nv.y - h) * k), w * k, h * k);
}

function doiSkin(skin) { nv.skin = skin; giuTrongNen(); }

return { capNhat, ve, doiSkin, skin: () => nv.skin };
})();
