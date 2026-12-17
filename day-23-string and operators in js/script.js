console.log("string in js")

console.log('hello')

let a = "ram"
let b = "thapa"
let age = 10
let game = "football"

console.log("my first name is",a,"and my last name is",b," and i like to play",game)

// template literal
console.log(`hello this is also a string ${age} ajdfhad ${game}`)

// indexing in string 
let c = "hello world"

// console.log(c[5])
// console.log(c[8])

// string methods
let d = "hello world"
console.log(d.toUpperCase())
console.log(d.toLowerCase())

// 'hello world'
// d.toUpperCase()
// 'HELLO WORLD'
// console.log(d.indexOf("R"))
// 8
// d.includes("j")
// false
// d.toUpperCase()
// 'HELLO WORLD'
// d
// 'hello world'

// d.length
// 11
// d.replace("h","s")
// 'sello world'
// d.replace("l","s")
// 'heslo world'
// d.replaceAll("l","s")
// 'hesso worsd'
// d
// 'hello world'
// d.startsWith("h")
// true
// d.endsWith("d")
// true
// d.slice(0,4)
// 'hell'

// console.log(d.split)

// e = [1,2,3,4,5]

// for (const char of d) {
//     console.log(char)
// }

// hello world
console.log(d.split("h"))

let token = "bearer token"
// console.log(token)
console.log(token.split(" "))

e= [1,2,3,4,5]
console.log(e.join("and"))
console.log(e.reverse())

// bearer token
// token bearer

// console.log(token.split(" ").reverse().join(" "))
console.log(token.split("").reverse().join(" "))



// "1"+"1"
// '11'
// 1 +"1"
// '11'
// 3+"1"
// '31'
// 3-"1"
// 2
// 3-1
// 2
// 3-"1"
// 2
// 3-"-1"
// 4
// 3+"-1"
// '3-1'


// + -> it donotes about concatination and addition.
    // where, concatination helps to join any two strings and addition helps to add any two values/number. eg:
    // "1"+"1"
// '11'
// 1 +"1"
// '11'
// 3+"1"
// '31'

// from here we can see, if the operation contains any string then the '+' perform the concatination otherwise addition.

// - -> it only denotes subtraction that means either there is number or string it subtract the value eg:
// 3-1
// 2
// 3-"1"
// 2
// 3-"-1"
// 4


