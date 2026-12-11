document.getElementById('year').textContent = new Date().getFullYear();

const profilePhoto = document.getElementById('profilePhoto');
const portraitFrame = document.getElementById('portraitFrame');

if (profilePhoto && portraitFrame) {
  profilePhoto.addEventListener('error', () => {
    profilePhoto.style.display = 'none';
    portraitFrame.classList.add('photo-fallback');
  });
}

const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

if (navToggle && mainNav) {
  const closeMenu = () => {
    mainNav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  };

  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
}

const copyEmailBtn = document.getElementById('copyEmailBtn');
if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', async () => {
    const email = copyEmailBtn.getAttribute('data-email');
    const originalText = copyEmailBtn.textContent;
    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = 'Copied!';
      setTimeout(() => {
        copyEmailBtn.textContent = originalText;
      }, 2000);
    } catch (err) {
      copyEmailBtn.textContent = email;
    }
  });
}
