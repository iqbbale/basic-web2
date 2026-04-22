// arrow func itu adalah bentuk yang lebih ringkas dari func ekspresion
// const tampilNama = function(nama){
//     return `hallo ${nama}`
// }

// console.log(tampilNama())

// const tampilNama = (nama)=>{
//     return `hallo ${nama}`
// }
// console.log(tampilNama("iqbal"))

// kalau 2 harus pakai kurung dan harus di sertai dengan return jika memakai sebuah kurung kurawal
// const tampilNama = (nama, waktu) => {
//   return ` selamat ${waktu},  ${nama}`;
// };
// console.log(tampilNama("iqbal", "malam"));

// // kalau satu ga pakai gapapa, gapakai retunr juga gapapa, ini namanya implisit tetapi syaratnya 1 aja yang di return
// const tampilNama = (nama) => `hallo ${nama}`;

// console.log(tampilNama("iqball"));

// const tampilNama = () => `Hello World`;
// console.log(tampilNama())

// let mahasiswa = ["iqbal", "dwi", "rachmad"];

// // biasa
// let jumlahHuruf = mahasiswa.map(function(nama){
//     return nama.length
// })
// console.log(jumlahHuruf)

// // pakai arrow
// let jumlahHuruf = mahasiswa.map((nama) => nama.length);
// console.log(jumlahHuruf);

// // jika ingin kurung kurawal di dalam arrow ingin di angap menjadi object maka tambahkan ()
// let jumlahHuruf = mahasiswa.map((nama) => ({
//   //   nama: nama,
//   nama,
//   jumlhHuruf: nama.length,
// }));
// // tabel untuk merapihkan
// console.table(jumlahHuruf);

// konsep this pada arrow function

// // constructor function
// const Mahasiswa = function () {
//   this.nama = "iqbal";
//   this.umur = 18;
//   this.sayHello = function () {
//     console.log(
//       `hallo nama saya ${this.nama} dan umur saya sekarang adalah ${this.umur}`
//     );
//   };
// };

// const iqbal = new Mahasiswa();
// // arrow fucntion
// // tidak bisa sebuah arrow menjadi sebuah contructor function, tetapi jika metod baru bisa
// // tidak ada sebuah this di dalam arrow function
// const Mahasiswa = function () {
//   this.nama = "iqbal";
//   this.umur = 18;
//   this.sayHello =  () => {
//     console.log(
//       `hallo nama saya ${this.nama} dan umur saya sekarang adalah ${this.umur}`
//     );
//   };
// };

// const iqbal = new Mahasiswa();

// // object literal
// const mhs1 = {
//   nama: "iqbal",
//   umur: 18,
//   sayHello:  ()=> {
//     // arrow tidak memiliki this, jika tidak memiliki di sini akan mencari ke atas hingga ke window
//     console.log(
//       `hallo nama saya ${this.nama} dan umur saya adalah ${this.umur}`
//     );
//   },
// };
// console.log(mhs1);

// // conthh
// const Mahasiswa = function () {
//   this.nama = "iqbal";
//   this.umur = 18;
//   // function ekpresion
//   this.sayHello = function () {
//     console.log(
//       `hallo nama saya ${this.nama} dan umur saya sekarang adalah ${this.umur}`
//     );
//   };
//   // function declaration
//   //   this disini mengambil di luarnya / global bukan di dalamnya
//   //   setInterval(function () {
//   //     console.log(this.umur++);
//   //   }, 500);

//   // tetapi pakai arrow bisa karena arrow tidak memiliki konsep this dan untuk memberhentikan sebuah waktu pakailah sebuah variable untuk menampungnya dan akan di pangil melalui clearInterval(nama variabelnya)
//   let id = setInterval(() => {
//     console.log(this.umur++);
//     if (this.umur > 20) {
//         clearInterval(id)
//         console.log("waktu habis")
//     }
//   }, 500);
// };

// const iqbal = new Mahasiswa();

// // coba2
// const box = document.querySelector(".box");
// box.addEventListener("click", function () {
//   let satu = "size";
//   let dua = "caption";
//   //   console.log(this);
//   if (this.classList.contains(satu)){
//     [satu, dua] = [dua, satu];
//   }
//   this.classList.toggle(satu)
//   setTimeout(() => {
//     this.classList.toggle(dua);
//     // console.log(this)
//   }, 600);
// });