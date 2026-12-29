const main = document.querySelector(".main-container")


function cardFn(title){
    main.innerHTML += `<div class="container">
        <img
          src="https://i.ytimg.com/vi/D1g95Dy-0rg/hqdefault.jpg?sqp=-oaymwEnCNACELwBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLAC3xfe-iLS6LvIWGKUfaW7_00KDg"
          alt="This is an image"
        />
        <div class="text">
          <h3>The Truth About AI And Jobs Nobody Is Telling You(2025 Data)</h3>
          <p>${title}</p>
          <p class="no">64k 8mo ago</p>
        </div>
      </div>`
}

// title, name, likes, date
// 1000>10k 1M 400
cardFn("hello")
cardFn()
cardFn()
cardFn()
cardFn()