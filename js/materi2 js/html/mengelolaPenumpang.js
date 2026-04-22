// // buat arry untuk menanmpung penumpang
// // buat lah ini untuk menampung penumpang yang masuk
// // setelah itu buat function ekspresion agar memudakan
// var penumpang = [];
// var tambahPenumpang = function (namaPenumpang, penumpang) {
//   // cek jika penumpang kosong
//   // jika bis masi kosong maka ketika penumpang pertama masuk maka taruh di depan
//   if (penumpang.length == 0) {
//     penumpang.push(namaPenumpang);
//     return penumpang;
//   } else {
//     // cari semua penumpang
//     // looping penumpang / liat penumpang
//     for (var i = 0; i < penumpang.length; i++) {
//       // jika penumpang kosong
//       if (penumpang[i] == undefined) {
//         // maka ketika penumpang baru masuk maka di isi ke index tersebut
//         penumpang[i] = namaPenumpang;
//         return penumpang;
//       } else if (penumpang[i] == namaPenumpang) {
//         // tampilkan pesan kesalahan
//         console.log(`nama penumpang ${namaPenumpang} sudah ada`);
//         return penumpang;
//       } else if (i == penumpang.length - 1) {
//         // tambah penumpang di akhir
//         penumpang.push(namaPenumpang);
//         return penumpang;
//       }
//     }
//   }
// };

// var hapusPenumpang = function (namaPenumpang, penumpang) {
//   if (penumpang.length == 0) {
//     console.log("angkot masi kosong");
//     return penumpang;
//   } else {
//     for (var i = 0; i < penumpang.length; i++) {
//       if (penumpang[i] == namaPenumpang) {
//         penumpang[i] = undefined;
//         return penumpang;
//       } else if (i == penumpang.length - 1) {
//         console.log("maaf penumpangnya namanya tidak ada");
//         return penumpang;
//       }
//     }
//   }
// };