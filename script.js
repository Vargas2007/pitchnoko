// Basic script for interactivity
document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Word of the Day Interaction
    const words = [
        { word: "K'õsi", meaning: "Cesta / Canasto (Símbolo de tejido)" },
        { word: "Ewandama", meaning: "Dios / Creador" },
        { word: "Dichar", meaning: "Niño / Niña" },
        { word: "Wounaan", meaning: "Gente / Personas" },
        { word: "Mëa", meaning: "Río" }
    ];

    const wordEl = document.getElementById('wounaan-word');
    const meaningEl = document.getElementById('word-meaning');
    const btn = document.getElementById('new-word-btn');

    if (btn) {
        btn.addEventListener('click', () => {
            const random = words[Math.floor(Math.random() * words.length)];
            wordEl.style.opacity = 0;
            meaningEl.style.opacity = 0;

            setTimeout(() => {
                wordEl.textContent = random.word;
                meaningEl.textContent = random.meaning;
                wordEl.style.opacity = 1;
                meaningEl.style.opacity = 1;
            }, 300);
        });

        // Add simple transition styles via JS or CSS (already handled by defaults? no, adding here)
        wordEl.style.transition = "opacity 0.3s ease";
        meaningEl.style.transition = "opacity 0.3s ease";
    }

    // Scroll Animations (Intersection Observer)
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
        observer.observe(el);
    });

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

});
