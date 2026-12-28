// Theme toggle (dark / light)
const themeToggle = document.getElementById('themeToggle');
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('joao-theme', theme);
}
themeToggle?.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  applyTheme(current === 'light' ? 'dark' : 'light');
});
applyTheme(localStorage.getItem('joao-theme') || 'dark');

// Back to top button
const backToTop = document.getElementById('backToTop');
const whatsFloat = document.getElementById('whatsFloat');
function onBackToTopScroll() {
  backToTop?.classList.toggle('visible', window.scrollY > window.innerHeight * 0.8);
  whatsFloat?.classList.toggle('visible', window.scrollY > window.innerHeight * 0.8);
}
window.addEventListener('scroll', onBackToTopScroll, { passive: true });
onBackToTopScroll();
backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Cabeçalho transparente sobre o hero, sólido depois dele
const siteHeader = document.getElementById('siteHeader');
const heroSection = document.getElementById('hero');
function onHeaderScroll() {
  siteHeader?.classList.toggle('solid', window.scrollY > (heroSection ? heroSection.offsetHeight - 80 : 24));
}
window.addEventListener('scroll', onHeaderScroll, { passive: true });
onHeaderScroll();

// Scroll reveal, with staggered entrance for grouped items
document.querySelectorAll('[data-reveal-group]').forEach(group => {
  const items = group.querySelectorAll(':scope > [data-reveal]');
  items.forEach((el, i) => {
    el.style.transitionDelay = `${Math.min(i * 70, 420)}ms`;
  });
});
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));

// Menu do celular (igual España): painel desce do topo, trava a rolagem, fecha no Esc, no fundo ou num link
const navToggle = document.getElementById('navToggle');
const menuPanel = document.getElementById('menuPanel');
function setMenu(open) {
  if (!menuPanel) return;
  menuPanel.hidden = !open;
  navToggle?.setAttribute('aria-expanded', String(open));
  document.documentElement.style.overflow = open ? 'hidden' : '';
}
navToggle?.addEventListener('click', () => setMenu(true));
menuPanel?.querySelectorAll('[data-close-menu], .menu-links a, [data-open-modal]').forEach(el => {
  el.addEventListener('click', () => setMenu(false));
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menuPanel && !menuPanel.hidden) setMenu(false);
});

// Acende no menu a seção que está na tela
const navLinks = document.querySelectorAll('.main-nav a, .menu-links a');
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(a => a.toggleAttribute('aria-current', a.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(el => sectionObserver.observe(el));

// Countdown to next race
// Brasileiro de Sprint: abertura do evento às 5h, horário de Fortaleza (sem horário de verão)
const NEXT_RACE = new Date('2027-02-27T05:00:00-03:00');
function updateCountdown() {
  const now = new Date();
  let diff = NEXT_RACE - now;
  if (diff < 0) diff = 0;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  const pad = n => String(n).padStart(2, '0');
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = pad(val); };

  set('cd-days', days);
  set('cd-hours', hours);
  set('cd-min', minutes);
  set('cd-sec', seconds);
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Animated stat counters
const statEls = document.querySelectorAll('[data-count]');
const statObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseInt(el.dataset.count, 10);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 40));
    const tick = () => {
      current = Math.min(current + step, target);
      el.textContent = current;
      if (current < target) requestAnimationFrame(tick);
    };
    tick();
    statObserver.unobserve(el);
  });
}, { threshold: 0.5 });
statEls.forEach(el => statObserver.observe(el));

// Tempos do resultado contam até o valor final junto com a barra (1,6 s); o HTML já traz o valor final
const fmtTime = t => {
  const h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60, sec = String(t % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${m}:${sec}`;
};
const timeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    timeObserver.unobserve(entry.target);
    const el = entry.target, target = +el.dataset.time, start = performance.now();
    const tick = now => {
      const p = Math.min((now - start) / 1600, 1);
      el.textContent = fmtTime(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}, { threshold: 0.5 });
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('[data-time]').forEach(el => timeObserver.observe(el));
}

// TEMPORÁRIO: seletor de cor para o cliente escolher (roxo ou escuro)
const themeButtons = document.querySelectorAll('[data-tema-opcao]');
function setTema(t) {
  if (t) document.documentElement.dataset.tema = t; else delete document.documentElement.dataset.tema;
  try { localStorage.setItem('joao-tema', t); } catch (e) {}
  const url = new URL(location.href);
  if (t) url.searchParams.set('tema', t); else url.searchParams.delete('tema');
  history.replaceState(null, '', url);
  themeButtons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.temaOpcao === t)));
}
themeButtons.forEach(b => b.addEventListener('click', () => setTema(b.dataset.temaOpcao)));
themeButtons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.temaOpcao === (document.documentElement.dataset.tema || ''))));

// Modal
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const openTriggers = document.querySelectorAll('[data-open-modal]');
const supportForm = document.getElementById('supportForm');
const formSuccess = document.getElementById('formSuccess');

function openModal(e) {
  e.preventDefault();
  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}
openTriggers.forEach(btn => btn.addEventListener('click', openModal));
modalClose?.addEventListener('click', closeModal);
modalOverlay?.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// Torcida: arte fixa dos stories. No celular, a folha de compartilhar recebe a imagem e o Instagram oferece Stories;
// sem essa folha (computador), baixa a imagem.
const torcidaOverlay = document.getElementById('torcidaOverlay');
const TORCIDA_ARTE = 'fotos/torcida-story.jpg?v=3';
let torcidaArquivo = null;
function abrirTorcida() {
  torcidaOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  // busca já ao abrir: no iPhone a folha só abre se o share vier logo depois do toque, sem espera no meio
  // arquivo vazio nunca vai para o compartilhar: falha aqui e a próxima abertura busca de novo
  torcidaArquivo ??= fetch(TORCIDA_ARTE).then(r => r.blob())
    .then(b => { if (!b.size) throw new Error('arte vazia'); return new File([b], 'joao-fuguete-torcida.jpg', { type: 'image/jpeg' }); })
    .catch(e => { torcidaArquivo = null; throw e; });
}
function fecharTorcida() {
  torcidaOverlay.classList.remove('open');
  document.body.style.overflow = '';
}
document.getElementById('torcidaClose')?.addEventListener('click', fecharTorcida);
torcidaOverlay?.addEventListener('click', (e) => { if (e.target === torcidaOverlay) fecharTorcida(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fecharTorcida(); });
document.getElementById('torcidaStories')?.addEventListener('click', async () => {
  try {
    const f = await torcidaArquivo;
    if (navigator.canShare?.({ files: [f] })) await navigator.share({ files: [f] });
    else document.querySelector('.torcida-acoes a[download]').click();
  } catch (e) {
    if (e.name !== 'AbortError') document.querySelector('.torcida-acoes a[download]').click();
  }
});

// Phone input mask (Brazilian format)
const telefoneInput = document.getElementById('telefoneInput');
function formatPhoneBR(value) {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits.replace(/^(\d*)/, '($1');
  if (digits.length <= 6) return digits.replace(/^(\d{2})(\d*)/, '($1) $2');
  if (digits.length <= 10) return digits.replace(/^(\d{2})(\d{4})(\d*)/, '($1) $2-$3');
  return digits.replace(/^(\d{2})(\d{5})(\d*)/, '($1) $2-$3');
}
telefoneInput?.addEventListener('input', (e) => {
  e.target.value = formatPhoneBR(e.target.value);
});

// Toggle "Empresa/Marca" <-> "Nome" label depending on Pessoa física / Empresa
const empresaLabel = document.getElementById('empresaLabel');
function updateEmpresaLabel() {
  const tipo = document.querySelector('input[name="tipo"]:checked')?.value;
  const key = tipo === 'pessoa' ? 'modal.labelNomePF' : 'modal.labelEmpresa';
  const lang = localStorage.getItem('joao-lang') || 'pt';
  if (empresaLabel) {
    empresaLabel.textContent = translations[lang][key];
    empresaLabel.dataset.i18n = key;
  }
}
document.querySelectorAll('input[name="tipo"]').forEach(radio => {
  radio.addEventListener('change', updateEmpresaLabel);
});

const GUARDIAN_WHATSAPP = '5592991619983';

supportForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(supportForm);
  const tipo = data.get('tipo') === 'empresa' ? 'Empresa' : 'Pessoa física';
  const empresaFieldLabel = data.get('tipo') === 'pessoa' ? 'Nome' : 'Empresa/Marca';
  const message = [
    'Novo interesse em apoiar o João!',
    '',
    `Tipo: ${tipo}`,
    `${empresaFieldLabel}: ${data.get('empresa') || '-'}`,
    `E-mail: ${data.get('email')}`,
    `Telefone: ${data.get('telefone')}`,
    `Mensagem: ${data.get('mensagem') || '-'}`,
  ].join('\n');
  window.open(`https://wa.me/${GUARDIAN_WHATSAPP}?text=${encodeURIComponent(message)}`, '_blank');

  supportForm.style.display = 'none';
  formSuccess.classList.add('visible');
  setTimeout(() => {
    closeModal();
    setTimeout(() => {
      supportForm.reset();
      supportForm.style.display = 'flex';
      formSuccess.classList.remove('visible');
    }, 300);
  }, 2200);
});

// Gallery slider nav arrows
const gallerySlider = document.getElementById('gallerySlider');
const galleryPrevBtn = document.querySelector('.gallery-nav--prev');
const galleryNextBtn = document.querySelector('.gallery-nav--next');
function gallerySlideBy(direction) {
  if (!gallerySlider) return;
  const card = gallerySlider.querySelector('.gallery-item');
  const step = card ? card.getBoundingClientRect().width + 14 : 300;
  gallerySlider.scrollBy({ left: step * direction, behavior: 'smooth' });
}
galleryPrevBtn?.addEventListener('click', () => gallerySlideBy(-1));
galleryNextBtn?.addEventListener('click', () => gallerySlideBy(1));

// Gallery lightbox with prev/next navigation
const galleryButtons = document.querySelectorAll('[data-lightbox]');
const galleryItems = Array.from(galleryButtons).map(btn => ({
  src: btn.dataset.lightbox,
  alt: btn.querySelector('img')?.alt || '',
}));
let lightboxEl;
let lightboxIndex = 0;

function renderLightboxImage() {
  const { src, alt } = galleryItems[lightboxIndex];
  const img = lightboxEl.querySelector('img');
  img.src = src;
  img.alt = alt;
}
function showNext(e) {
  e?.stopPropagation();
  lightboxIndex = (lightboxIndex + 1) % galleryItems.length;
  renderLightboxImage();
}
function showPrev(e) {
  e?.stopPropagation();
  lightboxIndex = (lightboxIndex - 1 + galleryItems.length) % galleryItems.length;
  renderLightboxImage();
}
function openLightbox(index) {
  lightboxIndex = index;
  lightboxEl = document.createElement('div');
  lightboxEl.className = 'lightbox';
  lightboxEl.innerHTML = `
    <img src="" alt="">
    <button class="lightbox-close" aria-label="Fechar">&times;</button>
    <button class="lightbox-nav lightbox-nav--prev" aria-label="Foto anterior">&#8249;</button>
    <button class="lightbox-nav lightbox-nav--next" aria-label="Próxima foto">&#8250;</button>
  `;
  document.body.appendChild(lightboxEl);
  renderLightboxImage();
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => lightboxEl.classList.add('open'));
  lightboxEl.addEventListener('click', closeLightbox);
  lightboxEl.querySelector('.lightbox-nav--prev').addEventListener('click', showPrev);
  lightboxEl.querySelector('.lightbox-nav--next').addEventListener('click', showNext);
  lightboxEl.querySelector('img').addEventListener('click', (e) => e.stopPropagation());
  lightboxEl.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
}
function closeLightbox() {
  if (!lightboxEl) return;
  lightboxEl.classList.remove('open');
  document.body.style.overflow = '';
  setTimeout(() => { lightboxEl?.remove(); lightboxEl = null; }, 200);
}
galleryButtons.forEach((btn, index) => {
  btn.addEventListener('click', () => openLightbox(index));
});
document.addEventListener('keydown', (e) => {
  if (!lightboxEl) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') showNext();
  if (e.key === 'ArrowLeft') showPrev();
});

// ---------------------------------------------------------------------------
// i18n - pt-BR / en-US
// ---------------------------------------------------------------------------
const translations = {
  pt: {
    'page.title': 'João Fuguete, Atleta de Triatlo',
    'nav.sobre': 'Sobre',
    'nav.trajetoria': 'Trajetória',
    'nav.provas': 'Provas',
    'nav.galeria': 'Galeria',
    'nav.apoiadores': 'Apoiadores',
    'nav.cta': 'Seja apoiador',
    'nav.menuLabel': 'Abrir menu',
    'nav.closeLabel': 'Fechar menu',
    'hero.ctaResults': 'Ver resultados',
    'torcida.btn': 'Entrar pra torcida',
    'torcida.title': 'Entrar pra torcida',
    'torcida.sub': 'Poste nos seus stories e marque o João. No celular, toque em postar e escolha Instagram, depois Stories.',
    'torcida.alt': 'Arte da torcida do João Fuguete para o Troféu Brasil, 13 de dezembro de 2026',
    'torcida.stories': 'Postar nos stories',
    'torcida.baixar': 'Baixar imagem',
    'cta.whatsapp': 'Falar no WhatsApp',
    'backToTop.label': 'Voltar ao topo',

    'hero.name': 'João <span>Fuguete</span>',
    'hero.tag': 'future is now',
    'hero.nextLabel': 'Último resultado',
    'hero.caption': 'Chegada do Manaus Tri',
    'hero.side': 'road to the race',
    'hero.videoText': 'Acompanhe a jornada de perto,<br>treino a treino.',
    'hero.videoLink': 'Ver trajetória',
    'hero.inviteTitle': 'Campeão do Troféu Brasil',
    'result.meta': 'Short Distance',
    'result.total': 'Tempo total',
    'result.swim': 'Natação',
    'result.bike': 'Ciclismo',
    'result.run': 'Corrida',
    'result.transitions': 'Transições: 2:37 e 1:31',
    'result.barAria': 'Divisão do tempo: natação 18:02, transição 2:37, ciclismo 36:25, transição 1:31, corrida 22:57',
    'hero.inviteStatLabel': 'Provas disputadas',
    'hero.subtitle': 'Atleta de triatlo, {{age}} anos, determinação, disciplina e paixão pelo esporte, treino a treino, prova a prova.',
    'hero.ctaLink': 'Seja um apoiador',
    'hero.date': 'Domingo, 13 de dezembro de 2026.',
    'hero.photoAlt': 'João comemorando ao cruzar a linha de chegada do Manaus Tri',
    'hero.inviteStatPhotoAlt': 'João correndo à beira do lago durante prova',
    'nextRace.badgeAlt': 'Jogos Escolares Brasileiros (JEBS)',

    'next.title': 'Próximo desafio: Brasileiro de Sprint',
    'next.date': '27 de fevereiro de 2027, Praia do Cumbuco, Caucaia (CE), categoria Youth',
    'countdown.days': 'Dias',
    'countdown.hours': 'Horas',
    'countdown.min': 'Min',
    'countdown.sec': 'Seg',

    'stats.races.label': 'Provas disputadas',
    'stats.podiums.label': 'Pódios conquistados',
    'stats.years.label': 'Anos de treino',
    'stats.best.value': '1º',
    'stats.best.label': 'Campeão Brasileiro de Duatlo',

    'about.eyebrow': 'Quem é João',
    'about.photoAlt': 'João comemorando durante prova de corrida, com número de peito 170',
    'about.title': 'Quem sou eu',
    'about.p1': 'João tem {{age}} anos e descobriu o triatlo como forma de superar limites, próprios, não dos outros. Entre treinos de natação, ciclismo e corrida, ele concilia rotina escolar com uma disciplina que muita gente adulta ainda está aprendendo.',
    'about.p2': 'Na Copa Norte Nordeste de 2025 ele terminou em 8º nas três provas. Em 2026 voltou e fez 7º, 3º e 2º.',
    'about.quote': '“Eu não compito só contra os <em>outros</em>. Compito contra o <em>João de ontem</em>.”',
    'intro.a': 'João tem {{age}} anos e treina',
    'intro.b': 'natação,',
    'intro.c': 'ciclismo e',
    'intro.d': 'corrida, sem deixar a escola de lado.',
    'feature.word': 'Campeão',

    'trajectory.eyebrow': 'Trajetória',
    'trajectory.title': 'Trajetória',
    'trajectory.2021.title': 'Início no ciclismo',
    'trajectory.2021.desc': 'Primeiros treinos de ciclismo.',
    'trajectory.2022.title': 'Início na natação',
    'trajectory.2022.desc': 'Primeiros treinos de natação.',
    'trajectory.2023.title': 'Início na corrida',
    'trajectory.2023.desc': 'Primeiros treinos de corrida.',
    'trajectory.2024.title': 'Primeira prova oficial',
    'trajectory.2024.desc': 'Largou na categoria de base para aprender as transições entre natação, ciclismo e corrida.',
    'trajectory.2025.title': 'Entrada na equipe',
    'trajectory.2025.desc': 'Começou a treinar com uma equipe técnica e baixou os tempos nas três modalidades.',
    'trajectory.2025b.title': 'Campeão Brasileiro de Duatlo',
    'trajectory.2025c.title': 'Campeão do JEAS no ciclismo',
    'trajectory.2025b.desc': 'Conquista o 1º lugar no Campeonato Brasileiro de Duatlo Sprint, categoria infantil, masculino 12 anos.',
    'trajectory.2026.title': 'Jogos Escolares Brasileiros',
    'trajectory.2026b.title': 'Campeão do JEAS no ciclismo e no atletismo',
    'trajectory.2026c.title': '6º no Ranking Nacional de Triathlon, categoria Youth',
    'trajectory.2026d.title': 'Campeão do Troféu Brasil de Triathlon',
    'trajectory.2026.desc': 'JEBS, categoria juvenil, em Brasília, em setembro.',

    'upcoming.eyebrow': 'Próximas provas e metas',
    'upcoming.title': 'O que vem pela frente',
    'upcoming.desc': 'A meta para 2026/2027 é ficar entre os três melhores do Brasil na categoria juvenil.',
    'upcoming.card1.title': 'Troféu Brasil',
    'upcoming.card1.date': 'campeão na categoria 12 a 14 anos',
    'upcoming.card3.title': 'Meta 2026/2027',
    'upcoming.card3.date': 'Top 3 nacional na categoria juvenil',

    'races.eyebrow': 'Provas',
    'races.title': 'Alguns resultados',
    'races.card4.title': 'Brasileiro de Duatlo Sprint 2025',
    'races.card4.desc': '1º lugar, Categoria infantil, masculino 12 anos',
    'races.card5.title': 'Brasileiro de Triatlo Sprint, Etapa 3 (Indaiatuba)',
    'races.card5.desc': '51º geral, Categoria 6',
    'races.card6.title': 'Copa Norte Nordeste 2026, Circuito',
    'races.card6.desc': '7º colocado, Categoria infanto-juvenil',
    'races.card7.title': 'Copa Norte Nordeste 2026, Resistência',
    'races.card7.desc': '3º colocado, Categoria infanto-juvenil',
    'races.card8.title': 'Copa Norte Nordeste 2026, Contra-relógio',
    'races.card8.desc': '2º colocado, Categoria infanto-juvenil',
    'races.card9.title': 'Copa Norte Nordeste 2025, Circuito',
    'races.card9.desc': '8º colocado, Categoria infanto-juvenil',
    'races.card10.title': 'Copa Norte Nordeste 2025, Resistência',
    'races.card10.desc': '8º colocado, Categoria infanto-juvenil',
    'races.card11.title': 'Copa Norte Nordeste 2025, Contra-relógio',
    'races.card11.desc': '8º colocado, Categoria infanto-juvenil',
    'races.card12.title': 'Jogos Escolares Brasileiros (JEBS) 2026',
    'races.card12.desc': 'Participação',
    'races.card13.title': 'Brasileiro de Triatlo Sprint 2026 (Vitória/ES)',
    'races.card13.desc': 'Participação',
    'races.card14.title': 'Brasileiro de Atletismo 2026',
    'races.card14.desc': 'Participação',
    'races.card15.title': 'Circuito Amazonense de Triathlon 2026',
    'races.card15.desc': '4º geral',
    'races.card15.place': '4º',
    'races.card20.title': 'Troféu Brasil de Triathlon 2026, Short',
    'races.card20.desc': '1º lugar, categoria 12 a 14 anos, 1:21:32',
    'races.card20.place': '1º',
    'races.card16.title': 'Ranking Nacional de Triathlon',
    'races.card16.desc': '6º lugar, categoria Youth',
    'races.card16.place': '6º',
    'races.card17.title': 'Jogos Escolares do Amazonas (JEAS) 2026, Ciclismo',
    'races.card17.desc': 'Campeão',
    'races.card17.place': '1º',
    'races.card18.title': 'Jogos Escolares do Amazonas (JEAS) 2026, Atletismo 2000 m',
    'races.card18.desc': 'Campeão',
    'races.card18.place': '1º',
    'races.card19.title': 'Jogos Escolares do Amazonas (JEAS) 2025, Ciclismo',
    'races.card19.desc': 'Campeão',
    'races.card19.place': '1º',
    'races.card4.place': '1º',
    'races.card5.place': '51º',
    'races.card6.place': '7º',
    'races.card7.place': '3º',
    'races.card8.place': '2º',
    'races.card9.place': '8º',
    'races.card10.place': '8º',
    'races.card11.place': '8º',
    'races.table.title': 'Resumo dos resultados',
    'races.table.prova': 'Prova',
    'races.table.modalidade': 'Modalidade',
    'races.table.resultado': 'Resultado',
    'races.progress.title': 'Evolução de colocação, Copa Norte Nordeste',
    'races.progress.circuito': 'Circuito',
    'races.progress.resistencia': 'Resistência',
    'races.progress.crono': 'Contra-relógio',
    'races.progress.aria': 'Copa Norte Nordeste, de 2025 para 2026: Circuito de 8º para 7º, Resistência de 8º para 3º, Contra-relógio de 8º para 2º',
    'races.progress.v1': '8º',
    'races.progress.v2': '8º',
    'races.progress.v3': '8º',
    'races.progress.v4': '7º',
    'races.progress.v5': '3º',
    'races.progress.v6': '2º',

    'gallery.eyebrow': 'Galeria',
    'gallery.title': 'Provas e treinos',

    'social.eyebrow': 'Acompanhe o João',
    'social.title': 'Treinos e provas no Instagram e no Strava',

    'supporters.eyebrow': 'Apoiadores',
    'kpis.title': 'Números',
    'kpis.k1': 'Títulos brasileiros',
    'kpis.k2': 'Pódios',
    'kpis.k3': 'Provas nacionais em 2026',
    'kpis.k4': 'Anos no esporte',
    'supporters.title': 'Quem apoia o João',
    'supporters.goldLabel': 'Patrocinadores Master',
    'supporters.goldHint': 'Conheça',
    'supporters.otherLabel': 'Apoiadores',
    'supporters.logoAlt': 'Capacete & Cia, apoiador',
    'supporters.logo2Alt': 'Atlética Nacional, apoiadora',
    'supporters.logo3Alt': 'Raphaella Cabral Nutricionista, apoiadora',
    'supporters.logo4Alt': '#Esportes com Jesus, apoiador',
    'supporters.logo5Alt': 'NAT Turismo, apoiador',
    'supporters.logo6Alt': 'Freire Oftalmologia, apoiadora',
    'supporters.logo7Alt': 'Impolut, apoiadora',
    'supporters.logo8Alt': 'Yeshua Hortifruti, apoiadora',
    'supporters.logo9Alt': 'Medinova, apoiadora',
    'supporters.ctaText': 'Quer ver a marca da sua empresa aqui também?',
    'supporters.ctaBtn': 'Quero apoiar',

    'cta.title': 'Quer apoiar o João?',
    'cta.btn': 'Quero apoiar',
    'footer.whatsapp': 'WhatsApp',
    'footer.note': 'Todo contato de apoio é intermediado pelo responsável do atleta.',
    'footer.navLabel': 'Navegue',
    'footer.madeBy': 'Desenvolvido por',
    'footer.followLabel': 'Acompanhe',

    'modal.closeLabel': 'Fechar',
    'modal.title': 'Seja um apoiador do João',
    'modal.sub': 'Preencha os dados abaixo e o responsável pelo atleta entrará em contato.',
    'modal.labelTipo': 'Você é',
    'modal.tipoPessoa': 'Pessoa física',
    'modal.tipoEmpresa': 'Empresa',
    'modal.labelEmpresa': 'Empresa/Marca (opcional)',
    'modal.labelNomePF': 'Nome (opcional)',
    'modal.labelEmail': 'E-mail',
    'modal.labelTelefone': 'Telefone',
    'modal.labelMensagem': 'Mensagem',
    'modal.placeholderMensagem': 'O que gostaria de oferecer: patrocínio financeiro, equipamento, inscrição em provas...',
    'modal.submitBtn': 'Enviar mensagem',
    'modal.formNote': 'Como João tem {{age}} anos, todo contato de apoio é intermediado por seu responsável.',
    'modal.successMsg': 'Mensagem enviada. O responsável do João vai entrar em contato.',
  },
  en: {
    'page.title': 'João Fuguete, Triathlon Athlete',
    'nav.sobre': 'About',
    'nav.trajetoria': 'Journey',
    'nav.provas': 'Races',
    'nav.galeria': 'Gallery',
    'nav.apoiadores': 'Supporters',
    'nav.cta': 'Become a supporter',
    'nav.menuLabel': 'Open menu',
    'nav.closeLabel': 'Close menu',
    'hero.ctaResults': 'See results',
    'torcida.btn': 'Join the cheer squad',
    'torcida.title': 'Join the cheer squad',
    'torcida.sub': 'Post it to your stories and tag João. On your phone, tap post and pick Instagram, then Stories.',
    'torcida.alt': 'Cheer squad art for João Fuguete at Troféu Brasil, December 13, 2026',
    'torcida.stories': 'Post to stories',
    'torcida.baixar': 'Download image',
    'cta.whatsapp': 'Chat on WhatsApp',
    'backToTop.label': 'Back to top',

    'hero.name': 'João <span>Fuguete</span>',
    'hero.tag': 'future is now',
    'hero.nextLabel': 'Latest result',
    'hero.caption': 'Manaus Tri finish line',
    'hero.side': 'road to the race',
    'hero.videoText': 'Follow the journey up close,<br>workout by workout.',
    'hero.videoLink': 'See the journey',
    'hero.inviteTitle': 'Troféu Brasil champion',
    'result.meta': 'Short Distance',
    'result.total': 'Total time',
    'result.swim': 'Swim',
    'result.bike': 'Bike',
    'result.run': 'Run',
    'result.transitions': 'Transitions: 2:37 and 1:31',
    'result.barAria': 'Time split: swim 18:02, transition 2:37, bike 36:25, transition 1:31, run 22:57',
    'hero.inviteStatLabel': 'Races completed',
    'hero.subtitle': 'Triathlon athlete, {{age}} years old, determination, discipline and passion for the sport, workout by workout, race by race.',
    'hero.ctaLink': 'Become a supporter',
    'hero.date': 'Sunday, December 13, 2026.',
    'hero.photoAlt': 'João celebrating as he crosses the Manaus Tri finish line',
    'hero.inviteStatPhotoAlt': 'João running along the lake during a race',
    'nextRace.badgeAlt': 'Brazilian School Games (JEBS)',

    'next.title': 'Next challenge: Brazilian Sprint Championship',
    'next.date': 'February 27, 2027, Cumbuco Beach, Caucaia (CE), Youth category',
    'countdown.days': 'Days',
    'countdown.hours': 'Hours',
    'countdown.min': 'Min',
    'countdown.sec': 'Sec',

    'stats.races.label': 'Races completed',
    'stats.podiums.label': 'Podium finishes',
    'stats.years.label': 'Years training',
    'stats.best.value': '1st',
    'stats.best.label': 'Brazilian Duathlon Champion',

    'about.eyebrow': 'Who is João',
    'about.photoAlt': 'João celebrating during a running race, wearing bib number 170',
    'about.title': 'Who I am',
    'about.p1': "João is {{age}} years old and found in triathlon a way to push his own limits, not anyone else's. Between swimming, cycling and running sessions, he balances a full school routine with a discipline many adults are still trying to learn.",
    'about.p2': 'At the 2025 North-Northeast Cup he finished 8th in all three races. In 2026 he came back and placed 7th, 3rd and 2nd.',
    'about.quote': '“I don\'t just compete against <em>others</em>. I compete against <em>yesterday\'s João</em>.”',
    'intro.a': 'João is {{age}} and trains',
    'intro.b': 'swimming,',
    'intro.c': 'cycling and',
    'intro.d': 'running, without letting school slip.',
    'feature.word': 'Champion',

    'trajectory.eyebrow': 'Journey',
    'trajectory.title': 'Journey',
    'trajectory.2021.title': 'Started cycling',
    'trajectory.2021.desc': 'First cycling training sessions.',
    'trajectory.2022.title': 'Started swimming',
    'trajectory.2022.desc': 'First swimming training sessions.',
    'trajectory.2023.title': 'Started running',
    'trajectory.2023.desc': 'First running training sessions.',
    'trajectory.2024.title': 'First official race',
    'trajectory.2024.desc': 'Raced in the youth category to learn the transitions between swim, bike and run.',
    'trajectory.2025.title': 'Joined the team',
    'trajectory.2025.desc': 'Started training with a coaching team and cut his times in all three disciplines.',
    'trajectory.2025b.title': 'Brazilian Duathlon Champion',
    'trajectory.2025c.title': 'JEAS cycling champion',
    'trajectory.2025b.desc': 'Won 1st place at the Brazilian Sprint Duathlon Championship, youth category, boys 12 years old.',
    'trajectory.2026.title': 'Brazilian School Games',
    'trajectory.2026b.title': 'JEAS cycling and track champion',
    'trajectory.2026c.title': '6th in the Brazilian National Triathlon Ranking, Youth',
    'trajectory.2026d.title': 'Troféu Brasil Triathlon champion',
    'trajectory.2026.desc': 'JEBS, youth category, in Brasília, in September.',

    'upcoming.eyebrow': 'Upcoming races and goals',
    'upcoming.title': "What's next",
    'upcoming.desc': 'The 2026/2027 goal is a top 3 national finish in the youth category.',
    'upcoming.card1.title': 'Troféu Brasil',
    'upcoming.card1.date': 'champion, 12 to 14 age group',
    'upcoming.card3.title': '2026/2027 Goal',
    'upcoming.card3.date': 'Top 3 nationally in the youth category',

    'races.eyebrow': 'Races',
    'races.title': 'Some results',
    'races.card4.title': '2025 Brazilian Sprint Duathlon',
    'races.card4.desc': '1st place, Youth category, boys 12',
    'races.card5.title': 'Brazilian Sprint Triathlon, Stage 3 (Indaiatuba)',
    'races.card5.desc': '51st overall, Category 6',
    'races.card6.title': '2026 North-Northeast Cup, Circuit',
    'races.card6.desc': '7th place, Youth category',
    'races.card7.title': '2026 North-Northeast Cup, Endurance',
    'races.card7.desc': '3rd place, Youth category',
    'races.card8.title': '2026 North-Northeast Cup, Time Trial',
    'races.card8.desc': '2nd place, Youth category',
    'races.card9.title': '2025 North-Northeast Cup, Circuit',
    'races.card9.desc': '8th place, Youth category',
    'races.card10.title': '2025 North-Northeast Cup, Endurance',
    'races.card10.desc': '8th place, Youth category',
    'races.card11.title': '2025 North-Northeast Cup, Time Trial',
    'races.card11.desc': '8th place, Youth category',
    'races.card12.title': '2026 Brazilian School Games (JEBS)',
    'races.card12.desc': 'Competed',
    'races.card13.title': '2026 Brazilian Sprint Triathlon (Vitória/ES)',
    'races.card13.desc': 'Competed',
    'races.card14.title': '2026 Brazilian Athletics Championship',
    'races.card14.desc': 'Competed',
    'races.card15.title': '2026 Amazonas Triathlon Circuit',
    'races.card15.desc': '4th overall',
    'races.card15.place': '4th',
    'races.card20.title': 'Troféu Brasil Triathlon 2026, Short',
    'races.card20.desc': '1st place, 12 to 14 age group, 1:21:32',
    'races.card20.place': '1st',
    'races.card16.title': 'Brazilian National Triathlon Ranking',
    'races.card16.desc': '6th place, Youth category',
    'races.card16.place': '6th',
    'races.card17.title': '2026 Amazonas School Games (JEAS), Cycling',
    'races.card17.desc': 'Champion',
    'races.card17.place': '1st',
    'races.card18.title': '2026 Amazonas School Games (JEAS), 2000 m Track',
    'races.card18.desc': 'Champion',
    'races.card18.place': '1st',
    'races.card19.title': '2025 Amazonas School Games (JEAS), Cycling',
    'races.card19.desc': 'Champion',
    'races.card19.place': '1st',
    'races.card4.place': '1st',
    'races.card5.place': '51st',
    'races.card6.place': '7th',
    'races.card7.place': '3rd',
    'races.card8.place': '2nd',
    'races.card9.place': '8th',
    'races.card10.place': '8th',
    'races.card11.place': '8th',
    'races.table.title': 'Results summary',
    'races.table.prova': 'Race',
    'races.table.modalidade': 'Discipline',
    'races.table.resultado': 'Result',
    'races.progress.title': 'Placement progress, North-Northeast Cup',
    'races.progress.circuito': 'Circuit',
    'races.progress.resistencia': 'Endurance',
    'races.progress.crono': 'Time trial',
    'races.progress.aria': 'North-Northeast Cup, 2025 to 2026: Circuit from 8th to 7th, Endurance from 8th to 3rd, Time trial from 8th to 2nd',
    'races.progress.v1': '8th',
    'races.progress.v2': '8th',
    'races.progress.v3': '8th',
    'races.progress.v4': '7th',
    'races.progress.v5': '3rd',
    'races.progress.v6': '2nd',

    'gallery.eyebrow': 'Gallery',
    'gallery.title': 'Races and training',

    'social.eyebrow': 'Follow João',
    'social.title': 'Training and races on Instagram and Strava',

    'supporters.eyebrow': 'Supporters',
    'kpis.title': 'Numbers',
    'kpis.k1': 'Brazilian titles',
    'kpis.k2': 'Podiums',
    'kpis.k3': 'National races in 2026',
    'kpis.k4': 'Years in the sport',
    'supporters.title': 'Who backs João',
    'supporters.goldLabel': 'Master Sponsors',
    'supporters.goldHint': 'Learn more',
    'supporters.otherLabel': 'Supporters',
    'supporters.logoAlt': 'Capacete & Cia, supporter',
    'supporters.logo2Alt': 'Atlética Nacional, supporter',
    'supporters.logo3Alt': 'Raphaella Cabral Nutricionista, supporter',
    'supporters.logo4Alt': '#Esportes com Jesus, supporter',
    'supporters.logo5Alt': 'NAT Turismo, supporter',
    'supporters.logo6Alt': 'Freire Oftalmologia, supporter',
    'supporters.logo7Alt': 'Impolut, supporter',
    'supporters.logo8Alt': 'Yeshua Hortifruti, supporter',
    'supporters.logo9Alt': 'Medinova, supporter',
    'supporters.ctaText': 'Want to see your brand here too?',
    'supporters.ctaBtn': 'I want to support',

    'cta.title': 'Want to back João?',
    'cta.btn': 'I want to support',
    'footer.whatsapp': 'WhatsApp',
    'footer.note': "All sponsorship contact is handled through the athlete's legal guardian.",
    'footer.navLabel': 'Explore',
    'footer.madeBy': 'Built by',
    'footer.followLabel': 'Follow',

    'modal.closeLabel': 'Close',
    'modal.title': 'Become a supporter of João',
    'modal.sub': "Fill in the details below and the athlete's guardian will get in touch.",
    'modal.labelTipo': 'You are',
    'modal.tipoPessoa': 'An individual',
    'modal.tipoEmpresa': 'A company',
    'modal.labelEmpresa': 'Company/Brand (optional)',
    'modal.labelNomePF': 'Name (optional)',
    'modal.labelEmail': 'Email',
    'modal.labelTelefone': 'Phone',
    'modal.labelMensagem': 'Message',
    'modal.placeholderMensagem': 'What you would like to offer: financial sponsorship, equipment, race entry fees...',
    'modal.submitBtn': 'Send message',
    'modal.formNote': "As João is {{age}} years old, all sponsorship contact is handled through his legal guardian.",
    'modal.successMsg': "Message sent. João's guardian will get in touch.",
  },
};

const langButtons = document.querySelectorAll('.lang-btn');

// Idade calculada a partir da data de nascimento, sempre atualizada
const BIRTHDATE = new Date('2012-06-21T00:00:00');
function calcAge() {
  const now = new Date();
  let age = now.getFullYear() - BIRTHDATE.getFullYear();
  const hadBirthdayThisYear =
    now.getMonth() > BIRTHDATE.getMonth() ||
    (now.getMonth() === BIRTHDATE.getMonth() && now.getDate() >= BIRTHDATE.getDate());
  if (!hadBirthdayThisYear) age -= 1;
  return age;
}
const AGE = calcAge();

function applyLanguage(lang) {
  const dict = translations[lang];
  if (!dict) return;

  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en-US';
  document.title = dict['page.title'];

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) el.innerHTML = dict[key].replace(/\{\{age\}\}/g, AGE);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key] !== undefined) el.placeholder = dict[key];
  });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => {
    const key = el.dataset.i18nAlt;
    if (dict[key] !== undefined) el.alt = dict[key];
  });
  document.querySelectorAll('[data-i18n-aria-label]').forEach(el => {
    const key = el.dataset.i18nAriaLabel;
    if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
  });

  langButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.lang === lang));
  localStorage.setItem('joao-lang', lang);
}

langButtons.forEach(btn => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

applyLanguage(localStorage.getItem('joao-lang') || 'pt');
