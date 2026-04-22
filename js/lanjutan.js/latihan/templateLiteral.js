//  1 Html fragmnts
// const mhs = {
//   nama: "iqbal dwi rachmad",
//   umur: 18,
//   nrp: "e41253039",
//   email: "iqballe@gmail.com",
// };

// const el = `<div class="mhs">
//     <h2>${mhs.nama}</h2>
//     <span class="nrp">${mhs.nrp}</span>
// </div>`;

// document.body.innerHTML = el;

// // 2. looping
// const mhs = [
//   {
//     nama: "iqbal",
//     email: "balle@",
//   },
//   {
//     nama: "ballee",
//     email: "balle@",
//   },
//   {
//     nama: "create",
//     email: "balle@",
//   },
// ];

// const el = `<div class="mhs">
//  ${mhs
//    .map(
//      (m) => `<ul>
//     <li>${m.nama}</li>
//     <li>${m.email}</li>
//  </ul>`
//    )
//    .join("")}
// </div>`;

// document.body.innerHTML = el;

// // 3. conditional

// const lagu = {
//   judul: "funck",
//   penyayi: "wkwk",
//   feat : "uhuy"
// };

// const el = `<div class="lagu">
//     <ul>
//         <li>${lagu.judul}</li>
//         <li>${lagu.penyayi}  ${lagu.feat ? `(feat. ${lagu.feat}` : ""})</li>
//     </ul>
// </div>`;

// document.body.innerHTML = el;

// 4. nested
// html bersarang

// const mhs = {
//   nama: "balle",
//   semester: 6,
//   matakulia: [
//     "matdiskrit",
//     "pemrogramandasar",
//     "workshop",
//     "bahasa ingris",
//     "bahasa arap",
//   ],
// };

// function cetakmatakulia(matakulia) {
//   return `
//     <ol>
//         ${matakulia.map((mk) => `<li>${mk}</li>`).join(" ")}
//     </ol>
//     `;
// }

// const el = `<div class="mhs">
//     <h2>${mhs.nama}</h2>
//     <span class="semester">${mhs.semester}</span>
//     <h4>Mata kulia :</h4>
//     ${cetakmatakulia(mhs.matakulia)}
// </div>`;

// document.body.innerHTML = el;

// // tagg template literal
// const nama = "iqbal";
// const umur = 18;

// // ...namavariabel ini adalah baru di js bisa menampung sebua yang ada di dalam arry yang isinya template literals, namanya adalah values
// function coba(string, ...values) {
//   //   //   return values;
//   //   let result = "";
//   //   string.forEach((str, i) => {
//   //     // pakai || biar di akhir tidak ada undefined
//   //     result += `${str} ${values[i] || ""}`;
//   //   });
//   //   return result;

//   // radius sama saj aslinya tetapi lebih ringkas ${result} = ini seperti yang atas sebuah variabel kosong
//   // ${str} = ini untuk menampung nama umur nya
//   // i = ini untuk indexnya agar tau yang ke berapa
//   return string.reduce((result, str, i) => `${result}${str}${values[i] || ""}`);
// }
// const str = coba`hallo nama saya ${nama} dan umur saya adalah ${umur} tahun`;
// console.log(str);


// // tagg template literal
// const nama = "iqbal";
// const umur = 18;
// const email = "balle@gmail"

// function highlight(string, ...values) {
//   return string.reduce((result, str, i) => `${result}${str} <span class="hl">${values[i] || ""}</span>`, "");
// }
// const str = highlight`hallo nama saya ${nama} dan umur saya adalah ${umur} tahun dan email saya adalah ${email}`;

// document.body.innerHTML = str