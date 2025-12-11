import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';

export interface DbUser {
  id: number;
  username: string;
  role: string;
}

@Component({
  selector: 'app-db-users-page',
  standalone: false,
  templateUrl: './db-users-page.component.html',
  styleUrls: ['./db-users-page.component.scss']
})
export class DbUsersPageComponent implements OnInit, AfterViewInit {
  displayedColumns: string[] = ['id', 'username', 'role', 'actions'];
  users: MatTableDataSource<DbUser>;
  selectedRole = '';
  uniqueRoles: string[] = [];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  // Sample data - replace with your API call
  private userData: DbUser[] = [
    { id: 1, username: 'admin', role: 'admin' },
    { id: 2, username: 'john_doe', role: 'user' },
    { id: 3, username: 'jane_smith', role: 'moderator' },
    { id: 4, username: 'bob_wilson', role: 'user' },
    { id: 5, username: 'alice_jones', role: 'admin' },
    { id: 6, username: 'charlie_brown', role: 'guest' },
    { id: 7, username: 'david_lee', role: 'user' },
    { id: 8, username: 'emily_davis', role: 'moderator' },
    { id: 9, username: 'frank_miller', role: 'user' },
    { id: 10, username: 'grace_taylor', role: 'guest' }
  ];

  constructor() {
    this.users = new MatTableDataSource(this.userData);
  }

  ngOnInit(): void {
    this.extractUniqueRoles();
  }

  ngAfterViewInit(): void {
    this.users.paginator = this.paginator;
    this.users.sort = this.sort;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.users.filter = filterValue.trim().toLowerCase();
    if (this.users.paginator) this.users.paginator.firstPage();
  }

  filterByRole(role: string) {
    if (!role) {
      this.users.filter = '';
      this.users.filterPredicate = undefined as any;
    } else {
      this.users.filterPredicate = (data: DbUser, filter: string) =>
        data.role.toLowerCase() === filter.toLowerCase();
      this.users.filter = role;
    }
    if (this.users.paginator) this.users.paginator.firstPage();
  }

  clearFilters() {
    this.users.filter = '';
    this.selectedRole = '';
    this.users.filterPredicate = (data: DbUser, filter: string) => {
      const dataStr = Object.keys(data)
        .reduce((currentTerm, key) => currentTerm + (data as any)[key] + '◬', '')
        .toLowerCase();
      const transformedFilter = filter.trim().toLowerCase();
      return dataStr.indexOf(transformedFilter) !== -1;
    };
    if (this.users.paginator) this.users.paginator.firstPage();
  }

  private extractUniqueRoles() {
    const roles = this.userData.map((u) => u.role);
    this.uniqueRoles = [...new Set(roles)].sort();
  }

  getRoleClass(role: string): string {
    return role.toLowerCase();
  }
}
