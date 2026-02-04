// Анімації при скролі
document.addEventListener('DOMContentLoaded', function() {
    // Слайдер для героя
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;
    
    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        slides[index].classList.add('active');
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }
    
    // Автоперемикання слайдів
    if (slides.length > 1) {
        setInterval(nextSlide, 5000);
    }
    
    // Анімація елементів при скролі
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.animate-on-scroll');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                element.classList.add('visible');
            }
        });
    };
    
    // Фільтрація галереї
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Видалити активний клас з усіх кнопок
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Додати активний клас до поточної кнопки
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
    
    // Таби для архівних фото
    const archiveTabs = document.querySelectorAll('.archive-tab');
    const archivePeriods = document.querySelectorAll('.archive-period');
    
    archiveTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Видалити активний клас з усіх табів
            archiveTabs.forEach(t => t.classList.remove('active'));
            // Додати активний клас до поточного таба
            this.classList.add('active');
            
            const periodId = this.getAttribute('data-period');
            
            // Сховати всі періоди
            archivePeriods.forEach(period => {
                period.classList.remove('active');
            });
            
            // Показати вибраний період
            const targetPeriod = document.getElementById(`period-${periodId}`);
            if (targetPeriod) {
                targetPeriod.classList.add('active');
                
                // Анімація для нових фото
                const newItems = targetPeriod.querySelectorAll('.archive-item');
                newItems.forEach((item, index) => {
                    item.style.animationDelay = `${index * 0.1}s`;
                    item.style.opacity = '0';
                    setTimeout(() => {
                        item.style.opacity = '1';
                    }, 100);
                });
            }
        });
    });
    
    // Перемикач меню для мобільних пристроїв
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            menuToggle.innerHTML = navMenu.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
    }
    
    // Закриття меню при кліку на посилання
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            if (menuToggle) {
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    });
    
    // Плавна навігація
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Зміна навігації при скролі
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        // Анімація елементів при скролі
        animateOnScroll();
        
        // Зміна стилю навігації
        if (window.scrollY > 100) {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.1)';
        }
    });
    
    // Ініціалізація анімацій при завантаженні сторінки
    animateOnScroll();
    
    // Паралакс ефект для героя
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        
        if (hero && window.innerWidth > 768) {
            hero.style.transform = `translateY(${scrolled * 0.4}px)`;
        }
    });
    
    // Ефект ховеру для карток
    const cards = document.querySelectorAll('.place-card, .info-card, .infra-card, .fact');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });
    
    // Ефект "старої фотографії" при кліку на архівні фото
    const archiveItems = document.querySelectorAll('.archive-item');
    archiveItems.forEach(item => {
        item.addEventListener('click', function() {
            this.classList.toggle('full-vintage');
        });
    });
    
    // Додатковий CSS для full-vintage
    const style = document.createElement('style');
    style.textContent = `
        .full-vintage img {
            filter: grayscale(100%) sepia(40%) contrast(90%) brightness(0.9) !important;
        }
        .full-vintage::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: repeating-linear-gradient(
                0deg,
                rgba(0,0,0,0.05) 0px,
                rgba(0,0,0,0.05) 1px,
                transparent 1px,
                transparent 3px
            );
            pointer-events: none;
            z-index: 2;
        }
        .full-vintage::after {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: radial-gradient(
                ellipse at center,
                transparent 0%,
                rgba(139, 115, 85, 0.1) 100%
            );
            pointer-events: none;
            z-index: 1;
        }
    `;
    document.head.appendChild(style);
    
    // Імітація завантаження даних
    console.log('Інформація про Великі Мости завантажена з:');
    console.log('- Вікіпедія');
    console.log('- Державний архів Львівської області');
    console.log('- Фотоархів photo-lviv.in.ua');
    console.log('- Місцеві історичні джерела');
    console.log('- Фотографії з відкритих джерел');
});

// Функція для відкриття фотографії в повному розмірі
function openFullScreen(imageUrl, title, description) {
    const modal = document.createElement('div');
    modal.className = 'fullscreen-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close">&times;</button>
            <img src="${imageUrl}" alt="${title}">
            <div class="modal-info">
                <h3>${title}</h3>
                <p>${description}</p>
                <div class="modal-actions">
                    <button class="vintage-btn"><i class="fas fa-camera-retro"></i> Вінтажний ефект</button>
                    <a href="${imageUrl}" download class="download-btn"><i class="fas fa-download"></i> Завантажити</a>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Закриття модального вікна
    modal.querySelector('.modal-close').addEventListener('click', function() {
        document.body.removeChild(modal);
    });
    
    // Закриття при кліку поза контентом
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
    
    // Кнопка вінтажного ефекту
    const vintageBtn = modal.querySelector('.vintage-btn');
    const modalImage = modal.querySelector('img');
    let vintageActive = false;
    
    vintageBtn.addEventListener('click', function() {
        vintageActive = !vintageActive;
        if (vintageActive) {
            modalImage.style.filter = 'grayscale(100%) sepia(40%) contrast(90%) brightness(0.9)';
            vintageBtn.innerHTML = '<i class="fas fa-camera"></i> Звичайний вигляд';
        } else {
            modalImage.style.filter = 'none';
            vintageBtn.innerHTML = '<i class="fas fa-camera-retro"></i> Вінтажний ефект';
        }
    });
}

// Додаємо обробники кліків на фотографії
document.addEventListener('DOMContentLoaded', function() {
    const galleryImages = document.querySelectorAll('.gallery-item img, .archive-item img');
    galleryImages.forEach(img => {
        img.addEventListener('click', function() {
            const src = this.getAttribute('src');
            const alt = this.getAttribute('alt') || 'Фотографія Великих Мостів';
            const parent = this.closest('.archive-item, .gallery-item');
            let description = '';
            
            if (parent) {
                const overlay = parent.querySelector('.archive-overlay, .gallery-overlay');
                if (overlay) {
                    const titleElem = overlay.querySelector('h3, h4');
                    const descElem = overlay.querySelector('p');
                    description = titleElem ? titleElem.textContent + ' - ' : '';
                    description += descElem ? descElem.textContent : 'Історична фотографія Великих Мостів';
                }
            }
            
            openFullScreen(src, alt, description);
        });
    });
});

// Функція для зміни теми (світла/темна)
function toggleTheme() {
    const body = document.body;
    body.classList.toggle('dark-theme');
    
    // Збереження вибору теми
    if (body.classList.contains('dark-theme')) {
        localStorage.setItem('theme', 'dark');
    } else {
        localStorage.setItem('theme', 'light');
    }
}

// Завантаження збереженої теми
document.addEventListener('DOMContentLoaded', function() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
    }
});

// Додавання CSS для темної теми
const darkThemeCSS = `
    .dark-theme {
        background-color: #1a1a1a;
        color: #e0e0e0;
    }
    
    .dark-theme .section-title {
        color: #f0f0f0;
    }
    
    .dark-theme .section-subtitle {
        color: #b0b0b0;
    }
    
    .dark-theme .navbar {
        background-color: rgba(26, 26, 26, 0.95);
        border-bottom: 1px solid #333;
    }
    
    .dark-theme .nav-menu a {
        color: #e0e0e0;
    }
    
    .dark-theme .archive {
        background: #2a2520;
    }
    
    .dark-theme .archive-description {
        background: rgba(58, 51, 39, 0.7);
    }
    
    .dark-theme .fact {
        background: rgba(139, 115, 85, 0.1);
    }
`;

const styleElement = document.createElement('style');
styleElement.textContent = darkThemeCSS;
document.head.appendChild(styleElement);