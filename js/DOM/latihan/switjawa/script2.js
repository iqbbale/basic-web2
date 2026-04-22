// function getPilihanComputer() {
//   const comp = Math.random();
//   if (comp < 0.34) return "gajah";
//   if (comp >= 0.34 && comp < 0.67) return "orang";
//   return "semut";
// }

// // // yang baru lebih cepat
// function getHasil(comp, player) {
//   if (player == comp) return "SERI!";
//   if (player == "gajah") return comp == "orang" ? "MENANG!" : "KALAH!";
//   if (player == "orang") return comp == "gajah" ? "KALAH!" : "MENANG!";
//   if (player == "semut") return comp == "orang" ? "KALAH" : "MENANG";
// }

// function putar() {
//   const imgComputer = document.querySelector(".img-komputer");
//   const gambar = ["gajah", "semut", "orang"];
//   let i = 0;
//   const waktuMulai = new Date().getTime();
//   setInterval(function () {
//     if (new Date().getTime() - waktuMulai > 1000) {
//       clearInterval;
//       return;
//     }
//     imgComputer.setAttribute(
//       "src",
//       "img-suwit-jawa/" + "img/" + gambar[i++] + ".png",
//     );
//     if (i == gambar.length) i = 0;
//   }, 100);
// }

// const pilihan = document.querySelectorAll("li img");
// // console.log(pilihan);
// pilihan.forEach(function (pil) {
//   // console.log(pil)
//   pil.addEventListener("click", function () {
//     // console.log(pil)
//     const pilianComputer = getPilihanComputer();
//     const pilihanPlayer = pil.className;
//     const hasil = getHasil(pilianComputer, pilihanPlayer);
//     putar();
//     //   console.log(`computer : ${pilianComputer}`);
//     //   console.log(`player : ${pilihanPlayer}`);
//     //   console.log(`hasil : ${hasil}`);
//     setTimeout(function () {
//       const imgComputer = document.querySelector(".img-komputer");
//       imgComputer.setAttribute(
//         "src",
//         "img-suwit-jawa/" + "img/" + pilianComputer + ".png",
//       );
//       const info = document.querySelector(".info");
//       info.innerHTML = hasil;
//     }, 1000);
//   });
// });