(() => {
  const $ = (selector) => document.querySelector(selector);
  const screens = ['coverScreen', 'gardenScreen', 'lettersScreen', 'cakeScreen'];
  const music = $('#bgMusic');
  let musicOn = false;
  let musicUnavailable = false;
  let opened = new Set();
  let blown = new Set();
  let modalIndex = null;

  function showScreen(id) {
    screens.forEach((screenId) => $('#' + screenId).classList.toggle('active', screenId === id));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setMusicLabel() {
    $('#musicLabel').textContent = musicOn ? 'Musik nyala' : (musicUnavailable ? 'Musik belum tersedia' : 'Musik mati');
    $('#musicToggle').classList.toggle('playing', musicOn);
  }
  async function startMusic() {
    try {
      await music.play();
      musicOn = true;
      musicUnavailable = false;
    } catch (error) {
      musicOn = false;
      musicUnavailable = true;
    }
    setMusicLabel();
  }
  $('#musicToggle').addEventListener('click', async () => {
    if (musicOn) {
      music.pause(); musicOn = false; setMusicLabel();
    } else {
      await startMusic();
    }
  });

  function confetti(amount = 65) {
    const layer = $('#confettiLayer');
    const colors = ['#ff82ad', '#ffd45e', '#8edcf4', '#c8b4ff', '#8fd7a9', '#fff'];
    for (let i = 0; i < amount; i++) {
      const piece = document.createElement('i');
      piece.className = 'confetti';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.setProperty('--fall', `${2.1 + Math.random() * 2.5}s`);
      piece.style.setProperty('--drift', `${-100 + Math.random() * 200}px`);
      piece.style.setProperty('--rot', `${Math.random() * 180}deg`);
      piece.style.animationDelay = `${Math.random() * .6}s`;
      layer.appendChild(piece);
      setTimeout(() => piece.remove(), 5500);
    }
  }

  $('#openGiftBtn').addEventListener('click', async () => {
    $('#openGiftBtn').disabled = true;
    await startMusic();
    $('#bigEnvelope').classList.add('opening');
    confetti(28);
    setTimeout(() => showScreen('gardenScreen'), 650);
    setTimeout(() => {
      confetti(48);
      showScreen('lettersScreen');
    }, 4300);
  });

  const messages = window.ISI_KADO?.amplop || [];
  function renderEnvelopes() {
    const grid = $('#envelopeGrid');
    grid.innerHTML = '';
    messages.slice(0, 5).forEach((item, index) => {
      const button = document.createElement('button');
      button.className = `small-envelope${opened.has(index) ? ' opened' : ''}`;
      button.type = 'button';
      button.innerHTML = `<span class="small-env-art"><span class="small-env-heart">♡</span></span><span class="env-caption">Amplop ${index + 1}</span><span class="env-status">${opened.has(index) ? 'Sudah dibuka ✓' : 'Ketuk untuk buka'}</span>`;
      button.addEventListener('click', () => openMessage(index));
      grid.appendChild(button);
    });
    $('#progressText').textContent = `${opened.size}/5`;
    $('#progressBar').style.width = `${opened.size / 5 * 100}%`;
    $('#lastGiftArea').hidden = opened.size !== 5;
  }
  function openMessage(index) {
    const item = messages[index];
    if (!item) return;
    modalIndex = index;
    $('#modalTitle').textContent = item.judul;
    $('#modalMessage').textContent = item.pesan;
    $('#messageModal').classList.add('show');
    $('#messageModal').setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeMessage() {
    if (modalIndex !== null) opened.add(modalIndex);
    modalIndex = null;
    $('#messageModal').classList.remove('show');
    $('#messageModal').setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    renderEnvelopes();
  }
  $('#closeModal').addEventListener('click', closeMessage);
  $('#doneModal').addEventListener('click', closeMessage);
  $('.modal-backdrop').addEventListener('click', closeMessage);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && $('#messageModal').classList.contains('show')) closeMessage();
  });

  $('#lastGiftBtn').addEventListener('click', () => {
    blown.clear();
    $('#closingCard').hidden = true;
    $('#candleCount').hidden = false;
    document.querySelectorAll('.candle').forEach((candle) => candle.classList.remove('blown'));
    updateCandleCount();
    showScreen('cakeScreen');
  });
  function updateCandleCount() {
    const remaining = 5 - blown.size;
    $('#candleCount').textContent = remaining === 0 ? 'Semua lilin sudah padam! ✨' : `${remaining} lilin masih menyala`;
  }
  document.querySelectorAll('.candle').forEach((candle, index) => {
    candle.addEventListener('click', () => {
      if (blown.has(index)) return;
      blown.add(index);
      candle.classList.add('blown');
      updateCandleCount();
      if (blown.size === 5) {
        setTimeout(() => {
          confetti(120);
          const ending = window.ISI_KADO?.penutup || {};
          $('#closingTitle').textContent = ending.judul || 'Selamat ulang tahun, Acipa!';
          $('#closingMessage').textContent = ending.pesan || 'Semoga semua hal baik selalu menyertaimu. ♡';
          $('#closingCard').hidden = false;
          $('#candleCount').hidden = true;
          $('#closingCard').scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 550);
      }
    });
  });

  $('#restartBtn').addEventListener('click', () => {
    opened.clear(); blown.clear();
    $('#bigEnvelope').classList.remove('opening');
    $('#openGiftBtn').disabled = false;
    $('#closingCard').hidden = true;
    $('#candleCount').hidden = false;
    document.querySelectorAll('.candle').forEach((candle) => candle.classList.remove('blown'));
    renderEnvelopes();
    showScreen('coverScreen');
  });

  renderEnvelopes();
  setMusicLabel();
})();
