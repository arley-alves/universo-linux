// Aguarda o DOM carregar completamente
document.addEventListener('DOMContentLoaded', function() {
  
  // ==================== BOTÃO VOLTAR AO TOPO ====================
  const backBtn = document.getElementById('backToTopBtn');
  
  // Função para mostrar/ocultar o botão baseado no scroll
  function checkScroll() {
    if (window.scrollY > 400) {
      backBtn.classList.add('show');
    } else {
      backBtn.classList.remove('show');
    }
  }
  
  // Função para scroll suave ao topo
  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
  
  // Adiciona eventos
  window.addEventListener('scroll', checkScroll);
  if (backBtn) {
    backBtn.addEventListener('click', scrollToTop);
  }
  
  // ==================== SCROLL SUAVE PARA LINKS DO MENU ====================
  const navLinks = document.querySelectorAll('nav a[href^="#"]');
  
  navLinks.forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      const targetElement = document.getElementById(targetId);
      
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        // Atualizar a URL sem recarregar a página
        history.pushState(null, null, `#${targetId}`);
      }
    });
  });
  
  // ==================== ANIMAÇÃO EXTRA (OPCIONAL) ====================
  // Adiciona classe para fade-in nas seções ao scroll (efeito sutil)
  const sections = document.querySelectorAll('section, article');
  
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  // Configura estado inicial e observa cada seção
  sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(section);
  });
  
  // Console para confirmar que o JS carregou (apenas desenvolvimento)
  console.log('✅ Wiki Linux carregada — JavaScript ativo, scroll suave e botão dinâmico funcionando!');
  
  // Inicializa verificação do scroll
  checkScroll();
});