const minus = document.querySelector(".minus")
const add = document.querySelector(".add")
const num = document.querySelector(".num")

let count = 0
minus.addEventListener("click",()=>{
    if(count<=0) return
    count-=1
    num.innerHTML = count
})
add.addEventListener("click",()=>{
    count+=1
    num.innerHTML = count
})

