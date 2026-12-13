import { Component } from '@angular/core';
import { AddTask } from './add-task/add-task';
import { TaskList } from './task-list/task-list';

@Component({
  imports: [AddTask, TaskList],
  selector: 'app-tasks',
  templateUrl: './tasks.html',
})
export class Tasks {}
