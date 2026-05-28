// ---------- Административная часть (логин и смена статуса) ----------
const correctUsername = "Admin";
const correctPassword = "Mchim";

function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === correctUsername && password === correctPassword) {
        document.getElementById("loginForm").style.display = "none";
        document.getElementById("adminPanel").style.display = "block";
    } else {
        alert("Неверный логин или пароль");
    }
}

function updateStatus(orderId, newStatus) {
    const statusElement = document.querySelector(`#adminOrderList tr:nth-child(${orderId}) .status`);
    
    if (newStatus === 'in_progress') {
        statusElement.textContent = 'В пути';
        statusElement.className = 'status in-progress';
    } else if (newStatus === 'completed') {
        statusElement.textContent = 'Выполнен';
        statusElement.className = 'status completed';
    }
} // <--- Этой скобки не хватало

// ---------- Слайдер ----------
document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    const dotsContainer = document.querySelector('.dots');
    
    if (slides.length === 0) return; // если слайдов нет, выходим
    
    let currentIndex = 0;
    let autoInterval;

    function createDots() {
        if (!dotsContainer) return;
        dotsContainer.innerHTML = '';
        slides.forEach((_, idx) => {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            if (idx === currentIndex) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(idx));
            dotsContainer.appendChild(dot);
        });
    }

    function goToSlide(index) {
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;
        
        slides[currentIndex].classList.remove('active');
        slides[index].classList.add('active');
        currentIndex = index;
        
        const dots = document.querySelectorAll('.dot');
        dots.forEach((dot, i) => {
            if (i === currentIndex) dot.classList.add('active');
            else dot.classList.remove('active');
        });
        
        resetAutoTimer();
    }

    function nextSlide() {
        goToSlide(currentIndex + 1);
    }

    function prevSlide() {
        goToSlide(currentIndex - 1);
    }

    function resetAutoTimer() {
        if (autoInterval) clearInterval(autoInterval);
        autoInterval = setInterval(() => nextSlide(), 3000);
    }

    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);

    createDots();
    resetAutoTimer();

    const container = document.querySelector('.slider-container');
    if (container) {
        container.addEventListener('mouseenter', () => clearInterval(autoInterval));
        container.addEventListener('mouseleave', resetAutoTimer);
    }
});