import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DbUsersRoutingModule } from './db-users-routing.module';
import { DbUsersPageComponent } from './pages/db-users-page/db-users-page.component';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  declarations: [DbUsersPageComponent],
  imports: [CommonModule, SharedModule, DbUsersRoutingModule]
})
export class DbUsersModule {}
