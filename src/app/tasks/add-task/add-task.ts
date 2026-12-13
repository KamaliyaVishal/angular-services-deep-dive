import { Component, ElementRef, viewChild } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-add-task',
  styleUrl: './add-task.css',
  templateUrl: './add-task.html',
})
export class AddTask {
  private formEl = viewChild<ElementRef<HTMLFormElement>>('form');

  onAddTask(title: string, description: string) {
    this.formEl()?.nativeElement.reset();
  }
}
