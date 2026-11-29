// console.log((name = prompt("Enter your name").split("").reverse().join("")));

// function chartCount (str) {
//     let count = {};
//     for (let i of str) {
//         if (i in count ){
//             count[i] += 1;
//         }
//         else{count[i] = 1};
//     }
//     return count;
// }
// console.log(chartCount("hello"))

let arr = [1, 2, 3, 2, 3, 4, 5];
let unique = [];
for (let i of arr) {
  if (!unique.includes(i)) {
    unique.push(i);
  }
}
console.log(unique);
