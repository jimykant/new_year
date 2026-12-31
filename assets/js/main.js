// 1. Small helper: find an element on the page.
const $ = (selector) => document.querySelector(selector);
// 2. Mobile navigation menu.
$('#menu').addEventListener('click',()=>$('#links').classList.toggle('open'));
document.querySelectorAll('.links a').forEach(a=>a.addEventListener('click',()=>$('#links').classList.remove('open')));
// 3. Reading progress bar at the top of the page.
let scrollTick=false;window.addEventListener('scroll',()=>{if(!scrollTick){requestAnimationFrame(()=>{let h=document.documentElement.scrollHeight-innerHeight;$('#progress').style.width=(h>0?scrollY/h*100:0)+'%';scrollTick=false});scrollTick=true}},{passive:true});
// 4. Reveal sections gently as the visitor scrolls.
if('IntersectionObserver' in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.04,rootMargin:'0px 0px -35px 0px'});document.querySelectorAll('.reveal').forEach(el=>io.observe(el))}else document.querySelectorAll('.reveal').forEach(el=>el.classList.add('in'));
// 5. Soft falling hearts and petals.
// 5a. Small heart balloons slowly float upward across the whole page.
const heartLayer = document.createElement('div');
heartLayer.className = 'heart-balloon-layer';
heartLayer.setAttribute('aria-hidden', 'true');
document.body.append(heartLayer);

function releaseHeartBalloon() {
  if (document.hidden || heartLayer.childElementCount >= 18) return;
  const heart = document.createElement('span');
  heart.className = 'heart-balloon';
  heart.textContent = Math.random() > 0.45 ? '♥' : '♡';
  const colors = ['#e65f85', '#d34e79', '#bd7890', '#c98ba0'];
  heart.style.setProperty('--heart-left', (3 + Math.random() * 94) + 'vw');
  heart.style.setProperty('--heart-size', (13 + Math.random() * 17) + 'px');
  heart.style.setProperty('--heart-color', colors[Math.floor(Math.random() * colors.length)]);
  heart.style.setProperty('--heart-duration', (14 + Math.random() * 9) + 's');
  heart.style.setProperty('--heart-drift', ((Math.random() * 100) - 50) + 'px');
  heartLayer.append(heart);
  heart.addEventListener('animationend', () => heart.remove(), { once: true });
}
const heartBalloonTimer = setInterval(releaseHeartBalloon, 850);
function petal(){if(document.hidden)return;const p=document.createElement('span');p.className='petal';p.textContent=['✿','♡','♥'][Math.floor(Math.random()*3)];p.style.left=Math.random()*100+'vw';p.style.fontSize=(10+Math.random()*15)+'px';p.style.animationDuration=(11+Math.random()*6)+'s';document.body.append(p);setTimeout(()=>p.remove(),18000)}const petalTimer=setInterval(petal,950);document.addEventListener('visibilitychange',()=>{if(document.hidden)document.querySelectorAll('.petal').forEach(p=>p.remove())});
// 6. Unique tap messages for the story, reasons and wishes cards.
const personalNotes = [
  'Your smile is my favourite kind of sunshine, even on the quietest days. ☀️',
  'If cuteness had a name, Baby, it would sound exactly like yours. 🥹',
  'It is the tiny things you do that make ordinary moments feel precious to me. 💗',
  'Those secret classroom glances were our first little love language. I still treasure them. 👀',
  'That unexpected kiss on the stairs is a memory my heart replays with the biggest smile. 💋',
  'I do not need a special reason to adore you. Being you is already enough, my K. ♡',
  'I hope you never forget how capable, wonderful and deeply cherished you are. 🌷',
  'May the new year bring you the kind of happiness that stays long after the celebrations. 🎀',
  'Whenever life feels loud, I hope you find a soft, peaceful place to rest your heart. 🕊️',
  'I will always be cheering for the dreams you are brave enough to chase. ✨',
  'I hope we keep finding magic in small surprises, silly jokes and unexpected hugs. 🎁',
  'Here is to new chapters, more shared smiles and memories we have not made yet. 🥂',
  'A little reminder from me: you make my world sweeter just by being in it. 🍓',
  'If I could bottle one moment, it would be that shy smile after our first kiss. 💞',
  'May every month give you a new reason to feel proud of yourself, Krina. 🌸',
  'No matter how many pages the year turns, you will always be my favourite story. 📖'
];
document.querySelectorAll('.reason,.wish,.moment').forEach((card,i)=>{
  card.setAttribute('tabindex','0');
  card.setAttribute('role','button');
  card.setAttribute('aria-expanded','false');
  const note=document.createElement('span');
  note.className='tap-note';
  note.textContent=personalNotes[i] || 'A little thought, sent with love to you, Krinu. ♡';
  card.append(note);
  const toggle=()=>{
    const opened=card.classList.toggle('touched');
    card.setAttribute('aria-expanded',String(opened));
    note.style.animation=opened?'heartPop .55s cubic-bezier(.2,.8,.2,1) both':'none';
  };
  card.addEventListener('click',toggle);
  card.addEventListener('keydown',e=>{
    if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle()}
  });
});
// 7. Photo gallery: these six image files are stored in the picture folder.
// Built-in gallery list: works even when index.html is opened directly as a local file.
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
galleryFiles.forEach((name, i) => {
  const figure = document.createElement('figure');
  figure.className = 'photo';
  const img = document.createElement('img');
  img.src = './picture/' + name;
  img.alt = 'Our memory ' + (i + 1);
  img.loading = 'lazy';
  img.addEventListener('error', () => {
    figure.innerHTML = '<div class="empty">Could not load ' + name + '. Please check that it is inside the picture folder. ♡</div>';
  }, { once: true });
  img.addEventListener('click', () => {
    $('#bigPhoto').src = img.src;
    $('#modal').classList.add('show');
  });
  const caption = document.createElement('figcaption');
  caption.textContent = photoCaptions[i];
  figure.append(img, caption);
  gallery.append(figure);
});
// 8. Full-screen photo viewer.
$('#close').addEventListener('click',()=>$('#modal').classList.remove('show'));$('#modal').addEventListener('click',e=>{if(e.target===$('#modal'))$('#modal').classList.remove('show')});document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#modal').classList.remove('show')});
// 9. Music player. The visitor taps the button to start or pause the song.
const audio=$('#audio'),music=$('#music'),tip=$('#musicTip'),musicHint=$('#musicHint');const musicUrl=new URL('./music.mp3',document.baseURI).href;audio.src=musicUrl;
function showMusicTip(message){tip.innerHTML=message;tip.style.display='block';clearTimeout(showMusicTip.timer);showMusicTip.timer=setTimeout(()=>tip.style.display='none',7500)}
audio.addEventListener('error',()=>{music.classList.remove('playing');music.textContent='♫';showMusicTip('I could not find or load <b>music.mp3</b>. Put it in the same folder as <b>index.html</b>, then upload the whole updated folder to your website again.')});
audio.addEventListener('playing',()=>{music.textContent='Ⅱ';music.classList.add('playing');music.setAttribute('aria-label','Pause our song');tip.style.display='none';musicHint.classList.add('hidden')});
audio.addEventListener('pause',()=>{music.textContent='♫';music.classList.remove('playing');music.setAttribute('aria-label','Play our song');musicHint.classList.remove('hidden')});
music.addEventListener('click',async()=>{if(!audio.paused){audio.pause();return}try{if(audio.readyState===0)audio.load();await audio.play()}catch(err){showMusicTip('The song did not start. Check that <b>music.mp3</b> is beside <b>index.html</b> (not inside the picture folder), and that it is a valid MP3. After adding it, redeploy the website folder.')}});
