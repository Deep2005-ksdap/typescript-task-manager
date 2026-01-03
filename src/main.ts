interface Task {
  id: number;
  title: string;
  status: taskStatus;
  description?: string;
}

enum taskStatus {
  pending = "pending",
  completed = "completed",
}

class TaskManager {
  private allTasks: Task[] = [];
  private idCounter: number = 0;

  constructor() {
    console.log("hey welcome to Task-Manger");
  }

  addTask(task: Omit<Task, "id">): void {
    this.idCounter++;
    const newTask: Task = {
      id: this.idCounter,
      ...task,
    };
    this.allTasks.push(newTask);
    this.showTaskList();
  }

  showTaskList(): void {
    console.log("your tasks are:", this.allTasks);
  }

  deleteTask(id: number) {
    this.allTasks = this.allTasks.filter((task) => task.id !== id);
    this.showTaskList();
  }

  updateTask(id: number, updatedTask: Partial<Task>) {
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
