// // DOM SELECTION
// // di depannya get harus ada node rootnya karena html itu defaultnya adalah document, dan kenapa kok depannya kecil seteah itu di mulai dengan depannya besar karena js memakai  Camel Case

// // document.getElementById() -> element
// const judul = document.getElementById("judul");
// judul.style.color = "red";
// judul.style.backgroundColor = "#ccc";
// judul.innerHTML = "Iqbal Dwi Rachmad";

// // html collection adalah kumpulan2 element
// // document.getElementsByTagName() -> html collection
// const p = document.getElementsByTagName("p");
// for (let i = 0; i < p.length; i++) {
//   p[i].style.backgroundColor = "lightBlue";
// }

// const h1 = document.getElementsByTagName("h1")[0];
// h1.style.fontSize = "50px";

// // document.getElementByClassName -> html collection
// const p1 = document.getElementsByClassName("p1");
// p1[0].innerHTML = "ini di ubah dari js";

// // selector disini bisa di anggap selector css
// // document.querySelector() -> element yang memangil selectornya
// // ketika mengunakan querySelector maka dia akan mengubah/mengambil yang pertama kali di temukan saja
// // jika querySelectorAll maka akan mengubah semuanya / mengambil
// const p4 = document.querySelector("section#b p");
// p4.style.color = "green";
// p4.style.fontSize = "30px";
// p4.style.fontWeight = "bold"

// const li2 = document.querySelector("section#b ul li:nth-child(2)");
// li2.style.backgroundColor = "orange"

// // document.querySelectorAll -> node list / html collection
// const p = document.querySelectorAll("p");
// for(let i = 0 ; i < p.length;i++){
//     p[i].style.backgroundColor = "lightBlue"
// }

// // Mengubah Node root, node root adalah document
// const sectionB = document.getElementById("b");
// const p4 = sectionB.querySelector("p");
// p4.style.backgroundColor = "orange"

// // manipulasi element!
// const judul = document.getElementById("judul");
// judul.innerHTML = "<em>IQBAL</em>";

// const sectionA = document.querySelector("section#a .p2");
// sectionA.innerHTML = "hello world"

// const judul = document.querySelector("#judul");
// judul.style.backgroundColor = "lightBlue";
// judul.style.color = "white"

// const judul = document.getElementsByTagName("h1")[0];
// judul.setAttribute("class", "iqbal");
// const a = document.querySelector("section#a a");

// const p2 = document.querySelector(".p2");
// // p2.setAttribute("class", "label")
// //  tidak mengunakan setAtribute lagi ketika menambahkan class baru pakailah classList agar bsa di manipulasi
// p2.classList.add("label")
// p2.classList.remove("label")
// p2.classList.toggle("label")
// document.body.classList.toggle("biru-muda")
// p2.classList.add("satu")
// p2.classList.add("due")
// p2.classList.item("1")
// p2.classList.contains("due")
// p2.classList.replace("satu","tiga")

// // DOM manipulasi NODE
// // buat element baru
// const pbaru = document.createElement("p");
// const teksPbaru = document.createTextNode("paragraph baru");
// // simpan tuliisan pada paragraf
// pbaru.appendChild(teksPbaru);

// // simpan pbaru di akhir section a
// const sectionA = document.querySelector("section#a");
// sectionA.appendChild(pbaru);

// // li
// const liBaru = document.createElement("li");
// const teksLibaru = document.createTextNode("item baru");
// liBaru.appendChild(teksLibaru);

// const ul = document.querySelector("section#b ul");
// const li2 = document.querySelector("section#b ul li:nth-child(2)");

// ul.insertBefore(liBaru, li2);

// const link = document.getElementsByTagName("a")[0];

// sectionA.removeChild(link);

// const sectionB = document.getElementById("b");
// const p4 = sectionB.querySelector("p");

// const h2Baru = document.createElement("h2");
// const textH2Baru = document.createTextNode("Judul Baru");
// h2Baru.appendChild(textH2Baru);

// sectionB.replaceChild(h2Baru, p4);

// pbaru.style.backgroundColor = "lightGreen";
// liBaru.style.backgroundColor = "lightGreen";
// h2Baru.style.backgroundColor = "lightGreen";