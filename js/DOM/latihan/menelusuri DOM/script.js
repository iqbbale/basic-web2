// // event handling
// let hapusCard = document.querySelector(".close");
// let card = document.querySelector(".card")

// hapusCard.addEventListener("click",function(){
//     card.style.display = "none";
// })

// DOM TRAVERSAL
// METHOD  = parentNode, parentElement, nextElementSibling, previousElementSiblig,

// const close = document.querySelectorAll(".close");
// for (let i = 0; i < close.length; i++) {
//   close[i].addEventListener("click", function (e) {
//     // domnya yang parent
//     // close[i].parentElement.style.display = "none"
//     e.target.parentElement.style.display = "none"
//   });
// }

// close.forEach((e) => {
//   e.addEventListener("click", (e) => {
//     e.target.parentElement.style.display = "none";
//   });
// });

// const nama = document.querySelector(".nama");
// // console.log(nama.parentElement.parentElement);
// console.log(nama.nextElementSibling)

// // prevent default untuk menangani (element html agar tidak kembali ke halamanya "a")
// close.forEach((el) => {
//   el.addEventListener("click", (e) => {
//     e.target.parentElement.style.display = "none";
//     e.preventDefault();
//     // stoppropagation itu untuk menghentikan efek bumbling
// // event bumbling itu ketika di jalankan di tombol close cardnya juga akan di jalankan karena ilustraslinya seperti gelembung yang menguap di satu container
//     e.stopPropagation()
//   });
// });

// const cards = document.querySelectorAll(".card");
// cards.forEach(function (card) {
//   card.addEventListener("click", (e) => {
//     alert("oke");
//   });
// });

// langka mencari semua
// const container = document.querySelector(".container");
// container.addEventListener("click", function (e) {
//   if (e.target.className == "close") {
//     e.target.parentElement.style.display = "none";
//     e.preventDefault();
//   }
// });
