// Khung menu chung: mở, đóng, chuyển giữa các mục
const Menu = (() => {
const tao = (the, cls, chu) => {
  const e = document.createElement(the);
  if (cls) e.className = cls;
  if (chu) e.textContent = chu;
  return e;
};
const nut = tao('button', '', '☰ Menu'); nut.id = 'nut-menu';
const nen = tao('div'); nen.id = 'menu';
const khung = tao('div', 'khung'), dau = tao('div', 'dau'), tab = tao('div', 'tab');
const dong_ = tao('button', 'x', '✕'), than = tao('div', 'than');
dong_.setAttribute('aria-label', 'Đóng');
dau.append(tab, dong_); khung.append(dau, than); nen.append(khung);
document.body.append(nut, nen);

const muc = [];  // { id, ten, ve(khungNoiDung) }
let dangChon = null;

function chuyen(id) {
  dangChon = muc.find(m => m.id === id) || muc[0];
  for (const b of tab.children) b.classList.toggle('chon', b.dataset.id === dangChon.id);
  than.textContent = '';
  dangChon.ve(than);
}
function themMuc(m) {
  muc.push(m);
  const b = tao('button', '', m.ten);
  b.dataset.id = m.id;
  b.onclick = () => chuyen(m.id);
  tab.append(b);
}
function mo() { nen.classList.add('mo'); chuyen(dangChon && dangChon.id); }
function dong() { nen.classList.remove('mo'); nut.blur(); }

nut.onclick = mo;
dong_.onclick = dong;

return { themMuc, mo, dong, chuyen, tao, dangMo: () => nen.classList.contains('mo') };
})();
