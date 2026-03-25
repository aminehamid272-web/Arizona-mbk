// Manual Drag Infinite Slider for About Section
document.addEventListener('DOMContentLoaded', function() {
    const sliderTrack = document.querySelector('.infinite-slider');
    let isDown = false;
    let startX;
    let scrollLeft;
    let velocity = 0;
    
    if (sliderTrack) {
        // Mouse events
        sliderTrack.addEventListener('mousedown', (e) => {
            isDown = true;
            sliderTrack.style.cursor = 'grabbing';
            startX = e.pageX - sliderTrack.offsetLeft;
            scrollLeft = sliderTrack.scrollLeft;
            velocity = 0;
            e.preventDefault();
        });
        
        sliderTrack.addEventListener('mouseleave', () => {
            isDown = false;
            sliderTrack.style.cursor = 'grab';
        });
        
        sliderTrack.addEventListener('mouseup', () => {
            isDown = false;
            sliderTrack.style.cursor = 'grab';
        });
        
        sliderTrack.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - sliderTrack.offsetLeft;
            const walk = (x - startX) * 2;
            sliderTrack.scrollLeft = scrollLeft - walk;
        });
        
        // Touch events for mobile
        let startTouchX = 0;
        sliderTrack.addEventListener('touchstart', (e) => {
            startTouchX = e.touches[0].pageX - sliderTrack.offsetLeft;
            scrollLeft = sliderTrack.scrollLeft;
        });
        
        sliderTrack.addEventListener('touchmove', (e) => {
            const x = e.touches[0].pageX - sliderTrack.offsetLeft;
            const walk = (x - startTouchX) * 2;
            sliderTrack.scrollLeft = scrollLeft - walk;
        });
        
        // Infinite loop on scroll end
        sliderTrack.addEventListener('scroll', () => {
            const { scrollLeft, scrollWidth, clientWidth } = sliderTrack;
            if (scrollLeft >= scrollWidth - clientWidth - 5) {
                sliderTrack.scrollLeft = 0;
            }
            if (scrollLeft <= 5) {
                sliderTrack.scrollLeft = scrollWidth / 2;
            }
        });
    }
});

