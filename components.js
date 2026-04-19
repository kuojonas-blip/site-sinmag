const SINMAG_NAV = `
<nav>
  <a href="/index.html" class="nav-logo">SINMAG <span>BRASIL</span></a>
  <ul class="nav-center">
    <li>
      <a href="#">Produtos <span class="chevron">▾</span></a>
      <div class="dropdown">
        <a href="/produtos/amassadeiras.html">Amassadeiras</a>
        <a href="/produtos/fornos.html">Fornos</a>
        <a href="/produtos/batedeiras.html">Batedeiras</a>
        <a href="/produtos/laminadoras.html">Laminadoras e Cilindros</a>
        <a href="/produtos/camaras.html">Câmaras de Fermentação</a>
        <a href="/produtos/modeladoras.html">Modeladoras</a>
        <a href="/produtos/outros.html">Divisoras e Acessórios</a>
      </div>
    </li>
    <li><a href="/sobre.html">Sobre</a></li>
    <li><a href="/assistencia.html">Assistência Técnica</a></li>
    <li><a href="/contato.html">Contato</a></li>
  </ul>
  <div class="nav-right">
    <a href="/contato.html" class="nav-quero">Solicitar orçamento</a>
    <button class="nav-hamburger" id="navHamburger" aria-label="Menu">
      <span></span><span></span><span></span>
    </button>
  </div>
</nav>

<!-- Mobile Drawer -->
<div class="nav-mobile-drawer" id="navDrawer">
  <span class="nav-mobile-section">Produtos</span>
  <a href="/produtos/amassadeiras.html" class="nav-mobile-sub">Amassadeiras</a>
  <a href="/produtos/fornos.html" class="nav-mobile-sub">Fornos</a>
  <a href="/produtos/batedeiras.html" class="nav-mobile-sub">Batedeiras</a>
  <a href="/produtos/laminadoras.html" class="nav-mobile-sub">Laminadoras e Cilindros</a>
  <a href="/produtos/camaras.html" class="nav-mobile-sub">Câmaras de Fermentação</a>
  <a href="/produtos/modeladoras.html" class="nav-mobile-sub">Modeladoras</a>
  <a href="/produtos/outros.html" class="nav-mobile-sub">Divisoras e Acessórios</a>

  <span class="nav-mobile-section">Empresa</span>
  <a href="/sobre.html" class="nav-mobile-item">Sobre a Sinmag</a>
  <a href="/assistencia.html" class="nav-mobile-item">Assistência Técnica</a>
  <a href="/contato.html" class="nav-mobile-item">Contato</a>

  <a href="/contato.html" class="nav-mobile-cta">Solicitar orçamento</a>

  <div style="margin-top:2rem;padding-top:1.5rem;border-top:1px solid var(--border2)">
    <div style="font-size:0.75rem;color:var(--text-muted);margin-bottom:0.5rem;">(11) 97281-9631</div>
    <div style="font-size:0.75rem;color:var(--text-muted);">comercial@sinmag.com.br</div>
  </div>
</div>`;

const SINMAG_FOOTER = `
<footer>
  <div class="footer-top">
    <div class="footer-brand">
      <a href="/index.html" class="nav-logo">SINMAG <span>BRASIL</span></a>
      <p style="margin-top:0.75rem">Maior fabricante de equipamentos de panificação da Ásia. Tecnologia e performance profissional desde 2019 no Brasil.</p>
      <div class="footer-social">
        <a href="https://www.instagram.com/sinmag.brasil" target="_blank">In</a>
        <a href="#" target="_blank">Fb</a>
        <a href="#" target="_blank">Li</a>
        <a href="#" target="_blank">Yt</a>
      </div>
    </div>
    <div class="footer-col">
      <h4>Produtos</h4>
      <ul>
        <li><a href="/produtos/amassadeiras.html">Amassadeiras</a></li>
        <li><a href="/produtos/fornos.html">Fornos</a></li>
        <li><a href="/produtos/batedeiras.html">Batedeiras</a></li>
        <li><a href="/produtos/laminadoras.html">Laminadoras</a></li>
        <li><a href="/produtos/camaras.html">Câmaras de Fermentação</a></li>
        <li><a href="/produtos/modeladoras.html">Modeladoras</a></li>
        <li><a href="/produtos/outros.html">Divisoras e Outros</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Empresa</h4>
      <ul>
        <li><a href="/sobre.html">Sobre a Sinmag</a></li>
        <li><a href="/assistencia.html">Assistência Técnica</a></li>
        <li><a href="/contato.html">Contato</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Contato</h4>
      <ul>
        <li><a href="mailto:comercial@sinmag.com.br">comercial@sinmag.com.br</a></li>
        <li><a href="https://wa.me/5511972819631">(11) 97281-9631</a></li>
        <li><a href="#">Al. dos Aicás, 395</a></li>
        <li><a href="#">São Paulo — SP</a></li>
        <li><a href="#">Seg–Sex, 8h às 18h</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <p>© 2026 Sinmag Brasil Equipamentos Ltda. Todos os direitos reservados.</p>
    <div class="footer-bottom-links">
      <a href="#">Política de privacidade</a>
      <a href="#">LGPD</a>
    </div>
  </div>
</footer>

<a href="https://wa.me/5511972819631" target="_blank" class="wa-float" title="WhatsApp Sinmag Brasil">
  <svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
</a>`;

document.addEventListener('DOMContentLoaded', () => {
  // Injetar nav e footer
  const navEl    = document.querySelector('[data-nav]');
  const footerEl = document.querySelector('[data-footer]');
  if (navEl)    navEl.outerHTML    = SINMAG_NAV;
  if (footerEl) footerEl.outerHTML = SINMAG_FOOTER;

  // ── HAMBURGUER ──
  const ham    = document.getElementById('navHamburger');
  const drawer = document.getElementById('navDrawer');

  if (ham && drawer) {
    ham.addEventListener('click', () => {
      const isOpen = drawer.classList.toggle('open');
      ham.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Fechar ao clicar em link
    drawer.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        drawer.classList.remove('open');
        ham.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    // Fechar ao clicar fora (overlay)
    document.addEventListener('click', e => {
      if (!drawer.contains(e.target) && !ham.contains(e.target)) {
        drawer.classList.remove('open');
        ham.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  // ── SCROLL REVEAL ──
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
});
