// event pada js mempresentasikan sebuah kejadiain yang terjadi di dalam DOM
// kejadiannya bisa di lakukan pada user / bisa di lakukan oleh API
// ada 2 cara menjalankan event 1. event handler, 2.addEventListerner

// // 1. eventHandler (cara lama), eventHandler akan menimpah perubahan lama
// const p3 = document.querySelector(".p3");

// function ubahWarnaP2() {
//   p2.style.backgroundColor = "lightBlue";
// }
// function ubahWarnaP3() {
//   p3.style.backgroundColor = "lightBlue";
// }

// const p2 = document.querySelector(".p2");
// p2.onclick = ubahWarnaP2;

// // 2. addEventsListerner, akan menambah yang baru
// const p4 = document.querySelector("section#b p");
// p4.addEventListener("click", function () {
//   alert("oke");
//   //ambil parent
//   const ul = document.querySelector("ul");
//   //   rangkai
//   const li = document.createElement("li");
//   const textLi = document.createTextNode("Holaa");
//   //   gabungkan
//   li.appendChild(textLi);
//   ul.appendChild(li);
// });

//  ---->Beda tapi sama<-----
// // ini contoh event handler ketika di click
// const p3 = document.querySelector(".p3");
// p3.onclick = function () {
//   p3.style.backgroundColor = "lightBlue";
// };

// p3.onclick = function () {
//   p3.style.color = "red";
// };

// // ini contoh addEventListerner ketika di click
// p3.addEventListener("dblclick", function () {
//   p3.style.backgroundColor = "lightBlue";
// });

// p3.addEventListener("click", function () {
//   p3.style.color = "red";
// });

// p3.addEventListener("mouseenter", function () {
//   p3.style.backgroundColor = "lightBlue";
// });

// p3.addEventListener("mouseleave", function () {
//   p3.style.backgroundColor = "white";
// });