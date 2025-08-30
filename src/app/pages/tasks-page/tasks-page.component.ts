// tasks-page.component.ts
import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AppState } from '../../state/app.state';
import { Task } from '../../state/tasks/task.model';
import { addTask, removeTask } from '../../state/tasks/task.actions';
import { selectAllTasks } from '../../state/tasks/task.selectors';

@Component({
  selector: 'app-tasks-page',
  template: `
    <h2>Página de Tarefas</h2>
    <div>
      <input #taskInput placeholder="Nova tarefa...">
      <button (click)="onAddTask(taskInput)">Adicionar</button>
    </div>
    <ul>
      <li *ngFor="let task of tasks$ | async">
        {{ task.text }}
        <button (click)="onRemoveTask(task.id)">Remover</button>
      </li>
    </ul>
  `
})
export class TasksPageComponent {
  tasks$: Observable<ReadonlyArray<Task>>;

  constructor(private store: Store<AppState>) {
    this.tasks$ = this.store.select(selectAllTasks);
  }

  onAddTask(input: HTMLInputElement) {
    if (input.value) {
      this.store.dispatch(addTask({ text: input.value }));
      input.value = '';
    }
  }

  onRemoveTask(id: string) {
    this.store.dispatch(removeTask({ id }));
  }
}
