// ekspresion pd js yang membuat kita dapat membongkar nilai dari arry atau properti dari object kedalam variabel yang terpisah

// destruturing variable / assigment

// destructuring arry

// const perkenalan = ["hallo", "nama", "saya", "iqbal"];
// const salam = perkenalan[0]
// const [a,b,c,d] = perkenalan

// skip items
// const [a, , , d] = perkenalan;
// console.log(a, d);

// // swaps items
// let a = 1;
// let b = 2;
// console.log(a);
// console.log(b);
// [a, b] = [b, a];
// console.log(a);
// console.log(b);

// // return value pada function
// function coba(){
//     return [1,2]
// }
// // const a = coba()
// // console.log(a[0])
// const [a,b] = coba()
// console.log(a)

// // ketika mau bongkar banyak rest parameter
// const [a, ...values] = [1, 2, 3, 4, 5];
// console.log(a);
// console.log(values);

// // object distructering
// const mhs = {
//   nama: "iqbal",
//   umur: 18,
// };
// // const nama = mhs.nama
// // jika pakai object harus sama namanya
// const { nama, umur } = mhs;
// console.log(nama);

// // assingment tampa deklarasi object
// ({ nama, umur } = {
//   nama: "iqbal",
//   umur: 18,
// });
// console.log(nama);

// const mhs = {
//   nama: "iqbal",
//   umur: 18,
// };

// // assign ke variabel baru
// const mhs = {
//   nama: "iqbal",
//   umur: 18,
// };
// // jika agar tidak sama
// const {nama : n, umur : u} = mhs
// // mangilnya sekarang pakai n / u
// console.log(n)

// memberikan default value
// const mhs = {
//   nama: "iqbal",
//   umur: 18,
//   email : "ballleeee"
// };

// const { nama, umur, email = "balle@gmail.com" } = mhs;
// console.log(email);

// // memberi nilai default dan juga assign ke variable baru
// const mhs = {
//   nama: "iqbal",
//   umur: 18,
//   email : "ballleeee"
// };

// const { nama  : n, umur : u, email : e = "balle@gmail.com" } = mhs;
// console.log(e);

// // rest parameter
// const mhs = {
//   nama: "iqbal",
//   umur: 18,
//   email : "ballleeee"
// };

// const { nama, ...value } = mhs;
// console.log(value.umur);

// // mengambil field pada object setelah di kirim ke parameter untuk function
// const mhs = {
//   id: 123,
//   nama: "iqbal",
//   umur: 18,
//   email: "ballleeee",
// };

// // disini masi object
// function getIdMhs(mhs) {
//     // disini yang di terima adalah propertynya saja
//     return mhs.id
// }
// // ynag di terima object
// console.log(getIdMhs(mhs))

// // disini dimbil idnya
// function getIdMhs({id}) {
//     // disini yang di terima adalah propertynya saja
//     return id;
// }
// // ynag di terima object
// console.log(getIdMhs(mhs))

// // descrutturing function
// function penjumlahanPerkalian(a, b) {
//   return [a + b, a - b, a * b, a / b];
// }

// const jumlah = penjumlahanPerkalian(2,3)[0]
// const kali = penjumlahanPerkalian(2,3)[1]
// console.log(jumlah)
// console.log(kali)

// // dengan mngunakan detructuring
// const [jumlah,kali] = penjumlahanPerkalian(2,3)
// console.log(jumlah)
// console.log(kali)

// // urutan sangat berperngaruh
// const [tambah, kurang, kali, bagi] = penjumlahanPerkalian(2, 3);
// console.log(tambah);
// console.log(kurang);
// console.log(kali);
// console.log(bagi);

// // jika pingin tidak berpengaruh maka gunakan object destructuring
// function kalkulasi(a, b) {
//   return {
//     tambah: a + b,
//     kurang: a - b,
//     kali: a * b,
//     bagi: a / b,
//   };
// }

// const {bagi, kali , kurang, tmabah} = kalkulasi(2,3)
// console.log(bagi)

// // destructur function arguments
// const mhs1 = {
//   nama: "iqbal",
//   umur: 18,
//   email: "balle@gmail.com",
//   nilai: {
//     mtk: 99,
//     pd: 99,
//     wo: 99,
//     uts: 99,
//     uas: 99,
//   },
// };

// function cetakMhs(mhs) {
//   return ` hallo nama saya ${mhs.nama} saya berumur ${mhs.umur} tahun`;
// }

// console.log(cetakMhs(mhs1));

// // jika pakai destrukturing
// function cetakMhs({ nama, umur, nilai: { mtk, pd, wo, uts, uas } }) {
//   return ` hallo nama saya ${nama} saya berumur ${umur} tahun dan nilai uas saya adalah ${uas}`;
// }
// console.log(cetakMhs(mhs1));