let input = document.getElementById("inputValue");
let sec = document.querySelector(".todo_lists_elem");




// Function to get data from local storage
let getTodoListFromLocal =()=>{
    return JSON.parse(localStorage.getItem("TodoList"))
};



// function to add new list after deletion to local storage
let addTodoListLocalStorage=(arr)=>{
    return localStorage.setItem("TodoList",JSON.stringify(arr));
}


let arr = getTodoListFromLocal() || [];

// Add the list dynamically
let addEleDynamically=(element)=>{
    let div = document.createElement("div");
    div.classList.add("main_todo_div");
    div.innerHTML = `<li>${element}</li> <button class="deleteBtn">Delete</button>`;
    sec.append(div);
}

let addTodoList = (e)=>{
    e.preventDefault();

    // Array of tasks for local storage
    let data = input.value.trim();

    // if data is already is the todo, no need to add it again
    if(input.value!="" && !arr.includes(input.value)){
        arr.push(data);
        arr = [...new Set(arr)];
        localStorage.setItem("TodoList", JSON.stringify(arr));
        addEleDynamically(input.value);
    }

    input.value = "";
}; 


let showList = ()=>{
    console.log(arr);

    arr.forEach((element) => {
        addEleDynamically(element);
    });
};
showList();



let removeTask=(e)=>{
    let remove = e.target;
    let removeValue = remove.previousElementSibling.innerText;
    let parentEle = remove.parentElement;
    console.log(removeValue);

    // removing the element from localStorage list
    arr = arr.filter((element)=>{
        return element != removeValue;
    });

    addTodoListLocalStorage(arr);
    parentEle.remove();
    console.log(arr);
    
};
sec.addEventListener('click', (e)=>{
    e.preventDefault();
    if(e.target.classList.contains("deleteBtn")){
        removeTask(e);
    }
});


document.querySelector(".btn").addEventListener('click',(e)=>{
    addTodoList(e);
});