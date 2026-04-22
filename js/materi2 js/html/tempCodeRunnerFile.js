let jumlahAngkot = 10;
let angkotBeroperasi = 6;
let nomerAngkot = 1;
for (nomerAngkot; nomerAngkot <= jumlahAngkot; nomerAngkot++) {
  if (nomerAngkot <= angkotBeroperasi && nomerAngkot !== 5) {
    console.log("Angkot No " + nomerAngkot + " beroprasi dengan baik");
  } else if (nomerAngkot === 8 || nomerAngkot === 10 || nomerAngkot === 5) {
    console.log("Angkot No " + nomerAngkot + " sedang lembur");
  } else if (nomerAngkot >= angkotBeroperasi + 1) {
    console.log("Angkot No " + nomerAngkot + " sedang tidak beroprasi");
  } else {
    console.log("angkot rusak");
  }
}