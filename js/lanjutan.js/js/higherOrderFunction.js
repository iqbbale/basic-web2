// function high order itu adalah yang ada di depannya atau yang mempresentasikan function
// function anjay(){} => ini adalah sebuah high order function
// callback itu adalah mengambil atau memangil function yang lain contoh
// function anjay (){
//     console.log("uhuy")
// }

// function bezir(){
//     console.log("eziire")
// }

// console.log(anjay,bezir)

// disini kita akan ke .map .filter .reduce
// const angka = [-1, 9, 8, 29, 2, -4, -5, 31, 42];

// // mencari >= 3 jik pakai for
// const newAngka = [];
// for (let i = 0; i < angka.length; i++) {
//   if (angka[i] >= 3) {
//     newAngka.push(angka[i]);
//   }
// }
// console.log(newAngka)

// // mencari >= 3 jik pakai filter
// const newAngka = angka.filter((e) => e >= 3);
// console.log(newAngka);

// kalikan semua angka dengan 2
// const newAngka = angka.map(a => a *2)
// console.log(newAngka)

// // jumlahkan seluru element pada arry
// // acumulator adalah hasil dari yang di jumlahkan
// // curent value adalah element arry yang di looping
// // -1 + 9 + 8 + 29 + 2 + -4 + -5 + 31 + 42
// // 0 adalah nilai awal,bisa di ubah yang mana disitu menjadi sebuah nilai awal
// const newAngka = angka.reduce(
//   (accumulator, cureentvalue) => accumulator + cureentvalue,
//   0
// );
// console.log(newAngka);

// // method chaining
// // cari angka > 5
// // kalikan 3
// // jumlahkan
// const hasil = angka
//   .filter((a) => a > 5)
//   .map((a) => a * 3)
//   .reduce((acc, curr) => acc + curr);
// console.log(hasil)

// latihan penerapan higher order function