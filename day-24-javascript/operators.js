console.log("operators in js")

// 1. Arithmetic operators
// 2. Comparision Operators
// 3. Assignmnet Operators
// 4. Logical Operators
// 5. unary operatos

// 1. Arithmetic Operators
// +    Addition            (5+2=7)
// -    Subtraction         (5-2=3)
// *    Multiplication      (5*2=10)
// /    division            (5/2=2.5)
// %    modulo division     (5%2=1)
// **   exponential/power   (5**2=25)

// 2+2
// 4
// 5-2
// 3
// 5*3
// 15
// 5/2
// 2.5
// 5/2
// 2.5
// 5%2
// 1
// 5**3
// 125


// 2.Comparision Operators
// ==           comparision/double is equal to
// ===          strickly comparision/tripple is equal to
// !=           not equal to
// !==          strickly not equal to
// >            less than
// <            greater than
// >=           less than and is equal to
// <=           greater than and is equal to

// a = 10
// b = 9

// console.log(a==b)
// console.log(9%3)
// console.log(9%3==0)
// console.log(5==='5')
// == only checks the values but === checks both value and types

// console.log(5!=='5')
// console.log(5>2)
// console.log(5<2)
// console.log(5<=5)


// 3. Assignmnet operators
// =        Assignment
// +=       Addition Assignmnet
// -=       sub assignmnet
// /=       division assignment
// %=       modulo assignment
// *=       multiplication assignmnet

// assignmnet means assigning any values to the variable.
// or putting the right hand side value in the left hand side.

// let a = 10

// a = a+5
// a+=5
// a%=2
// a = a%2

// console.log(a)


// 4. logical operator
// &&   logical AND (if both conditions are true then it returns true otherwise false)

// ||   logical OR (if any of two conditions are true then it returns true otherwise false)

// !    logical NOT (compliment i.e. true becames false and vice-versa)


// let a = 10
// let b = 20

// console.log(a==10 && b==2)
// true && false 

// console.log(a==10 || b==2)
// true && false 

// console.log(!(a==10))

// let isAdmin = false
// let loggedIn = true

// console.log(isAdmin && loggedIn)


// if(isAdmin || loggedIn){
//     console.log("Access Granted")
// }else{
//     console.log("Access Denied")
// }


// write a program to check wether the given number is exactly divisible by 5 and 11 or not

// let num=20
// 20%5==0
// 20%11==0

// 5. unary opereator
// ++   increment
// --   decrement
// a++  post increment
// ++a  pre increment
// a--  post decrement
// --a  pre decrement

let a = 5

// ++a -> pre increment helps to increse the vlaue by one before print.
// a++ -> post increment print the a first and then increase the value of a by 1

console.log(a++) //5
// a=5+1
console.log(a)

let b = 15
console.log(b--)

console.log(b+4)

let x = 5
let y = ++x

console.log(x,y)

// 5,6

let n = 5
let m = 3

m--
console.log(++n + m)

