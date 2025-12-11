import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DatabasesPageComponent } from './pages/databases-page/databases-page.component';

const routes: Routes = [
  { path: '', component: DatabasesPageComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DatabasesRoutingModule {}
