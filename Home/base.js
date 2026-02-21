// Minimal JavaScript with Owl Carousel integration

$(document).ready(function() {
    // Initialize Owl Carousels
   $(document).ready(function () {

    $("#mainCarousel").owlCarousel({
        navigation: true,
        slideSpeed: 300,
        paginationSpeed: 400,
        items: 1,
        loop: true,
        autoplay: true,
        autoplayTimeout: 4000,
        autoplayHoverPause: true,
        nav: true,
        dots: true
    });

});

    $('#themeBtn').on('click', function() {
        $('body').toggleClass('dark');
        const icon = $(this).find('i');
        icon.toggleClass('fa-moon fa-sun');
        localStorage.setItem('theme', $('body').hasClass('dark') ? 'dark' : 'light');
    });

    if (localStorage.getItem('theme') === 'light') {
        $('body').removeClass('dark');
        $('#themeBtn i').removeClass('fa-moon').addClass('fa-sun');
    }
    $('.hamburger').on('click', function() {
        $('.nav-menu').toggleClass('active');
        $(this).toggleClass('active');
    });

    $('#searchBtn').on('click', function() {
        $('.search-overlay').fadeIn();
        $('.search-input').focus();
    });

    $('.search-close').on('click', function() {
        $('.search-overlay').fadeOut();
    });

    


    // Add CSS for animation
    $('<style>')
        .text(`
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `)
        .appendTo('head');

    // Watch hands synchronization
    function updateWatchHands() {
        const now = new Date();
        const hours = now.getHours() % 12;
        const minutes = now.getMinutes();
        const seconds = now.getSeconds();

        const hourDeg = (hours * 30) + (minutes * 0.5);
        const minuteDeg = (minutes * 6) + (seconds * 0.1);
        const secondDeg = seconds * 6;

        $('.hour-hand').css('transform', `translateX(-50%) rotate(${hourDeg}deg)`);
        $('.minute-hand').css('transform', `translateX(-50%) rotate(${minuteDeg}deg)`);
        $('.second-hand').css('transform', `translateX(-50%) rotate(${secondDeg}deg)`);
    }

    // Update watch hands every second
    setInterval(updateWatchHands, 1000);
    updateWatchHands();
});


$('.hamburger').on('click', function () {
    $(this).toggleClass('active');
    $('.nav-menu').toggleClass('show');
    $('body').toggleClass('menu-open');
});

$('.mega-menu > .nav-link').on('click', function (e) {
    if (window.innerWidth <= 992) {
        e.preventDefault(); // stop link
        $(this).next('.mega-content').slideToggle(300);
        $(this).parent().toggleClass('open');
    }
});

$('#productsCarousel').owlCarousel({
    loop: true,
    margin: 25,
    nav: true,
    dots: false,
    autoplay: true,
    autoplayTimeout: 3000,
    responsive: {
        0: { items: 1 },
        600: { items: 2 },
        1000: { items: 4 }
    }
});
