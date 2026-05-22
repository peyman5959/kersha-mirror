<!-- start Simple Custom CSS and JS -->
<script type="text/javascript">
// ========== تنظیمات اولیه ==========
document.addEventListener('DOMContentLoaded', function() {
  console.log('✅ Script loaded successfully');
  
  // اضافه کردن کلاس js-loaded به body
  document.body.classList.add('js-loaded');
  
  // بازیابی تم ذخیره شده
  const savedTheme = localStorage.getItem('theme');
  const moonIcon = document.getElementById('moonIcon');
  const sunIcon = document.getElementById('sunIcon');
  const themeText = document.getElementById('themeText');
  
  if (savedTheme === 'day') {
    document.body.classList.add('day-mode');
    if (moonIcon) moonIcon.style.display = 'none';
    if (sunIcon) sunIcon.style.display = 'block';
    if (themeText) themeText.textContent = 'حالت شب';
    console.log('🌞 Day mode activated from localStorage');
  } else {
    console.log('🌙 Night mode (default)');
  }
  
  // ========== انیمیشن Fade-In ==========
  const fadeElements = document.querySelectorAll('.fade-in');
  console.log('📦 Found', fadeElements.length, 'fade-in elements');
  
  if (fadeElements.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          console.log('👁️ Element became visible:', entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });
    
    fadeElements.forEach(el => {
      observer.observe(el);
      console.log('🔍 Observing:', el);
    });
  }
});

// ========== تابع تغییر تم ==========
function toggleTheme() {
  console.log('🔄 Toggle theme called');
  
  const body = document.body;
  const moonIcon = document.getElementById('moonIcon');
  const sunIcon = document.getElementById('sunIcon');
  const themeText = document.getElementById('themeText');
  
  body.classList.toggle('day-mode');
  
  if (body.classList.contains('day-mode')) {
    localStorage.setItem('theme', 'day');
    if (moonIcon) moonIcon.style.display = 'none';
    if (sunIcon) sunIcon.style.display = 'block';
    if (themeText) themeText.textContent = 'حالت شب';
    console.log('✅ Switched to DAY mode');
  } else {
    localStorage.setItem('theme', 'night');
    if (moonIcon) moonIcon.style.display = 'block';
    if (sunIcon) sunIcon.style.display = 'none';
    if (themeText) themeText.textContent = 'حالت روز';
    console.log('✅ Switched to NIGHT mode');
  }
}
</script>
<!-- end Simple Custom CSS and JS -->
