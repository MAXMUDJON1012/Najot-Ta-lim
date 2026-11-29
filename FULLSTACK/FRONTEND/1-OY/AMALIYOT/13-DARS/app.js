// let age = +prompt("son kiriting! ");

// if (age > 130) {
//     console.log("buncha yashagan odam hali ma'lum emas!");
// } 
// else if (age >= 60 && age <= 130) {
//     console.log("pensiyaga chiq!");
// } 
// else if (age >= 40 && age < 60) {
//     console.log("o'rta yosh");
// } 
// else if (age >= 25 && age < 40) {
//     console.log("ishni qiling");
// } 
// else if (age >= 18 && age < 25) {
//     console.log("o'qishni o'qing");
// } 
// else if (age >= 7 && age < 18) {
//     console.log("maktabga boring");
// } 
// else if (age > 0 && age < 7) {
//     console.log("kashani yeng");
// } 
// else if (age <= 0) {
//     console.log("hali tug'ilib oling!");
// }















// let son1=+prompt("a son kiriting! ")
// let son2=+prompt("b son kiriting! ")
// let amal=+prompt("malni kiriting:1= +, 2= -, 3= *, 4= /")

// let max = (son1 > son2) * son1 + (son1 <= son2) * son2;
// let min = (son1 < son2) * son1 + (son1 >= son2) * son2;
// console.log(min)
// console.log(min)




let son1=+prompt("a son kiriting! ")
let son2=+prompt("b son kiriting! ")
let amal=+prompt("malni kiriting:1= +, 2= -, 3= *, 4= /")
switch (amal){
    case 1:
        console.log(a+b);
        break;
    case 2:
        console.log(a*b);
        break;
    case 3:
         console.log(a-b);
         break;
    case 4:
        console.log(a/b);
        break;
    default:
        console.log("xato")
}