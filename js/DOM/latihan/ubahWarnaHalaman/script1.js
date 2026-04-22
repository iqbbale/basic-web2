// punyaku

// // const btnWarna = document.getElementById("btnWarna");
// const body = document.body;
// const btnWarna = document.createElement("button");
// const textBtn = document.createTextNode("Click Here!");
// btnWarna.appendChild(textBtn);
// body.appendChild(btnWarna);

// btnWarna.style.cursor = "pointer";
// btnWarna.addEventListener("mouveenter", function () {
//   body.style.backgroundColor = "black";
//   body.style.color = "white";
// });
// btnWarna.addEventListener("mouseleave", function () {
//   body.style.backgroundColor = "white";
//   body.style.color = "black";
// });

// bersama pak sandika
// const tUbahWarna = document.getElementById("tUbahWarna");
// tUbahWarna.onclick = function () {
//   // document.body.style.backgroundColor = "lightBlue";
//   // document.body.setAttribute("class", "biru-muda");
//   // document.body.classList.toggle("biru-muda");
// };

// const tAcakWarna = document.createElement("button");
// const textTombol = document.createTextNode("Acak Warna");
// tAcakWarna.appendChild(textTombol);
// tAcakWarna.setAttribute("type", "button");
// tUbahWarna.after(tAcakWarna);
// tAcakWarna.addEventListener("click", function () {
//   const r = Math.round(Math.random() * 255 + 1);
//   const g = Math.round(Math.random() * 255 + 1);
//   const b = Math.round(Math.random() * 255 + 1);
//   console.log(r);
//   document.body.style.backgroundColor = `rgb(${r},${g},${b})`;
// });

// const sMerah = document.querySelector("input[name=sMerah");
// const sHijau = document.querySelector("input[name=sHijau");
// const sBiru = document.querySelector("input[name=sBiru");
// sMerah.addEventListener("change", function () {
//   //   console.log(sMerah.value);
//   const r = sMerah.value;
//   const g = sHijau.value;
//   const b = sBiru.value;

//   document.body.style.background = `rgb(${r},${g},${b})`;
// });
// sHijau.addEventListener("input", function () {
//   //   console.log(sMerah.value);
//   const r = sMerah.value;
//   const g = sHijau.value;
//   const b = sBiru.value;
//   document.body.style.background = `rgb(${r},${g},${b})`;
// });
// sBiru.addEventListener("input", function () {
//   //   console.log(sMerah.value);
//   const r = sMerah.value;
//   const g = sHijau.value;
//   const b = sBiru.value;
//   document.body.style.background = `rgb(${r},${g},${b})`;
// });

// // membuat agar kursor bisa mengerakan warna
// document.body.addEventListener("mousemove", function (event) {
//   // posisi mouse
//   // console.log(event.clientX)
//   // console.log(event.clientY)
//   // ukuran browser
//   // console.log(window.innerWidth);
//   const xPos = Math.round((event.clientX / window.innerWidth) * 255);
//   const YPos = Math.round((event.clientY / window.innerHeight) * 255);
//   document.body.style.backgroundColor = `rgb(${xPos}, ${YPos}, 100)`;
//   // console.log(xPos);
// });