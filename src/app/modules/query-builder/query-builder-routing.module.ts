import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { QueryBuilderPageComponent } from './pages/query-builder-page/query-builder-page.component';

const routes: Routes = [
  { path: '', component: QueryBuilderPageComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class QueryBuilderRoutingModule {}
