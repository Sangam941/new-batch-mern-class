console.log("input handling in js")

const input = document.querySelector("input")
const form = document.querySelector("form")
const ul = document.querySelector("ul")
const phone = document.querySelector("#phone")

console.log(input)

form.addEventListener("submit",(e)=>{
    e.preventDefault()
    if((input.value.trim()).length<4){
        console.log("length must be grater than 4 character")
        return
    }

    console.log("submited")
    console.log(input.value.trim())

    const todo = document.createElement("li")
    todo.innerHTML = `
            <p>${input.value.trim()}</p>
            <h4>${phone.value}</h4>
        `
        
    ul.append(todo)

    input.value = ""
    phone.value = ""

})


// inserting and removing elements
const div = document.createElement("div")
div.innerHTML = "this is div made from js"

document.body.append(div)

