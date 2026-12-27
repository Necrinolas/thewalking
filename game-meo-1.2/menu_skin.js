// Mục "Chọn skin" trong menu
Menu.themMuc({
  id: 'skin',
  ten: 'Chọn skin',
  ve(than) {
    const tao = Menu.tao;
    const ds = tao('div', 'ds'), ct = tao('div', 'chitiet');
    ct.hidden = true;
    than.append(ds, ct);

    // Frame 1, hướng đi xuống
    const hinh = skin => {
      const cv = tao('canvas'), a = skin.anh;
      const veHinh = () => {
        cv.width = a.width / 3; cv.height = a.height / 4;
        cv.getContext('2d').drawImage(a, 0, 0);
      };
      if (a.width) veHinh(); else a.addEventListener('load', veHinh);
      return cv;
    };

    const xem = (skin, o) => {
      for (const x of ds.children) x.classList.toggle('chon', x === o);
      const nut = tao('button', 'dung');
      const capNhatNut = () => {
        nut.disabled = Meo.skin() === skin;
        nut.textContent = nut.disabled ? 'Đang dùng' : 'Sử dụng skin';
      };
      nut.onclick = () => { Meo.doiSkin(skin); capNhatNut(); };
      capNhatNut();
      ct.textContent = '';
      ct.append(hinh(skin), tao('h3', '', skin.ten), tao('p', '', skin.mota), nut);
      ct.hidden = false;
    };

    for (const skin of SKINS) {
      const o = tao('button', 'o');
      o.setAttribute('aria-label', skin.ten);
      o.append(hinh(skin));
      o.onclick = () => xem(skin, o);
      ds.append(o);
    }
  }
});
