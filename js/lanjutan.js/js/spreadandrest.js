// spread operator itu adalah memecah iterables menjadi single elment

// const mhs = ["iqbal", "dwi", "rachmad"];
// console.log(...mhs[0])

// // ... inikna rest parameter yah nah untuk ...mhs[0] kenapa kok bisa di ambil satu2 karena itu adalah mengambil index2nya
// // dikira ...mhs[0] itu adalah di iqbalnya mengandung 0-4 index mangkanya objectnya terpisah saat di cosole.log

// // Mnegabungkan 2 arry
// const mhs = ["iqbal", "dwi", "rachmad"];
// const dosen = ["bebe", "uhuhu", "lili"];
// // const orang = [...mhs, ...dosen]
// // untuk pakai spread operator enak bisa di tambahkan nama di tengah2nya
// // const orang = [...mhs, "aji",...dosen]
// // jika concat itu tidak bisa
// // const orang = mhs.concat(dosen)
// console.log(orang);

// // Mengcopy Aryy
// const mhs = ["iqbal", "dwi", "rachmad"];
// // jika pakai seperti ini itu aslinya dia tidak mengcopy mhsnya tetapi malah menimpah membuat refresi baru dan merujuk ke arry utama
// // const mhs1 = mhs;
// // mhs1[0] = "bulbul";
// // jika pakai spread arry awalnya tetap dan tidak mengangu arry utama
// const mhs1 = [...mhs]
// mhs1[0] = "balle"
// console.log(mhs1);

// const liNama = document.querySelectorAll("li");
// console.log(liNama[0].textContent)
// const mhs = [];
// for (let i = 0; i < liNama.length; i++) {
//   mhs.push(liNama[i].textContent);
// }
// console.log(mhs);

// const mhs = liNama.map(m=>m.textContent)
// // kita spread agar bisa masuk karena jika tidak di spread tidak akan bisa karena .map itu arry sedangkan liNama di dalam sebuah node list
// const mhs = [...liNama].map((m) => m.textContent);
// console.log(liNama);

// const nama = document.querySelector(".nama");
// const huruf = [...nama.textContent].map((h) => `<span>${h}</span>`).join("");
// // console.log(huruf);
// nama.innerHTML = huruf