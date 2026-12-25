
function showScreen(screenId) {
  const screens = document.querySelectorAll('.screen');

  screens.forEach(screen => {
    screen.classList.remove('active');
  });

  const selectedScreen = document.getElementById(screenId);

  if (selectedScreen) {
    selectedScreen.classList.add('active');
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  // More hearts when the positive response is selected
  if (screenId === 'yes') {
    createHearts(30);
  }
}

// Floating heart animation
const heartsContainer = document.getElementById('hearts-container');

function createHeart() {
  const heart = document.createElement('div');

  heart.classList.add('heart');
  heart.innerHTML = Math.random() > 0.5 ? '♡' : '♥';

  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.fontSize = (12 + Math.random() * 18) + 'px';
  heart.style.animationDuration = (5 + Math.random() * 5) + 's';

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 10000);
}

function createHearts(amount) {
  for (let i = 0; i < amount; i++) {
    setTimeout(createHeart, i * 100);
  }
}

// Background animation
setInterval(createHeart, 650);

// Initial hearts
createHearts(12);
