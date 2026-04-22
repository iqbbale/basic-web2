// const a = ["a", "b", "a", "b", "a"];
// console.log(a.indexOf("b")); // 1

// // Now try again, starting from after the last match
// console.log(a.indexOf("b", 2)); // 3
// console.log(a.indexOf("z")); // -1, because 'z' was not found

// const a = ["a", "b", "c", "d", "a", "b"];
// console.log(a.lastIndexOf("b")); // 5

// // Now try again, starting from before the last match
// console.log(a.lastIndexOf("b", 4)); // 1
// console.log(a.lastIndexOf("z")); // -1

// const a1 = ["a", "b", "c"];
// const a2 = a1.flatMap((item) => [item.toUpperCase(), item.toLowerCase()]);
// console.log(a2); // ['A', 'a', 'B', 'b', 'C', 'c']

// const a1 = ["a", 10, "b", 20, "c", 30];
// const a2 = a1.filter((item) => typeof item === "number");
// console.log(a2); // [10, 20, 30]

// const a1 = ["a", 10, "b", 20, "c", 30];
// const i = a1.findLast((item) => typeof item === "number");
// console.log(i); // 30

// const a1 = ["a", 10, "b", 20, "c", 30];
// const i = a1.findIndex((item) => typeof item === "number");
// console.log(i); // 1

// function isNumber(value) {
//   return typeof value === "number";
// }
// const a1 = [1, 2, 3];
// console.log(a1.every(isNumber)); // true
// const a2 = [1, "2", 3];
// console.log(a2.every(isNumber)); // false

// function isNumber(value) {
//   return typeof value === "number";
// }
// const a1 = [1, 2, 3];
// console.log(a1.some(isNumber)); // true
// const a2 = [1, "2", 3];
// console.log(a2.some(isNumber)); // true
// const a3 = ["1", "2", "3"];
// console.log(a3.some(isNumber)); // false

// const inventory = [
//   { name: "asparagus", type: "vegetables" },
//   { name: "bananas", type: "fruit" },
//   { name: "goat", type: "meat" },
//   { name: "cherries", type: "fruit" },
//   { name: "fish", type: "meat" },
// ];
// const result = Object.groupBy(inventory, ({ type }) => type);
// console.log(result);
// // Logs
// // {
// //   vegetables: [{ name: 'asparagus', type: 'vegetables' }],
// //   fruit: [
// //     { name: 'bananas', type: 'fruit' },
// //     { name: 'cherries', type: 'fruit' }
// //   ],
// //   meat: [
// //     { name: 'goat', type: 'meat' },
// //     { name: 'fish', type: 'meat' }
// //   ]
// // }

