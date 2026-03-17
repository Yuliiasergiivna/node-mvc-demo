let tasks = [
    { id: 1, title: "Task 1", completed: false },
    { id: 2, title: "Task 2", completed: true },
    { id: 3, title: "Task 3", completed: false }
];
let nextId = 4;

// --- CRUD ---

// GetAll
function getAll() {
    return tasks;
}

// GetOne
function getById(id) {
    return tasks.find((task) => task.id === id);
}

// ADD
function create(newTask) {
    newTask.id = nextId++;
    tasks.push(newTask);
    return newTask;
}

// Update
function update(id, updatedTask) {
    // const index = tasks.findIndex((task) => task.id === id);
    // if (index === -1) {
    //     return null;
    // }
    // tasks[index] = { id, ...updatedTask };
    // return tasks[index];
    const task = getById(id);
    if (!task) {
        return null;
    }
    if (updatedTask.title !== undefined) {
        task.title = String(updatedTask.title).trim();
    }
    if (updatedTask.completed !== undefined) {
        task.completed = updatedTask.completed;
    }
    return task;
}

// Delete
function remove(id) {    
  
    const index = tasks.findIndex((task) => task.id === id);
    if (index === -1) {
        return null;
    }
    const removedTask = tasks[index];
    tasks.splice(index, 1);
    return removedTask;


}
module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};
