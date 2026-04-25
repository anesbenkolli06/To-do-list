const addBtn = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
addBtn.addEventListener('click' , () => {
    let taskText = taskInput.value ;
    if(taskText.length === 0 ) return ;
    let li = document.createElement('li');
    li.textContent = taskText ;
    let deleteBtn = document.createElement('button');
    deleteBtn.textContent = '✕';
    deleteBtn.className = 'delete-btn';
    deleteBtn.addEventListener('click' , (e) => {
        e.stopPropagation()
        li.remove()
    })
    li.addEventListener('click' , () => {
    li.classList.toggle("done")
})
li.appendChild(deleteBtn)
taskList.appendChild(li)
taskInput.value = ""
})
