console.log("object in js");
// key and value   -> kay:value

// json
// {
//     "name":"ram",
//     "age":20,
//     "address":"kathmandu"
// }

// let obj = {
//   name: "ram",
//   age: 20,
//   address: "kathmandu",
//   subject: "computer",
//   college: "xyz",
// };
// obj["name"] = "ram"

// for in loop
// for (const key in obj) {
//   const element = obj[key];
//   console.log(key, element);
// }

// console.log(obj["name"], obj["age"]);
// console.log(obj.age, obj.name);

// convert into the array
// console.log(Object.entries(obj));

// obj.name = "hello";
// console.log(obj);

// destructuring in object
// let { name, address, college } = obj;
// console.log(name, address, college);

// nested object
// let obj2 = {
//   country: "Nepal",
//   city: "kathmandu",
//   location: {
//     lat: 20.3,
//     lon: 33.3,
//     long: {
//       name: "hello",
//     },
//   },
//   temperature: 18,
// };

// console.log(obj2.location.lat);

// access lat and lon through destructuring the object
// let { lat, lon } = obj2.location;
// console.log(lat, lon);

// optional chaining ?
// console.log(obj2?.location?.lat);

// cloning any object
// spread operator ...
// let obj3 = {
//   name: "ram",
//   age: 20,
//   address: "kathmandu",
//   subject: "computer",
//   college: "xyz",
// };

// let obj4 = {...obj3,age3:10, subject:"science"}
// obj4.name="hari"
// console.log(obj4, obj3)


// let obj5 = {
//     name:"hari",
//     science:10
// }

// in this obj5 update the marks of the science and also add three new subjject including the marks. and print the result

// deep clone
// object -> string
// string -> object

let obj1 = {
    name:"xyz",
    age:32,
    address:"kathmandu"
}
let string = JSON.stringify(obj1)
let object = JSON.parse(string)

let one = JSON.parse(JSON.stringify(obj1))
object.name="hari"

console.log(obj1, object)
// console.log(obj1)
// console.log(JSON.stringify(obj1))

// const students = [
//   { name: "Ram", age: 20, address: "Kathmandu" },
//   { name: "Shyam", age: 22, address: "Pokhara" },
//   { name: "Sita", age: 19, address: "Lalitpur" },
//   { name: "Hari", age: 21, address: "Chitwan" },
//   { name: "Gita", age: 23, address: "Bhaktapur" },
//   { name: "Ramesh", age: 18, address: "Biratnagar" },
//   { name: "Suresh", age: 25, address: "Butwal" },
//   { name: "Anita", age: 20, address: "Dharan" },
//   { name: "Bikash", age: 24, address: "Janakpur" },
//   { name: "Nisha", age: 22, address: "Hetauda" }
// ];




// console.log(string,object)

// let mapping = object.map((e)=>{
//     return "hello"
// })
// console.log(mapping, string)
