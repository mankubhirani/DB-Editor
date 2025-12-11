import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DbUsersPageComponent } from './pages/db-users-page/db-users-page.component';

const routes: Routes = [
  { path: '', component: DbUsersPageComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DbUsersRoutingModule {}
