const taskList = []

const taskState = {
  index_id: 0
}

function createTask(name = "task", desc = "description") {
    const task = {
        id : taskState.index_id,
        description : desc,
        name : name,
        createdAt : new Date().toLocaleDateString(),
        status: "Pendente"
    }
    taskList.push(task)
    taskState.index_id++
    return task
}

function deleteTask(id = 0) {
    const index = taskList.findIndex(task => task.id === id)
    if (index !== -1) {
        taskList.splice(index, 1)
    }
}

export { taskList, createTask, deleteTask, taskState }