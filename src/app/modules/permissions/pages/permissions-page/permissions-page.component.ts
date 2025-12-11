import { Component, OnInit } from '@angular/core';

interface UserPermissions {
  SELECT: boolean;
  INSERT: boolean;
  UPDATE: boolean;
  DELETE: boolean;
  CREATE: boolean;
  DROP: boolean;
  ALTER: boolean;
  GRANT: boolean;
  EXECUTE: boolean;
  INDEX: boolean;
}

interface UserPerm {
  id: number;
  username: string;
  permissions: UserPermissions;
  originalPermissions?: UserPermissions; // For tracking changes
  modified?: boolean;
}

@Component({
  selector: 'app-permissions-page',
  standalone: false,
  templateUrl: './permissions-page.component.html',
  styleUrls: ['./permissions-page.component.scss']
})
export class PermissionsPageComponent implements OnInit {
  displayedColumns: string[] = ['user', 'crud', 'advanced', 'special', 'count', 'actions'];
  users: UserPerm[] = [
    {
      id: 1,
      username: 'alice',
      permissions: {
        SELECT: true,
        INSERT: false,
        UPDATE: false,
        DELETE: false,
        CREATE: false,
        DROP: false,
        ALTER: false,
        GRANT: false,
        EXECUTE: false,
        INDEX: false
      }
    },
    {
      id: 2,
      username: 'bob',
      permissions: {
        SELECT: true,
        INSERT: true,
        UPDATE: false,
        DELETE: false,
        CREATE: false,
        DROP: false,
        ALTER: false,
        GRANT: false,
        EXECUTE: false,
        INDEX: false
      }
    },
    {
      id: 3,
      username: 'charlie',
      permissions: {
        SELECT: true,
        INSERT: true,
        UPDATE: true,
        DELETE: false,
        CREATE: true,
        DROP: false,
        ALTER: false,
        GRANT: false,
        EXECUTE: false,
        INDEX: true
      }
    },
    {
      id: 4,
      username: 'david',
      permissions: {
        SELECT: true,
        INSERT: true,
        UPDATE: true,
        DELETE: true,
        CREATE: true,
        DROP: false,
        ALTER: true,
        GRANT: false,
        EXECUTE: true,
        INDEX: true
      }
    },
    {
      id: 5,
      username: 'admin',
      permissions: {
        SELECT: true,
        INSERT: true,
        UPDATE: true,
        DELETE: true,
        CREATE: true,
        DROP: true,
        ALTER: true,
        GRANT: true,
        EXECUTE: true,
        INDEX: true
      }
    }
  ];

  filteredUsers: UserPerm[] = [];
  searchTerm: string = '';
  selectedDatabase: string = 'postgres';
  selectedTable: string = 'all';
  modifiedCount: number = 0;
  totalPermissionTypes: number = 10;

  // Sample data for dropdowns
  databases: string[] = ['postgres', 'mysql', 'employees', 'sales'];
  tables: string[] = ['users', 'orders', 'products', 'customers', 'invoices'];

  ngOnInit(): void {
    // Store original permissions for change tracking
    this.users.forEach(user => {
      user.originalPermissions = { ...user.permissions };
      user.modified = false;
    });
    this.filteredUsers = [...this.users];
  }

  /**
   * Filter users based on search term
   */
  filterUsers(): void {
    if (!this.searchTerm.trim()) {
      this.filteredUsers = [...this.users];
    } else {
      const term = this.searchTerm.toLowerCase();
      this.filteredUsers = this.users.filter(user =>
        user.username.toLowerCase().includes(term)
      );
    }
  }

  /**
   * Get count of active permissions for a user
   */
  getPermissionCount(user: UserPerm): number {
    return Object.values(user.permissions).filter(p => p === true).length;
  }

  /**
   * Get total active permissions across all users
   */
  getActivePermissionsCount(): number {
    return this.users.reduce((total, user) => {
      return total + this.getPermissionCount(user);
    }, 0);
  }

  /**
   * Track permission changes
   */
  onPermissionChange(user: UserPerm): void {
    // Check if current permissions differ from original
    const hasChanges = JSON.stringify(user.permissions) !== 
                       JSON.stringify(user.originalPermissions);
    user.modified = hasChanges;
    
    // Update modified count
    this.modifiedCount = this.users.filter(u => u.modified).length;
  }

  /**
   * Toggle all CRUD permissions for a user
   */
  toggleAllCRUD(user: UserPerm): void {
    const allEnabled = user.permissions.SELECT && 
                       user.permissions.INSERT && 
                       user.permissions.UPDATE && 
                       user.permissions.DELETE;
    
    user.permissions.SELECT = !allEnabled;
    user.permissions.INSERT = !allEnabled;
    user.permissions.UPDATE = !allEnabled;
    user.permissions.DELETE = !allEnabled;
    
    this.onPermissionChange(user);
  }

  /**
   * Toggle all advanced permissions for a user
   */
  toggleAllAdvanced(user: UserPerm): void {
    const allEnabled = user.permissions.CREATE && 
                       user.permissions.DROP && 
                       user.permissions.ALTER && 
                       user.permissions.GRANT;
    
    user.permissions.CREATE = !allEnabled;
    user.permissions.DROP = !allEnabled;
    user.permissions.ALTER = !allEnabled;
    user.permissions.GRANT = !allEnabled;
    
    this.onPermissionChange(user);
  }

  /**
   * Grant all permissions to all users
   */
  selectAllPermissions(): void {
    this.filteredUsers.forEach(user => {
      Object.keys(user.permissions).forEach(key => {
        user.permissions[key as keyof UserPermissions] = true;
      });
      this.onPermissionChange(user);
    });
  }

  /**
   * Revoke all permissions from all users
   */
  clearAllPermissions(): void {
    this.filteredUsers.forEach(user => {
      Object.keys(user.permissions).forEach(key => {
        user.permissions[key as keyof UserPermissions] = false;
      });
      this.onPermissionChange(user);
    });
  }

  /**
   * Reset a single user's permissions
   */
  resetUser(user: UserPerm): void {
    if (user.originalPermissions) {
      user.permissions = { ...user.originalPermissions };
      user.modified = false;
      this.modifiedCount = this.users.filter(u => u.modified).length;
    }
  }

  /**
   * View permission history for a user
   */
  viewHistory(user: UserPerm): void {
    console.log('Viewing history for user:', user.username);
    // Implement history modal or navigation here
    alert(`Permission history for ${user.username}\n\nThis feature would show:\n- Permission changes over time\n- Who made the changes\n- When changes were made`);
  }

  /**
   * Discard all changes
   */
  discardChanges(): void {
    if (confirm('Are you sure you want to discard all changes?')) {
      this.users.forEach(user => {
        if (user.originalPermissions) {
          user.permissions = { ...user.originalPermissions };
          user.modified = false;
        }
      });
      this.modifiedCount = 0;
    }
  }

  /**
   * Save all permission changes
   */
  save(): void {
    const modifiedUsers = this.users
      .filter(u => u.modified)
      .map(u => ({
        username: u.username,
        database: this.selectedDatabase,
        table: this.selectedTable,
        permissions: u.permissions
      }));

    console.log('PERMISSIONS SAVE', modifiedUsers);

    // Simulate API call
    alert(`Saving permissions for ${modifiedUsers.length} users to database: ${this.selectedDatabase}\n\nCheck console for details.`);

    // Update original permissions after save
    this.users.forEach(user => {
      if (user.modified) {
        user.originalPermissions = { ...user.permissions };
        user.modified = false;
      }
    });
    
    this.modifiedCount = 0;

    // In real implementation, you would call your API here:
    // this.permissionsService.savePermissions(modifiedUsers).subscribe(...)
  }
}