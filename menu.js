/* CONFIGURAÇÃO DOS BOTÕES DO MENU
   Para adicionar um novo botão futuramente, basta incluir um novo objeto aqui:
   { page: "nova.html", id: "menuNova", pt: "Nova Página", en: "New Page" }
   O ícone será buscado automaticamente em: assets/icons/<nome_sem_html>_icon.png */
const MENU_ITEMS = [
  { page: "index.html",     id: "menuHome",     pt: "Início",          en: "Home" },
  { page: "anidex.html",     id: "menuAnidex",   pt: "Anidex",          en: "Anidex" },
  { page: "moves.html",      id: "menuMoves",    pt: "Lista de Moves",  en: "Moves List" },
  { page: "calculator.html", id: "menuCalc",     pt: "Calculadora",     en: "Calculator" },
  { page: "items.html",      id: "menuItems",    pt: "Itens",           en: "Items" },
  { page: "maps.html",       id: "menuMaps",     pt: "Mapas",           en: "Maps" },
  { page: "trainer.html",    id: "menuTrainers", pt: "Treinadores",     en: "Trainers" },
  { page: "update-log.html", id: "menuUpdate",   pt: "Update Log",      en: "Update Log" }
];

/* CARREGAMENTO DO MENU */
fetch("menu.html")
  .then(res => res.text())
  .then(html => {
    // "afterbegin" garante que o menu seja o primeiro elemento do body,
    // evitando que herde larguras de containers de conteúdo da página.
    document.body.insertAdjacentHTML("afterbegin", html);
    initMenu();
  })
  .catch(err => console.error("Erro ao carregar o menu:", err));

function getLang() {
  return localStorage.getItem("siteLang") || "pt";
}

function getIconPath(page) {
  const pageName = page.replace(/\.html$/i, "");
  return `assets/icons/${pageName}_icon.png`;
}

function initMenu() {
  const openMenu  = document.getElementById("openMenu");
  const closeMenu = document.getElementById("closeMenu");
  const sideMenu  = document.getElementById("sideMenu");
  const overlay   = document.getElementById("menuOverlay");

  if (openMenu && closeMenu && sideMenu && overlay) {

    // Função para fechar o menu e liberar o scroll
    const closeSideMenu = () => {
      sideMenu.classList.remove("active");
      overlay.classList.remove("active");
      document.body.classList.remove("no-scroll");
    };

    // Função para abrir o menu e travar o scroll
    openMenu.onclick = () => {
      sideMenu.classList.add("active");
      overlay.classList.add("active");
      document.body.classList.add("no-scroll");
    };

    closeMenu.onclick = closeSideMenu;
    overlay.onclick   = closeSideMenu;

    // Fecha o menu se a tecla Esc for pressionada
    document.addEventListener('keydown', (e) => {
      if (e.key === "Escape") closeSideMenu();
    });
  }

  setActivePage();
  window.updateMenuLang(); // Traduz assim que carrega
}

/* MARCA PÁGINA ATUAL */
function setActivePage() {
  // Pega o nome do arquivo atual (ex: index.html)
  const current = location.pathname.split("/").pop() || "index.html";

  // Mapeamento dos IDs dos links (o logotipo não entra aqui pois não é mais um link)
  const pages = Object.fromEntries(MENU_ITEMS.map(item => [item.page, item.id]));

  // Remove classes active de todos os links para evitar duplicidade
  document.querySelectorAll(".side-menu a").forEach(link => link.classList.remove("active"));

  if (pages[current]) {
    const activeElement = document.getElementById(pages[current]);
    if (activeElement) activeElement.classList.add("active");
  }
}

/* TRADUÇÃO DO MENU */
window.updateMenuLang = function() {
  const lang = getLang();

  MENU_ITEMS.forEach(item => {
    const element = document.getElementById(item.id);
    if (element && item[lang] !== undefined) {
      const iconSrc = getIconPath(item.page);
      // Mantém o ícone à esquerda e o texto traduzido alinhado
      element.innerHTML = `<img src="${iconSrc}" alt="" class="menu-icon" aria-hidden="true"><span class="menu-label">${item[lang]}</span>`;
    }
  });
};

// Escuta mudanças no localStorage para trocar o idioma em tempo real
window.addEventListener('storage', (e) => {
  if (e.key === 'siteLang') {
    window.updateMenuLang();
  }
});
