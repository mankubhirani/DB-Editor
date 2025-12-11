import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DatabasesPageComponent } from './pages/databases-page/databases-page.component';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  declarations: [DatabasesPageComponent],
  imports: [
    CommonModule,
    SharedModule,
    RouterModule.forChild([{ path: '', component: DatabasesPageComponent }])
  ]
})
export class DatabasesModule {}
