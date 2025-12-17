import { Component, OnInit, ViewChild, AfterViewInit, TemplateRef } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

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

  // Modal related
  @ViewChild('addUserDialog') addUserDialogTemplate!: TemplateRef<any>;
  addUserForm!: FormGroup;
  hidePassword = true;
  isSubmitting = false;

  // Available databases
  databases: string[] = ['postgres', 'mysql', 'mongodb', 'employees', 'sales'];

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

  constructor(
    private dialog: MatDialog,
    private fb: FormBuilder
  ) {
    this.users = new MatTableDataSource(this.userData);
  }

  ngOnInit(): void {
    this.extractUniqueRoles();
    this.initializeForm();
  }

  ngAfterViewInit(): void {
    this.users.paginator = this.paginator;
    this.users.sort = this.sort;
  }

  /**
   * Initialize add user form
   */
  private initializeForm(): void {
    this.addUserForm = this.fb.group({
      database: ['', Validators.required],
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: ['user', Validators.required]
    });
  }

  /**
   * Open add user dialog
   */
  openAddUserDialog(): void {
    const dialogRef = this.dialog.open(this.addUserDialogTemplate, {
      width: '500px',
      maxWidth: '95vw',
      disableClose: true,
      panelClass: 'custom-dialog-container'
    });

    dialogRef.afterClosed().subscribe(() => {
      this.addUserForm.reset({ role: 'user' });
      this.hidePassword = true;
    });
  }

  /**
   * Submit add user form
   */
  submitAddUser(): void {
    if (this.addUserForm.invalid) {
      return;
    }

    this.isSubmitting = true;
    const formValue = this.addUserForm.value;

    // Simulate API call
    setTimeout(() => {
      const newUser: DbUser = {
        id: this.userData.length + 1,
        username: formValue.username,
        role: formValue.role
      };

      this.userData.push(newUser);
      this.users.data = [...this.userData];
      this.extractUniqueRoles();

      console.log('User Created:', {
        database: formValue.database,
        username: formValue.username,
        role: formValue.role
      });

      alert(`User "${formValue.username}" created successfully in database "${formValue.database}"!`);

      this.isSubmitting = false;
      this.dialog.closeAll();

      // In real app, call your API:
      // this.userService.createUser(formValue).subscribe(...)
    }, 1500);
  }

  /**
   * Apply search filter
   */
  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.users.filter = filterValue.trim().toLowerCase();
    
    if (this.users.paginator) {
      this.users.paginator.firstPage();
    }
  }

  /**
   * Filter by role
   */
  filterByRole(role: string): void {
    if (!role) {
      this.users.filter = '';
      this.users.filterPredicate = undefined as any;
    } else {
      this.users.filterPredicate = (data: DbUser, filter: string) =>
        data.role.toLowerCase() === filter.toLowerCase();
      this.users.filter = role;
    }
    
    if (this.users.paginator) {
      this.users.paginator.firstPage();
    }
  }

  /**
   * Clear all filters
   */
  clearFilters(): void {
    this.users.filter = '';
    this.selectedRole = '';
    this.users.filterPredicate = (data: DbUser, filter: string) => {
      const dataStr = Object.keys(data)
        .reduce((currentTerm, key) => currentTerm + (data as any)[key] + '◬', '')
        .toLowerCase();
      const transformedFilter = filter.trim().toLowerCase();
      return dataStr.indexOf(transformedFilter) !== -1;
    };
    
    if (this.users.paginator) {
      this.users.paginator.firstPage();
    }
  }

  /**
   * Extract unique roles
   */
  private extractUniqueRoles(): void {
    const roles = this.userData.map((u) => u.role);
    this.uniqueRoles = [...new Set(roles)].sort();
  }

  /**
   * Get CSS class for role badge
   */
  getRoleClass(role: string): string {
    return role.toLowerCase();
  }
}