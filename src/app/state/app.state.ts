
// Define a interface para o estado global da aplicação.

import { Task } from "./tasks/task.model";

// Isso nos dará um autocompletar forte e segurança de tipo em todo o app.
export interface AppState {
  count: number;
  tasks: ReadonlyArray<Task>; // Usamos ReadonlyArray para reforçar a imutabilidade
}
