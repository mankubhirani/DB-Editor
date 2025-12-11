import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'db-connection', pathMatch: 'full' },
  {
    path: 'db-connection',
    loadChildren: () =>
      import('./modules/db-connection/db-connection.module').then(
        (m) => m.DbConnectionModule
      ),
  },
  {
    path: 'databases',
    loadChildren: () =>
      import('./modules/databases/databases.module').then((m) => m.DatabasesModule),
  },
  {
    path: 'db-users',
    loadChildren: () =>
      import('./modules/db-users/db-users.module').then((m) => m.DbUsersModule),
  },
  {
    path: 'permissions',
    loadChildren: () =>
      import('./modules/permissions/permissions.module').then((m) => m.PermissionsModule),
  },
  {
    path: 'query-builder',
    loadChildren: () =>
      import('./modules/query-builder/query-builder.module').then((m) => m.QueryBuilderModule),
  },
  {
    path: 'query-executor',
    loadChildren: () =>
      import('./modules/query-executor/query-executor.module').then((m) => m.QueryExecutorModule),
  },
  {
    path: 'users',
    loadChildren: () =>
      import('./modules/users/users.module').then((m) => m.UsersModule),
  },
  {
    path: 'roles',
    loadChildren: () =>
      import('./modules/roles/roles.module').then((m) => m.RolesModule),
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
