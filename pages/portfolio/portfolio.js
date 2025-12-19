
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xkgdbqoj'; // Substitua pelo seu ID real

let currentLang = 'pt';
let currentSection = 'estudos';

const texts = {
  pt: {
    sidebar: {
      quemSou: 'Quem Sou',
      portfolio: 'Portfólio',
      contato: 'Fale Comigo',
      baixarCV: 'Baixar CV',
      temaClaro: '<i class="fa-solid fa-moon"></i> Tema Claro',
      temaEscuro: '<i class="fa-solid fa-sun"></i> Tema Escuro',
      idiomaBtn: '<i class="fa-solid fa-language"></i> English'
    },
    estudos: `
      <h2 class="reveal" style="--d:0s">Quem Sou</h2>
      <p class="reveal" style="--d:.1s"><strong>Leonardo Augusto Soares</strong>, 17 anos.</p>
      <p class="reveal" style="--d:.2s">
        Atualmente atuo como <strong>Jovem Aprendiz em Engenharia de Produto</strong> na <strong>APTIV</strong>, realizando análises técnicas de desenhos de peças e suporte aos processos de desenvolvimento.
        Tenho grande interesse por tecnologia e programação, com foco em <strong>Front-end</strong>, <strong>Back-end</strong> e <strong>automações</strong>.
      </p>
      <p class="reveal" style="--d:.3s">
        Meu objetivo é evoluir como desenvolvedor, aplicando boas práticas e criando soluções eficientes para projetos inovadores.
      </p>
      <div class="chips reveal" style="--d:.4s">
        <span class="chip"><i class="fa-brands fa-html5"></i> HTML</span>
        <span class="chip"><i class="fa-brands fa-css3-alt"></i> CSS</span>
        <span class="chip"><i class="fa-brands fa-js"></i> JavaScript</span>
        <span class="chip"><i class="fa-solid fa-file-excel"></i> Excel VBA</span>
      </div>
    `,
    portfolioTitle: 'Portfólio',
    filter: `
      <div class="filter reveal" style="--d:.1s">
        <button onclick="filterProjects('all')">Todos</button>
        <button onclick="filterProjects('excel')">Excel</button>
        <button onclick="filterProjects('web')">Web</button>
      </div>
    `,
    cards: {
      excelDesc: 'Planilha com automação VBA para controle financeiro.',
      excelOpen: 'Abrir',
      webDesc: 'Formulários dinâmicos para cadastro.',
      webOpen: 'Abrir',
      certDesc: 'Gerador de certificados.',
      certOpen: 'Abrir'
    },
    contatoTitle: 'Fale Comigo',
    contatoLabels: { nome: 'Nome', email: 'E-mail', assunto: 'Assunto', mensagem: 'Mensagem', enviar: 'Enviar' }
  },
  en: {
    sidebar: {
      quemSou: 'About Me',
      portfolio: 'Portfolio',
      contato: 'Contact Me',
      baixarCV: 'Download CV',
      temaClaro: '<i class="fa-solid fa-moon"></i> Light Theme',
      temaEscuro: '<i class="fa-solid fa-sun"></i> Dark Theme',
      idiomaBtn: '<i class="fa-solid fa-language"></i> Português'
    },
    estudos: `
      <h2 class="reveal" style="--d:0s">About Me</h2>
      <p class="reveal" style="--d:.1s"><strong>Leonardo Augusto Soares</strong>, 17 years old.</p>
      <p class="reveal" style="--d:.2s">
        Currently working as a <strong>Junior Apprentice in Product Engineering</strong> at <strong>APTIV</strong>, performing technical analysis of part drawings and supporting development processes.
        Passionate about technology and programming, focused on <strong>Front-end</strong>, <strong>Back-end</strong>, and <strong>automation</strong>.
      </p>
      <p class="reveal" style="--d:.3s">
        My goal is to grow as a developer, applying best practices and creating efficient solutions for innovative projects.
      </p>
      <div class="chips reveal" style="--d:.4s">
        <span class="chip"><i class="fa-brands fa-html5"></i> HTML</span>
        <span class="chip"><i class="fa-brands fa-css3-alt"></i> CSS</span>
        <span class="chip"><i class="fa-brands fa-js"></i> JavaScript</span>
        <span class="chip"><i class="fa-solid fa-file-excel"></i> Excel VBA</span>
      </div>
    `,
    portfolioTitle: 'Portfolio',
    filter: `
      <div class="filter reveal" style="--d:.1s">
        <button onclick="filterProjects('all')">All</button>
        <button onclick="filterProjects('excel')">Excel</button>
        <button onclick="filterProjects('web')">Web</button>
      </div>
    `,
    cards: {
      excelDesc: 'Spreadsheet with VBA automation for financial control.',
      excelOpen: 'Open',
      webDesc: 'Dynamic forms for registration.',
      webOpen: 'Open',
      certDesc: 'Certificate generator.',
      certOpen: 'Open'
    },
    contatoTitle: 'Contact Me',
    contatoLabels: { nome: 'Name', email: 'Email', assunto: 'Subject', mensagem: 'Message', enviar: 'Send' }
  }
};

// Loader
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (loader) loader.style.display = 'none';
});

// Scroll suave
document.querySelectorAll('.sidebar li').forEach(item => {
  item.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

// Modo Claro/Escuro
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-theme');
  const tside = texts[currentLang].sidebar;
  themeToggle.innerHTML = document.body.classList.contains('light-theme')
    ? tside.temaEscuro
    : tside.temaClaro;
});

// Reveal Observer
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

function initReveal(scope = document) {
  scope.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
}

// Renderiza conteúdo dinâmico
function showContent(section) {
  currentSection = section;
  const t = texts[currentLang];
  const contentArea = document.getElementById('content-area');
  let html = '';

  if (section === 'estudos') {
    html = t.estudos;
  } else if (section === 'projetos') {
    html = `
      <h2 class="reveal" style="--d:0s">${t.portfolioTitle}</h2>
      ${t.filter}
      <div class="cards">
        <div class="card reveal" data-tech="excel" style="--d:.05s">
          <div class="top"><div class="icon"><i class="fa-solid fa-file-excel"></i></div><h3>Financial Control</h3></div>
          <p>${t.cards.excelDesc}</p>
          <div class="chips">
            <span class="chip"><i class="fa-solid fa-file-excel"></i> Excel</span>
            <span class="chip"><i class="fa-solid fa-code"></i> VBA</span>
          </div>
          <div class="actions">
            <button onclick="window.open('https://github.com/usuario/meus-projetos-vba/raw/main/controle-financeiro.xlsx')">
              <i class="fa-solid fa-download"></i> ${t.cards.excelOpen}
            </button>
          </div>
        </div>
        <div class="card reveal" data-tech="web" style="--d:.15s">
          <div class="top"><div class="icon"><i class="fa-solid fa-clipboard-list"></i></div><h3>Forms</h3></div>
          <p>${t.cards.webDesc}</p>
          <div class="chips">
            <span class="chip"><i class="fa-brands fa-html5"></i> HTML</span>
            <span class="chip"><i class="fa-brands fa-css3-alt"></i> CSS</span>
            <span class="chip"><i class="fa-brands fa-js"></i> JavaScript</span>
          </div>
          <div class="actions">
            <button onclick="window.open('https://formulario-leonardo.netlify.app')">
              <i class="fa-solid fa-up-right-from-square"></i> ${t.cards.webOpen}
            </button>
          </div>
        </div>
        <div class="card reveal" data-tech="web" style="--d:.15s">
          <div class="top"><div class="icon"><i class="fa-solid fa-clipboard-list"></i></div><h3>Gerador Certificado</h3></div>
          <p>${t.cards.certDesc}</p>
          <div class="chips">
            <span class="chip"><i class="fa-brands fa-html5"></i> HTML</span>
            <span class="chip"><i class="fa-brands fa-css3-alt"></i> CSS</span>
            <span class="chip"><i class="fa-brands fa-js"></i> TypeScript</span>
            <span class="chip"><i class="fa-brands fa-angular"></i> Angular</span>
          </div>
          <div class="actions">
            <button onclick="window.open('https://geradorcertificado-leonardo.netlify.app')">
              <i class="fa-solid fa-up-right-from-square"></i> ${t.cards.certOpen}
            </button>
          </div>
        </div>
      </div>
    `;
  } else if (section === 'contato') {
    html = `
      <div class="form-card reveal" style="--d:0s">
        <h2 class="form-title"><i class="fa-solid fa-paper-plane"></i> ${t.contatoTitle}</h2>
        <form id="contact-form" class="form-grid">
          <div class="form-group"><label for="name"><i class="fa-solid fa-user"></i> ${t.contatoLabels.nome}</label><input type="text" id="name" name="name" required /></div>
          <div class="form-group"><label for="email"><i class="fa-solid fa-envelope"></i> ${t.contatoLabels.email}</label><input type="email" id="email" name="email" required /></div>
          <div class="form-group full"><label for="subject"><i class="fa-solid fa-heading"></i> ${t.contatoLabels.assunto}</label><input type="text" id="subject" name="subject" required /></div>
          <div class="form-group full"><label for="message"><i class="fa-solid fa-comment-dots"></i> ${t.contatoLabels.mensagem}</label><textarea id="message" name="message" required></textarea></div>
          <input type="hidden" name="_subject" value="Novo contato do portfólio" />
          <input type="text" name="_gotcha" hidden />
          <div class="form-actions full"><button type="submit"><i class="fa-solid fa-paper-plane"></i> ${t.contatoLabels.enviar}</button><span class="status" id="form-status"></span></div>
        </form>
      </div>
      <div class="social-icons">
  <a href="https://www.linkedin.com/in/leonardo-soares-57a19039b/" target="_blank" class="linkedin">
    <i class="fab fa-linkedin fa-2x"></i>
  </a>
  <a href="https://github.com/soarezzgzs" target="_blank" class="github">
    <i class="fab fa-github fa-2x"></i>
  </a>
</div>
    `;
  }

  contentArea.style.opacity = 0;
  setTimeout(() => {
    contentArea.innerHTML = html;
    contentArea.style.opacity = 1;
    initReveal(contentArea);
    const form = document.getElementById('contact-form');
    if (form) attachFormspreeHandler(form);
  }, 200);
}

// Filtro de projetos
function filterProjects(tech) {
  document.querySelectorAll('.card').forEach(card => {
    card.style.display = (tech === 'all' || card.dataset.tech === tech) ? 'block' : 'none';
  });
}

// Formspree
function attachFormspreeHandler(form) {
  const status = document.getElementById('form-status');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = currentLang === 'pt' ? 'Enviando...' : 'Sending...';
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form)
      });
      if (res.ok) {
        status.textContent = currentLang === 'pt' ? 'Mensagem enviada! ✅' : 'Message sent! ✅';
        status.className = 'status success';
        form.reset();
      } else {
        status.textContent = currentLang === 'pt' ? 'Erro ao enviar. Tente novamente.' : 'Error sending. Try again.';
        status.className = 'status error';
      }
    } catch {
      status.textContent = currentLang === 'pt' ? 'Erro inesperado.' : 'Unexpected error.';
      status.className = 'status error';
    }
  });
}

// Alternar idioma e atualizar tudo na hora
const langToggleBtn = document.getElementById('lang-toggle');
langToggleBtn.addEventListener('click', () => {
  currentLang = currentLang === 'pt' ? 'en' : 'pt';
  const tside = texts[currentLang].sidebar;

  // Atualiza sidebar
  document.getElementById('menu-estudos').innerHTML = `<i class="fa-solid fa-user"></i> ${tside.quemSou}`;
  document.getElementById('menu-projetos').innerHTML = `<i class="fa-solid fa-briefcase"></i> ${tside.portfolio}`;
  document.getElementById('menu-contato').innerHTML = `<i class="fa-solid fa-comments"></i> ${tside.contato}`;
  document.querySelector('.sidebar-footer .btn-cv').innerHTML = `<i class="fa-solid fa-file-arrow-down"></i> ${tside.baixarCV}`;
  langToggleBtn.innerHTML = tside.idiomaBtn;

  // Atualiza botão de tema
  themeToggle.innerHTML = document.body.classList.contains('light-theme') ? tside.temaEscuro : tside.temaClaro;

  // Re-renderiza seção atual
  showContent(currentSection);
});

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
  initReveal(document);
  showContent(currentSection);
});
