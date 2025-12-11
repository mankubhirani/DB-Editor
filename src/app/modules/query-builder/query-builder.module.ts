import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { QueryBuilderPageComponent } from './pages/query-builder-page/query-builder-page.component';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  declarations: [QueryBuilderPageComponent],
  imports: [
    CommonModule,
    SharedModule,
    RouterModule.forChild([{ path: '', component: QueryBuilderPageComponent }])
  ]
})
export class QueryBuilderModule {}
