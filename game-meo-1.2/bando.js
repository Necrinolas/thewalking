// Bản đồ: nền đất cỏ 12x12
const BanDo = (() => {
const ground = document.createElement('canvas');
ground.width = ground.height = WORLD;
(() => {
  const g = ground.getContext('2d');
  let seed = 7;
  const rnd = n => (seed = (seed * 16807) % 2147483647) % n;
  const dot = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
  for (let ty = 0; ty < 12; ty++) for (let tx = 0; tx < 12; tx++) {
    const x = tx * TILE, y = ty * TILE;
    dot(x, y, TILE, TILE, (tx + ty) % 2 ? '#79ab48' : '#7fb24d');
    for (let i = 0; i < 6; i++) dot(x + rnd(15), y + rnd(15), 1, 2, i % 2 ? '#679a3b' : '#93c45c');
    for (let i = 0; i < 2; i++) dot(x + rnd(14), y + rnd(15), 2, 1, '#a08a55');
    if (rnd(4) === 0) { // bụi cỏ nhỏ
      const a = x + 2 + rnd(10), b = y + 3 + rnd(9);
      for (const [dx,dy] of [[0,0],[1,1],[2,2],[3,1],[4,0],[2,1]]) dot(a+dx, b+dy, 1, 1, '#5d8c34');
    }
  }
})();

  return {
    ve(ctx, k) { ctx.drawImage(ground, 0, 0, WORLD * k, WORLD * k); }
  };
})();
