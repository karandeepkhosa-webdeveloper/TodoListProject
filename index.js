addEventListener("DOMContentLoaded", () => {
    displayAgain();

})

function handleSubmit(event) {
    event.preventDefault();
    let todo = event.target.todo.value;
    let todoDescription = event.target.todoDescription.value;
    let isDone = false;
    let obj = { todo, todoDescription, isDone };

    axios.post("https://6b22483c41ba3cb43e9040cb.mockapi.io/todoAPI", obj)
        .then(e => {
            displayTodo(e.data);
            event.target.todo.value = "";
            event.target.todoDescription.value = "";

        })
        .catch(error => {
            console.log("error happened:", error)
        })
}

function displayTodo({ todo, todoDescription, isDone, id }) {
    let pendingUl = document.getElementById('pendingTodoList');
    let doneUl = document.getElementById('doneTodoList');

    let li = document.createElement('li');
    li.id = id;
    li.dataset.todo = todo;
    li.dataset.todoDescription = todoDescription;
    li.dataset.isDone = isDone;
    li.innerHTML = `<div class="firstHalf"><div class="liTodo">${todo}</div> <div class="liDescription">${todoDescription} </div></div> <div class="lastHalf"><div class="completeBtn"><input type="checkbox" name="completedCheckbox" onchange="handleCheckBox(event)" id="isCompleted-${id}"/><label for="isCompleted-${id}">Completed</label></div> <button class="deleteBtn" onClick="deleteTodo(event)">Delete</button></div>`
    if (isDone) {
        li.lastElementChild.firstElementChild.firstElementChild.checked= true;
        console.log();
        
        doneUl.appendChild(li);
    }
    else {
        pendingUl.appendChild(li);
    }
    // li.innerHTML = `${todo} - ${todoDescription} <input type="checkbox" name="completedCheckbox" onchange="handleCheckBox(event)" id="isCompleted-${id}"/><label for="isCompleted-${id}">Completed</label> <button class="deleteBtn" onClick="deleteTodo(event)">Delete</button>`



}
function handleCheckBox(event) {
    event.target.disabled = true;
    let id = event.target.parentElement.parentElement.parentElement.id;
    axios.put(`https://6b22483c41ba3cb43e9040cb.mockapi.io/todoAPI/${id}`,
        {
            todo: event.target.parentElement.parentElement.parentElement.dataset.todo,
            todoDescription: event.target.parentElement.parentElement.parentElement.dataset.todoDescription,
            isDone: event.target.checked
        }
    )
        .then(e => {
            console.log("update Success", e);
            event.target.disabled = false;
            displayAgain()


        })
        .catch(error => {
            console.log("update failed", error);
            event.target.disabled = false;
            event.target.checked = false;
        })


}
function displayAgain() {
    axios.get("https://6b22483c41ba3cb43e9040cb.mockapi.io/todoAPI")
        .then(e => {
            document.getElementById('pendingTodoList').innerHTML = "";
            document.getElementById('doneTodoList').innerHTML = "";
            e.data.forEach(i => {
                displayTodo(i);
            })
        })
        .catch(error => {
            console.log(error)
        })

}

function deleteTodo(event) {
    console.log(event.target.parentElement);
    let li = event.target.parentElement.parentElement;
    axios.delete(`https://6b22483c41ba3cb43e9040cb.mockapi.io/todoAPI/${event.target.parentElement.parentElement.id}`)
        .then(e => {
            li.remove();
        })
        .catch(error => {
            console.log("deletion failed", error);
        })

}