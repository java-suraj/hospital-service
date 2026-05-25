/* ==========================================================================
   Maurya Clinic - JS Functionality
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // --- Mobile Menu Toggle ---
    const menuBtn = document.getElementById('menu-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuBtn && navMenu) {
        menuBtn.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('active');
            menuBtn.setAttribute('aria-expanded', isOpen);
            
            const openIcon = menuBtn.querySelector('.menu-icon-open');
            const closeIcon = menuBtn.querySelector('.menu-icon-close');
            
            if (openIcon && closeIcon) {
                if (isOpen) {
                    openIcon.style.display = 'none';
                    closeIcon.style.display = 'block';
                } else {
                    openIcon.style.display = 'block';
                    closeIcon.style.display = 'none';
                }
            }
        });

        // Close menu on link click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const openIcon = menuBtn.querySelector('.menu-icon-open');
                const closeIcon = menuBtn.querySelector('.menu-icon-close');
                if (openIcon && closeIcon) {
                    openIcon.style.display = 'block';
                    closeIcon.style.display = 'none';
                }
            });
        });
    }

    // --- Dark / Light Theme Toggle ---
    const themeBtn = document.getElementById('theme-btn');
    const body = document.body;

    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme) {
        body.className = savedTheme;
    } else if (systemPrefersDark) {
        body.className = 'dark-theme';
    } else {
        body.className = 'light-theme';
    }

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            if (body.classList.contains('light-theme')) {
                body.classList.replace('light-theme', 'dark-theme');
                localStorage.setItem('theme', 'dark-theme');
            } else {
                body.classList.replace('dark-theme', 'light-theme');
                localStorage.setItem('theme', 'light-theme');
            }
        });
    }

    // --- Active Link Highlight on Scroll ---
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavLink() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');
            const link = document.querySelector(`.nav-links a[href*=${sectionId}]`);
            
            if (link) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            }
        });
    }
    window.addEventListener('scroll', highlightNavLink);

    // --- Scroll Entrance Animations ---
    const revealElements = document.querySelectorAll('.scroll-reveal');

    if ('IntersectionObserver' in window && revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-active');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add('reveal-active'));
    }

    // --- Clinical Department Tabs Filter ---
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-content-panel');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');

            // Remove active classes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanels.forEach(panel => panel.classList.remove('active'));

            // Set active states
            button.classList.add('active');
            const activePanel = document.getElementById(`tab-${targetTab}`);
            if (activePanel) {
                activePanel.classList.add('active');
            }
        });
    });

    // --- Testimonials Slider ---
    const testimonials = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.slider-dots .dot');
    const prevBtn = document.getElementById('prev-testimonial');
    const nextBtn = document.getElementById('next-testimonial');
    let currentSlide = 0;
    let autoSlideInterval;

    function showSlide(index) {
        if (testimonials.length === 0) return;
        
        if (index >= testimonials.length) currentSlide = 0;
        else if (index < 0) currentSlide = testimonials.length - 1;
        else currentSlide = index;

        testimonials.forEach((slide, i) => {
            slide.classList.toggle('active', i === currentSlide);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSlide);
        });
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    function startAutoSlide() {
        stopAutoSlide();
        autoSlideInterval = setInterval(nextSlide, 6000);
    }

    function stopAutoSlide() {
        if (autoSlideInterval) clearInterval(autoSlideInterval);
    }

    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            startAutoSlide();
        });

        prevBtn.addEventListener('click', () => {
            prevSlide();
            startAutoSlide();
        });

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showSlide(index);
                startAutoSlide();
            });
        });

        const sliderContainer = document.querySelector('.testimonials-slider-container');
        if (sliderContainer) {
            sliderContainer.addEventListener('mouseenter', stopAutoSlide);
            sliderContainer.addEventListener('mouseleave', startAutoSlide);
        }

        showSlide(currentSlide);
        startAutoSlide();
    }

    // --- Booking Form Validation & Submission ---
    const bookingForm = document.getElementById('appointment-form');
    
    // Restrict date input to tomorrow or later
    const dateInput = document.getElementById('booking-date');
    if (dateInput) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const yyyy = tomorrow.getFullYear();
        const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
        const dd = String(tomorrow.getDate()).padStart(2, '0');
        dateInput.min = `${yyyy}-${mm}-${dd}`;
    }

    const nameInput = document.getElementById('patient-name');
    const phoneInput = document.getElementById('patient-phone');
    const deptSelect = document.getElementById('booking-department');
    const doctorSelect = document.getElementById('booking-doctor');

    function validateField(input, condition) {
        const formGroup = input.closest('.form-group');
        if (condition) {
            formGroup.classList.remove('invalid');
            return true;
        } else {
            formGroup.classList.add('invalid');
            return false;
        }
    }

    // Clear validation states on input
    [nameInput, phoneInput, dateInput, deptSelect, doctorSelect].forEach(input => {
        if (input) {
            input.addEventListener('input', () => {
                input.closest('.form-group').classList.remove('invalid');
            });
            input.addEventListener('change', () => {
                input.closest('.form-group').classList.remove('invalid');
            });
        }
    });

    // Confirmation Success Modal DOM
    const successModal = document.getElementById('success-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const modalOkBtn = document.getElementById('modal-ok-btn');
    
    const modalPatientName = document.getElementById('modal-patient-name');
    const modalDoctorName = document.getElementById('modal-doctor-name');
    const modalBookingDate = document.getElementById('modal-booking-date');
    const modalDeptName = document.getElementById('modal-department-name');
    const modalPatientPhone = document.getElementById('modal-patient-phone');

    function openSuccessModal(data) {
        if (!successModal) return;
        
        if (modalPatientName) modalPatientName.textContent = data.name;
        if (modalDoctorName) modalDoctorName.textContent = data.doctor;
        if (modalBookingDate) {
            const dateObj = new Date(data.date);
            modalBookingDate.textContent = dateObj.toLocaleDateString('en-IN', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
        }
        if (modalDeptName) modalDeptName.textContent = data.deptText;
        if (modalPatientPhone) modalPatientPhone.textContent = data.phone;

        successModal.classList.add('active');
        successModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden'; // Lock scrolling
    }

    function closeSuccessModal() {
        if (!successModal) return;
        successModal.classList.remove('active');
        successModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = ''; // Unlock scrolling
    }

    if (closeModalBtn && modalOkBtn) {
        closeModalBtn.addEventListener('click', closeSuccessModal);
        modalOkBtn.addEventListener('click', closeSuccessModal);
        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) closeSuccessModal();
        });
    }

    // Submit Action
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            // Name checks
            if (nameInput) {
                isValid = validateField(nameInput, nameInput.value.trim().length >= 3) && isValid;
            }

            // Indian phone checks (10 digits starting with 6-9)
            if (phoneInput) {
                const phoneRegex = /^[6-9]\d{9}$/;
                isValid = validateField(phoneInput, phoneRegex.test(phoneInput.value.trim())) && isValid;
            }

            // Date checks
            if (dateInput) {
                const todayStr = new Date().toISOString().split('T')[0];
                isValid = validateField(dateInput, dateInput.value && dateInput.value >= todayStr) && isValid;
            }

            // Department checks
            if (deptSelect) {
                isValid = validateField(deptSelect, deptSelect.value !== '') && isValid;
            }

            // Doctor checks
            if (doctorSelect) {
                isValid = validateField(doctorSelect, doctorSelect.value !== '') && isValid;
            }

            if (isValid) {
                const deptText = deptSelect.options[deptSelect.selectedIndex].text;
                const doctorText = doctorSelect.options[doctorSelect.selectedIndex].text;

                const bookingData = {
                    name: nameInput.value.trim(),
                    phone: phoneInput.value.trim(),
                    date: dateInput.value,
                    deptText: deptText,
                    doctor: doctorText
                };

                openSuccessModal(bookingData);
                bookingForm.reset();
            }
        });
    }

    // --- Emergency SOS Modal Logic ---
    const desktopSosBtn = document.getElementById('desktop-sos-btn');
    const mobileSosBtn = document.getElementById('mobile-sos-btn');
    const sosModal = document.getElementById('sos-modal');
    const closeSosBtn = document.getElementById('close-sos-btn');
    const sosCloseBtn = document.getElementById('sos-close-btn');

    function openSosModal() {
        if (!sosModal) return;
        sosModal.classList.add('active');
        sosModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeSosModal() {
        if (!sosModal) return;
        sosModal.classList.remove('active');
        sosModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    if (desktopSosBtn) desktopSosBtn.addEventListener('click', openSosModal);
    if (mobileSosBtn) mobileSosBtn.addEventListener('click', openSosModal);
    
    if (closeSosBtn && sosCloseBtn) {
        closeSosBtn.addEventListener('click', closeSosModal);
        sosCloseBtn.addEventListener('click', closeSosModal);
        sosModal.addEventListener('click', (e) => {
            if (e.target === sosModal) closeSosModal();
        });
    }

    // Global Escape Key Listener for Modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeSuccessModal();
            closeSosModal();
        }
    });
});
