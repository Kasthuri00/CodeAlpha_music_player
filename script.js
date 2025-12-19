const songs = [
    { title: "En Frienda Pola", artist: "Krish, Suchith Suresan & Harris Jayaraj", src: "./music/En Frienda Pola Yaru Machan Video Song  Nanban  Vijay, Srikanth, Jiiva.mp3", img: "./images/nanban.jpeg" },
    { title: "Yealae Yealae Dosthu", artist: "Krishna Iyer, Naresh Iyer & Harris Jayaraj", src: "./music/Endrendrum Punnagai - Yealae Yealae Dosthu Lyric  Harris.mp3", img: "./images/endrendrum.jpeg" },
    { title: "Nalla Nanban", artist: "Ramakrishnan Murthy", src: "./music/Nalla Nanban Tamil Video Song  Nanban  Na. Muthukumar  Thalapathy Vijay, Jiiva, Srikanth.mp3", img: "./images/nanban.jpeg" },
    { title: "Engo Piranthom", artist: "Jassie Gift", src: "./music/Pattalam - Engo Piranthom Video  Jassie Gift  Nadhiya.mp3", img: "./images/pattalam.jpeg" },
    { title: "Pooparika Neeyum", artist: "DSP, Na Muthukumar", src: "./music/Pooparikka Neeyum - Video Song  Something Something Unakkum Enakkum  Devi Sri Prasad  Sun Music.mp3", img: "./images/something.jpeg" }
];

// Elements
const songList = document.getElementById("songList");
const togglePlaylist = document.getElementById("togglePlaylist");
const playlistPanel = document.getElementById("playlistPanel");
const closeList = document.getElementById("closeList");

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");
const current = document.getElementById("current");
const duration = document.getElementById("duration");
const volume = document.getElementById("volume");
const cover = document.getElementById("cover");

let index = 0;

// Create Playlist
songList.innerHTML = "";
songs.forEach((song, i) => {
    const li = document.createElement("li");
    li.innerText = song.title;
    li.addEventListener("click", () => {
        loadSong(i);
        playSong();
        playlistPanel.classList.remove("open");
    });
    songList.appendChild(li);
});

// Load Song
function loadSong(i) {
    index = i;
    audio.src = songs[i].src;
    title.innerText = songs[i].title;
    artist.innerText = songs[i].artist;
    cover.src = songs[i].img;
}

// Play / Pause
function playSong() {
    audio.play();
    playBtn.innerText = "⏸";
}
function pauseSong() {
    audio.pause();
    playBtn.innerText = "▶";
}

playBtn.addEventListener("click", () => {
    audio.paused ? playSong() : pauseSong();
});

// Next / Prev
nextBtn.addEventListener("click", () => {
    index = (index + 1) % songs.length;
    loadSong(index);
    playSong();
});
prevBtn.addEventListener("click", () => {
    index = (index - 1 + songs.length) % songs.length;
    loadSong(index);
    playSong();
});

// Timeline
audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;
    progress.value = (audio.currentTime / audio.duration) * 100;
    current.innerText = format(audio.currentTime);
    duration.innerText = format(audio.duration);
});
progress.addEventListener("input", () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
});

// Volume
volume.addEventListener("input", () => {
    audio.volume = volume.value;
});

// Auto next
audio.addEventListener("ended", () => {
    index = (index + 1) % songs.length;
    loadSong(index);
    playSong();
});

// Playlist open/close
togglePlaylist.addEventListener("click", () => {
    playlistPanel.classList.add("open");
});
closeList.addEventListener("click", () => {
    playlistPanel.classList.remove("open");
});

// Format Time
function format(sec) {
    if (isNaN(sec)) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
}

// Start
loadSong(index);
