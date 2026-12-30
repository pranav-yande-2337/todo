document.addEventListener('DOMContentLoaded', () => {
    const inputTask = document.querySelector("#todo-input");
    const addTaskButton = document.querySelector("#add-task-btn");
    const todoList = document.querySelector("#todo-list");

    let tasksList = JSON.parse(localStorage.getItem('tasks')) || [];

    tasksList.forEach((task) => {
        render(task);
    })
    addTaskButton.addEventListener('click', () =>{
        const inputValue = inputTask.value.trim();
        if(inputValue === "") return;
        
        const newtask = {
            id: Date.now(),
            task: inputValue,
            complete: false,
        }
        
        tasksList.push(newtask);
        saveTask();
        render(newtask);
        inputTask.value = "";
        
    });
    
    function render(task){
        if(task.task === "") return;    
        console.log(task);
        let li = document.createElement("li");
        li.textContent = task.task;
        let btn = document.createElement("button");
        btn.textContent = "DELETE";
        
        btn.addEventListener("click", (e) =>{
            e.stopPropagation();
            tasksList = tasksList.filter((t) => t.id !== task.id);
            li.remove();
            saveTask();
        })
        li.addEventListener('click', (e) => {
            task.complete = !task.complete;
            li.classList.toggle("completed");
            saveTask();
        })
        
        li.append(btn);
        todoList.append(li);
        li.classList.toggle("completed", task.complete);
    }
    
    function saveTask() {
        localStorage.setItem('tasks', JSON.stringify(tasksList));
    }

});