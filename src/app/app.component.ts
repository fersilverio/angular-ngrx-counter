// src/app/app.component.ts
import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { increment, decrement, reset } from './state/counter/counter.actions';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  // 1. Crie um Observable para selecionar o estado 'count' da Store.
  // O '$' é uma convenção para indicar que a variável é um Observable.
  count$: Observable<number>;

  // 2. Injete a Store no construtor.
  // O tipo genérico informa ao TypeScript como é o formato da nossa Store.
  constructor(private store: Store<{ count: number }>) {
    // 3. Use o método `select` para obter o pedaço de estado que nos interessa.
    this.count$ = store.select('count');
  }

  // 4. Crie métodos que despacham (dispatch) as ações para a Store.
  handleIncrement() {
    this.store.dispatch(increment());
  }

  handleDecrement() {
    this.store.dispatch(decrement());
  }

  handleReset() {
    this.store.dispatch(reset());
  }
}
