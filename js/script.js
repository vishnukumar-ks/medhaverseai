$(document).ready(function () {

    // ==============================
    // SCROLL ANIMATIONS
    // ==============================
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    $('.challenge-card, .solution-pillar, .service-card, .why-card').each(function () {
        this.style.opacity = "0";
        this.style.transform = "translateY(40px)";
        this.style.transition = "all 0.8s ease";
        observer.observe(this);
    });

    // ==============================
    // SMOOTH SCROLL
    // ==============================
    $('a[href^="#"]').on('click', function (e) {

        const target = $(this).attr('href');

        if (target.length > 1 && $(target).length) {

            e.preventDefault();

            const headerHeight = $('.navbar').outerHeight() || 80;

            const offsetTop = $(target).offset().top - headerHeight;

            $('html, body').stop().animate({
                scrollTop: offsetTop
            }, 900);

            // Close Bootstrap mobile menu
            $('.navbar-collapse').collapse('hide');
        }

    });

    // ==============================
    // ACTIVE NAVIGATION
    // ==============================
    const sections = $('section[id]');

    function updateActiveNav() {

        let scrollPos = $(window).scrollTop() + 150;

        sections.each(function () {

            let top = $(this).offset().top;
            let bottom = top + $(this).outerHeight();
            let id = $(this).attr('id');

            if (scrollPos >= top && scrollPos < bottom) {

                $('.nav-link').removeClass('active');

                $('.nav-link[href="#' + id + '"]').addClass('active');
            }

        });

    }

    // ==============================
    // SCROLL TO TOP BUTTON
    // ==============================
    const scrollBtn = $('#scrollToTop');

    function toggleScrollButton() {

        if ($(window).scrollTop() > 300) {
            scrollBtn.addClass('show');
        } else {
            scrollBtn.removeClass('show');
        }

    }

    scrollBtn.on('click', function (e) {

        e.preventDefault();

        $('html, body').animate({
            scrollTop: 0
        }, 900);

    });

    // ==============================
    // SIMPLE PARALLAX
    // ==============================
    $(window).on('scroll', function () {

        let scrollTop = $(this).scrollTop();

        $('.hero-content').css({
            transform: 'translateY(' + scrollTop * 0.2 + 'px)'
        });

        updateActiveNav();
        toggleScrollButton();

    });

    // ==============================
    // INITIALIZE
    // ==============================
    updateActiveNav();
    toggleScrollButton();

});