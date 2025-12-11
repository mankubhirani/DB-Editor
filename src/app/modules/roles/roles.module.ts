import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { RolesPage } from './pages/roles-page/roles-page';

@NgModule({
	declarations: [RolesPage],
	imports: [CommonModule, SharedModule, RouterModule]
})
export class RolesModule {}
