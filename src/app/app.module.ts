import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';

import { StoreModule } from '@ngrx/store';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { counterReducer } from './state/counter/counter.reducer';
import { tasksReducer } from './state/tasks/task.reducer';
import { CounterPageComponent } from './pages/counter-page/counter-page.component';
import { TasksPageComponent } from './pages/tasks-page/tasks-page.component';
import { SummaryPageComponent } from './pages/summary-page/summary-page.component';
import { AppRoutingModule } from './app-routing.module';



@NgModule({
  declarations: [
    AppComponent,
    CounterPageComponent,
    TasksPageComponent,
    SummaryPageComponent
  ],
  imports: [
    BrowserModule,
    StoreModule.forRoot({
      count: counterReducer,
      tasks: tasksReducer
    }),
    AppRoutingModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
