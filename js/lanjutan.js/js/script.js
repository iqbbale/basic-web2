// 1. object literal
// let mhs = {
//     nama : "iqbal",
//     nim : "e41253039",
// }

// // 2. function declaration
// function nama(){
//     let mhs1 = mhs;
//     console.log(mhs1.nama)
// }
// nama()

// //3. function ekpresion
// let nama = function(){
//     const mhs1 = mhs;
//     console.log(mhs1.nama)
// }
// console.log(nama())

// // 4. constructor function
// function Mhs(nama, energy){
//     this.nama = nama;
//     this.energy = energy;

//     this.main = function(jam){
//         this.energy -= jam;
//         console.log(`kamu suda main terlalu lama jadi energy kamu berkurang sebanyak ${jam}`)
//     }
// }

// const hallo = new Mhs("iqbal", 10)

// //5. Object.create
// let suply = {
//   main: function (jam) {
//     this.energy -= jam;
//     console.log(`kamu terllau banya main`);
//   },
//   makan: function (porsi) {
//     this.energy += porsi;
//     console.log(`kamu habis makan`);
//   },
// };

// function Mahasiswa(nama, energy) {
//   const sup = Object.create(suply);
//   sup.nama = nama;
//   sup.energy = energy;
//   return sup
// }

// const namamu = new Mahasiswa("iqbal", 10);

// // 6. prototype
// function Mhs(nama,energy){
//     this.nama = nama
//     this.energy = energy
// }

// Mhs.prototype.main = function(jam){
//     this.energy -=  jam
//     console.log(`kamu sudah main`)
// }

// Mhs.prototype.makan = function(porsi){
//     this.energy += porsi;
//     console.log(`anjay kamu sudah maem`)
// }

// const iqbal = new Mhs("iqbal", 100)

// 7. class
// class Mhs{
//     constructor(nama,energy){
//         this.nama = nama
//         this.energy = energy
//     }
//     main(jam){
//         this.energy -= jam
//         console.log(`kamu suda main lama`)
//     }
//     makan(porsi){
//         this.energy += porsi;
//         console.log(`kamu baru makan`)
//     }
// }

// const iqbal = new Mhs("iqbal", 10)

// arry
// const arry =[]
// Arry.prototype.
// sort