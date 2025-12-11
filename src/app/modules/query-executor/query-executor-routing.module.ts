import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { QueryExecutorPageComponent } from './pages/query-executor-page/query-executor-page.component';


const routes: Routes = [
  { path: '', component: QueryExecutorPageComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class QueryExecutorRoutingModule {}
