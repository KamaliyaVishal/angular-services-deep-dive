import { Service, signal } from '@angular/core';
import { TaskModel, TaskStatus } from './task.model';

@Service()
export class TaskService {

    tasks = signal<TaskModel[]>([]);
    allTasks = this.tasks.asReadonly();

    addTask(taskData: { title: string, description: string }) {
        const newTask: TaskModel = {
            ...taskData,
            id: Math.random().toString(),
            status: 'OPEN'
        };
        this.tasks.update((oldTask) => [...oldTask, newTask]);
    }

    upadteTaskStatus(taskId: string, newStatus: TaskStatus) {
        this.tasks.update((oldTask) =>
            oldTask.map((task) =>
                task.id === taskId ? { ...task, status: newStatus } : task
            )
        );
    }

}
