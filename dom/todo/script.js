const form = document.querySelector("form")
const input = document.querySelector("input")
let todos = JSON.parse(localStorage.getItem("todos")) || []
const ul = document.querySelector("ul")


renderTodos()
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
   
    todos = [...todos, newTodo]

    localStorage.setItem("todos", JSON.stringify(todos))

    console.log(todos)
    renderTodos()

    input.value = ""
})

// render todo/ read operation
function renderTodos(){

    ul.innerHTML = ""

    todos.forEach((e) => {
        console.log(e)
        ul.innerHTML += `<li>
                        <p>${e.title}</p>
                        <div onclick="deleteTodo(${e.id})" class="del">Delete</div>
                    </li>`
        
    });

                
}

// delete

function deleteTodo(id){
    console.log("deleted")
    todos = todos.filter((e)=>{
        return e.id !== id
    })

    localStorage.setItem("todos", JSON.stringify(todos))

    renderTodos()
}