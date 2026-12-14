import { Component, inject, signal } from '@angular/core';
import { Task } from './task/task';
import { TaskService } from '../task.service';

@Component({
  imports: [Task],
  selector: 'app-task-list',
  styleUrl: './task-list.css',
  templateUrl: './task-list.html',
})
export class TaskList {
  selectedFilter = signal<string>('all');
  taskService = inject(TaskService);
  tasks = this.taskService.allTasks;

  onChangeTasksFilter(filter: string) {
    this.selectedFilter.set(filter);
  }
}
