// $.ajax({
//   url: "http://www.omdbapi.com/?apikey=dca61bcc&s=avengers",
//   success: (movies) => console.log(movies),
// });

// // ajax vanila
// const xhr = new XMLHttpRequest();
// xhr.onreadystatechange = function () {
//   if (xhr.status === 200) {
//     if (xhr.readyState === 4) {
//       console.log(JSON.parse(xhr.response));
//     }
//   } else {
//     console.log(xhr.responseText);
//   }
// };

// xhr.open("get", "http://www.omdbapi.com/?apikey=dca61bcc&s=avengers")
// xhr.send();

// method baru js fetch, tetapi fect mengembalikan promise
// const movies = fetch("http://www.omdbapi.com/?apikey=dca61bcc&s=avengers")
// console.log(movies)
// fetch("http://www.omdbapi.com/?apikey=dca61bcc&s=avengers")
//   .then((response) => response.json())
//   .then((response) => console.log(response));

// promise
// promise adalh sebuah object yang mempresentasikan keberhasilan / kegagalan dalan asycronns dimasa yang akan datang
// janji (terpenuhi / ingkar)
// starte (fulfiled/ rejected/ pending)
// callback (resolve/ reject/ finally)
// akses (then / catch)
// resolve di tangkap then, reject di tangkap catch

// // contoh 1
// // promise punya 2 parameter
// let ditepati = true;
// const janji1 = new Promise((resolve, reject) => {
//   if (ditepati) {
//     resolve("janji telah di tepati");
//   } else {
//     reject("ingkar janji");
//   }
// });
// // console.log(janji1)

// janji1
//   .then((response) => console.log("oke : " + response))
//   .catch((response) => console.log("not oke : " + response));

// // contoh 2
// let ditepati = true;
// const janji2 = new Promise((resolve, reject) => {
//   if (ditepati) {
//     setTimeout(() => {
//       resolve("ditepati tapi setelah beberapa waktu");
//     }, 2000);
//   } else {
//     setTimeout(() => {
//       reject("tidak ditepati tapi setelah beberapa waktu");
//     }, 2000);
//   }
// });

// console.log("mulai");
// // kalo pakai ini bisa tau prosesnya
// // console.log(janji2.then(()=>console.log(janji2)))
// // jika ini langsung
// // janji2
// //   .then((response) => console.log("janji telah di tepati : " + response))
// //   .catch((response) => console.log("janji tidak di tepati : " + response));
// // ini jika ti tambah finally
// janji2
//   // finaly adalah setelah selesai di jalankan dan tidak pendigng lagi maka ia akan di jalankan terlebih dahulu
//   .finally(() => console.log("selesai menunggu"))
//   .then((response) => console.log("janji telah di tepati : " + response))
//   .catch((response) => console.log("janji tidak di tepati : " + response));
// console.log("selesai");

// didalam promise ada method namanya all
// Promise.all()

const film = new Promise((resolve) => {
  setTimeout(() => {
    resolve([
      {
        judul: "apee",
        sutradara: "uhuu",
        actor: "iqbal",
      },
    ]);
  }, 1000);
});

const cuaca = new Promise((resolve) => {
  setTimeout(() => {
    resolve([
      {
        kota: "surabaya",
        temperature: "30",
        kondisi: "cerah berawan",
      },
    ]);
  }, 500);
});

// film.then((response) => console.log(response));
// cuaca.then((response) => console.log(response));

Promise.all([film, cuaca])
    // .then((response) => console.log(response));
    .then(response => {
        const [film,cuaca] = response;
        console.log(film)
        console.log(cuaca)
    })
