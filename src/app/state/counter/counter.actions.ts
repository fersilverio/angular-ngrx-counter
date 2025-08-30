import { createAction } from "@ngrx/store";

// Cada ação é uma descrição de um evento.
// O formato '[Fonte] Evento' é uma convenção para evitar colisões de nomes.
export const increment = createAction('[Counter Component] Increment');
export const decrement = createAction('[Counter Component] Decrement');
export const reset = createAction('[Counter Component] Reset');
