// Proxy terdiri dari dua bagian utama: target (objek asli) dan handler (objek yang mendefinisikan operasi pencegatan/traps). 
// Trap	- Intercepts(Mencegat Aksi) - Penggunaan Utama
// get	--> obj.prop (Membaca) --> Validasi baca, default value, logging
// set	--> obj.prop = value (Menulis) --> Validasi data, sanitasi, UI binding
// apply--> func() (Memanggil Fungsi) --> Modifikasi argumen, log, pembatasan
// construct --> new Func() (Instance Kelas) --> Memvalidasi new instance
// has --> 'prop' in obj --> Menyembunyikan properti tertentu
// deleteProperty --> delete obj.prop --> Melarang penghapusan properti


// apply()
// // target = target memangil object
// // thisArg = argument untuk pemangilan
// // argumentList = sebuah arry yang mengandung argument melalui function;
// // apply () = method yang bisa mengembalikan beberapa nilai yang di hadirkan dari nilai funcgsi yang di pangil

// function sum(a,b){
//     return a + b;
// }

// const handler = {
//     apply(target,thisArg, argumentList){
//         console.log(`calculate sum : ${argumentList}`);
//         return target(argumentList[0], argumentList[1]) * 10;
//     },
// }

// const proxy = new Proxy(sum,handler);

// console.log(sum(1,2));
// console.log(proxy(1,2))

// const p = new Proxy(function (){}, {
//     apply(target,thisArg,argumanetList){
//         console.log(`called : ${argumanetList}`);
//         return argumanetList[0] + argumanetList[1] +  argumanetList[2];
//     }
// })

// console.log(p(1,2,3))


// const user = { name: "John", age: 30 };

// const handler = {
//   // 'prop' adalah properti, 'value' adalah nilai baru yang di-set
//   set(target, prop, value) {
//     if (prop === 'age' && value < 0) {
//       console.log("Umur tidak boleh negatif");
//       return false; // Gagal menyetel
//     }
//     target[prop] = value; // Menetapkan nilai ke 'target' (obj)
//     return true;
//   }
// };

// const proxyUser = new Proxy(user, handler);
// proxyUser.age = -5; // Output: Umur tidak boleh negatif


// contruct()
// new Proxy(target, {
//   construct(target, argumentsList, newTarget) {
//   }
// })
// target = menjadi construct obj;
// argumentList = mengandung arguments melalui construct
// newTarget = The constructor that was originally called.
// The construct() method must return an object, representing the newly created object.

// function Monster(disposition){
//     this.disposition = disposition;
// }

// const handler = {
//     construct(target, args){
//         console.log(`creating a ${target.name}`);
        
//         return new target(...args);
//     }
// }

// const proxiedMonster = new Proxy(Monster,handler);

// console.log(new proxiedMonster("fierce").disposition);

// const p = new Proxy(function (){},{
//     construct(target,argumentList, newTraget){
//         console.log(`called : ${argumentList}`);
//         return {value : argumentList[0] * 10};
//     }
// })

// console.log(new p(1).value);

// defineProperty
// The following parameters are passed to the defineProperty() method. this is bound to the handler.
// target
// The target object.
// property
// A string or Symbol representing the property name.
// descriptor
// The descriptor for the property being defined or modified.
// Return value
// The defineProperty() method must return a Boolean indicating whether or not the property has been successfully defined. Other values are coerced to booleans.

// const handler = {
//   defineProperty(target, key, descriptor) {
//     invariant(key, "define");
//     return true;
//   },
// };

// function invariant(key, action) {
//   if (key[0] === "_") {
//     throw new Error(`Invalid attempt to ${action} private "${key}" property`);
//   }
// }

// const monster = {};
// const proxy = new Proxy(monster, handler);

// console.log((proxy._secret = "easily scared"));
// // Expected output: Error: Invalid attempt to define private "_secret" property

// const p = new Proxy(function(){}, {
//     defineProperty(target, prop, description){
//         console.log(`called : ${prop}`);
//         return true;
//     }
// })

// const desc = {configurate : true, enumerable : true, value : 10};
// Object.defineProperty(p, "a",desc);

// const p = new Proxy({},{
//     defineProperty(target,prop,descriptor){
//         console.log(descriptor);
//         return Reflect.defineProperty(target, prop, descriptor);
//     }
// })

// Object.defineProperty(p, "name", {
//     value : "proxy",
//     type : "custom"
// })

// // deleteProperty()
// The following parameters are passed to the deleteProperty() method. this is bound to the handler.
// target
// The target object.
// property
// A string or Symbol representing the property name.
// Return value
// The deleteProperty() method must return a Boolean indicating whether or not the property has been successfully deleted. Other values are coerced to booleans.
// Many operations, including the delete operator when in strict mode, throw a TypeError if the [[Delete]] internal method returns false.

// const monster = {
//     texture : "scaly"
// }

// const handler = {
//     deleteProperty(target, prop){
//         if(prop in target){
//             delete(target[prop]);
//             console.log(`property remove : ${prop}`)
//         }
//     }
// }

// console.log(monster.texture);
// const proxy = new Proxy(monster, handler);
// delete proxy.texture;

// console.log(monster.texture)

// const p = new Proxy({}, {
//     deleteProperty(target, prop){
//         if(!(prop in target)){
//             console.log(`property not found : ${prop}`)
//             return false;
//         }
//         delete target[prop];
//         console.log(`property removed ${prop}`);
//         return true;
//     }
// })

// p.a = 10;
// console.log("a" in p);
// const result1 = delete p.a;
// console.log(result1);
// console.log("a" in p);

// const result2 = delete p.a;
// console.log(result2);


// // get()
// The following parameters are passed to the get() method. this is bound to the handler.
// target
// The target object.
// property
// A string or Symbol representing the property name.
// receiver
// The this value for getters; see Reflect.get(). This is usually either the proxy itself or an object that inherits from the proxy.
// Return value
// The get() method can return any value, representing the property value.

// const monster = {
//     secret : "easily scared",
//     eyeContact : 4
// }

// const handler = {
//     get(target, prop, receiver){
//         if(prop === "secret"){
//             return `${target.secret.substring(0,4)}....shhh`
//         }
//         return Reflect.get(...arguments);
//     }
// }

// const proxy = new Proxy(monster, handler);

// console.log(monster.eyeContact);
// console.log(proxy.secret);

// const p = new Proxy({},{
//     get(target, prop, receiver){
//         console.log(`called : ${prop}`);
//         return 10;
//     }
// })

// console.log(p.a);

// // Saat Anda menggunakan Object.defineProperty,
// // Anda sedang membuat "kotak" properti di dalam objek. 
// // Di dalam kotak bernama "a" tersebut, 
// // Anda menyimpan beberapa konfigurasi (disebut Property Descriptor):
// // Atribut,Nilai,Keterangan
// // value,10,Ini adalah isi datanya.
// // writable,false,Nilainya tidak bisa diubah (read-only).
// // configurable,false,Pengaturan ini tidak bisa dihapus/diubah lagi.
// // enumerable,false,Tidak muncul saat di-looping (seperti for...in).
// const obj = {};
// Object.defineProperty(obj, "a", {
//     configurable : false,
//     enumerable  : false,
//     value : 10,
//     writable : false,
// })

// const p = new Proxy(obj, {
//     get(target, prop, receiver){
//         console.log(`property : ${prop}`)
//         return target[prop]
//     }
// })

// console.log(p.a)

// set()
// The following parameters are passed to the set() method. this is bound to the handler.
// target
// The target object.
// property
// A string or Symbol representing the property name.
// value
// The new value of the property to set.
// receiver
// The this value for setters; see Reflect.set(). This is usually either the proxy itself or an object that inherits from the proxy.

// sytack
// new Proxy(target, {
//   set(target, property, value, receiver) {
//   }
// })

// const monster = {eyeCount : 4};

// const handler = {
//     set(obj, prop, value){
//         if(prop === "eyeCount" && value % 2 !== 0){
//             console.log("Moster must have an even number of eyes");
//         }else{
//             return Reflect.set(...arguments);
//         }
//     }
// }

// const proxy = new Proxy(monster, handler);

// proxy.eyeCount = 1
// console.log(proxy.eyeCount);
// proxy.eyeCount = 2;
// console.log(proxy.eyeCount)


// const p = new Proxy({},{
//     set(target,prop,value,receiver){
//         target[prop] = value;
//         console.log(`property set : ${prop} = ${value}`);
//         return true
//     }
// })

// console.log("a" in p);
// p.a = 10;
// console.log("a" in p);
// console.log(p.a)