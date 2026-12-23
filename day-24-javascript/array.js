console.log("Array in js")

// collection of similar data types
// reference data type

let a = [1,2,4,45,5,6,7]

// indexing
// console.log(a[2])
// console.log(a[3])

// methods
a.pop()   //remove item from last of the array
a.push(20) // add any value at the last of array

a.unshift(400) // add the value at the start of the array
a.shift()  // remove item from start

a.length
a.slice(0,3)
a.splice(2,2)
console.log(a)

// make an array of the fruits items:
let fruit = ["apple", "kiwi","bananna","mango","grapes"]
// perfrom these operation:
// 1. remove the bananan from array
// 2. replace the kiwi with orange and watermelon
// 3. make a whole another copy of this array
console.log(fruit.slice())


b = [2,44,6,7,88]
b.sort(
    (a,b)=>{
        return a-b
    }
)
console.log(b)

// loops
// forEach
// for of

let arr = [23,4,5,6,7,8,98]

arr.forEach((e)=>{
    console.log(e)
})

for (const element of arr) {
    console.log(element)
}

// map, filter, reduce

// map -> original array teskai length ko naya array banauxa jasma chai hamle afno hisale changes grna sakxam
let arr2 = [1,2,3,4,5]

let double = arr2.map((e)=>{
    return e+1
})
console.log(double)

// [1,4,9,16,25]

let filteredList = arr2.filter((e)=>{
    return e>3
})
console.log(filteredList)

const foodItems = [
  {
    category: "Pizza",
    name: "Margherita Pizza"
  },
  {
    category: "Pizza",
    name: "Pepperoni Pizza"
  },
  {
    category: "Burger",
    name: "Cheese Burger"
  },
  {
    category: "Burger",
    name: "Chicken Burger"
  },
  {
    category: "Pasta",
    name: "White Sauce Pasta"
  },
  {
    category: "Pasta",
    name: "Red Sauce Pasta"
  },
  {
    category: "Dessert",
    name: "Chocolate Cake"
  },
  {
    category: "Dessert",
    name: "Ice Cream"
  },
  {
    category: "Drinks",
    name: "Cold Coffee"
  },
  {
    category: "Drinks",
    name: "Lemonade"
  },
  {
    category: "Nepali Food",
    name: "Momo"
  },
  {
    category: "Nepali Food",
    name: "Dal Bhat"
  }
];

let food = foodItems.filter((e)=>{
    // console.log(e.category)
    return e.category==="Pasta"
})

console.log(food)

// reduce
let arr3 = [500,2000,1000]

let sum = arr3.reduce((acc, e)=>{
    return acc+e
},acc=0)

console.log(sum)


// find
let arr4 = [
    {id:1, value:"hello"},
    {id:2, value:"hi"},
    {id:3, value:"good"},
    {id:1, value:"nice"},
]
let findOne = arr4.find((e)=>{
    return e.id == 1
})

console.log(findOne)

// some
// if any the array elements satisfy the condition then the some returns the true otherwise false
let arr5 = [1,2,45,666,7]
let item = arr5.some((e)=>{
    return e>600
})

console.log(item)

// every

// destructuring in array
let arr6 = [1,2,45,666,7]
let [a1,b1,c] = arr6
console.log(a1,b1,c)

// spread operator ...

// let a2 = 20
// let b2 = a2

// b2++
// console.log(a2,b2)

let arr7 = [1,2,3,4,5]
let arr8 = [...arr7] 

arr8.pop()
console.log(arr7, arr8)

let a3=[1,2,3]
let b3 = [4,5,6]

let c3 = [1,2,3,4,5,6]