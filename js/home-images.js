const homeImages = {
    "nav.logo": {
        src: "assets/logo-smartte.png",
        alt: "Logo Smartte Technology"
    },
    "hero.image": {
        src: "assets/hero-tech.png",
        alt: "Nós de Tecnologia"
    },
    "feature.1.icon": {
        src: "assets/consultoria.png",
        alt: "Ícone Consultoria"
    },
    "feature.2.icon": {
        src: "assets/smartte-care.png",
        alt: "Ícone Smartte Care"
    },
    "feature.3.icon": {
        src: "assets/negocios.png",
        alt: "Ícone Negócios"
    },
    "footer.logo": {
        src: "assets/logo-smartte.png",
        alt: "Logo Smartte Technology"
    }
};

document.addEventListener("DOMContentLoaded", () => {
    // Preenche as imagens com a propriedade data-img
    document.querySelectorAll('img[data-img]').forEach(img => {
        const key = img.getAttribute('data-img');
        if (homeImages[key]) {
            if (homeImages[key].src) {
                img.src = homeImages[key].src;
            }
            if (homeImages[key].alt) {
                img.alt = homeImages[key].alt;
            }
        }
    });
});
