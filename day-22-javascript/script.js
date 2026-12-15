// print("hello wor")
// system.out.println("")

console.log("this is the first day of javascript");
console.log("hey there");

// comment
// alert("this is alret message")
// jkdjfiadsx
// oijfwes

// data types in js:
// number, string, boolean, object, null, undefined

// console.log(123) //number
// console.log(typeof(123))

// console.log("this is string") //string
// console.log(typeof("this is string"))

// console.log(true)  //boolean
// console.log(false) //boolean
// console.log({
//     "name":"ram",
//     "age":10,
// }) //object

// console.log(typeof({
//     "name":"ram",
//     "age":10,
// }))

// repl
// r->read
// e->evaluate
// p->print
// l->loop

// variable
// it is just like a container that holds the value or data in it.

// variable is the chunks of the memory location that stores the data or value.

// let a = "hello this is the first js day. and her ewe are lering abouyt the variable in the js"

// let b=8
// console.log(b)
// console.log(b)
// console.log(a)

// let firstName = "hari"
// console.log(firstName)

// rules for naminig varibale names:
// 1. variable name should not start with any number.eg:1hello,3b

// 2. variable name should not contain any special characters. eg: @,#,$,%,etc.

// 3. variable name can start with alphabel or underscore. eg:hello, _hi, _box

// 4. white spaces are not valid while declaring variable. eg: first name, last name

// var, let, and const

var a = 10;
let b = 20;
const c = 30; //const does not allow to change data

a = 20; //value update
b = 30;
// c = 40  //not allowed to const

console.log("var->", a);
console.log("let->", b);
console.log("const->", c);

// var a =200  -> re-declare variable is allowed in var
// let b = 300 -> re-decalre variable is not allowed in let

console.log(a);

// declaration and initialization
let hello; //declaration
hello = 10; // initialization

// functional and block scope

// var -> functional scope
// let, const -> block scope {}

let num = 200;
{
  num = 100;
  console.log(num);
}

console.log(num);

function sum() {
  {
    var sum1 = 10;
    console.log("inside block: ", sum1);
  }
  console.log("outside block: ", sum1);
}

sum();
// console.log("outside function: ", sum1)

// hoisting

console.log(good)

var good = 300  //declaration

console.log(good1)
let good1 = 500




// var , let , const differnce

// var -> 1. re-declare is allowed in var
// 2. functional scope
// 3. hoisted

// let -> 1. re-declare is not allowed in let
// 2. block scope
// 3. not hoisted

// const-> 1. it does not allow to change data/value
// 2. block scope
// 3. not hoisted
