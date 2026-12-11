/* 聖誕點綴層（2026-12 季節限定）
   - 只在 START～END 之間啟用，過了自動回到原版，不用改檔
   - 預覽：網址加 ?xmas=1 強制開、?xmas=0 強制關 */
(() => {
  const START = new Date('2026-12-01T00:00:00+08:00');
  const END   = new Date('2027-01-02T00:00:00+08:00'); // 元旦當天還在，1/2 起自動恢復原版

  const q = new URLSearchParams(location.search).get('xmas');
  const now = new Date();
  const on = q === '1' || (q !== '0' && now >= START && now < END);
  if (!on) return;

  // 手寫字只載用到的字母，檔案很小
  const font = document.createElement('link');
  font.rel = 'stylesheet';
  font.href = 'https://fonts.googleapis.com/css2?family=Caveat:wght@600&text=' +
    encodeURIComponent('Merry Christmas') + '&display=swap';
  document.head.appendChild(font);

  document.body.classList.add('xmas');

  // 冬青小枝：葉子深松石綠、果實深酒紅（品牌色票內）
  const logo = document.querySelector('.arch .logo');
  if (logo) {
    const wrap = document.createElement('div');
    wrap.className = 'logo-wrap';
    logo.replaceWith(wrap);
    wrap.appendChild(logo);
    wrap.insertAdjacentHTML('beforeend',
      `<svg class="holly" viewBox="-34 -26 68 46" aria-hidden="true">
        <defs><g id="hl">
          <path d="M0 0C3-3 5-6 8-5L9-9C11-7 13-7 15-8L16-11C18-8 21-8 23-8L24-10C25-7 27-5 31 0C27 5 25 7 24 10L23 8C21 8 18 8 16 11L15 8C13 7 11 7 9 9L8 5C5 6 3 3 0 0Z" fill="#1E8289"/>
          <path d="M1 0H28" stroke="#0F5A5F" stroke-width="1.1" stroke-linecap="round"/>
        </g></defs>
        <use href="#hl" transform="rotate(200) scale(.95)"/>
        <use href="#hl" transform="rotate(-25)"/>
        <use href="#hl" transform="rotate(-100) scale(.7)"/>
        <circle cx="-3" cy="2" r="4.4" fill="#640000"/><circle cx="4" cy="3" r="4" fill="#7A0F0F"/><circle cx="0" cy="9" r="4.1" fill="#640000"/>
        <circle cx="-4.3" cy=".6" r="1.2" fill="#FFF6E9" opacity=".55"/><circle cx="2.8" cy="1.7" r="1" fill="#FFF6E9" opacity=".5"/>
      </svg>`);

    // LOGO 戴的聖誕帽（右上）
    wrap.insertAdjacentHTML('beforeend',
      `<svg class="santa" viewBox="0 0 80 70" aria-hidden="true">
        <defs><linearGradient id="hatRed" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#B42A22"/><stop offset="1" stop-color="#7A0F0F"/></linearGradient></defs>
        <path d="M9 52C14 30 28 11 48 8C59 6 67 11 70 19L64 24C59 19 53 21 52 27C51 37 57 45 69 52Z" fill="url(#hatRed)"/>
        <path d="M48 8C40 14 30 30 26 50" stroke="#FFF6E9" stroke-opacity=".18" stroke-width="3" fill="none" stroke-linecap="round"/>
        <rect x="3" y="46" width="74" height="14" rx="7" fill="#FFF6E9"/>
        <path d="M8 50h64" stroke="#EFE0CC" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 5"/>
        <circle cx="68" cy="22" r="7" fill="#FFF6E9"/><circle cx="66" cy="20" r="2.4" fill="#fff"/>
      </svg>`);

    // 左側：小雪地＋雪人（雪地底部與 LOGO 底部對齊）
    wrap.insertAdjacentHTML('beforeend',
      `<svg class="snowman" viewBox="0 0 90 84" aria-hidden="true">
        <ellipse cx="45" cy="82" rx="44" ry="3" fill="#663C1B" opacity=".08"/>
        <path d="M1 84C8 70 28 66 45 68C63 66 82 71 89 84Z" fill="#FFFFFF"/>
        <path d="M1 84C8 70 28 66 45 68C63 66 82 71 89 84" fill="none" stroke="#663C1B" stroke-opacity=".18"/>
        <path d="M60 76c5-1 10 0 14 3" stroke="#EBE5E2" stroke-width="2" fill="none" stroke-linecap="round"/>
        <g stroke="#663C1B" stroke-width="1.6" stroke-linecap="round" fill="none">
          <path d="M33 50L20 42M23 44l-3-5M24 44.5l-5 1"/><path d="M57 50L70 42M67 44l3-5M66 44.5l5 1"/>
        </g>
        <circle cx="45" cy="60" r="15" fill="#FFFFFF" stroke="#663C1B" stroke-opacity=".22"/>
        <circle cx="45" cy="37" r="11" fill="#FFFFFF" stroke="#663C1B" stroke-opacity=".22"/>
        <path d="M34 46c7 3 15 3 22 0v4c-7 3-15 3-22 0Z" fill="#1E8289"/>
        <path d="M51 48l3 11h-5l-1-10Z" fill="#166A70"/>
        <circle cx="41" cy="35" r="1.5" fill="#421407"/><circle cx="49" cy="35" r="1.5" fill="#421407"/>
        <path d="M45 38l7 2-7 1.6Z" fill="#F37021"/>
        <path d="M41.5 42.2q3.5 2 7 0" stroke="#421407" stroke-width="1.1" fill="none" stroke-linecap="round"/>
        <circle cx="38.5" cy="39.5" r="2" fill="#BA9793" opacity=".55"/><circle cx="51.5" cy="39.5" r="2" fill="#BA9793" opacity=".55"/>
        <circle cx="45" cy="56" r="1.5" fill="#421407"/><circle cx="45" cy="62" r="1.5" fill="#421407"/>
        <path d="M35 27.5c2-7 18-7 20 0Z" fill="#640000"/><rect x="33" y="26" width="24" height="4" rx="2" fill="#FFF6E9"/>
        <circle cx="45" cy="20" r="2.6" fill="#FFF6E9"/>
      </svg>`);
  }

  // 手寫 Merry Christmas，放在店名上方
  const h1 = document.querySelector('.arch h1');
  if (h1) h1.insertAdjacentHTML('beforebegin',
    '<p class="noel" lang="en"><span>Merry Christmas</span><small>&amp; a sweet new year</small></p>');

  // 主視覺細雪：少量、慢、只在主視覺看得到時才畫；系統設定減少動態就不下
  const hero = document.querySelector('.hero');
  if (!hero || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const cv = document.createElement('canvas');
  cv.className = 'snow';
  cv.setAttribute('aria-hidden', 'true');
  hero.appendChild(cv);
  const ctx = cv.getContext('2d');
  let w, h, dpr, flakes = [], visible = true, raf = 0;

  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = hero.clientWidth; h = hero.clientHeight;
    cv.width = w * dpr; cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  const make = (top) => ({
    x: Math.random() * w,
    y: top ? -10 : Math.random() * h,
    r: 1.1 + Math.random() * 2.2,
    vy: .25 + Math.random() * .45,
    sway: Math.random() * Math.PI * 2,
    a: .35 + Math.random() * .45,
  });
  size();
  flakes = Array.from({ length: 34 }, () => make(false));

  const tick = () => {
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      f.y += f.vy; f.sway += .012;
      const x = f.x + Math.sin(f.sway) * 8;
      // 越往下越淡，融進主視覺底部的奶油色
      const fade = Math.max(0, 1 - Math.max(0, f.y / h - .6) / .3);
      ctx.globalAlpha = f.a * fade;
      ctx.fillStyle = '#FFF6E9';
      ctx.beginPath(); ctx.arc(x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
      if (f.y > h * .92) Object.assign(f, make(true));
    }
    raf = visible ? requestAnimationFrame(tick) : 0;
  };
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(tick);
  }).observe(hero);
  addEventListener('resize', size);
})();
