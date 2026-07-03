/* ============================================================
   matthew.js
   ============================================================ */

/* ---- PASSCODE ------------------------------------------------
   Change PASSCODE to your 6-character code.
   Allowed characters: 0-9, *, #
   ------------------------------------------------------------ */
const PASSCODE = '070324';
let entered = '';

document.querySelectorAll('.key').forEach(key => {
  key.addEventListener('click', () => {
    if (entered.length >= 6) return;
    entered += key.dataset.k;
    updateDots();
    if (entered.length === 6) setTimeout(checkPass, 120);
  });
});

function updateDots() {
  for (let i = 0; i < 6; i++) {
    document.getElementById('d' + i).classList.toggle('filled', i < entered.length);
  }
}

/* ---- MAIL ENVELOPE: starts music, goes to passcode page ----- */
function openMail() {
  const music = document.getElementById('bg-music');
  music.volume = 0.4;
  music.play().catch(() => {
    // Autoplay might be blocked until user interacts — this click counts as interaction, so it should work
  });
  showSection('page-password');
}

function checkPass() {
  if (entered === PASSCODE) {
    document.getElementById('err-msg').textContent = '';
    showSection('page-greeting');   // ← changed from page-hub
  } else {
    document.getElementById('err-msg').textContent = 'Wrong passcode. Try again.';
    entered = '';
    setTimeout(updateDots, 100);
  }
}

/* ---- GREETING: tap to continue to hub ---- */
document.getElementById('page-greeting').addEventListener('click', goHub);

/* ---- SECTION NAVIGATION ------------------------------------- */
function showSection(id) {
  document.querySelectorAll('.section').forEach(s => {
    s.classList.remove('active', 'fade-in');
  });
  const el = document.getElementById(id);
  el.classList.add('active', 'fade-in');
}

function goHub()      { showSection('page-hub'); }
function openLetter() { showSection('page-letter'); }

/* ---- SONG: opens on YouTube instead of embedding ------------- */
function openYT() {
  window.open('https://www.youtube.com/watch?v=C1nPZNn7FJ4', '_blank');
}

/* ---- ENVELOPE click → letter -------------------------------- */
document.querySelector('.env-bg').addEventListener('click', openLetter);