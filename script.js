/* ===================================================
   🌸 LISTA DE CANCIONES (PLAYLIST)
   =================================================== */
const songs = [
  {
    name: "Espresso",
    artist: "Sabrina Carpenter",
    cover: "img/esspreso.png",
    src: "song/Espresso.mp3",
    duration: "2:55"
  },
  {
    name: "Accidentally In Love",
    artist: "Counting Crows",
    cover: "img/accidentallyinlove.jpg",
    src: "song/Accidentally In Love (From Shrek 2 Soundtrack).mp3",
    duration: "3:08"
  },
  {
    name: "1000 Pedazos",
    artist: "Un Corazón",
    cover: "img/1000pedazos.jpg",
    src: "song/1000 Pedazos.mp3",
    duration: "4:12"
  },
  {
    name: "Break Free",
    artist: "Ariana Grande",
    cover: "img/arianagrande.jpg",
    src: "song/Ariana Grande - Break Free feat. Zedd (Audio).mp3",
    duration: "3:34"
  },
  {
    name: "Attracted To You",
    artist: "PinkPantheress",
    cover: "img/attractedtoyou.jpg",
    src: "song/Attracted to You.mp3",
    duration: "1:07"
  },
  {
    name: "Auto Rojo",
    artist: "Vilma Palma",
    cover: "img/autorojo.jpg",
    src: "song/Auto rojo.mp3",
    duration: "5:01"
  },
  {
    name: "Babel",
    artist: "Un Corazón",
    cover: "img/socorro.jpg",
    src: "song/Babel.mp3",
    duration: "5:02"
  },
  {
    name: "Be My Lover",
    artist: "La Bouche",
    cover: "img/bemylover.jpg",
    src: "song/Be My Lover.mp3",
    duration: "4:00"
  },
  {
    name: "Boy's a Liar pt.2",
    artist: "PinkPantheress",
    cover: "img/boysliarpt2.png",
    src: "song/Boy's a liar Pt. 2.mp3",
    duration: "2:11"
  },
  {
    name: "Busy Woman",
    artist: "Sabrina Carpenter",
    cover: "img/busywomna.webp",
    src: "song/Busy Woman.mp3",
    duration: "3:06"
  },
  {
    name: "Bye Bye",
    artist: "Vilma Palma",
    cover: "img/byebye.jpg",
    src: "song/Bye Bye.mp3",
    duration: "5:04"
  },
  {
    name: "CHEER UP",
    artist: "Twice",
    cover: "img/cheerup.png",
    src: "song/CHEER UP.mp3",
    duration: "3:28"
  },
  {
    name: "favOrite",
    artist: "LOONA",
    cover: "img/++.jpg",
    src: "song/favOrite.mp3",
    duration: "3:14"
  },
  {
    name: "Do the Dance",
    artist: "ILLIT",
    cover: "img/illit.jpg",
    src: "song/ILLIT 아일릿 'Do the Dance (빌려온 고양이)' Official Audio.mp3",
    duration: "3:08"
  },
  {
    name: "Jellyous",
    artist: "ILLIT",
    cover: "img/illit.jpg",
    src: "song/jellyous.mp3",
    duration: "2:43"
  },
  {
    name: "Juno",
    artist: "Sabrina Carpenter",
    cover: "img/juno.png",
    src: "song/Juno.mp3",
    duration: "3:43"
  },
  {
    name: "Love Me Harder",
    artist: "Ariana Grande",
    cover: "img/arianagrande.jpg",
    src: "song/Love Me Harder.mp3",
    duration: "3:56"
  },
  {
    name: "Manchild",
    artist: "Sabrina Carpenter",
    cover: "img/manchild.jpg",
    src: "song/Manchild.mp3",
    duration: "3:33"
  },
  {
    name: "Mojada",
    artist: "Vilma Palma",
    cover: "img/autorojo.jpg",
    src: "song/Mojada.mp3",
    duration: "6:05"
  },
  {
    name: "No. 1 Party Anthem",
    artist: "Artic Monkeys",
    cover: "img/articmonkey.avif",
    src: "song/No. 1 Party Anthem.mp3",
    duration: "4:03"
  },
  {
    name: "Nobody's Son",
    artist: "Sabrina Carpenter",
    cover: "img/mymanonwillpower.png",
    src: "song/Nobodys Son.mp3",
    duration: "3:02"
  },
  {
    name: "My Man On Willpower",
    artist: "Sabrina Carpenter",
    cover: "img/mymanonwillpower.png",
    src: "song/Sabrina Carpenter - My Man on Willpower (Official Lyric Video).mp3",
    duration: "3:17"
  },
  {
    name: "TT",
    artist: "Twice",
    cover: "img/tt.jpg",
    src: "song/TT.mp3",
    duration: "3:33"
  },
  {
    name: "Verano Traidor",
    artist: "Vilma Palma",
    cover: "img/byebye.jpg",
    src: "song/Verano traidor.mp3",
    duration: "6:51"
  },
  {
    name: "WA-R-R",
    artist: "Colde",
    cover: "img/colde.jpg",
    src: "song/WA-R-R.mp3",
    duration: "4:32"
  },
  {
    name: "0%",
    artist: "Santos Bravos",
    cover: "img/santosbravos.jpg",
    src: "song/0.mp3",
    duration: "2:53"
  },
  {
    name: "0.2",
    artist: "BTS",
    cover: "img/arirang.jpg",
    src: "song/2.0.mp3",
    duration: "2:49"
  },
  {
    name: "Amores extraños",
    artist: "Laura Pausini",
    cover: "img/laurapausini.jpg",
    src: "song/Amores extraños.mp3",
    duration: "4:15"
  },
  {
    name: "Blue Flame",
    artist: "Lesserafim",
    cover: "img/lesserafim.jpg",
    src: "song/Blue Flame.mp3",
    duration: "3:21"
  },
  {
    name: "Body to Body",
    artist: "BTS",
    cover: "img/arirang.jpg",
    src: "song/Body to Body.mp3",
    duration: "3:09"
  },
  {
    name: "BOOMPALA",
    artist: "Lesserafim",
    cover: "img/boompala.jpg",
    src: "song/BOOMPALA.mp3",
    duration: "2:56"
  },
  {
    name: "CELEBRATION",
    artist: "Lesserafim",
    cover: "img/celebration.jpg",
    src: "song/CELEBRATION.mp3",
    duration: "2:33"
  },
  {
    name: "Crystal Snow",
    artist: "BTS",
    cover: "img/crystalsnow.jpg",
    src: "song/Crystal Snow.mp3",
    duration: "5:22"
  },
  {
    name: "Crazy",
    artist: "Lesserafim",
    cover: "img/crazy.png",
    src: "song/CRAZY.mp3",
    duration: "2:44"
  },
  {
    name: "Cupid",
    artist: "Fifty Fifty",
    cover: "img/cupid.png",
    src: "song/Cupid.mp3",
    duration: "2:54"
  },
  {
    name: "En cambio no",
    artist: "Laura Pausini",
    cover: "img/laurapausini.jpg",
    src: "song/En cambio no.mp3",
    duration: "3:57"
  },
  {
    name: "Entre tú y mil mares",
    artist: "Laura Pausini",
    cover: "img/laurapausini.jpg",
    src: "song/Entre tú y mil mares.mp3",
    duration: "3:48"
  },
  {
    name: "FYA",
    artist: "BTS",
    cover: "img/arirang.jpg",
    src: "song/FYA.mp3",
    duration: "3:00"
  },
  {
    name: "Gameboy",
    artist: "Katseye",
    cover: "img/gameboy.png",
    src: "song/Gameboy.mp3",
    duration: "3:05"
  },
  {
    name: "Gee",
    artist: "Girls Generation",
    cover: "img/gee.jpg",
    src: "song/Gee.mp3",
    duration: "3:21"
  },
  {
    name: "Hooligan",
    artist: "BTS",
    cover: "img/arirang.jpg",
    src: "song/Hooligan.mp3",
    duration: "3:02"
  },
  {
    name: "House Tour",
    artist: "Sabrina Carpenter",
    cover: "img/mymanonwillpower.png",
    src: "song/House Tour.mp3",
    duration: "2:49"
  },
  {
    name: "How Deep Is Your Love",
    artist: "The Bee Gees",
    cover: "img/howdeep.jpg",
    src: "song/How Deep Is Your Love.mp3",
    duration: "4:02"
  },
  {
    name: "Human Nature",
    artist: "Michael Jackson",
    cover: "img/rockwithyou.jpg",
    src: "song/Human Nature.mp3",
    duration: "4:07"
  },
  {
    name: "ICONIC BY MISTAKE",
    artist: "Lesserafim",
    cover: "img/Iconic_by_Mistake.webp",
    src: "song/ICONIC BY MISTAKE.mp3",
    duration: "2:58"
  },
  {
    name: "Illegal",
    artist: "Pinkpantheress",
    cover: "img/girllikeme.jpg",
    src: "song/Illegal.mp3",
    duration: "2:29"
  },
  {
    name: "It's Me",
    artist: "ILLIT",
    cover: "img/its me.jpg",
    src: "song/It's Me.mp3",
    duration: "2:18"
  },
  {
    name: "JELLY JELLY",
    artist: "Twice",
    cover: "img/tt.jpg",
    src: "song/JELLY JELLY.mp3",
    duration: "3:30"
  },
  {
    name: "KAWASAKI",
    artist: "Santos Bravos",
    cover: "img/santosbravos.jpg",
    src: "song/KAWASAKI.mp3",
    duration: "2:37"
  },
  {
    name: "La soledad",
    artist: "Laura Pausini",
    cover: "img/laurapausini.jpg",
    src: "song/La soledad.mp3",
    duration: "3:59"
  },
  {
    name: "Let me Know",
    artist: "BTS",
    cover: "img/darkwild.webp",
    src: "song/Let Me Know.mp3",
    duration: "4:15"
  },
  {
    name: "Like Animals",
    artist: "BTS",
    cover: "img/arirang.jpg",
    src: "song/Like Animals.mp3",
    duration: "3:09"
  },
  {
    name: "Love",
    artist: "Keyshia Cole",
    cover: "img/love.avif",
    src: "song/Love.mp3",
    duration: "4:15"
  },
  {
    name: "Lover Girl",
    artist: "Laufey",
    cover: "img/lovergirl.jpg",
    src: "song/Lover Girl.mp3",
    duration: "2:44"
  },
  {
    name: "La Mentira",
    artist: "Luis Miguel",
    cover: "img/lamentira.jpg",
    src: "song/Luis Miguel - La mentira.mp3",
    duration: "3:46"
  },
  {
    name: "MadWoman",
    artist: "Laufey",
    cover: "img/madwoman.avif",
    src: "song/Madwoman.mp3",
    duration: "3:59"
  },
  {
    name: "Outro 그게 말이 돼",
    artist: "BTS",
    cover: "img/darkwild.webp",
    src: "song/Outro _ 그게 말이 돼_.mp3",
    duration: "2:52"
  },
  {
    name: "Perfect Night",
    artist: "Lesserafim",
    cover: "img/crazy.png",
    src: "song/Perfect Night.mp3",
    duration: "2:39"
  },
  {
    name: "Girl Like Me",
    artist: "Pinkpantheress",
    cover: "img/girllikeme.jpg",
    src: "song/PinkPantheress - Girl Like Me (Official Audio).mp3",
    duration: "2:24"
  },
  {
    name: "Stateside",
    artist: "Pinkpantheress",
    cover: "img/stateside.jpg",
    src: "song/PinkPantheress - Stateside  Zara Larsson (Official Audio).mp3",
    duration: "2:57"
  },
  {
    name: "Killer Queen",
    artist: "Queen",
    cover: "img/killerqueen.jpg",
    src: "song/Queen - Killer Queen.mp3",
    duration: "3:00"
  },
  {
    name: "Rock With You",
    artist: "Micheal Jackson",
    cover: "img/rockwithyou.jpg",
    src: "song/Rock With You.mp3",
    duration: "3:40"
  },
  {
    name: "RUN",
    artist: "BTS",
    cover: "img/themostbeutiful.webp",
    src: "song/RUN.mp3",
    duration: "3:56"
  },
  {
    name: "Se fué",
    artist: "Laura Pausini",
    cover: "img/laurapausini.jpg",
    src: "song/Se fué.mp3",
    duration: "4:40"
  },
  {
    name: "Somebody",
    artist: "Jungkook",
    cover: "img/jungkook.jpg",
    src: "song/Somebody.mp3",
    duration: "2:48"
  },
  {
    name: "SPAGUETTI",
    artist: "Lesserafim",
    cover: "img/spaguetti.jpg",
    src: "song/SPAGHETTI (Member ver.).mp3",
    duration: "2:16"
  },
  {
    name: "Strategy",
    artist: "TWICE",
    cover: "img/strategy.avif",
    src: "song/Strategy.mp3",
    duration: "2:46"
  },
  {
    name: "Sweet Crazy Love",
    artist: "ODD Loona",
    cover: "img/oddeyecircle.webp",
    src: "song/sweet crazy Love.mp3",
    duration: "3:29"
  },
  {
    name: "Tell me",
    artist: "Wonder Girls",
    cover: "img/tell me.jpg",
    src: "song/Tell Me (Rap Version).mp3",
    duration: "3:37"
  },
  {
    name: "They dont know bout us",
    artist: "BTS",
    cover: "img/arirang.jpg",
    src: "song/they don't know 'bout us.mp3",
    duration: "2:44"
  },
  {
    name: "THIS IS FOR",
    artist: "TWICE",
    cover: "img/thisisfor.jpg",
    src: "song/THIS IS FOR.mp3",
    duration: "2:11"
  },
  {
    name: "Tomorrow",
    artist: "BTS",
    cover: "img/tomorrow.jpg",
    src: "song/Tomorrow.mp3",
    duration: "4:21"
  },
  {
    name: "VELOCIDADE",
    artist: "Santos Bravos",
    cover: "img/santosbravos.jpg",
    src: "song/VELOCIDADE.mp3",
    duration: "2:13"
  },
  {
    name: "Víveme",
    artist: "Laura Pausini",
    cover: "img/laurapausini.jpg",
    src: "song/Víveme.mp3",
    duration: "3:29"
  },
  {
    name: "Whising on a star",
    artist: "BTS",
    cover: "img/wishingonstar.jpg",
    src: "song/Wishing on a star.mp3",
    duration: "4:31"
  },
  {
    name: "Into The New World",
    artist: "Girls Generation",
    cover: "img/intothenewworld.jpg",
    src: "song/다시 만난 세계 Into The New World.mp3",
    duration: "4:25"
  },
  {
    name: "Yes or no",
    artist: "Jungkook",
    cover: "img/jungkook.jpg",
    src: "song/Yes or No.mp3",
    duration: "2:27"
  },
  {
    name: "고엽",
    artist: "BTS",
    cover: "img/darkwild.webp",
    src: "song/고엽.mp3",
    duration: "4:27"
  },
  {
    name: "힙합성애자",
    artist: "BTS",
    cover: "img/darkwild.webp",
    src: "song/힙합성애자.mp3",
    duration: "4:17"
  },
  {
    name: "MHM",
    artist: "Santos Bravos",
    cover: "img/santosbravos.jpg",
    src: "song/MHM.mp3",
    duration: "2:19"
  },
  {
    name: "Silver Lining",
    artist: "Laufey",
    cover: "img/silverlining.jpg",
    src: "song/Laufey - Silver Lining (Official Lyric Video With Chords).mp3",
    duration: "3:17"
  },
  {
    name: "Cielo En La Tierra",
    artist: "Un Corazón",
    cover: "img/cieloenlatierra.jpg",
    src: "song/Cielo En La Tierra.mp3",
    duration: "6:26"
  },
  {
    name: "Gracia Sublime Es",
    artist: "EEYEV",
    cover: "img/graciasublimees.jpg",
    src: "song/EEYEV - Gracia Sublime Es (Video Lyric).mp3",
    duration: "5:15"
  },
  {
    name: "El Nombre de Jesús",
    artist: "Redimi2",
    cover: "img/elnombredejesus.jpg",
    src: "song/El Nombre De Jesús.mp3",
    duration: "4:30"
  },
  {
    name: "La Cruz",
    artist: "Lead",
    cover: "img/lacruz.jpg",
    src: "song/La Cruz.mp3",
    duration: "5:46"
  },
  {
    name: "La Tierra Canta",
    artist: "Barak",
    cover: "img/latierracanta.jpg",
    src: "song/La Tierra Canta.mp3",
    duration: "6:46"
  },
  {
    name: "Lo Harás Otra Vez",
    artist: "Elevation Worship",
    cover: "img/loharasotravez.jpg",
    src: "song/Lo Harás Otra Vez (Do It Again).mp3",
    duration: "6:17"
  },
  {
    name: "Quiero Volver",
    artist: "Melissa Romero",
    cover: "img/quierovolver.jpg",
    src: "song/Quiero Volver (En Vivo) (Feat. Melissa Romero).mp3",
    duration: "4:38"
  },
  {
    name: "Santo Por Siempre",
    artist: "ECCOS",
    cover: "img/santoporsiempre.jpg",
    src: "song/Santo Por Siempre.mp3",
    duration: "5:22"
  },
  {
    name: "Socorro",
    artist: "Un Corazón",
    cover: "img/socorro.jpg",
    src: "song/Socorro.mp3",
    duration: "4:12"
  },
  {
    name: "Sueños",
    artist: "Un Corazón",
    cover: "img/sueños.jpg",
    src: "song/Sueños.mp3",
    duration: "4:29"
  },
  {
    name: "Salmos 23",
    artist: "Un Corazón",
    cover: "img/salmo 23.jpg",
    src: "song/Un Corazón feat. Marco Barrientos - Salmo 23 (Video oficial).mp3",
    duration: "5:04"
  },
  {
    name: "Jesucristo Basta",
    artist: "Un Corazón",
    cover: "img/jesucristobasta.jpg",
    src: "song/Un Corazón feat. Living - Jesucristo Basta (Versión acústica).mp3",
    duration: "4:41"
  },
  {
    name: "Vasijas Rotas",
    artist: "Sublime Gracia",
    cover: "img/vasijasrotas.jpg",
    src: "song/Vasijas Rotas (Sublime Gracia).mp3",
    duration: "3:10"
  },
];
/* ===================================================
   🌷 SELECCIÓN DE ELEMENTOS DEL DOM
   =================================================== */
const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const shuffleBtn = document.getElementById('shuffle');
const repeatBtn = document.getElementById('repeat');

const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');

const cover = document.getElementById('cover');
const songTitle = document.querySelector('.song-title');
const artistName = document.querySelector('.artist');

const playlistContainer = document.querySelector('.playlist-tracks');
const vinylDisc = document.querySelector('.vinyl-disc');

/* ===================================================
   🎀 ESTADO DEL REPRODUCTOR
   =================================================== */
let songIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;

/* ===================================================
   🎵 FUNCIONES PRINCIPALES
   =================================================== */

// 🌸 Cargar datos de la canción seleccionada
function loadSong(song) {
  songTitle.textContent = song.name;
  artistName.textContent = song.artist;
  cover.src = song.cover;
  audio.src = song.src;
  
  // Reiniciar barra visualmente a 0% al cambiar de canción
  progress.value = 0;
  progress.style.setProperty('--progress', '0%');
}

// Inicializar reproductor con la primera canción
loadSong(songs[songIndex]);

// 💖 Reproducción y Pausa
function playSong() {
  isPlaying = true;
  audio.play();
  playBtn.querySelector('img').src = 'img/pause.png';
  if (vinylDisc) {
    vinylDisc.style.animationPlayState = 'running';
  }
}

function pauseSong() {
  isPlaying = false;
  audio.pause();
  playBtn.querySelector('img').src = 'img/play.png';
  if (vinylDisc) {
    vinylDisc.style.animationPlayState = 'paused';
  }
}

// Evento al presionar Play/Pause
playBtn.addEventListener('click', () => {
  if (isPlaying) {
    pauseSong();
  } else {
    playSong();
  }
});

// 🎛️ Navegación (Anterior / Siguiente)
function prevSong() {
  songIndex--;
  if (songIndex < 0) {
    songIndex = songs.length - 1;
  }
  loadSong(songs[songIndex]);
  playSong();
}

function nextSong() {
  // 🔂 Si está activo Repetir
  if (isRepeat) {
    audio.currentTime = 0;
    playSong();
    return;
  }

  // 🔀 Si está activo Aleatorio
  if (isShuffle) {
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * songs.length);
    } while (songs.length > 1 && randomIndex === songIndex);

    songIndex = randomIndex;
  } else {
    // Modo normal
    songIndex++;
    if (songIndex > songs.length - 1) {
      songIndex = 0;
    }
  }

  loadSong(songs[songIndex]);
  playSong();
}

prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);

// 🔀 Eventos para activar / desactivar Aleatorio y Repetir
if (shuffleBtn) {
  shuffleBtn.addEventListener('click', () => {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle('active', isShuffle);

    // Si activas aleatorio, desactivas repetir
    if (isShuffle && isRepeat) {
      isRepeat = false;
      if (repeatBtn) repeatBtn.classList.remove('active');
    }
  });
}

if (repeatBtn) {
  repeatBtn.addEventListener('click', () => {
    isRepeat = !isRepeat;
    repeatBtn.classList.toggle('active', isRepeat);

    // Si activas repetir, desactivas aleatorio
    if (isRepeat && isShuffle) {
      isShuffle = false;
      if (shuffleBtn) shuffleBtn.classList.remove('active');
    }
  });
}

/* ===================================================
   ⏱️ BARRA DE PROGRESO Y TIEMPO
=================================================== */
function updateProgress(e) {
  const { duration, currentTime } = e.srcElement;
  if (duration) {
    // Porcentaje del rango
    const progressPercent = (currentTime / duration) * 100;
    progress.value = progressPercent;

    // 🌸 Actualiza la variable CSS para pintar la barra de rosa
    progress.style.setProperty('--progress', `${progressPercent}%`);

    // Tiempo actual
    let currentMinutes = Math.floor(currentTime / 60);
    let currentSeconds = Math.floor(currentTime % 60);
    if (currentSeconds < 10) currentSeconds = `0${currentSeconds}`;
    currentTimeEl.textContent = `${currentMinutes}:${currentSeconds}`;

    // Tiempo total
    let durationMinutes = Math.floor(duration / 60);
    let durationSeconds = Math.floor(duration % 60);
    if (durationSeconds < 10) durationSeconds = `0${durationSeconds}`;
    durationEl.textContent = `${durationMinutes}:${durationSeconds}`;
  }
}

audio.addEventListener('timeupdate', updateProgress);

progress.addEventListener('input', () => {
  const duration = audio.duration;
  
  // 🌸 Actualiza el relleno rosa instantáneamente al arrastrar el control
  progress.style.setProperty('--progress', `${progress.value}%`);

  if (duration) {
    audio.currentTime = (progress.value / 100) * duration;
  }
});


audio.addEventListener('ended', nextSong);

/* ===================================================
   🎶 RENDERIZAR LISTA EN EL HTML
   =================================================== */
function renderPlaylist() {
  if (!playlistContainer) return;
  playlistContainer.innerHTML = '';

  songs.forEach((song, index) => {
    const trackRow = document.createElement('div');
    trackRow.classList.add('track-row');
    trackRow.setAttribute('data-index', index);

    trackRow.innerHTML = `
      <span class="track-number">${index + 1}</span>
      <div class="track-card">
        <img src="${song.cover}" class="track-cover" alt="${song.name}">
        <div class="track-details">
          <p class="track-name">${song.name}</p>
          <p class="track-artist">${song.artist}</p>
        </div>
        <span class="track-duration">${song.duration}</span>
      </div>
    `;


    trackRow.addEventListener('click', () => {
      songIndex = index;
      loadSong(songs[songIndex]);
      playSong();
    });

    playlistContainer.appendChild(trackRow);
  });
}


renderPlaylist();