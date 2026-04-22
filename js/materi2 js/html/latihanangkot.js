// var angka = prompt("masukan jumlah angka");
// if (angka % 2 === 0) {
//   alert(angka + "angka genap");
// } else if (angka % 2 === 1) {
//   alert(angka + "angka ganjil");
// } else {
//   alert
//   ("maaf tidak bisa string");
// }

// laatihan angkot

// let jumlahAngkot = 10;
// let angkotBeroperasi = 6;
// let nomerAngkot = 1;
// while (nomerAngkot <= angkotBeroperasi) {
//   console.log("Angkot No " + nomerAngkot + " beroprasi dengan baik");
//   nomerAngkot++;
// }

// for ( nomerAngkot = angkotBeroperasi + 1;  nomerAngkot <= jumlahAngkot; nomerAngkot++) {
//   console.log("Angkot No " + nomerAngkot + " sedang tidak beroprasi");
// }

// latihan angkok 3
// let jumlahAngkot = 10;
// let angkotBeroperasi = 6;
// let nomerAngkot = 1;
// for (nomerAngkot; nomerAngkot <= jumlahAngkot; nomerAngkot++) {
//   if (nomerAngkot <= angkotBeroperasi && nomerAngkot !== 5) {
//     console.log("Angkot No " + nomerAngkot + " beroprasi dengan baik");
//   } else if (nomerAngkot === 8 || nomerAngkot === 10 || nomerAngkot === 5) {
//     console.log("Angkot No " + nomerAngkot + " sedang lembur");
//   } else if (nomerAngkot >= angkotBeroperasi + 1) {
//     console.log("Angkot No " + nomerAngkot + " sedang tidak beroprasi");
//   } else {
//     console.log("angkot rusak");
//   }
// }

// membuat object angkot aku sendiri
// var hasil = 0;
// var penumpang = [];
// var angkot1 = {
//   namaSopir: "blone",
//   trayek: "surabaya barat - surabaya timur",
//   kas: function (uang) {
//     hasil += uang ;
//     return hasil;
//   },
//   penumpangNaik: function (namaPenumpang, penumpang) {
//     // jika kosong maka masukan
//     if (penumpang.length == 0) {
//       penumpang.push(namaPenumpang);
//       return penumpang;
//     } else {
//       for (var i = 0; i < penumpang.length; i++) {
//         if (penumpang[i] == undefined) {
//           penumpang[i] = namaPenumpang;
//           return penumpang;
//         } else if (penumpang[i] == namaPenumpang) {
//           console.log("nama penumpang sudah ada silahkan masukan nama lainnya");
//           return penumpang;
//         } else if (i == penumpang.length - 1) {
//           penumpang.push(namaPenumpang);
//           return penumpang;
//         }
//       }
//     }
//   },
//   penumpangTurun: function (namaPenumpang, penumpang) {
//     if (penumpang.length == 0) {
//       console.log("maaf nama penumpang belum ada mungkin belum naik");
//     } else {
//       for (var i = 0; i < penumpang.length; i++) {
//         if (penumpang[i] == namaPenumpang) {
//           penumpang[i] = undefined;
//           return penumpang;
//         } else if (i == penumpang.length - 1) {
//           penumpang.push(namaPenumpang);
//           return penumpang;
//         }
//       }
//     }
//   },
// };

// membuat object angkot bersama pak sandika
function Angkot(sopir, trayek, penumpang, kas) {
  this.sopir = sopir;
  this.trayek = trayek;
  this.penumpang = penumpang;
  this.kas = kas;

  this.penumpangNaik = function (namaPenumpang) {
    this.penumpang.push(namaPenumpang);
    return this.penumpang;
  };

  this.penumpangTurun = function (namaPenumpang, bayar) {
    if (this.penumpang.length == 0) {
      alert("angkot masi kosong");
      return false;
    }

    for (var i = 0; i < this.penumpang.length; i++) {
      if (this.penumpang[i] == namaPenumpang) {
        this.penumpang[i] = undefined;
        this.kas += bayar;
        return this.penumpang;
      }
    }
  };
}

var angkot1 = new Angkot("belee", ["surabaya barat", "surabaya timur"], [], 0);
var angkot2 = new Angkot("kewa", ["surabaya timur", "surabaya tengah"], [], 0);