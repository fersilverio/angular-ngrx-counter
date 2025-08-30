// Os seletores nos permitem extrair e computar dados do estado de forma otimizada.


import { createSelector, createFeatureSelector } from '@ngrx/store';
import { AppState } from '../app.state';
import { Task } from './task.model';

// Seleciona a fatia 'tasks' do estado global.
export const selectTasks = (state: AppState) => state.tasks;

// Um seletor mais avançado que pode ser usado em componentes.
// Ele memoriza o resultado, então só é recalculado se o estado 'tasks' mudar.
export const selectAllTasks = createSelector(
  selectTasks,
  (tasks: ReadonlyArray<Task>) => tasks
);

export const selectTotalTasks = createSelector(
  selectTasks,
  (tasks) => tasks.length
);
