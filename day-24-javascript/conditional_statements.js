console.log("conditional statements in js");
// if
// if else
// if else if
// return statement/early return
// ternary operator ?
// switch
// break

// let age = 3;
// syntax
// if(condition){
//     statement (if condition is true)
// }else{
// statement (if condition is false)
// }

// if (age >= 18) {
//   console.log("you can vote because your age is", age);
// } else {
//   console.log("you cannot vote because your age is", age);
// }

// if (age >= 18) return console.log("you can vote")
//     return  console.log("you cannot vote")

// let num=20
// 20%5==0
// 20%11==0

// if true -> num can divisible by 5 and 11
// if false -> num cannot divisible by 5 and 11

// 90+ ->A+
// 80+ ->A
// 70->B
// 60->C

let marks = 30;

// if (marks >= 90) {
//   console.log("A+");
// } else if (marks >= 80) {
//   console.log("A");
// } else if (marks >= 70) {
//   console.log("B");
// } else if (marks >= 60) {
//   console.log("C");
// } else {
//   console.log("F");
// }

// if (marks >= 90) return console.log("A+");
// else if (marks >= 80) return console.log("A"); 
// else if (marks >= 70) return console.log("B"); 
// else if (marks >= 60) return console.log("C"); 

// console.log("F");

//  ternary operator


// if (age >= 18) {
//   console.log("you can vote because your age is", age);
// } else {
//   console.log("you cannot vote because your age is", age);
// }

// return -> return statements return the code and did not execute the further code.

// alert("hello")
// let age = parseInt(prompt("Enter any number"))
// console.log(typeof(age))

// let result =(age===18)?`${age} you can vote`: `${age} you cannot vote`
// console.log(result)

// // '18'===18

// switch statement and break

// let day = 7

// switch(day){
//     case 1:
//         console.log("Sunday")
//         break
//     case 2:
//         console.log("Monday")
//         break;
//     case 3:
//         console.log("Tuesday")
//         break
//     case 4:
//         console.log("Wednesday")
//         break
    
//     default:
//         console.log("invalid option")
// }

// make a calculator
// num1
// op ->+-*/
// num2

// let num1 = parseInt(prompt("enter num1: "))//number/intger
// let op = prompt("enter any operator like +,-,*,/,%: ")//string
// let num2 = parseInt(prompt("enter num2: "))//number/intger

// switch(op){
//     case '+':
//         let sum = num1+num2
//         console.log(sum)
//         break;

//     case '-':
//         let sub = num1-num2
//         console.log(sub)
//         break; 
//     case '*':
//         let mul = num1*num2
//         console.log(mul)
//         break; 
//     case '=':
//         let sum1 = num1+num2
//         let sub1 = num1-num2
//         let mul1 = num1*num2
//         console.log(sum1)
//         console.log(sub1)
//         console.log(mul1)
//         break; 

//     default:
//         console.log("invalid oprator")
    
// }
// rock , paper , scissor

// rock>scissor, scissor>paper, paper>rock

let user1='rock'
let user2='rock'


if(user1===user2){
    console.log("draw")
}else if(user1==='rock' && user2==='scissor'){
    console.log("user1")
}else if(user1==='scissor' && user2==='paper'){
    console.log("user1")
}
else if(user1==='paper' && user2==='rock'){
    console.log("user1")
}else{
    console.log("user2")
}



    // user1=='rock' && user2=='rock'  reutn ;draw
    // user1=='paper' && user2=='paper'  reutn ;draw
    // user1=='scissor' && user2=='scissor'  reutn ;draw




