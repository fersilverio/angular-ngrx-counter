// summary-page.component.ts
import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AppState } from '../../state/app.state';
import { selectTotalTasks } from '../../state/tasks/task.selectors';

@Component({
  selector: 'app-summary-page',
  template: `
    <h2>Página de Resumo</h2>
    <p>Este componente apenas lê o estado global de diferentes lugares.</p>

    <h3>Valor Atual do Contador: <strong>{{ count$ | async }}</strong></h3>
    <h3>Total de Tarefas na Lista: <strong>{{ totalTasks$ | async }}</strong></h3>
  `
})
export class SummaryPageComponent {
  count$: Observable<number>;
  totalTasks$: Observable<number>;

  constructor(private store: Store<AppState>) {
    // Seleciona dados de diferentes fatias do estado!
    this.count$ = this.store.select(state => state.count);
    this.totalTasks$ = this.store.select(selectTotalTasks);
  }
}
