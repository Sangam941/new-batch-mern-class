// loops
// for loop ->normal one
// while
// do while
// for in
// for of

// for loop ->(when to stop) ,(kaha samma gayerw rokkine..)
// staring; ending; increment/decrement

// for (let i = 1; i <= 100; i++) {
//     console.log(i,"hello")
// }
// Calculate the sum of all numbers from 1 to 100.

// let i
// let sum = 0
// console.log(sum)
// for (let i = 1; i <= 100; i++) {
//     // sum +=i 
//     sum = sum+i
//     console.log(sum)
// }

// Print all even numbers between 1 and 50.[2,4,6,8,...]


// while -> kaile samma jane/loop chalne
// while(condition){
//     statement
// }

// infinite loop
// while(true){
//     console.log("hello")
// }

// let i = 1
// 11!==10
// while(i<=10){
//     console.log(i)
//     i++
// }


let sum = 0
let mod
let num = 121
let copy = num
// let i=1

while(num!==0){
    mod = num%10
    sum = (sum*10)+mod
    num = Math.floor(num/10)
    // console.log("divide wala num",num)
}
console.log(sum)
if(sum==copy){
    console.log("the number is palindrome")
}else{
    console.log("number is not palindrome")
}

