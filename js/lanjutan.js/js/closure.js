// closure merupakan kombinasi functinn dengan lingkungan leksikal scope di dalam function (mozila)
// closure adalah sebuah function ketika memiliki akses ke parent scopenya meskipun parent scopenya sudah selesai di eksekusi (w3scholl)
// function init() {
//   //   let nama = "iqbal";
//   //   function tampilNama(nama) {
//   //     console.log(nama);
//   //   }

//   // tampilNama();
//   // dir disni akan menampilkan objectnya scope
//   //   console.dir(tampilNama);
//   //   return tampilNama;

//   //   bisa pakai gini juga
//   return function (nama) {
//     console.log(nama);
//   };
// }
// // init();
// // misal mengunakan return
// let panggilNama = init();
// panggilNama("iqbal");

// kenapa harus paham closure? karena akan membuat function factory, membuat seolah memiliki private method

// function ucapkanSalam(waktu){
//     return function(nama){
//         console.log(`hallo ${nama} selamat ${waktu}, semoga harimu menyenangkan`)
//     }
// }

// selamat - pagi siang malam untuk jalankan function atasnya
// let selamatPagi = ucapkanSalam("pagi")
// let selamatSiang = ucapkanSalam("siang")
// let selamatMalam = ucapkanSalam("malam")

// disini ketika di pangil akan menjalankan function dalamnya / innerfunction
// selamatPagi("iqbal")
// selamatMalam("bull")

// function nama(waktu){
//     console.log(waktu)
//     return function(nama){
//         console.log(nama)
//     }
// }

// let hallo = nama("siang")
// hallo("iqbal")