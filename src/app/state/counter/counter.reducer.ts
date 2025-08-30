import { createReducer, on } from "@ngrx/store";
import { increment, decrement, reset } from "./counter.actions";

// 1. Define o estado inicial
export const initialState = 0;


// 2. Cria o reducer
// O reducer ouve as ações e retorna um NOVO estado.
// É crucial não modificar o estado existente (imutabilidade).

export const counterReducer = createReducer(
  initialState,
  on(increment, state => state + 1),
  on(decrement, state => state - 1),
  on(reset, state => 0)
);
