import { Component, computed, inject, signal } from '@angular/core';
import { Task } from './task/task';
import { TaskService } from '../task.service';
import { TASK_STATUS_OPTION, taskOptionsProvider } from '../task.model';

@Component({
  imports: [Task],
  selector: 'app-task-list',
  styleUrl: './task-list.css',
  templateUrl: './task-list.html',
  providers: [taskOptionsProvider]
})
export class TaskList {
  selectedFilter = signal<string>('all');
  taskService = inject(TaskService);
  taskStatusOptions = inject(TASK_STATUS_OPTION);

  tasks = computed(() => {
    switch (this.selectedFilter()) {
      case 'open':
        return this.taskService.allTasks().filter((task) => task.status === 'OPEN');
      case 'in-progress':
        return this.taskService.allTasks().filter((task) => task.status === 'IN_PROGRESS');
      case 'done':
        return this.taskService.allTasks().filter((task) => task.status === 'DONE');
      default:
        return this.taskService.allTasks();
    }
  });

  onChangeTasksFilter(filter: string) {
    this.selectedFilter.set(filter);
  }
}
