const cardWrapper = document.getElementById('cardWrapper');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');

const scrollAmount = 235;

if (nextBtn && prevBtn && cardWrapper) {
    nextBtn.addEventListener('click', () => {
        cardWrapper.scrollLeft += scrollAmount;
    });

    prevBtn.addEventListener('click', () => {
        cardWrapper.scrollLeft -= scrollAmount;
    });


    cardWrapper.addEventListener('scroll', () => {
        if (cardWrapper.scrollLeft <= 0) {
            prevBtn.style.opacity = "0.3";
            prevBtn.style.pointerEvents = "none";
        } else {
            prevBtn.style.opacity = "1";
            prevBtn.style.pointerEvents = "auto";
        }

        if (cardWrapper.scrollLeft + cardWrapper.clientWidth >= cardWrapper.scrollWidth) {
            nextBtn.style.opacity = "0.3";
            nextBtn.style.pointerEvents = "none";
        } else {
            nextBtn.style.opacity = "1";
            nextBtn.style.pointerEvents = "auto";
        }
    });
}

const cards = document.querySelectorAll('.card');

cards.forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.boxShadow = '0 8px 30px rgba(100, 50, 150, 0.3)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.boxShadow = 'none';
    });
});

