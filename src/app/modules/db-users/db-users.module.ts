import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DbUsersRoutingModule } from './db-users-routing.module';
import { DbUsersPageComponent } from './pages/db-users-page/db-users-page.component';
import { SharedModule } from '../../shared/shared.module';
import { MatDialogActions, MatDialogContent } from "@angular/material/dialog";

@NgModule({
  declarations: [DbUsersPageComponent],
  imports: [CommonModule, SharedModule, DbUsersRoutingModule, MatDialogActions, MatDialogContent]
})
export class DbUsersModule {}
