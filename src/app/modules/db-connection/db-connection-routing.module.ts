import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// Update the path below to the correct location of DbConnectionPageComponent
import { DbConnectionPageComponent } from './pages/db-connection-page/db-connection-page.component';

const routes: Routes = [
  {
    path: '',
    component: DbConnectionPageComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DbConnectionRoutingModule {}
