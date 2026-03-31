const homeTexts = {
    "title": "Smartte Technology | Inteligência aplicada para transformar negócios",
    "nav.home": "Início",
    "nav.solutions": "Soluções",
    "nav.platforms": "Plataformas",
    "nav.company": "Empresa",
    "nav.contact": "Contato",
    "nav.login": "Acessar Sistema",
    "hero.title": "INTELIGÊNCIA APLICADA PARA <br>TRANSFORMAR NEGÓCIOS.",
    "hero.subtitle": "Smartte Technology é uma empresa de base tecnológica especializada em estruturar, otimizar e escalar operações por meio de soluções inteligentes, consultoria estratégica e desenvolvimento de novos negócios.",
    "hero.btn": "DESCUBRA SOLUÇÕES",
    "feature.1.title": "CONSULTORIA ESPECIALIZADA",
    "feature.1.desc": "Implemente, estruture ou escale o seu negócio na área de meios de pagamento, autenticação forte, assinaturas digitais e smartcards",
    "feature.2.title": "SMARTTE CARE SYSTEM",
    "feature.2.desc": "Uma solução completa para a o controle e gestão de manutenção em clínicas odontológicas e estéticas.",
    "feature.3.title": "DESENVOLVIMENTO DE NEGÓCIOS",
    "feature.3.desc": "Nossa expertise aplicada à construção e crescimento do seu negócio digital.",
    "footer.copy": "&copy; 2026 Smartte Technology. Todos os direitos reservados."
};

document.addEventListener("DOMContentLoaded", () => {
    // Define o título da página
    if (homeTexts["title"]) {
        document.title = homeTexts["title"];
    }

    // Preenche os elementos com a propriedade data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (homeTexts[key]) {
            // Se o texto contiver HTML (como <br> ou entidades como &copy;), renderizamos como innerHTML
            if (homeTexts[key].includes('<') || homeTexts[key].includes('&')) {
                el.innerHTML = homeTexts[key];
            } else {
                el.textContent = homeTexts[key];
            }
        }
    });
});
