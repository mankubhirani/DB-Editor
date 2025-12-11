import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SharedModule } from '../../shared/shared.module';
import { UsersPage } from './pages/users-page/users-page';

@NgModule({
	declarations: [UsersPage],
	imports: [CommonModule, SharedModule, RouterModule]
})
export class UsersModule {}
