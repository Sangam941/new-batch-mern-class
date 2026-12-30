const form = document.querySelector("form")
const input = document.querySelector("input")
const todos = JSON.parse(localStorage.getItem("todos")) || []

// crud
// create todo
// read/ render all todos
// update todo
// delete todo

// [
//     {
//         "id":1,
//         "title":"homework"
//     },
//     {
//         "id":1,
//         "title":"homework"
//     },
// ]
form.addEventListener("submit", (e)=>{
    e.preventDefault()

    // check-> input should not be null
    if(input.value.trim() === "") {
        alert("input field cannot be empty")
    }

    const newTodo = {
        id:Date.now(),
        title: input.value.trim()
    }

    todos.push(newTodo)

    localStorage.setItem("todos", JSON.stringify(todos))

    input.value = ""
})