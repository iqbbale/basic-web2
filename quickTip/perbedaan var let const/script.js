// di js ada konsep namanya hoisting (hoisting itu terjemahannya mengangkat) ilustrasinya seperti mengangkat sebuah benda ke atas
// di js itu konsepnya hoisting

// var i;
// console.log(i)
// i = "hallo";

// function tes() {
//   for (var i = 0; i < 10; i++) {
//     // block itu di dalam kurung kurawal biasanya di bahasa lain tidak bisa mengakses i ketika di luar
//     // tetapi di js bisa karena js mengandung function scope di sebuah variabel 'VAR'
//     console.log(i);
//   }
// }

// tes();
// console.log(i);

// kita akalin jsnya pakai iife (imediately invoked function expression) yang mana di pangil langsung ketika di buat
// kita akalin jsnya pakai sief (self invoking anonymous function) dibuat agar dijaga variabel di dalam fungsion tidak bisa di pangil

// // ini adalah iife
// // buat agar menjaga si variabel tidak bisa di akses dari luar
// // ini adalah cara lama ketika pakai var
// (function () {
//   for (var i = 0; i < 10; i++) {
//     console.log(i);
//   }
// })();

// console.log(i)


// ini cara yang baru pakai let penganti var agar tidak bisa di akses dari luar
// let dan const itu menganut blockscope
// for (let i = 0; i < 10; i++) {
//   console.log(i);
// }
// console.log(i);

// pakai const ketika variabel tidak mau di ubah
// gunakan let ketika mau mengubah

// const  = constanta