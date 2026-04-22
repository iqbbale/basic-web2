// // let thumbs = document.querySelectorAll(".container .thumbnail .thumb");
// let container = document.querySelector(".container");
// let ubahGambah = document.querySelector(".jumbo");
// let thumb = document.querySelectorAll(".thumb");

// container.addEventListener("click", function (e) {
//   // check apakah yang di click adalah thumb
//   if (e.target.className == "thumb") {
//     ubahGambah.src = e.target.src;
//     ubahGambah.classList.add("fade");
//     setTimeout(() => {
//       ubahGambah.classList.remove("fade");
//     }, 500);

//     thumb.forEach((el) => {
//       // if(e.classList.contains('active')){
//       //   thumb.classList.remove("active")
//       // }
//       el.className = "thumb";
//     });

//     e.target.classList.add("active");
//   }
// });