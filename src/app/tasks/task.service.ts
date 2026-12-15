import { inject, Service, signal } from '@angular/core';
import { TaskModel, TaskStatus } from './task.model';
import { Logging } from '../logging';

// @Service: decorator (introduced in newer Angular versions) that marks a TypeScript class as a dependency-injectable service and automatically provides it as a singleton at the root level
@Service()
// @Injectable({ 
//     providedIn: 'root' 
// })
export class TaskService {

    tasks = signal<TaskModel[]>([]);
    allTasks = this.tasks.asReadonly();
    logService = inject(Logging);

    addTask(taskData: { title: string, description: string }) {
        const newTask: TaskModel = {
            ...taskData,
            id: Math.random().toString(),
            status: 'OPEN'
        };
        this.tasks.update((oldTask) => [...oldTask, newTask]);
        this.logService.log(`Task Added ${newTask.title}`);

    }

    upadteTaskStatus(taskId: string, newStatus: TaskStatus) {
        this.tasks.update((oldTask) =>
            oldTask.map((task) =>
                task.id === taskId ? { ...task, status: newStatus } : task
            )
        );
        this.logService.log(`Task ${taskId} Status updated to: ${newStatus}`);
    }

}
