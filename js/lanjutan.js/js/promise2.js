// // To experiment with error handling, "threshold" values cause errors randomly
// const THRESHOLD_A = 8; // can use zero 0 to guarantee error

// function tetheredGetNumber(resolve, reject) {
//   setTimeout(() => {
//     const randomInt = Date.now();
//     const value = randomInt % 10;
//     if (value < THRESHOLD_A) {
//       resolve(value);
//     } else {
//       reject(new RangeError(`Too large: ${value}`));
//     }
//   }, 500);
// }

// function determineParity(value) {
//   const isOdd = value % 2 === 1;
//   return { value, isOdd };
// }

// function troubleWithGetNumber(reason) {
//   const err = new Error("Trouble getting number", { cause: reason });
//   console.error(err);
//   throw err;
// }

// function promiseGetWord(parityInfo) {
//   return new Promise((resolve, reject) => {
//     const { value, isOdd } = parityInfo;
//     if (value >= THRESHOLD_A - 1) {
//       reject(new RangeError(`Still too large: ${value}`));
//     } else {
//       parityInfo.wordEvenOdd = isOdd ? "odd" : "even";
//       resolve(parityInfo);
//     }
//   });
// }

// new Promise(tetheredGetNumber)
//   .then(determineParity, troubleWithGetNumber)
//   .then(promiseGetWord)
//   .then((info) => {
//     console.log(`Got: ${info.value}, ${info.wordEvenOdd}`);
//     return info;
//   })
//   .catch((reason) => {
//     if (reason.cause) {
//       console.error("Had previously handled error");
//     } else {
//       console.error(`Trouble with promiseGetWord(): ${reason}`);
//     }
//   })
//   .finally((info) => console.log("All done"));

// "use strict";

// let promiseCount = 0;

// function testPromise() {
//   const thisPromiseCount = ++promiseCount;
//   const log = document.getElementById("log");
//   // begin
//   log.insertAdjacentHTML("beforeend", `${thisPromiseCount}) Started<br>`);
//   // We make a new promise: we promise a numeric count of this promise,
//   // starting from 1 (after waiting 3s)
//   const p1 = new Promise((resolve, reject) => {
//     // The executor function is called with the ability
//     // to resolve or reject the promise
//     log.insertAdjacentHTML(
//       "beforeend",
//       `${thisPromiseCount}) Promise constructor<br>`,
//     );
//     // This is only an example to create asynchronism
//     setTimeout(
//       () => {
//         // We fulfill the promise
//         resolve(thisPromiseCount);
//       },
//       Math.random() * 2000 + 1000,
//     );
//   });

//   // We define what to do when the promise is resolved with the then() call,
//   // and what to do when the promise is rejected with the catch() call
//   p1.then((val) => {
//     // Log the fulfillment value
//     log.insertAdjacentHTML("beforeend", `${val}) Promise fulfilled<br>`);
//   }).catch((reason) => {
//     // Log the rejection reason
//     console.log(`Handle rejected promise (${reason}) here.`);
//   });
//   // end
//   log.insertAdjacentHTML("beforeend", `${thisPromiseCount}) Promise made<br>`);
// }

// const btn = document.getElementById("make-promise");
// btn.addEventListener("click", testPromise);


// function imgLoad(url) {
//   // Create new promise with the Promise() constructor;
//   // This has as its argument a function with two parameters, resolve and reject
//   return new Promise((resolve, reject) => {
//     // XHR to load an image
//     const request = new XMLHttpRequest();
//     request.open("GET", url);
//     request.responseType = "blob";
//     // When the request loads, check whether it was successful
//     request.onload = () => {
//       if (request.status === 200) {
//         // If successful, resolve the promise by passing back the request response
//         resolve(request.response);
//       } else {
//         // If it fails, reject the promise with an error message
//         reject(
//           Error(
//             `Image didn't load successfully; error code: + ${request.statusText}`,
//           ),
//         );
//       }
//     };
//     // Handle network errors
//     request.onerror = () => reject(new Error("There was a network error."));
//     // Send the request
//     request.send();
//   });
// }

// // Get a reference to the body element, and create a new image object
// const body = document.querySelector("body");
// const myImage = new Image();
// const imgUrl =
//   "https://mdn.github.io/shared-assets/images/examples/round-balloon.png";

// // Call the function with the URL we want to load, then chain the
// // promise then() method with two callbacks
// imgLoad(imgUrl).then(
//   (response) => {
//     // The first runs when the promise resolves, with the request.response
//     // specified within the resolve() method.
//     const imageURL = URL.createObjectURL(response);
//     myImage.src = imageURL;
//     body.appendChild(myImage);
//   },
//   (error) => {
//     // The second runs when the promise
//     // is rejected, and logs the Error specified with the reject() method.
//     console.log(error);
//   },
// );

