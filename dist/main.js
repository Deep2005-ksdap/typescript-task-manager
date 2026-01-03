"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var taskStatus;
(function (taskStatus) {
    taskStatus["pending"] = "pending";
    taskStatus["completed"] = "completed";
})(taskStatus || (taskStatus = {}));
class TaskManager {
    allTasks = [];
    idCounter = 0;
    constructor() {
        console.log("hey welcome to Task-Manger");
    }
    addTask(task) {
        this.idCounter++;
        const newTask = {
            id: this.idCounter,
            ...task,
        };
        this.allTasks.push(newTask);
        this.showTaskList();
    }
    showTaskList() {
        console.log("your tasks are:", this.allTasks);
    }
    deleteTask(id) {
        this.allTasks = this.allTasks.filter((task) => task.id !== id);
        this.showTaskList();
    }
    updateTask(id, updatedTask) {
        this.allTasks = this.allTasks.map((task) => {
            if (task.id === id) {
                return { ...task, ...updatedTask };
            }
            return task;
        });
        this.showTaskList();
    }
}
const task = new TaskManager();
task.addTask({
    title: "doing the TS practice project",
    status: taskStatus.pending,
});
// task.updateTask(1, {status: "completed"})
//# sourceMappingURL=main.js.map