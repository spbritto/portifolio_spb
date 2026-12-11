(() => {
  // Revelação das seções ao rolar
  const itens = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    itens.forEach((el) => io.observe(el));
  } else {
    itens.forEach((el) => el.classList.add('in'));
  }

  // Menu no celular
  const nav = document.querySelector('nav');
  const botao = nav.querySelector('.menu-btn');
  const fechar = () => {
    nav.classList.remove('open');
    botao.setAttribute('aria-expanded', 'false');
    botao.setAttribute('aria-label', 'Abrir menu');
  };
  botao.addEventListener('click', () => {
    const aberto = nav.classList.toggle('open');
    botao.setAttribute('aria-expanded', String(aberto));
    botao.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  });
  nav.querySelectorAll('#menu a').forEach((a) => a.addEventListener('click', fechar));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { fechar(); botao.focus(); }
  });
  document.addEventListener('click', (e) => { if (!nav.contains(e.target)) fechar(); });
  matchMedia('(min-width: 881px)').addEventListener('change', (m) => { if (m.matches) fechar(); });

  // Destaque da seção atual no menu
  const links = [...nav.querySelectorAll('#menu a')];
  const secoes = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const marca = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => {
          const atual = a.getAttribute('href') === '#' + e.target.id;
          a.classList.toggle('ativo', atual);
          if (atual) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secoes.forEach((s) => marca.observe(s));
  }
})();
