<!-- start Simple Custom CSS and JS -->
<script type="text/javascript">


(function() {
    'use strict';
    
    window.addEventListener('load', function() {
        
        var hero = document.querySelector('.cine-hero');
        var aiSection = document.querySelector('.cine-ai');
        
        if (!hero) {
            console.log('⚠️ سکشن .cine-hero پیدا نشد');
            return;
        }
        
        // ═══════════════════════════════════════
        // 1. محو شدن اسلایدر هنگام اسکرول
        // ═══════════════════════════════════════
        
        hero.classList.add('is-fading');
        
        window.addEventListener('scroll', function() {
            var scrollY = window.pageYOffset;
            var heroHeight = hero.offsetHeight;
            
            if (heroHeight === 0) return;
            
            // محاسبه درصد اسکرول در محدوده اسلایدر
            var progress = Math.min(scrollY / heroHeight, 1);
            
            // opacity: از 1 به 0
            var opacity = 1 - progress;
            
            // scale: از 1 به 1.05 (زوم خفیف)
            var scale = 1 + (progress * 0.05);
            
            hero.style.setProperty('--hero-opacity', opacity);
            hero.style.setProperty('--hero-scale', scale);
            
        }, { passive: true });
        
        // ═══════════════════════════════════════
        // 2. ظاهر شدن سکشن دوم با Intersection Observer
        // ═══════════════════════════════════════
        
        if (aiSection) {
            var observer = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                    }
                });
            }, {
                threshold: 0.15
            });
            
            observer.observe(aiSection);
        }
        
        console.log('✅ Kersha Cinematic Scroll v20 loaded');
    });
})();
</script>
<!-- end Simple Custom CSS and JS -->
