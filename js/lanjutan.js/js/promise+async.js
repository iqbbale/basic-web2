// function doSomething() {
//   return new Promise((resolve) => {
//     setTimeout(() => {
//       console.log("Did something");
//       resolve("https://example.com/");
//     }, 500);
//   });
// }

// With this pattern, you can create longer chains of processing,
// where each promise represents the completion of one asynchronous step in the chain.
// In addition, the arguments to then are optional,
// and catch(failureCallback) is short for then(null, failureCallback) — so if your error handling code is the same for all steps,
// you can attach it to the end of the chain:

// doSomething()
//   .then(function(result){
//     return doSomethingElse(result);
//   })
//   .then(function(result){
//     return doThirdThings(result);
//   })
//   .then(function(finalresult){
//     console.log(`got the final result : ${finalresult}`)
//   })
//   .catch(failureCllback)

// use arrow
// doSomething()
//   .then((result) => doSomethingElse(result))
//   .then((result) => doThirdThings(result))
//   .then((finalresult) => console.log(`got the final result : ${finalresult}`))
//   .catch(failureCllback);

// Floating promises could be worse if you have race conditions — if the promise from the last handler is not returned,
//  the next then handler will be called early, and any value it reads may be incomplete.

// const listOfIngredients = [];
// doSomething()
//   .then((url)=>{
//     return fetch(url)
//       .then((res)=> res.json())
//       .then((data)=>{
//         listOfIngredients.push(data);
//       });
//   })
//   .then(()=>{
//     console.log(listOfIngredients)
//   })
//   .finally(()=>{setTimeout((e)=>{
//     console.log("donee")
//   },500)})
//   .catch((e)=> console.error(e));

// async/await
// const listOfIngredients = [];

// async function logIngredients(){
//   const url = await doSomething;
//   const res = await fetch(url);
//   const data = await res.json();
//   listOfIngredients.push(data)
//   console.log(listOfIngredients)
// }

// Note how the code looks exactly like synchronous code,
// except for the await keywords in front of promises.
// One of the only tradeoffs is that it may be easy to forget the await keyword,
// which can only be fixed when there's a type mismatch (e.g., trying to use a promise as a value
// ).
// Note: async/await has the same concurrency semantics as normal promise chains.
// await within one async function does not stop the entire program,
// only the parts that depend on its value, so other async jobs can still run while the await is pending.

// contoh try and erro handling without async
// try{
//   const result = syncDoSomething();
//   const newResult = syncDoSomething(result);
//   const finalResult = syncDoSomething(newResult);
//   console.log(`got the final result : ${finalResult}`);
// }catch(error){
//   failurCallback(error);
// }

// async function foo() {
//   try{
//     const result = await doSomething();
//     const newResult = await doSomething(result);
//     const finalyResult = await doSomething(newResult);
//     console.log(`finnaly got the result : ${finalyResult}`);
//   }catch(error){
//     failurCallback(error);
//   }
// }

// Promises solve a fundamental flaw with the callback pyramid of doom, by catching all errors,
// even thrown exceptions and programming errors. This is essential for functional composition of asynchronous operations.
//  All errors are now handled by the catch() method at the end of the chain,
//  and you should almost never need to use try/catch without using async/await.

// async function main() {
//   try{
//     const result = await doSomethingCritical();
//     try{
//       const optionalResult = await doSomethingOptional(result);
//       await doSomethingExtraNice(optionalResult);
//     }catch(e){
//       // Ignore failures in optional steps and proceed.
//     }await moreCritical();
//   }catch(error){
//     console.error(`critical failur ${e.massage}`);
//   }
// }

// Note: If you don't have sophisticated error handling, you very likely don't need nested then handlers.
// Instead, use a flat chain and put the error handling logic at the end.

// Chaining after a catch
// It's possible to chain after a failure, i.e., a catch,
// which is useful to accomplish new actions even after an action failed in the chain. Read the following example:

// doSomething()
//   .then(() => {
//     throw new Error("Something Failed");
//     console.log("do this");
//   })
//   .catch(() => console.error("Do that"))
//   .then(() => {
//     console.log("Do this, no matter what happend before");
//   });

// // in async
// async function main() {
//   try {
//     await doSomething();
//     throw new Error("Something failed");
//     console.log("Do this");
//   } catch (e) {
//     console.error(e.massage);
//   }
//   console.log("do this, no matter what happen before");
// }

// // Composition
// There are four composition tools for running asynchronous operations concurrently:
//  Promise.all(), Promise.allSettled(), Promise.any(), and Promise.race().
// If one of the promises in the array rejects, Promise.all() immediately rejects the returned promise.
//  The other operations continue to run, but their outcomes are not available via the return value of Promise.all().
// This may cause unexpected state or behavior.
//  Promise.allSettled() is another composition tool that ensures all operations are complete before resolving.

function promptForDishChoice() {
  return new Promise((resolve, reject) => {
    const dialog = document.createElement("dialog");
    dialog.innerHTML = `
<form method="dialog">
  <p>What would you like to eat?</p>
  <select>
    <option value="pizza">Pizza</option>
    <option value="pasta">Pasta</option>
    <option value="salad">Salad</option>
  </select>
  <menu>
    <li><button value="cancel">Cancel</button></li>
    <li><button type="submit" value="ok">OK</button></li>
  </menu>
</form>
    `;
    dialog.addEventListener("close", () => {
      if (dialog.returnValue === "ok") {
        resolve(dialog.querySelector("select").value);
      } else {
        reject(new Error("User cancelled dialog"));
      }
    });
    document.body.appendChild(dialog);
    dialog.showModal();
  });
}

async function fetchPrices() {
  const response = await fetch("/prices");
  return await response.json();
}

async function getPrice() {
  const [choice, prices] = await Promise.all([
    promptForDishChoice(),
    fetchPrices(),
  ]);
  return prices[choice];
}