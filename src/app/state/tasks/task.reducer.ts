import { createReducer, on } from '@ngrx/store';
import { Task } from './task.model';
import { addTask, removeTask } from './task.actions';

// O estado inicial para esta fatia é um array vazio.
export const initialState: ReadonlyArray<Task> = [];

export const tasksReducer = createReducer(
  initialState,
  // Adicionar tarefa: retorna um NOVO array com a tarefa antiga + a nova.
  on(addTask, (state, { text }) => {
    const newTask: Task = {
      id: new Date().getTime().toString(), // ID simples para o exemplo
      text: text,
    };
    return [...state, newTask];
  }),
  // Remover tarefa: retorna um NOVO array filtrando pelo ID.
  on(removeTask, (state, { id }) => state.filter((task) => task.id !== id))
);
