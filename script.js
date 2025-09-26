import * as taskManager from "./utils/task_coroutine.js"

const taskTable = document.querySelector("#task-table")

const changeThemeButton = document.querySelector("#change-theme")

const lightIcon = document.querySelector("#light-icon")
const darkIcon = document.querySelector("#dark-icon")

changeThemeButton.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    if (document.documentElement.classList.contains('dark')) {
        localStorage.setItem('theme', 'dark');
        darkIcon.classList.remove('hidden')
        lightIcon.classList.add('hidden')
    } else {
        localStorage.setItem('theme', 'light');
        lightIcon.classList.remove('hidden')
        darkIcon.classList.add('hidden')
    }
});

if (localStorage.getItem('theme') === 'dark') {
  document.documentElement.classList.add('dark');
}

// Salva a lista de tarefas no localStorage
const saveTasksOnMemory = (taskList) => {
    localStorage.setItem("tasks", JSON.stringify(taskList))
}

// Carrega a lista de tarefas do localStorage
const loadTasksFromMemory = () => {
    const data = localStorage.getItem("tasks")
    if (!data) return []
    return JSON.parse(data)
}

// Carregar tarefas do localStorage para o array do módulo
const taskData = loadTasksFromMemory()

//Limpar a tabela de tasks local para atribuir as tasks do navegador
taskManager.taskList.length = 0
taskManager.taskList.push(...taskData)

//Ajustar os index das tasks
if (taskManager.taskList.length > 0) {
    taskManager.taskState.index_id = Math.max(...taskManager.taskList.map(task => task.id)) + 1
} else {
    taskManager.taskState.index_id = 0
}

// Função para renderizar as tarefas na tela
const renderTasks = () => {
    taskTable.innerHTML = ""
    taskManager.taskList.forEach(task => {
        const div = document.createElement("div")
        div.className = "flex justify-center p-8 items-center gap-[10vw]"
        div.innerHTML = `
           <h2 class="text-lg">${task.name}</h2>
           <h2 class="text-lg">${task.description}</h2>
           <h2 class="text-lg">${task.createdAt}</h2>
           <h2 class="text-lg">${task.status}</h2>
           <div class="flex gap-5">
            <button value="${task.id}" type="button" class="delete-task-btn flex justify-center gap-x-2 text-white bg-red-500 font-bold rounded-md text-lg px-5 py-2.5 hover:bg-red-600 transition">Excluir <i class="ph ph-trash text-lg"></i></i></button>
            <button value="${task.id}" type="button" class="check-task-btn flex justify-center gap-x-2 text-white bg-green-500 font-bold rounded-md text-lg px-5 py-2.5 hover:bg-green-600 transition">Concluir <i class="ph ph-check-circle text-lg"></i></button>
           </div>
        `
        taskTable.appendChild(div)
    })
}

let currentTaskToDelete = null
let currentTaskToCheck = null

const addDeleteListeners = () => {
    const deleteButtons = document.querySelectorAll('.delete-task-btn');
    deleteButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const taskId = event.target.value;
            currentTaskToDelete = taskId;
            modalDeleteTask.classList.remove('hidden');
        });
    });
}

const addCloseModalDeleteListener = () => {
    const closeButtons = document.querySelectorAll('.close-delete-modal');
    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            modalDeleteTask.classList.add('hidden');
            console.log(currentTaskToDelete)
        });
    });
}

const addOpenModalCheckListener = () => {
    const checkButtons = document.querySelectorAll('.check-task-btn');
    checkButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            modelCheckTask.classList.remove('hidden');
            currentTaskToCheck = event.target.value
            console.log(currentTaskToCheck)
        });
    });
}
const addCloseModalCheckListener = () => {
    const checkButtons = document.querySelectorAll('.close-check-modal');
    checkButtons.forEach(button => {
        button.addEventListener('click', () => {
            modelCheckTask.classList.add('hidden');
            console.log(currentTaskToDelete)
        });
    });
}


// Renderiza as tarefas ao carregar
renderTasks()
// Auxiliar os ouvintes para abrir e fechar os modais de exclusão
addDeleteListeners()
addCloseModalDeleteListener()
//Auxiliar os ouvintes para abrir e fechar os modais de conclusão
addOpenModalCheckListener()
addCloseModalCheckListener()


// Botões e modais
const newTaskButton = document.querySelector('#create-task-button')
const closeCreateModalTaskButton = document.querySelector("#close-create-modal")
const saveTaskButton = document.querySelector("#save-task-button")
const deleteTaskButton = document.querySelector("#delete-task-button")
const checkTaskButton = document.querySelector("#check-task-button")

const modalCreateTask = document.querySelector("#modal_create_task")
const modalDeleteTask = document.querySelector("#modal_delete_task")
const modelCheckTask = document.querySelector("#modal_check_task")


const taskName = document.querySelector("#task_name")
const taskDesc = document.querySelector("#task_desc")

// Abrir modal para nova tarefa
newTaskButton.addEventListener("click", () => {
    modalCreateTask.classList.remove("hidden")
})

// Fechar modal
closeCreateModalTaskButton.addEventListener("click", () => {
    modalCreateTask.classList.add("hidden")
})

// Salvar tarefa
saveTaskButton.addEventListener("click", () => {
    const task = taskManager.createTask(taskName.value, taskDesc.value)
    saveTasksOnMemory(taskManager.taskList)
    renderTasks()
    modalCreateTask.classList.add("hidden")
    taskName.value = ""
    taskDesc.value = ""
    console.log(taskManager.taskList)
})

// Remover Tarefa
deleteTaskButton.addEventListener('click', () => {
  const index = taskManager.taskList.findIndex(task => task.id == currentTaskToDelete);
  if (index !== -1) {
    taskManager.taskList.splice(index, 1)
    saveTasksOnMemory(taskManager.taskList)
    renderTasks();
    addDeleteListeners();
    modalDeleteTask.classList.add('hidden')
  }
})

// Concluir Tarefa
checkTaskButton.addEventListener('click', () => {
    const index = taskManager.taskList.findIndex(task => task.id == currentTaskToCheck);
    if (index !== -1) {
        taskManager.taskList[index].status = "Concluída";
        saveTasksOnMemory(taskManager.taskList);
        renderTasks();
        addDeleteListeners();
        addOpenModalCheckListener();
        modelCheckTask.classList.add("hidden");
    }
})

//Relógio
const timer = document.querySelector("#timer")
setInterval(() => {
    const hour = new Date().toLocaleTimeString()
    timer.innerHTML = String(hour)
}, 1000)

