
document.addEventListener('DOMContentLoaded', () => {

    // MENU MOBILE
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            const isOpen = mainNav.classList.toggle('open');

            menuToggle.setAttribute('aria-expanded', String(isOpen));
            menuToggle.setAttribute(
                'aria-label',
                isOpen ? 'Fechar menu' : 'Abrir menu'
            );
        });

        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.setAttribute('aria-label', 'Abrir menu');
            });
        });

        document.addEventListener('click', event => {
            if (
                mainNav.classList.contains('open') &&
                !mainNav.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                mainNav.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.setAttribute('aria-label', 'Abrir menu');
            }
        });
    }

    // TEMA CLARO E ESCURO
    const toggleThemeBtn = document.getElementById('toggleTheme');

    function applyTheme(theme) {
        const isLight = theme === 'light';

        document.body.classList.toggle('light-mode', isLight);

        if (toggleThemeBtn) {
            toggleThemeBtn.textContent = isLight ? '🌙' : '☀️';

            toggleThemeBtn.setAttribute(
                'aria-label',
                isLight ? 'Ativar tema escuro' : 'Ativar tema claro'
            );

            toggleThemeBtn.setAttribute(
                'title',
                isLight ? 'Ativar tema escuro' : 'Ativar tema claro'
            );
        }

        document.querySelector('meta[name="theme-color"]')
            ?.setAttribute('content', isLight ? '#f3f6fa' : '#071426');
    }

    let savedTheme = 'dark';

    try {
        savedTheme = localStorage.getItem('portal-theme') || 'dark';
    } catch (error) {
        console.warn('Não foi possível recuperar o tema salvo.');
    }

    applyTheme(savedTheme);

    if (toggleThemeBtn) {
        toggleThemeBtn.addEventListener('click', () => {
            const newTheme = document.body.classList.contains('light-mode')
                ? 'dark'
                : 'light';

            applyTheme(newTheme);

            try {
                localStorage.setItem('portal-theme', newTheme);
            } catch (error) {
                console.warn('Não foi possível salvar a preferência de tema.');
            }
        });
    }

    // FILTRO DE MODALIDADES
    const filterButtons = document.querySelectorAll('.filter-btn');
    const sportCards = document.querySelectorAll('.sport-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const selectedFilter = button.dataset.filter;

            filterButtons.forEach(item => {
                item.classList.remove('active');
                item.setAttribute('aria-pressed', 'false');
            });

            button.classList.add('active');
            button.setAttribute('aria-pressed', 'true');

            sportCards.forEach(card => {
                const category = card.dataset.category;

                const shouldShow =
                    selectedFilter === 'todos' ||
                    category === selectedFilter;

                card.hidden = !shouldShow;
            });
        });

        button.setAttribute(
            'aria-pressed',
            String(button.classList.contains('active'))
        );
    });

    // NAVEGAÇÃO SUAVE
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', event => {
            const targetId = link.getAttribute('href');

            if (!targetId || targetId === '#') return;

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // FORMULÁRIO DEMONSTRATIVO
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');

    if (contactForm && formFeedback) {
        contactForm.addEventListener('submit', event => {
            event.preventDefault();

            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }

            formFeedback.textContent =
                'Formulário demonstrativo: nenhuma mensagem foi enviada.';

            contactForm.reset();
        });
    }

    // ANO AUTOMÁTICO NO RODAPÉ
    const currentYear = document.getElementById('currentYear');

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    // DESTAQUE DA NAVEGAÇÃO CONFORME A SEÇÃO
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.main-nav a');

    if ('IntersectionObserver' in window) {
        const sectionObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    navLinks.forEach(link => {
                        const isActive =
                            link.getAttribute('href') === `#${entry.target.id}`;

                        link.classList.toggle('active', isActive);
                    });
                }
            });
        }, {
            rootMargin: '-30% 0px -60% 0px'
        });

        sections.forEach(section => {
            sectionObserver.observe(section);
        });
    }
    // Acessibilidade: abrir notícias pelo teclado
    document.querySelectorAll('.news-card[role="link"]').forEach(card => {
        card.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                card.click();
            }
        });
    });
});
