
// ========================================
// 1. HELPER
// ========================================

const $ = (selector) => document.querySelector(selector);


// ========================================
// 2. MOBILE NAVIGATION
// ========================================

const menu = $('#menu');
const links = $('#links');

menu.addEventListener('click', () => {
  const isOpen = links.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.links a').forEach(link => {
  link.addEventListener('click', () => {
    links.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  });
});


// ========================================
// 3. READING PROGRESS BAR
// ========================================

let scrollTick = false;

window.addEventListener('scroll', () => {
  if (scrollTick) return;

  scrollTick = true;

  requestAnimationFrame(() => {
    const pageHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress =
      pageHeight > 0 ? (window.scrollY / pageHeight) * 100 : 0;

    $('#progress').style.width = progress + '%';

    scrollTick = false;
  });

}, { passive: true });


// ========================================
// 4. REVEAL SECTIONS ON SCROLL
// ========================================

const revealSections = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {

  const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }

    });

  }, {
    threshold: 0.04,
    rootMargin: '0px 0px -35px 0px'
  });

  revealSections.forEach(section => observer.observe(section));

} else {

  revealSections.forEach(section => {
    section.classList.add('in');
  });

}


// ========================================
// 5. FLOATING HEARTS AND PETALS
// ========================================

// Floating heart container
const heartLayer = document.createElement('div');

heartLayer.className = 'heart-balloon-layer';
heartLayer.setAttribute('aria-hidden', 'true');

document.body.append(heartLayer);


// Create floating hearts
function releaseHeartBalloon() {

  if (document.hidden || heartLayer.childElementCount >= 40) {
    return;
  }

  const heart = document.createElement('span');

  const colors = [
    '#ff4f87',
    '#ff6b9d',
    '#ff85ad',
    '#e83e75',
    '#ffb0c5'
  ];

  heart.className = 'heart-balloon';
  heart.textContent = Math.random() > 0.45 ? '♥' : '♡';

  heart.style.setProperty(
    '--heart-left',
    (3 + Math.random() * 94) + 'vw'
  );

  heart.style.setProperty(
    '--heart-size',
    (13 + Math.random() * 17) + 'px'
  );

  heart.style.setProperty(
    '--heart-color',
    colors[Math.floor(Math.random() * colors.length)]
  );

  heart.style.setProperty(
    '--heart-duration',
    (14 + Math.random() * 9) + 's'
  );

  heart.style.setProperty(
    '--heart-drift',
    (Math.random() * 100 - 50) + 'px'
  );

  heartLayer.append(heart);

  heart.addEventListener('animationend', () => {
    heart.remove();
  }, { once: true });

}

setInterval(releaseHeartBalloon, 400);


// Create falling petals
function releasePetal() {

  if (document.hidden) return;

  const petal = document.createElement('span');

  petal.className = 'petal';

  petal.textContent = ['✿', '♡', '♥'][
    Math.floor(Math.random() * 3)
  ];

  petal.style.left = Math.random() * 100 + 'vw';
  petal.style.fontSize = (10 + Math.random() * 15) + 'px';
  petal.style.animationDuration = (11 + Math.random() * 6) + 's';

  document.body.append(petal);

  setTimeout(() => petal.remove(), 18000);

}

setInterval(releasePetal, 950);


// Remove petals when the visitor leaves the page
document.addEventListener('visibilitychange', () => {

  if (document.hidden) {
    document.querySelectorAll('.petal').forEach(petal => {
      petal.remove();
    });
  }

});


// ========================================
// 6. INTERACTIVE CARDS
// ========================================

// Personal messages for the story, reasons and wishes
const personalNotes = [

  // Story messages
  'Your smile is my favourite kind of sunshine, even on the quietest days. ☀️',
  'If cuteness had a name, Baby, it would sound exactly like yours. 🥹',
  'It is the tiny things you do that make ordinary moments feel precious to me. 💗',
  'Those secret classroom glances were our first little love language. I still treasure them. 👀',

  // Reasons messages
  'That unexpected kiss on the stairs is a memory my heart replays with the biggest smile. 💋',
  'I do not need a special reason to adore you. Being you is already enough, my K. ♡',
  'I hope you never forget how capable, wonderful and deeply cherished you are. 🌷',
  'May the new year bring you the kind of happiness that stays long after the celebrations. 🎀',
  'Whenever life feels loud, I hope you find a soft, peaceful place to rest your heart. 🕊️',
  'I will always be cheering for the dreams you are brave enough to chase. ✨',

  // 2027 wishes messages
  'I hope we keep finding magic in small surprises, silly jokes and unexpected hugs. 🎁',
  'Here is to new chapters, more shared smiles and memories we have not made yet. 🥂',
  'A little reminder from me: you make my world sweeter just by being in it. 🍓',
  'If I could bottle one moment, it would be that shy smile after our first kiss. 💞',
  'May every month give you a new reason to feel proud of yourself, Krina. 🌸',
  'No matter how many pages the year turns, you will always be my favourite story. 📖'

];


// Add messages and interactions to cards
document.querySelectorAll('.moment, .reason, .wish').forEach((card, index) => {

  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'button');
  card.setAttribute('aria-expanded', 'false');

  // Show tap instructions on all three interactive sections
  if (card.matches('.moment, .reason, .wish')) {

    const hint = document.createElement('span');

    hint.className = 'tap-hint';
    hint.textContent = '👆 TAP TO REVEAL ♡';

    card.append(hint);

  }

  // Create the hidden message
  const note = document.createElement('span');

  note.className = 'tap-note';
  note.textContent = personalNotes[index];

  card.append(note);


  // Open or close the card
  function toggleCard() {

    const opened = card.classList.toggle('touched');

    card.setAttribute('aria-expanded', String(opened));

    note.style.animation = opened
      ? 'heartPop .55s cubic-bezier(.2,.8,.2,1) both'
      : 'none';

  }


  // Mouse or touch interaction
  card.addEventListener('click', toggleCard);


  // Keyboard interaction
  card.addEventListener('keydown', event => {

    if (event.key === 'Enter' || event.key === ' ') {

      event.preventDefault();
      toggleCard();

    }

  });

});


// ========================================
// 7. PHOTO GALLERY
// ========================================

const galleryFiles = [

  'memory-01.png',
  'memory-02.png',
  'memory-03.png',
  'memory-04.png',
  'memory-05.png',
  'memory-06.png'

];

const photoCaptions = [

  'A moment I want to keep forever ♡',
  'A little piece of our happiness ✨',
  'This one makes my heart smile 💕',
  'A memory with my favourite person 🌷',
  'A day made sweeter by you 🎀',
  'One more reason to say I adore you 💗'

];

const gallery = $('#galleryGrid');

gallery.innerHTML = '';

galleryFiles.forEach((name, index) => {

  const figure = document.createElement('figure');

  figure.className = 'photo';


  // Photo
  const img = document.createElement('img');

  img.src = './picture/' + name;
  img.alt = 'Our memory ' + (index + 1);
  img.loading = 'lazy';


  // Handle missing images
  img.addEventListener('error', () => {

    figure.innerHTML =
      '<div class="empty">Could not load ' + name +
      '. Please check that it is inside the picture folder. ♡</div>';

  }, { once: true });


  // Open full-screen photo
  img.addEventListener('click', () => {

    $('#bigPhoto').src = img.src;
    $('#modal').classList.add('show');

  });


  // Photo caption
  const caption = document.createElement('figcaption');

  caption.textContent = photoCaptions[index];


  figure.append(img, caption);

  gallery.append(figure);

});


// ========================================
// 8. FULL-SCREEN PHOTO VIEWER
// ========================================

const modal = $('#modal');
const closeButton = $('#close');

function closePhotoViewer() {
  modal.classList.remove('show');
}

closeButton.addEventListener('click', closePhotoViewer);

modal.addEventListener('click', event => {

  if (event.target === modal) {
    closePhotoViewer();
  }

});

document.addEventListener('keydown', event => {

  if (event.key === 'Escape') {
    closePhotoViewer();
  }

});


// ========================================
// 9. MUSIC PLAYER
// ========================================

const audio = $('#audio');
const music = $('#music');
const tip = $('#musicTip');
const musicHint = $('#musicHint');


// Music file location
audio.src = new URL('./music.mp3', document.baseURI).href;


// Display music error messages
function showMusicTip(message) {

  tip.innerHTML = message;
  tip.style.display = 'block';

  clearTimeout(showMusicTip.timer);

  showMusicTip.timer = setTimeout(() => {

    tip.style.display = 'none';

  }, 7500);

}


// Handle music loading errors
audio.addEventListener('error', () => {

  music.classList.remove('playing');
  music.textContent = '♫';

  showMusicTip(
    'I could not find or load <b>music.mp3</b>. Put it in the same folder as <b>index.html</b>, then upload the whole updated folder to your website again.'
  );

});


// Music starts playing
audio.addEventListener('playing', () => {

  music.textContent = 'Ⅱ';

  music.classList.add('playing');

  music.setAttribute('aria-label', 'Pause our song');

  tip.style.display = 'none';

  musicHint.classList.add('hidden');

});


// Music pauses
audio.addEventListener('pause', () => {

  music.textContent = '♫';

  music.classList.remove('playing');

  music.setAttribute('aria-label', 'Play our song');

  musicHint.classList.remove('hidden');

});


// Play or pause music
music.addEventListener('click', async () => {

  if (!audio.paused) {

    audio.pause();
    return;

  }

  try {

    if (audio.readyState === 0) {
      audio.load();
    }

    await audio.play();

  } catch (error) {

    showMusicTip(
      'The song did not start. Check that <b>music.mp3</b> is beside <b>index.html</b> (not inside the picture folder), and that it is a valid MP3. After adding it, redeploy the website folder.'
    );

  }

});
