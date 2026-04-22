//  else if (player == "gajah") {
//     if (komp == "orang") {
//       hasil = "Menang";
//     } else {
//       hasil = "Kalah";
//     }

// swith jawa

// var hasil = "";
// tanya = true;
// // menentukan rules
// while (tanya) {
//   // pilihan player
//   var player = prompt("silahkan pilih : gajah, semut, orang");

//   // pilihan komputer
//   // membangkitkan bilangan random
//   var komp = Math.random();

//   if (komp < 0.34) {
//     komp = "gajah";
//   } else if (komp >= 0.34 && komp < 0.67) {
//     komp = "orang";
//   } else {
//     komp = "semut";
//   }
//   if (player == komp) {
//     hasil = "hasilnya seri";
//   } else if (player == "semut") {
//     hasil = komp == "orang" ? "Menang" : "kalah";
//   } else if (player == "orang") {
//     hasil = komp == "gajah" ? "Kalah" : "menang";
//   } else if (player == "gajah") {
//     hasil = komp == "semut" ? "menang" : "kalah";
//   } else {
//     hasil = "anda memasukan salah";
//   }
//   alert(
//     "kamu memilih : " +
//       player +
//       " dan komputer memilih : " +
//       komp +
//       "\n maka hasilnya kamu : " +
//       hasil
//   );

//   tanya = confirm("mau lanjut?");
// }

// alert("terimakasi");

// menebak nilai
// let hasil = "";
// let main = true;
// while (main) {
//   alert("welcom in this game broo!");
//   let kesempatan = 3;
//   let comp = Math.floor(Math.random() * 10) + 1;

//   while (main) {
//     let player = Number(
//       prompt(
//         `Enty your guess in number around 1 - 10 and you have ${kesempatan}`
//       )
//     );

//     if (player == comp) {
//       hasil = "Selamat kamu menang!";
//       break;
//     } else if (player > comp) {
//       hasil = "angka terlalu tinggi coba lebih rendah";
//     } else if (player < comp) {
//       hasil = "angka terlalu kecil coba lagi";
//     } else {
//       hasil = "kamu salah masukin angka nihhh";
//     }

//     alert(hasil);
//     kesempatan--;
//     if (kesempatan === 0 && player !== "Selamat kamu menang!") {
//       alert("kesempatan kamu sudah habiss");
//       break;
//     }
//   }

//   main = confirm("mau main lagi?");
// }

// alert("terimakasih sudah bermain temann");