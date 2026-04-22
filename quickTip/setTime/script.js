// setTimeout()
// setInterval()

// setTimeout("funsi yang di jalankan, setelah berapa berapa detik")
// setTimeout(function() {
//   console.log("hello World");
// }, 2000);

// const tes = setTimeout(function () {
//   console.log("hello World");
// }, 5000);

// const btn = document.getElementById("tombol");
// btn.addEventListener("click", function () {
//   clearTimeout(tes);
//   console.log("selesai");
// });

// // setInterval => berulang2 ini
// // setInterval("funsi yang di jalankan, setelah itu berapa berapa detik")
// const tes = setInterval(function(){
//     console.log("oke")
// }, 2000)

// const btn = document.getElementById("tombol");
// btn.addEventListener("click", function () {
//   clearInterval(tes);
//   console.log("selesai");
// });

// // progam hitung mundur

// new Date(M D Y H)
const tanggalTujuan = new Date("Jan 11, 2026 17:28:00").getTime();

const hitungMundur = setInterval(function () {
  const sekarang = new Date().getTime();
  const selisi = tanggalTujuan - sekarang;

  const hari = Math.floor(selisi / (1000 * 60 * 60 * 24));

  const jam = Math.floor((selisi % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const menit = Math.floor((selisi % (1000 * 60 * 60)) / (1000 * 60));
  const second = Math.floor((selisi % (1000 * 60)) / 1000);

  // console.log(sekarang);
  // console.log(tanggalTujuan);
  // console.log(selisi)
  // console.log(hari)
  //   console.log(menit);

  const teks = document.getElementById("teks");
  teks.innerHTML =
    "waktu anda tinggal : " +
    hari +
    " Hari " +
    jam +
    " Jam " +
    menit +
    " Menit " +
    second +
    " detik lagi!";

  if (selisi < 0) {
    clearInterval(hitungMundur);
    teks.innerHTML = "waktu anda habis";
  }
}, 1000);