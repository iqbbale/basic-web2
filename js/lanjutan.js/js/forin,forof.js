// 'for of' itu adalah sebuah looping yang bisa mengulang / menelusuri object interable string arry, node list (query), type arry Map, set
// for of
// arry
// const mhs = ["iqbal", "dwi", "rachmad"];

// for (let i = 0; i < mhs.length; i++) {
//   console.log(mhs[i]);
// }

// mhs.forEach((e) => console.log(e));

// for(const m of mhs){
//     console.log(m)
// }

// // string
// const nama = "iqbal"
// for(const n of nama){
//     console.log(n)
// }

// const mhs = ["iqbal", "dwi", "rachmad"];
// // m itu isinya i itu indexnya
// mhs.forEach((m,i) => console.log(`${m} adalah mahasiswa ke - ${i + 1}`));

// // jika memakai for of aslinya tidak bisa tetapi jika di paksa pakaikan entries dan index dan nama biasanya m,i di tukar menjadi i,m
// for (const [i, m] of mhs.entries()) {
//   console.log(`${m} adalah mahasiswa ke - ${i + 1}`);
// }

// // NodeList
// const liNama = document.querySelectorAll(".nama")
// // console.log(liNama)
// // liNama.forEach(n => console.log(n.textContent))
// for(n of liNama){
//     console.log(n.innerHTML)
// }

// // arguments
// function jumlahkanAngka() {
//   // console.log(arguments)
//   //   return arguments.reduce((a, i) => a + i);

//   // hanya bisa pakai arry, kalo arguments tidak bisa
//   //   return [1, 2, 3, 4, 5].reduce((a, i) => a + i);

//   //   for each juga tidak bisa untuk arguments
//   let jumlah = 0;
//   //   [1, 2, 3].forEach((a) => (jumlah += a));
//   //   return jumlah;

//   // jika pakai for of itu bisa
//   for (a of arguments) {
//     jumlah += a;
//   }
//   return jumlah;
// }

// console.log(jumlahkanAngka(1, 2, 3, 4, 5));

// for in
// hanya untuk enumarabel  = hanya pada property pada object
// const mhs = {
//   nama: "iqbal",
//   umur: 18,
//   email: "balle@gmail.com",
// };

// jika of tidak bisa pakai enumarabel
// for(m of mhs){
//     console.log(m)
// }

// // jika object pakai for in jika interable pakailah for of
// for (m in mhs) {
//   // jika pakai m nya saja maka yang di ambil itu keynya
//   // console.log(m)
//   // jika pakai mhsnya dan nama 'm'nya objectnya maka akan di ambil valuenya
//   console.log(mhs[m]);
// }
