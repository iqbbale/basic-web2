// // callback
// // sycronus callbackballebal
// // function hallo(nama) {
// //   alert(`hallo ${nama}`);
// // }

// function tampilkanPesan(callback) {
//   const nama = prompt(`masukan nama :`);
//   callback(nama);
// }

// // jangan pakai kurung di hallo-nya karena agar tidak langsung di ekseksi functionya
// // tampilkanPesan(hallo);
// tampilkanPesan((nama) => alert(`halllo ${nama}`));

// asyc
// const mhs = [
//   {
//     id: 1,
//     nama: "iqbal",
//     nim: "e41253039",
//     jurusan: "teknik-informatika",
//   },
//   {
//     id: 2,
//     nama: "iqball",
//     kekayaan: "bilionarie",
//     company: "AIT",
//   },
//   {
//     id: 3,
//     nama: "iqbbal",
//     perkerjaan: "trader",
//     umur: 18,
//   },
// ];

// console.log("mulai");
// mhs.forEach((m) => {
//   for (let i = 0; i < 1000000000; i++) {
//     const date = new Date();
//   }
//   console.log(m.nama);
// });
// console.log("selesai");

// Aychcronus Callback

// js murni / vanilla javascript
// function getDataMahasiswa(url, succes, error) {
//   let xhr = new XMLHttpRequest();
//   xhr.onreadystatechange = function () {
//     if (xhr.readyState === 4) {
//       if (xhr.status === 200) {
//         succes(xhr.response);
//       } else if (xhr.status === 400) {
//         error(xhr.response);
//         error();
//       }
//     }
//   };
//   xhr.open("get", url);
//   xhr.send();
// }

// // function succes(){

// // }

// // function error(){

// // }

// console.log("mulai")
// // getDataMahasiswa("data/mahasiswa.json", succes, error)
// getDataMahasiswa(
//   "./data/mahasiswa.json",
//   (result) => {
//     // console.log(JSON.parse(result))
//     const mhs = JSON.parse(result);
//     mhs.forEach((m) => {
//       console.log(m.nama);
//     });
//   },
//   () => {}
// );
// console.log("selesai")

// jquery
console.log("mulai");
$.ajax({
  url: "./data/mahasiswa.json",
  success: (mhs) => {
    mhs.forEach((m) => console.log(m.nama));
    console.log(mhs);
  },
  error: (e) => {
    console.log(e.responseText);
  },
});
console.log("selesai");
