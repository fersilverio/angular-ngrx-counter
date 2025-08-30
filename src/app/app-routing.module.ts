// src/app/app-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CounterPageComponent } from './pages/counter-page/counter-page.component';
import { TasksPageComponent } from './pages/tasks-page/tasks-page.component';
import { SummaryPageComponent } from './pages/summary-page/summary-page.component';

const routes: Routes = [
  { path: 'contador', component: CounterPageComponent },
  { path: 'tarefas', component: TasksPageComponent },
  { path: 'resumo', component: SummaryPageComponent },
  { path: '', redirectTo: '/resumo', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
