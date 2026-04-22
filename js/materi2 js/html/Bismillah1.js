// var anjay = 1;
// while(anjay){
//     confirm("hallo")
// }

// var nilaiAwal = 1 -> //nilai awal
// while(nilaiAwal <= 10) -> //kondisi terminasi {
//     console.log("hello world" + " "+nilaiAwal)
// nilaiAwal++ -> //incremen / decrement
// }

// for(nilai awal; kondisi terminasi; increment/decrement)
// for(var nilaiAwal = 1; nilaiAwal <= 10; nilaiAwal++){
//     console.log("hello world "+nilaiAwal)
// }

// switch
// var angka = parseInt(prompt("masukan angka anda"))
// var angka = prompt("masukan angka");

// switch (angka) {
//   case 1:
//     alert("anda memasukan angka 1");
//     break;
//   case 2:
//     alert("anda memasukan angka 2");
//     break;
//   case 3:
//     alert("anda memasukan angka 3");
//     break;
//   default:
//     alert("angka yang anda masukan salah")
//     break
// }

// var item = prompt(
//   "masukab nama makanan /  minuman : \n (cth : nasi, daging, susu, humburger, softdrink)"
// );

// switch (item) {
//   case "nasi":
//   case "daging":
//   case "susu":
//     alert("makanan minuman yang sehat");
//     break;
//   case "humburger":
//   case "softdrink":
//     alert("makanan / minuman tidak sehat");
//     break;
//   default:
//     alert("kamu tidak memasukan makanan");
//     break;
// }

// let i = parseInt(prompt("masukan bilangan integer"))
// switch(i){
//     case i < 10 :
//         console.log("bilangan kurang gdari 10")
//         break;
//     case i > 5:
//         console.log("bilangan benar")
//     default:
//         console.log("tidak masuk bilangan")
// }

// function
// function jumlahvolume2kubus(a,b){
//     var volumeA;
//     var volumeB;
//     var total;

//     volumeA = a * a * a;
//     volumeB = b * b * b;
//     total = volumeA + volumeB

//     return total;
// }

// console.log(jumlahvolume2kubus(4,2))

// function tambah(a,b){
//     return a + b
// }
// var a = parseInt(prompt("masukan nilai 1"));
// var b = parseInt(prompt("masukan nilai 2"));
// var hasil = tambah(a*1,b*3)
// console.log(hasil)

// function
// function tambah(a, b) {
//   return a + b;
// }
// function kali(a, b) {
//   return a * b;
// }
// var hasil = kali(tambah(1, 2), tambah(2, 2));
// console.log(hasil);

// function tambah() {
//   var hasil = 0;
//   for (var i = 0; i < arguments.length; i++) {
//     hasil += arguments[i];
//   }
//   return hasil
// }

// var coba = tambah(2,1,2,3)
// console.log(coba)

// java script itu mengunakan function scope

// // global scope / window
// var a = 2;

// // variabel local
// function test() {
//   // name cinflict
//   // jika ingin gunakan variabel global maka langsung saja pakai a jadi a disini akan mencari var luar jika ada maka di timpah
//   // a = 3
//   // jika ingin mengunakan var local maka gunakan declarasi var/let/coonst
//   var a = 3;
// }

// test(a);

// rekursi adalah sebuah function yang memangil functionya sendiri
// base case untuk menghentikan rekursi
// for(var i = 10; i >= 1; i--){
//   console.log(i)
// }

// function tampilAngka(n) {
//   // "if" adalah base case
//   if(n === 0){
//     return;
//   }
//   console.log(n);
//   return tampilAngka(n - 1);
// }

// console.log(tampilAngka(10));

// function tampilAngka(n) {
//   // if adalah base case
//   if(n === 0){
//     return 1;
//   }
//   return n * tampilAngka(n - 1);
// }

// console.log(tampilAngka(5));

// function declaration
// function namafunction (parameter){isikerjanya}

// functions ekspresion
// var nama = function(parameter){isikerjanya}

// manipulasi array
// 1. menambah array
// var arry = []
// arry[0] = "iqbal";
// arry[1] = "the best trader";
// arry[2] = "kaya"

// console.log(arry)

// 2. menghapus isi arry
// var arry = ["iqbal", "kaya", "raya"];
// arry[1] = undefined
// console.log(arry)

// 3. menapilkan isi array
// var arry = ["iqbal", "kaya", "raya"];
// for (var i = 0; i < arry.length; i++) {
//   console.log("mahasiswa ke - " + (i +1) + " "+ arry[i]);
// }

// method pada array
// method adalah function yang di dalam object
// 1. join
// var arry = ["iqbal", "kaya", "raya"]
// console.log(arry.join(" - "))

// 2. push & pop
// arry.push("guanteng", "alim", " taat agama")
// arry.pop()
// console.log(arry.join(" - "))

// 3. unshift dan shift
// arry.unshift("masyaallah")
// arry.shift()
// console.log(arry.join(" - "))

// 4. slice, splice
// splice (index awal, maudihapusberapa, element baru1,elementbaru2, .... )
// arry.splice(2, 0 , "anjay")
// arry.splice(1,2, "anjayy")
// console.log(arry.join(" - "))

// slice mengiris sebuaharray menjadi arry yang baru
// slice(awal, akhir)
// var arry = ["iqbal", "kaya", "raya", "trader", "fullstack"]
// var arry2 = arry.slice(1,4);
// console.log(arry2.join(" - "))

// 5. foreach, map
// var angka = [1, 2, 3, 4, 5, 6, 7, 8];
// var nama = ["iqbal", "anjay", "gurinjay"]

// nama.forEach(function(e,i){
//     console.log(`mahasiswa ke - ${i + 1} adalah ${e}`)
// })

// map
// map itu mengembalikan array jika forEach itu tidak mengembalikan arry
// var angka = [2,1,6,3,5,4,7,8]
// var angka2 = angka.map(function(e){
//     return e * 2
// })

// angka.forEach(function (e) {
//   return e * 2;
// });

// console.log(angka2.join(" - "))
// console.log(angka.join(" - "));

// 6. sort
// // sort itu untuk mangurutkan, tetapi hati2 karena mengurutkan depannya
// // var angka = [2,1,6,3,5,4,7,8]
// var angka = [2, 1, 10, 6, 11, 20, 3, 5, 4, 7, 8];

// // angka.sort()
// angka.sort(function (a, b) {
//   return a - b;
// });
// console.log(angka.join(" - "));

// 7. filter, find
// nb : find hanya bisa mengembalikan 1 nilai, filter bisa mengembalikan banya nilai
// find mengembalikan sebuah angka bukan arry, jika filter mengembalikan sebuah array
// join hanya bisa di gunakan dalam arry / string

// var angka = [2, 1, 10, 6, 11, 20, 3, 5, 4, 7, 8];
// var angka2 = angka.find(function(e){
//     return e > 5;
// })
// console.log(angka2)

// object
// variabel yang ada di dalam object di sebut ssebagai property
// function yang ada di dalam sebuah object di sebut sebagai method

// object literal
// var mhs = {
//     nama : 'iqbal',
//     umur : 18,
//     ips : [4,4,4,4,4,4,4,4],
//     alamat : {
//         jalan : "lidah wetan",
//         kota : "surabaya"
//     }
// };

// var mhs1 = {
//   // kita akan menyimpan key dan value
//   nama: "iqbal",
//   nrp: 41253039,
//   email: "iqbal@gegeg",
//   jurusan: "teknik informatika",
// };

// var mhs2 = {
//   // kita akan menyimpan key dan value
//   nama: "timoty",
//   nrp: 41253039,
//   email: "iqbal@gegeg",
//   jurusan: "teknik informatika",
// };

// // fuction declaration
// function buatObjectMhs(nama, nrp, email, jurusan) {
//   var mhs = {};
//   mhs.nama = nama;
//   mhs.nrp = nrp;
//   mhs.email = email;
//   mhs.jurusan = jurusan;

//   return mhs;
// }

// var mhs3 = buatObjectMhs("iqbal", "e41253039", "iqbale", "teknik informatika");
// var mhs4 = buatObjectMhs("balle", "e4671372", "%ehd", "teknik indorma");

// // function contructor
// function Mhs(nama, nrp, email, jurusan) {
//     // var this = {}

//   this.nama = nama;
//   this.nrp = nrp;
//   this.email = email;
//   this.jurusan = jurusan;

// //   return this
// }

// // new adalah keywordnya pakai agar funtionya tidak mengira bahwa function declaration
// var mhs5 = new Mhs("iqbal", "e425372", "iuiw", "teknikinformatika")

// this is this bahas this
// membuat object
// // bahas this, this adalah sebuah keyword special secara otomatis di definisikan pada setiap function, ketika membuat function maka setiap fucntion itu memiliki this
// console.log(this);

// cara - 1
// function declaration
// function halo(){
//     console.log(this)
// }
// this.halo()
// this adalah mengembalikan object global

// cara -2 objetc literal
// var obj = { a: 10, nama: "iqbal" };
// obj.hallo = function () {
//   console.log(this);
//   console.log("hallo");
// };
// obj.hallo();
// this mengembalikan object yang bersangkutan

// // cara - 3 constructor
// function Hallo(){
//     console.log(this)
//     console.log("hallo");
// }
// var obj1 = new Hallo();
// var obj2 = new Hallo();
// // this mengembalikan object yang baru di buat