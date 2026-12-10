const { v4: uuidv4 } = require('uuid');

const tasksDB = [
  {
    id: '0',
    body: 'Вивчити основи Express.js та маршрутизацію',
    deadline: '2026-12-15',
    isDone: true,
  },
  {
    id: '1',
    body: 'Реалізувати контролери для CRUD-операцій',
    deadline: '2026-12-20',
    isDone: false,
  },
  {
    id: '2',
    body: 'Протестувати запити у Postman або Thunder Client',
    deadline: '2026-12-25',
    isDone: false,
  },
];

class TasksDB {
  constructor (arr) {
    this.tasks = [...arr];
  }

  getTasks () {
    return this.tasks;
  }

  getTaskByID (id) {
    const foundIndex = this.tasks.findIndex(t => t.id === id);
    return foundIndex === -1 ? null : this.tasks[foundIndex];
  }
  createTasks (newTask) {
    this.tasks.push({ ...newTask, id: uuidv4(), isDone: false });
    return this.tasks[this.tasks.length - 1];
  }
  updateTaskByID (id, values) {
    const foundTaskIndex = this.tasks.findIndex(t => t.id === id);
    if (foundTaskIndex !== -1) {
      this.tasks[foundTaskIndex] = {
        ...this.tasks[foundTaskIndex],
        ...values,
      };
    }
    return foundTaskIndex === -1 ? null : this.tasks[foundTaskIndex];
  }

  deleteTaskByID (id) {
    const foundTaskIndex = this.tasks.findIndex(t => t.id === id);
    return foundTaskIndex === -1 ? null : this.tasks.splice(foundTaskIndex, 1);
  }
}

const tasksDBInstance = new TasksDB(tasksDB);

module.exports = tasksDBInstance;
