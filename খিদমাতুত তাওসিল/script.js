 // DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.navbar')) {
            navMenu.classList.remove('active');
        }
    });
    
    // Language Switcher
    const langBtns = document.querySelectorAll('.lang-btn');
    
    // Set initial language from localStorage or default to Bengali
    let currentLang = localStorage.getItem('selectedLang') || 'bn';
    
    // Function to update page language
    function updateLanguage(lang) {
        // Update active button
        langBtns.forEach(btn => {
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        
        // Update page direction for Arabic
        if (lang === 'ar') {
            document.body.style.direction = 'rtl';
            document.documentElement.lang = 'ar';
        } else {
            document.body.style.direction = 'ltr';
            document.documentElement.lang = lang;
        }
        
        // Update all elements with data-lang attribute
        document.querySelectorAll('[data-lang]').forEach(element => {
            try {
                const translations = JSON.parse(element.getAttribute('data-lang'));
                if (translations[lang]) {
                    if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA' || element.tagName === 'SELECT') {
                        element.value = translations[lang];
                    } else {
                        element.textContent = translations[lang];
                    }
                }
            } catch (e) {
                console.error('Error parsing translations:', e);
            }
        });
        
        // Update all placeholder attributes
        document.querySelectorAll('[data-lang-placeholder]').forEach(element => {
            try {
                const translations = JSON.parse(element.getAttribute('data-lang-placeholder'));
                if (translations[lang]) {
                    element.placeholder = translations[lang];
                }
            } catch (e) {
                console.error('Error parsing placeholder translations:', e);
            }
        });
        
        // Update page title
        const titleElement = document.querySelector('title');
        if (titleElement && titleElement.getAttribute('data-lang')) {
            try {
                const titleTranslations = JSON.parse(titleElement.getAttribute('data-lang'));
                if (titleTranslations[lang]) {
                    document.title = titleTranslations[lang];
                }
            } catch (e) {
                console.error('Error parsing title translations:', e);
            }
        }
        
        // Update alert messages based on language
        window.langMessages = {
            'bn': {
                'donationSuccess': 'দান করার জন্য আপনাকে ধন্যবাদ! শীঘ্রই আমরা আপনার সাথে যোগাযোগ করব।',
                'contactSuccess': 'আপনার বার্তা সফলভাবে পাঠানো হয়েছে! শীঘ্রই আমরা আপনার সাথে যোগাযোগ করব।',
                'videoAlert': 'ভিডিও প্লেয়ার খোলা হবে। বাস্তব প্রয়োগে এটি একটি ভিডিও প্লেয়ার চালু করবে।'
            },
            'en': {
                'donationSuccess': 'Thank you for your donation! We will contact you soon.',
                'contactSuccess': 'Your message has been sent successfully! We will contact you soon.',
                'videoAlert': 'Video player will open. In real implementation, this will launch a video player.'
            },
            'ar': {
                'donationSuccess': 'شكرا لك على تبرعك! سنتواصل معك قريبًا.',
                'contactSuccess': 'تم إرسال رسالتك بنجاح! سنتواصل معك قريبًا.',
                'videoAlert': 'سيتم فتح مشغل الفيديو. في التطبيق الحقيقي، سيتم تشغيل مشغل الفيديو.'
            }
        };
        
        // Save selected language to localStorage
        localStorage.setItem('selectedLang', lang);
        currentLang = lang;
    }
    
    // Initialize with current language
    updateLanguage(currentLang);
    
    // Add click event to language buttons
    langBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            updateLanguage(lang);
        });
    });
    
    // Gallery Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Update active tab button
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Show active tab content
            tabContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === tabId) {
                    content.classList.add('active');
                }
            });
        });
    });
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if open
                navMenu.classList.remove('active');
                
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Form Submissions
    const donationForm = document.getElementById('donationForm');
    const contactForm = document.getElementById('contactForm');
    
    if (donationForm) {
        donationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const message = window.langMessages?.[currentLang]?.donationSuccess || 'Thank you for your donation!';
            alert(message);
            this.reset();
        });
    }
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const message = window.langMessages?.[currentLang]?.contactSuccess || 'Your message has been sent successfully!';
            alert(message);
            this.reset();
        });
    }
    
    // Donate Buttons
    const donateButtons = document.querySelectorAll('.online-donate-btn, .project-donate-btn');
    donateButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            window.scrollTo({
                top: document.getElementById('donate').offsetTop - 80,
                behavior: 'smooth'
            });
        });
    });
    
    // Progress Bar Animation
    const progressBar = document.querySelector('.progress');
    if (progressBar) {
        // Animate on scroll
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    progressBar.style.width = '1%';
                }
            });
        });
        
        observer.observe(progressBar.parentElement);
    }
    
    // Add active class to nav links based on scroll position
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavLink() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-menu a[href="#${sectionId}"]`);
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink?.classList.add('active');
            } else {
                navLink?.classList.remove('active');
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavLink);
    
    // WhatsApp Channel Button
    const whatsappChannelBtn = document.querySelector('.whatsapp-channel-btn');
    if (whatsappChannelBtn) {
        whatsappChannelBtn.addEventListener('click', function(e) {
            e.preventDefault();
            window.open(this.href, '_blank');
        });
    }
    
    // Video Gallery Placeholder Click
    const videoPlaceholders = document.querySelectorAll('.video-placeholder');
    videoPlaceholders.forEach(placeholder => {
        placeholder.addEventListener('click', function() {
            const message = window.langMessages?.[currentLang]?.videoAlert || 'Video player will open.';
            alert(message);
        });
    });
});