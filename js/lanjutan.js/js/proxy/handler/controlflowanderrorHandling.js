// function getMountName(mon) {
//   mon--;
//   const months = [
//     "Jan",
//     "Feb",
//     "Mar",
//     "Apr",
//     "May",
//     "Jun",
//     "Jul",
//     "Aug",
//     "Sep",
//     "Oct",
//     "Nov",
//     "Dec",
//   ];
//   if(!months[mon]){
//     throw new Error("Invalid month code")
//   }return months[mon];
// }

// try {
//     monthName = getMountName(myMonth)
// }catch(e){
//     monthName = "unknown";
//     logMyErrors(e);
// }

// function f() {
//   try {
//     throw "bogus";
//   } catch (e) {
//     console.log('caught inner "bogus"');
//     // This throw statement is suspended until
//     // finally block has completed
//     throw e;
//   } finally {
//     return false; // overwrites the previous "throw"
//     // `f` exits here
//   }
// }

// try {
//   console.log(f());
// } catch (e) {
//   // this is never reached!
//   // while f() executes, the `finally` block returns false,
//   // which overwrites the `throw` inside the above `catch`
//   console.log('caught outer "bogus"');
// }

// // Logs:
// // caught inner "bogus"
// // false