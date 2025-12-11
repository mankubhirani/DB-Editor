import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PermissionsPageComponent } from './pages/permissions-page/permissions-page.component';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  declarations: [PermissionsPageComponent],
  imports: [
    CommonModule,
    SharedModule,
    RouterModule.forChild([{ path: '', component: PermissionsPageComponent }])
  ]
})
export class PermissionsModule {}
