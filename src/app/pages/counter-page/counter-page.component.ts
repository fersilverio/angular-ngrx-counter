// counter-page.component.ts
import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AppState } from '../../state/app.state';
import { decrement, increment, reset } from 'src/app/state/counter/counter.actions';

@Component({
  selector: 'app-counter-page',
  template: `
    <h2>Página do Contador</h2>
    <h3>Valor: {{ count$ | async }}</h3>
    <button (click)="handleIncrement()">Incrementar</button>
    <button (click)="handleDecrement()">Decrementar</button>
    <button (click)="handleReset()">Resetar</button>
  `
})
export class CounterPageComponent {
  count$: Observable<number>;

  constructor(private store: Store<AppState>) {
    this.count$ = store.select(state => state.count);
  }

  handleIncrement() { this.store.dispatch(increment()); }
  handleDecrement() { this.store.dispatch(decrement()); }
  handleReset() { this.store.dispatch(reset()); }
}
