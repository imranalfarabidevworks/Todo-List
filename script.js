// select dom element
const input = document.getElementById("todo-input");
const todoBtn = document.getElementById("todoBtn");
const todoList = document.getElementById("todo-list");

// load todos
const saved = localStorage.getItem("todos");
const todos = saved ? JSON.parse(saved) : [];

function saveTodos(){
    localStorage.setItem("todos", JSON.stringify(todos))
}

// create todo node
function createTodoNode(todo, index){

    const li = document.createElement('li');
    li.className = "flex items-center justify-between bg-gray-50 p-2 rounded";

    const leftDiv = document.createElement("div");
    leftDiv.className = "flex items-center gap-2";

    // checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = !!todo.completed;

    // text
    const textSpan = document.createElement("span");
    textSpan.textContent = todo.text;
    textSpan.className = todo.completed ? "line-through text-gray-400" : "";

    checkbox.addEventListener("change",()=>{
        todo.completed = checkbox.checked;
        textSpan.className = todo.completed ? "line-through text-gray-400" : "";
        saveTodos();
    });

    // edit todo
    textSpan.addEventListener("dblclick", ()=>{
        const newText = prompt("Edit todo", todo.text);
        if(newText !== null){
            todo.text = newText.trim();
            textSpan.textContent = todo.text;
            saveTodos();
        }
    });

    leftDiv.appendChild(checkbox);
    leftDiv.appendChild(textSpan);

    // delete button
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "text-red-500 hover:text-red-700 font-semibold";
    delBtn.addEventListener("click", ()=>{
        todos.splice(index,1);
        render();
        saveTodos();
    });

    li.appendChild(leftDiv);
    li.appendChild(delBtn);

    return li;
}

// render
function render(){
    todoList.innerHTML = '';
    todos.forEach((todo,index)=>{
        const node = createTodoNode(todo,index);
        todoList.appendChild(node);
    });
}

// add todo
function addTodo(){
    const text = input.value.trim();
    if(!text) return;
    todos.push({text, completed:false});
    input.value='';
    render();
    saveTodos();
}

// add event
todoBtn.addEventListener("click", addTodo);

// initial render
render();