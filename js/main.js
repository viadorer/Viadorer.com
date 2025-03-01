// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Newsletter form submission (frontend only)
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value;
            
            // In a real implementation, we would send this to a backend
            // For now, show a thank you message
            this.innerHTML = `<p class="success-message">Thank you for subscribing with ${email}! Since this is frontend only, no actual subscription occurred but the form works.</p>`;
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
    
    // Simple animation on scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.post, .category-item, .about-content');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Set initial state for animation elements
    document.querySelectorAll('.post, .category-item, .about-content').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Run animation on scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Run once on page load
    animateOnScroll();
    
    // Slideshow functionality
    let slideIndex = 1;
    let slideshowInterval;
    
    // Initialize slideshow
    showSlides(slideIndex);
    startSlideshow();
    
    // Next/previous controls
    function plusSlides(n) {
        showSlides(slideIndex += n);
        restartSlideshow();
    }
    
    // Thumbnail image controls
    function currentSlide(n) {
        showSlides(slideIndex = n);
        restartSlideshow();
    }
    
    function showSlides(n) {
        let slides = document.getElementsByClassName("mySlides");
        let dots = document.getElementsByClassName("dot");
        
        if (!slides.length) return;
        
        // Loop around if we reach the end
        if (n > slides.length) {slideIndex = 1}
        if (n < 1) {slideIndex = slides.length}
        
        // Hide all slides
        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
            slides[i].classList.remove("active");
        }
        
        // Deactivate all dots
        for (let i = 0; i < dots.length; i++) {
            dots[i].classList.remove("active");
        }
        
        // Show the current slide and activate its dot
        slides[slideIndex-1].style.display = "block";
        slides[slideIndex-1].classList.add("active");
        if (dots.length > 0) {
            dots[slideIndex-1].classList.add("active");
        }
    }
    
    // Auto rotation
    function startSlideshow() {
        stopSlideshow();
        slideshowInterval = setInterval(() => {
            slideIndex++;
            showSlides(slideIndex);
        }, 5000); // Change image every 5 seconds
    }
    
    function stopSlideshow() {
        clearInterval(slideshowInterval);
    }
    
    function restartSlideshow() {
        stopSlideshow();
        startSlideshow();
    }
    
    // Add event listeners to dots
    const dots = document.getElementsByClassName("dot");
    for (let i = 0; i < dots.length; i++) {
        dots[i].addEventListener('click', () => {
            currentSlide(i + 1);
        });
    }
    
    // Pause slideshow on hover
    const slideshowContainer = document.querySelector('.slideshow-container');
    if (slideshowContainer) {
        slideshowContainer.addEventListener('mouseenter', stopSlideshow);
        slideshowContainer.addEventListener('mouseleave', startSlideshow);
    }
    
    // Make currentSlide and plusSlides available globally
    window.currentSlide = currentSlide;
    window.plusSlides = plusSlides;
    
    // Trips horizontal scroll functionality
    const tripScroll = document.querySelector('.trip-scroll');
    const scrollLeftBtn = document.querySelector('.scroll-left');
    const scrollRightBtn = document.querySelector('.scroll-right');
    
    if (tripScroll && scrollLeftBtn && scrollRightBtn) {
        // Scroll amount (width of one card + gap)
        const scrollAmount = 325; // 300px card + 25px gap
        
        // Scroll left button click
        scrollLeftBtn.addEventListener('click', () => {
            tripScroll.scrollBy({
                left: -scrollAmount,
                behavior: 'smooth'
            });
        });
        
        // Scroll right button click
        scrollRightBtn.addEventListener('click', () => {
            tripScroll.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        });
        
        // Hide/show scroll buttons based on scroll position
        tripScroll.addEventListener('scroll', () => {
            // Show/hide left button based on scroll position
            if (tripScroll.scrollLeft <= 10) {
                scrollLeftBtn.style.opacity = '0.5';
                scrollLeftBtn.style.pointerEvents = 'none';
            } else {
                scrollLeftBtn.style.opacity = '1';
                scrollLeftBtn.style.pointerEvents = 'auto';
            }
            
            // Show/hide right button based on scroll position
            if (tripScroll.scrollLeft >= tripScroll.scrollWidth - tripScroll.clientWidth - 10) {
                scrollRightBtn.style.opacity = '0.5';
                scrollRightBtn.style.pointerEvents = 'none';
            } else {
                scrollRightBtn.style.opacity = '1';
                scrollRightBtn.style.pointerEvents = 'auto';
            }
        });
        
        // Initial check for button visibility
        if (tripScroll.scrollWidth <= tripScroll.clientWidth) {
            scrollLeftBtn.style.display = 'none';
            scrollRightBtn.style.display = 'none';
        } else {
            // Initial left button state
            scrollLeftBtn.style.opacity = '0.5';
            scrollLeftBtn.style.pointerEvents = 'none';
        }
        
        // Touch/mouse drag scroll
        let isDown = false;
        let startX;
        let scrollLeft;
        
        tripScroll.addEventListener('mousedown', (e) => {
            isDown = true;
            tripScroll.style.cursor = 'grabbing';
            startX = e.pageX - tripScroll.offsetLeft;
            scrollLeft = tripScroll.scrollLeft;
        });
        
        tripScroll.addEventListener('mouseleave', () => {
            isDown = false;
            tripScroll.style.cursor = 'grab';
        });
        
        tripScroll.addEventListener('mouseup', () => {
            isDown = false;
            tripScroll.style.cursor = 'grab';
        });
        
        tripScroll.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - tripScroll.offsetLeft;
            const walk = (x - startX) * 2; // Scroll speed multiplier
            tripScroll.scrollLeft = scrollLeft - walk;
        });
        
        // Add grab cursor
        tripScroll.style.cursor = 'grab';
    }

    // Food scroll controls
    const foodScrollContainer = document.querySelector('.food-scroll');
    const foodScrollLeftBtn = document.querySelector('.scroll-left.food');
    const foodScrollRightBtn = document.querySelector('.scroll-right.food');
    
    if (foodScrollContainer && foodScrollLeftBtn && foodScrollRightBtn) {
        // Scroll amount (width of one card + gap)
        const scrollAmount = 325; // 300px card + 25px gap
        
        // Scroll left button click
        foodScrollLeftBtn.addEventListener('click', () => {
            foodScrollContainer.scrollBy({
                left: -scrollAmount,
                behavior: 'smooth'
            });
        });
        
        // Scroll right button click
        foodScrollRightBtn.addEventListener('click', () => {
            foodScrollContainer.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        });
        
        // Hide/show scroll buttons based on scroll position
        foodScrollContainer.addEventListener('scroll', () => {
            // Show/hide left button based on scroll position
            if (foodScrollContainer.scrollLeft <= 10) {
                foodScrollLeftBtn.style.opacity = '0.5';
                foodScrollLeftBtn.style.pointerEvents = 'none';
            } else {
                foodScrollLeftBtn.style.opacity = '1';
                foodScrollLeftBtn.style.pointerEvents = 'auto';
            }
            
            // Show/hide right button based on scroll position
            if (foodScrollContainer.scrollLeft >= foodScrollContainer.scrollWidth - foodScrollContainer.clientWidth - 10) {
                foodScrollRightBtn.style.opacity = '0.5';
                foodScrollRightBtn.style.pointerEvents = 'none';
            } else {
                foodScrollRightBtn.style.opacity = '1';
                foodScrollRightBtn.style.pointerEvents = 'auto';
            }
        });
        
        // Initial check for button visibility
        if (foodScrollContainer.scrollWidth <= foodScrollContainer.clientWidth) {
            foodScrollLeftBtn.style.display = 'none';
            foodScrollRightBtn.style.display = 'none';
        } else {
            // Initial left button state
            foodScrollLeftBtn.style.opacity = '0.5';
            foodScrollLeftBtn.style.pointerEvents = 'none';
        }
        
        // Touch/mouse drag scroll
        let isDown = false;
        let startX;
        let scrollLeft;
        
        foodScrollContainer.addEventListener('mousedown', (e) => {
            isDown = true;
            foodScrollContainer.style.cursor = 'grabbing';
            startX = e.pageX - foodScrollContainer.offsetLeft;
            scrollLeft = foodScrollContainer.scrollLeft;
        });
        
        foodScrollContainer.addEventListener('mouseleave', () => {
            isDown = false;
            foodScrollContainer.style.cursor = 'grab';
        });
        
        foodScrollContainer.addEventListener('mouseup', () => {
            isDown = false;
            foodScrollContainer.style.cursor = 'grab';
        });
        
        foodScrollContainer.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - foodScrollContainer.offsetLeft;
            const walk = (x - startX) * 2; // Scroll speed multiplier
            foodScrollContainer.scrollLeft = scrollLeft - walk;
        });
        
        // Add grab cursor
        foodScrollContainer.style.cursor = 'grab';
    }
});
