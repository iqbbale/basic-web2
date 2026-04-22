// abil semua element videonya
// const videos = document.querySelectorAll("[data-duration]");
// di ubah dulu karena yang di atas itu adalah sebuah nodelist ubahnya memakai arry.from, karena sebuah nodelist itu tidak bisa memakai .filter.map.reduce
const videos = Array.from(document.querySelectorAll("[data-duration]"));
// console.log(videos);

// pilih hanya yang js lanjutan
let jsLanjut = videos
  .filter((video) => video.textContent.includes("Javascript Lanjutan"))

  // ambil durasi masing2 video
  .map((item) => item.dataset.duration)

  // ubah durasi menjadi integer dan ubah menit menjadi detik
  .map((waktu) => {
    // 10:30 -> [10,30]
    const parts = waktu.split(":").map((part) => parseFloat(part));
    return parts[0] * 60 + parts[1];
  })
  // jumlahkan semua detiknya
  .reduce((total, detik) => total + detik);

// ubah formatnya jadi jam menit detik
const jam = Math.floor(jsLanjut / 3600);
jsLanjut = jsLanjut - jam * 3600;
const menit = Math.floor(jsLanjut / 60);
const detik = jsLanjut - menit * 60;

// simpan di DOM
const pdurasi = document.querySelector(".total-durasi");
pdurasi.textContent = `${jam}:${menit}:${detik}`;

const jmlhVideo = videos.filter((video) =>
  video.textContent.includes("Javascript Lanjutan")
).length;

const pjumlahvideo = document.querySelector(".jumlah-video");
pjumlahvideo.textContent = `${jmlhVideo} video`;

console.log(jmlhVideo);
