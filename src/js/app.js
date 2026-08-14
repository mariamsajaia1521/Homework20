document.addEventListener('DOMContentLoaded', () => {
    function initDigitalClock() {
        const clockElement = document.getElementById('digital-clock');

        setInterval(() => {
            const now = new Date();
            let hours = now.getHours();
            let minutes = now.getMinutes();
            let seconds = now.getSeconds();
            const ampm = hours >= 12 ? 'PM' : 'AM';

            hours = hours % 12;
            hours = hours ? hours : 12; 

            hours = hours < 10 ? '0' + hours : hours;
            minutes = minutes < 10 ? '0' + minutes : minutes;
            seconds = seconds < 10 ? '0' + seconds : seconds;

            clockElement.textContent = `${hours}:${minutes}:${seconds} ${ampm}`;
        }, 1000);
    }

    function initSlider() {
        const slides = document.querySelectorAll('.slide');
        const sliderWrapper = document.querySelector('.slider-wrapper');
        const paginationBtns = document.querySelectorAll('.pagination-btns button');
        
        let activeIndex = 0;
        let slideIntervalId = null;

        function renderSlides() {
            slides.forEach((slide, index) => {
                if (activeIndex === index) {
                    slide.classList.add('active');
                } else {
                    slide.classList.remove('active');
                }
            });

            paginationBtns.forEach((btn, index) => {
                if (activeIndex === index) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });
        }

        function goToNextSlide() {
            if (activeIndex === slides.length - 1) {
                activeIndex = 0;
            } else {
                activeIndex++;
            }
            renderSlides();
        }

        function startAutoSlide() {
            if (slideIntervalId) {
                clearInterval(slideIntervalId);
            }
            slideIntervalId = setInterval(goToNextSlide, 5000);
        }

        function stopAutoSlide() {
            if (slideIntervalId) {
                clearInterval(slideIntervalId);
                slideIntervalId = null;
            }
        }

        renderSlides();
        startAutoSlide();

        sliderWrapper.addEventListener('mouseenter', () => {
            stopAutoSlide();
        });

        sliderWrapper.addEventListener('mouseleave', () => {
            startAutoSlide();
        });
    }

    function initCountdown() {
        const countdownElement = document.getElementById('countdown');
        const currentYear = new Date().getFullYear();
        const targetDate = new Date(currentYear, 7, 14, 20, 0, 0).getTime(); 

        const countdownInterval = setInterval(() => {
            const now = new Date().getTime();
            const difference = targetDate - now;

            if (difference <= 0) {
                clearInterval(countdownInterval);
                countdownElement.textContent = "ლექცია დაწყებულია!";
                countdownElement.style.color = "green";
                return;
            }

            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));

            countdownElement.textContent = `${days} დღე, ${hours} საათი, ${minutes} წუთი`;
        }, 1000);
    }

    initDigitalClock();
    initSlider();
    initCountdown();
});
