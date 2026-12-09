// ===== Babymetal Radio - Main JS =====

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const audio = document.getElementById('radioStream');
  const playBtn = document.getElementById('playBtn');
  const playIcon = document.getElementById('playIcon');
  const volumeSlider = document.getElementById('volume');
  const statusText = document.getElementById('statusText');
  const statusDot = document.querySelector('.status-dot');
  const vinyl = document.querySelector('.vinyl');
  const equalizer = document.querySelector('.equalizer');
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  const navLinks = document.querySelectorAll('.nav-link');

  let isPlaying = false;

  // ===== Player =====
  playBtn.addEventListener('click', togglePlay);

  function togglePlay() {
    if (isPlaying) {
      audio.pause();
      setPlaying(false);
    } else {
      // Reload stream to avoid buffering issues on some browsers
      audio.load();
      audio.play()
        .then(() => setPlaying(true))
        .catch(err => {
          console.error('Error al reproducir:', err);
          statusText.textContent = 'Error al conectar. Intenta de nuevo.';
          statusDot.classList.remove('live');
        });
    }
  }

  function setPlaying(playing) {
    isPlaying = playing;
    if (playing) {
      playIcon.classList.remove('fa-play');
      playIcon.classList.add('fa-pause');
      vinyl.classList.add('spinning');
      equalizer.classList.add('active');
      statusDot.classList.add('live');
      statusText.textContent = 'Reproduciendo en vivo';
    } else {
      playIcon.classList.remove('fa-pause');
      playIcon.classList.add('fa-play');
      vinyl.classList.remove('spinning');
      equalizer.classList.remove('active');
      statusDot.classList.remove('live');
      statusText.textContent = 'Pausado';
    }
  }

  // Volume
  volumeSlider.addEventListener('input', (e) => {
    audio.volume = e.target.value;
  });
  audio.volume = volumeSlider.value;

  // Handle stream errors / end
  audio.addEventListener('error', () => {
    statusText.textContent = 'Error de conexión. Reintentando...';
    statusDot.classList.remove('live');
    setTimeout(() => {
      if (isPlaying) {
        audio.load();
        audio.play().catch(() => {});
      }
    }, 3000);
  });

  audio.addEventListener('waiting', () => {
    statusText.textContent = 'Cargando stream...';
  });

  audio.addEventListener('playing', () => {
    statusText.textContent = 'Reproduciendo en vivo';
    statusDot.classList.add('live');
  });

  // ===== Mobile Menu =====
  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
    });
  });

  // ===== Active nav on scroll =====
  const sections = document.querySelectorAll('section[id]');

  function highlightNav() {
    const scrollY = window.scrollY + 100;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNav);

  // ===== Smooth header on scroll =====
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.style.background = 'rgba(10, 10, 10, 0.95)';
    } else {
      header.style.background = 'rgba(10, 10, 10, 0.85)';
    }
  });
});
