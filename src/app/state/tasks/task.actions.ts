import { createAction, props } from '@ngrx/store';

export const addTask = createAction(
  '[Tasks Page] Add Task',
  props<{ text: string }>()
);

export const removeTask = createAction(
  '[Tasks Page] Remove Task',
  props<{ id: string }>()
);
