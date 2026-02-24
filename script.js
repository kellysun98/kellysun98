// Language toggle
let currentLang = 'en';

function toggleLang() {
  currentLang = currentLang === 'en' ? 'zh' : 'en';
  applyLang();
  localStorage.setItem('lang', currentLang);
}

function applyLang() {
  const toggle = document.getElementById('lang-toggle');
  toggle.textContent = currentLang === 'en' ? '中文' : 'EN';

  document.documentElement.lang = currentLang === 'en' ? 'en' : 'zh-CN';

  document.querySelectorAll('[data-en][data-zh]').forEach(function(el) {
    var text = el.getAttribute('data-' + currentLang);
    el.innerHTML = text;
    // Hide elements that have empty content for the current language
    if (text === '') {
      el.style.display = 'none';
    } else {
      el.style.display = '';
    }
  });
}

// Mobile menu
function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('open');
}

// Close mobile menu on link click
document.querySelectorAll('.nav-links a').forEach(function(link) {
  link.addEventListener('click', function() {
    document.querySelector('.nav-links').classList.remove('open');
  });
});

// Restore saved language preference
(function() {
  var saved = localStorage.getItem('lang');
  if (saved === 'zh' || saved === 'en') {
    currentLang = saved;
  }
  applyLang();
})();

// Subtle scroll animation
var observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.timeline-item, .project-card, .edu-card, .honor-item, .pub-item').forEach(function(el) {
  el.classList.add('fade-in');
  observer.observe(el);
});
