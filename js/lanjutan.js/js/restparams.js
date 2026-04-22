// rest params
// // di dalam fungtion ada nama yang sebenarnya sudah terisi yaitu arguments tetapi argumenst itu bukan arry
// function myFunc(...myArgs) {
//     // return `nilai a adalah : ${a} dan b adalah : ${b} dan sisanya adalah : ${myArgs}`
//     // return myArgs
//     // jika mau tetep makai maka tambahkan Array.from() atau [...arguments]
//     return Array.from(arguments)
//     return [...arguments]
// }
// // jika pakai biasa gini cuma di ambil 1,2nya aja tapi jika dengan rest semuanya bisa
// // ... itu ngambil sisanya
// console.log(myFunc(1, 2, 3, 4, 5));

// // coba lain untuk menjumahkan
// function jumlahkan(...angka) {
//   //   let total = 0;
//   //   for (const a of angka) {
//   //     total += a;
//   //   }
//   //   return total;

//   // hipakai reduce
//   return angka.reduce((a, b) => a + b);
// }

// console.log(jumlahkan(1, 2, 3, 4, 5));

// // arry destructuring
// const klompok1 = ["iqbal", "balle", "fdwi", "rachmad", "bulee"];
// // const ketua = klompok1[0]
// const [ketua,wakil, ...angota] = klompok1
// console.log(angota)

// // object desturxturing
// const team = {
//   pm: "iqbal",
//   frontend: "balle",
//   frontend2: "bulle",
//   backend: "cihuy",
//   ux: "iabbb",
//   devOps: "rachmad",
// };

// const {pm, ...sisahteam} = team
// console.log(sisahteam)

// // filter
// function filterBy(type, ...value) {
//   // mangkannya kenapa pas di type of mengarah ke string / number itu karena mau di cek namanya
//   return value.filter((v) => typeof v === type);
// }
// // kuncinya di element pertama
// console.log(
//   filterBy("string", 1, 2, 3, "iqball", false, 10, 12, true, "balle")
// );