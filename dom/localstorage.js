console.log("localstorage")

// storage-
// 1. localstorage -> store data permanently in browser even the browser is off
// 2. session storage -> store the data temporarily in browser and data get lost when browser is off
// 3. cookie -> store small amount of data in browser as cookie

// localStorage.setItem("name","hello")
// undefined
// localStorage.setItem("obj", {"name":"ram","age":44})
// undefined
// localStorage.setItem("obj", JSON.stringify({"name":"ram","age":44}))
// undefined
// localStorage.getItem("name")
// 'hello'
// localStorage.getItem("obj")
// '{"name":"ram","age":44}'

const data = [
    {"name":"ram", "age":20},
    {"name":"ram", "age":20},
    {"name":"ram", "age":20},
    {"name":"ram", "age":20},
]

// localStorage -> string ->JSON.stringfy()
// data mapping, loopin -> object/array  ->JSON.parse()