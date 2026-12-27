// Dữ liệu các skin. Muốn thêm skin: chỉ cần thêm một mục vào SKINS ở cuối file.
// "anh" là một ảnh nền trong suốt, chia đều 3 cột x 4 hàng:
//   cột: đứng yên, bước 1, bước 2    hàng: xuống, lên, trái, phải
//   nhân vật canh giữa ô, chân chạm đáy ô. 1 pixel ảnh = 1 pixel game.

// Mèo đen được vẽ bằng code
function veSheetMeo() {
const SW = 28, SH = 20;  // kích thước một frame
const K = '#0c0c0c', G = '#3b3b3b', P = '#ffbfca', O = '#f7a823';

/* ---------- Vẽ mèo bằng code ---------- */
function makeSprite(dir, f) {
  const cv = document.createElement('canvas');
  cv.width = SW; cv.height = SH;
  const g = cv.getContext('2d');
  const rect = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x + 2, y, w, h); };
  // Một lớp = viền đen quanh các khối, rồi tô lông bên trong
  const layer = blocks => {
    for (const [x,y,w,h] of blocks)
      for (const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]) rect(x+dx, y+dy, w, h, K);
    for (const [x,y,w,h] of blocks) rect(x, y, w, h, G);
  };
  const sway = [0, -1, 1][f];

  if (dir === 'down' || dir === 'up') {
    const body = [[3,1,2,2],[5,2,1,1],[15,1,2,2],[14,2,1,1],[3,3,14,8],[6,11,8,6]];
    if (f !== 1) body.push([6,17,2,1]);   // chân trái chạm đất
    if (f !== 2) body.push([12,17,2,1]);  // chân phải chạm đất
    if (dir === 'down') {
      layer([[14,14,4,2],[17,13,2,2],[18,12,3,2],[20,12+sway,3,2]]);
      layer(body);
      for (const r of [[3,1,1,3],[4,2,1,2],[16,1,1,3],[15,2,1,2]]) rect(...r, P);
      rect(7,6,1,2,O); rect(12,6,1,2,O); rect(9,8,2,1,K);
    } else {
      layer(body);
      layer([[9,13,2,3],[10,12,3,2],[12,9+(f===2),2,4-(f===2)],[12+sway,7,2,3]]);
    }
    for (const x of [0,17]) { rect(x,7,3,1,K); rect(x,9,3,1,K); }
  } else {
    layer([[1+sway,5,2,3],[1,7,2,3],[2,9,2,3],[3,11,3,2]]); // đuôi
    const body = [[11,1,2,2],[13,2,1,1],[17,1,2,2],[16,2,1,1],[11,3,10,8],[5,10,12,7]];
    [5,8,12,15].forEach((x, i) => {
      const lifted = f && (i % 2) === (f - 1);
      if (!lifted) body.push([x,17,2,1]);
    });
    layer(body);
    rect(18,1,1,3,P); rect(17,2,1,2,P);
    rect(17,6,1,2,O); rect(20,8,1,1,K);
    rect(22,7,2,1,K); rect(22,9,2,1,K);
  }
  if (dir !== 'left') return cv;
  const m = document.createElement('canvas');
  m.width = SW; m.height = SH;
  const mg = m.getContext('2d');
  mg.translate(SW, 0); mg.scale(-1, 1); mg.drawImage(cv, 0, 0);
  return m;
}

  const sheet = document.createElement('canvas');
  sheet.width = 30 * 3; sheet.height = 20 * 4;
  const sg = sheet.getContext('2d');
  const tam = { down: 12, up: 12, left: 14, right: 14 };  // tâm ngang của từng hướng
  ['down','up','left','right'].forEach((d, hang) => {
    for (let f = 0; f < 3; f++)
      sg.drawImage(makeSprite(d, f), f * 30 + 15 - tam[d], hang * 20 + 1);
  });
  return sheet;
}

const SKINS = [
  { id: 'meoden', ten: 'Mèo đen', anh: veSheetMeo(),
    mota: 'Bé mèo lông đen, mắt cam, thích lững thững dạo trên bãi cỏ.' },
  { id: 'teto', ten: 'Teto', anh: 'skins/teto.png',
    mota: 'Cô nàng tóc đỏ xoắn hai bên, tràn đầy năng lượng và mê bánh mì.' }
];

// Đường dẫn ảnh -> đối tượng Image
for (const s of SKINS) if (typeof s.anh === 'string') {
  const img = new Image();
  img.src = s.anh;
  s.anh = img;
}
