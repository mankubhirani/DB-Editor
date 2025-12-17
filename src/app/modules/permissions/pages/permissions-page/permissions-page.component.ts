// permissions-page.component.ts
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
  originalPermissions?: UserPermissions;
  modified?: boolean;
}

@Component({
  selector: 'app-permissions-page',
  standalone: false,
  templateUrl: './permissions-page.component.html',
  styleUrls: ['./permissions-page.component.scss']
})
export class PermissionsPageComponent implements OnInit {
  // Dynamic columns based on screen size
  displayedColumns: string[] = ['user', 'crud', 'advanced', 'special', 'count', 'actions'];
  isMobile: boolean = false;
  isTablet: boolean = false;
  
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

  databases: string[] = ['postgres', 'mysql', 'employees', 'sales'];
  tables: string[] = ['users', 'orders', 'products', 'customers', 'invoices'];

  // Grouped permissions for better mobile view
  permissionGroups = {
    crud: ['SELECT', 'INSERT', 'UPDATE', 'DELETE'],
    advanced: ['CREATE', 'DROP', 'ALTER', 'GRANT'],
    special: ['EXECUTE', 'INDEX']
  };

  ngOnInit(): void {
    this.users.forEach(user => {
      user.originalPermissions = { ...user.permissions };
      user.modified = false;
    });
    this.filteredUsers = [...this.users];
    this.checkScreenSize();
    window.addEventListener('resize', () => this.checkScreenSize());
  }

  checkScreenSize(): void {
    const width = window.innerWidth;
    this.isMobile = width < 768;
    this.isTablet = width >= 768 && width < 1024;
    
    // Always show full table columns on desktop/tablet
    if (!this.isMobile) {
      this.displayedColumns = ['user', 'crud', 'advanced', 'special', 'count', 'actions'];
    }
  }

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

  getPermissionCount(user: UserPerm): number {
    return Object.values(user.permissions).filter(p => p === true).length;
  }

  getActivePermissionsCount(): number {
    return this.users.reduce((total, user) => {
      return total + this.getPermissionCount(user);
    }, 0);
  }

  onPermissionChange(user: UserPerm): void {
    const hasChanges = JSON.stringify(user.permissions) !== 
                       JSON.stringify(user.originalPermissions);
    user.modified = hasChanges;
    this.modifiedCount = this.users.filter(u => u.modified).length;
  }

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

  selectAllPermissions(): void {
    this.filteredUsers.forEach(user => {
      Object.keys(user.permissions).forEach(key => {
        user.permissions[key as keyof UserPermissions] = true;
      });
      this.onPermissionChange(user);
    });
  }

  clearAllPermissions(): void {
    this.filteredUsers.forEach(user => {
      Object.keys(user.permissions).forEach(key => {
        user.permissions[key as keyof UserPermissions] = false;
      });
      this.onPermissionChange(user);
    });
  }

  resetUser(user: UserPerm): void {
    if (user.originalPermissions) {
      user.permissions = { ...user.originalPermissions };
      user.modified = false;
      this.modifiedCount = this.users.filter(u => u.modified).length;
    }
  }

  viewHistory(user: UserPerm): void {
    alert(`Permission history for ${user.username}\n\nThis feature would show:\n- Permission changes over time\n- Who made the changes\n- When changes were made`);
  }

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
    alert(`Saving permissions for ${modifiedUsers.length} users to database: ${this.selectedDatabase}`);

    this.users.forEach(user => {
      if (user.modified) {
        user.originalPermissions = { ...user.permissions };
        user.modified = false;
      }
    });
    
    this.modifiedCount = 0;
  }

  // Helper methods for template
  getActivePermissions(user: UserPerm): string[] {
    return Object.entries(user.permissions)
      .filter(([_, value]) => value)
      .map(([key, _]) => key);
  }

  getPermissionIcon(perm: string): string {
    const icons: { [key: string]: string } = {
      SELECT: 'visibility',
      INSERT: 'add_circle',
      UPDATE: 'edit',
      DELETE: 'delete',
      CREATE: 'add_box',
      DROP: 'delete_forever',
      ALTER: 'build',
      GRANT: 'vpn_key',
      EXECUTE: 'play_arrow',
      INDEX: 'list'
    };
    return icons[perm] || 'check';
  }
}