import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedModule } from '../../shared/shared.module';
import { DbConnectionRoutingModule } from './db-connection-routing.module';
import { DbConnectionPageComponent } from './pages/db-connection-page/db-connection-page.component';

@NgModule({
  declarations: [DbConnectionPageComponent],
  imports: [CommonModule, SharedModule, DbConnectionRoutingModule]
})
export class DbConnectionModule {}
