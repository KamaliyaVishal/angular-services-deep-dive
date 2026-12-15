import { Component, computed, inject, input } from '@angular/core';
import { TASK_STATUS_OPTION, TaskModel, TaskStatus } from '../../task.model';
import { TaskService } from '../../task.service';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-task',
  styleUrl: './task.css',
  templateUrl: './task.html',
})
export class Task {

  taskService = inject(TaskService);
  taskStatusOptions = inject(TASK_STATUS_OPTION);

  task = input.required<TaskModel>();
  taskStatus = computed(() => {
    switch (this.task().status) {
      case 'OPEN':
        return 'Open';
      case 'IN_PROGRESS':
        return 'Working on it';
      case 'DONE':
        return 'Completed';
      default:
        return 'Open';
    }
  });

  onChangeTaskStatus(taskId: string, status: string) {
    let newStatus: TaskStatus = 'OPEN';

    switch (status) {
      case 'open':
        newStatus = 'OPEN';
        break;
      case 'in-progress':
        newStatus = 'IN_PROGRESS';
        break;
      case 'done':
        newStatus = 'DONE';
        break;
      default:
        break;
    }

    this.taskService.upadteTaskStatus(taskId, newStatus);
  }

}
