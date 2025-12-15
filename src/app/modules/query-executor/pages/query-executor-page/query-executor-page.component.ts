import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';

interface ColumnMetadata {
  name: string;
  type: string;
}

@Component({
  selector: 'app-query-executor-page',
  standalone: false,
  templateUrl: './query-executor-page.component.html',
  styleUrls: ['./query-executor-page.component.scss']
})
export class QueryExecutorPageComponent implements OnInit {
  // Database & Tables
  activeDatabase: string = 'postgres';
  tables: string[] = ['employees', 'sales', 'customers', 'products', 'orders', 'departments', 'invoices'];
  selectedTable: string = '';
  tableSearch: string = '';

  // Query
  query: string = '';
  isExecuting: boolean = false;
  executionTime: number = 0;

  // Results
  queryResults: any[] = [];
  filteredResults: any[] = [];
  displayedColumns: string[] = [];
  columnMetadata: ColumnMetadata[] = [];

  // Filters
  columnFilters: { [key: string]: string } = {};

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  // Sample data for different tables
  private sampleData: { [key: string]: any } = {
    'employees': {
      columns: [
        { name: 'id', type: 'integer' },
        { name: 'first_name', type: 'varchar' },
        { name: 'last_name', type: 'varchar' },
        { name: 'email', type: 'varchar' },
        { name: 'department', type: 'varchar' },
        { name: 'salary', type: 'decimal' },
        { name: 'hire_date', type: 'date' },
        { name: 'is_active', type: 'boolean' }
      ],
      data: [
        { id: 1, first_name: 'John', last_name: 'Doe', email: 'john.doe@company.com', department: 'IT', salary: 75000, hire_date: '2020-01-15', is_active: true },
        { id: 2, first_name: 'Jane', last_name: 'Smith', email: 'jane.smith@company.com', department: 'HR', salary: 85000, hire_date: '2019-03-20', is_active: true },
        { id: 3, first_name: 'Bob', last_name: 'Johnson', email: 'bob.johnson@company.com', department: 'IT', salary: 65000, hire_date: '2021-06-10', is_active: false },
        { id: 4, first_name: 'Alice', last_name: 'Williams', email: 'alice.williams@company.com', department: 'Finance', salary: 95000, hire_date: '2018-11-05', is_active: true },
        { id: 5, first_name: 'Charlie', last_name: 'Brown', email: 'charlie.brown@company.com', department: 'Marketing', salary: 60000, hire_date: '2022-02-28', is_active: true },
        { id: 6, first_name: 'David', last_name: 'Lee', email: 'david.lee@company.com', department: 'IT', salary: 70000, hire_date: '2021-09-12', is_active: true },
        { id: 7, first_name: 'Emily', last_name: 'Davis', email: 'emily.davis@company.com', department: 'HR', salary: 80000, hire_date: '2020-07-22', is_active: false },
        { id: 8, first_name: 'Frank', last_name: 'Miller', email: 'frank.miller@company.com', department: 'Finance', salary: 90000, hire_date: '2019-05-18', is_active: true }
      ]
    },
    'sales': {
      columns: [
        { name: 'id', type: 'integer' },
        { name: 'product_id', type: 'integer' },
        { name: 'customer_id', type: 'integer' },
        { name: 'quantity', type: 'integer' },
        { name: 'price', type: 'decimal' },
        { name: 'total', type: 'decimal' },
        { name: 'sale_date', type: 'date' },
        { name: 'status', type: 'varchar' }
      ],
      data: [
        { id: 1, product_id: 101, customer_id: 1, quantity: 2, price: 29.99, total: 59.98, sale_date: '2024-01-15', status: 'Completed' },
        { id: 2, product_id: 102, customer_id: 2, quantity: 1, price: 149.99, total: 149.99, sale_date: '2024-01-16', status: 'Completed' },
        { id: 3, product_id: 103, customer_id: 3, quantity: 5, price: 9.99, total: 49.95, sale_date: '2024-01-17', status: 'Pending' },
        { id: 4, product_id: 101, customer_id: 4, quantity: 3, price: 29.99, total: 89.97, sale_date: '2024-01-18', status: 'Completed' },
        { id: 5, product_id: 104, customer_id: 5, quantity: 1, price: 499.99, total: 499.99, sale_date: '2024-01-19', status: 'Cancelled' }
      ]
    },
    'customers': {
      columns: [
        { name: 'id', type: 'integer' },
        { name: 'name', type: 'varchar' },
        { name: 'email', type: 'varchar' },
        { name: 'phone', type: 'varchar' },
        { name: 'city', type: 'varchar' },
        { name: 'country', type: 'varchar' },
        { name: 'joined_date', type: 'date' }
      ],
      data: [
        { id: 1, name: 'Acme Corp', email: 'contact@acme.com', phone: '555-1000', city: 'New York', country: 'USA', joined_date: '2023-01-10' },
        { id: 2, name: 'TechStart Inc', email: 'info@techstart.com', phone: '555-2000', city: 'San Francisco', country: 'USA', joined_date: '2023-02-15' },
        { id: 3, name: 'Global Solutions', email: 'hello@global.com', phone: '555-3000', city: 'London', country: 'UK', joined_date: '2023-03-20' },
        { id: 4, name: 'Innovate Co', email: 'support@innovate.com', phone: '555-4000', city: 'Austin', country: 'USA', joined_date: '2023-04-25' },
        { id: 5, name: 'Digital Dynamics', email: 'sales@digital.com', phone: '555-5000', city: 'Toronto', country: 'Canada', joined_date: '2023-05-30' }
      ]
    },
    'products': {
      columns: [
        { name: 'id', type: 'integer' },
        { name: 'name', type: 'varchar' },
        { name: 'category', type: 'varchar' },
        { name: 'price', type: 'decimal' },
        { name: 'stock', type: 'integer' },
        { name: 'in_stock', type: 'boolean' }
      ],
      data: [
        { id: 101, name: 'Wireless Mouse', category: 'Electronics', price: 29.99, stock: 150, in_stock: true },
        { id: 102, name: 'Mechanical Keyboard', category: 'Electronics', price: 149.99, stock: 75, in_stock: true },
        { id: 103, name: 'USB Cable', category: 'Accessories', price: 9.99, stock: 500, in_stock: true },
        { id: 104, name: '27" Monitor', category: 'Electronics', price: 499.99, stock: 0, in_stock: false },
        { id: 105, name: 'Laptop Stand', category: 'Accessories', price: 39.99, stock: 200, in_stock: true }
      ]
    }
  };

  ngOnInit(): void {
    // Auto-select first table
    if (this.tables.length > 0) {
      this.selectedTable = this.tables[0];
      this.generateSelectAll();
    }
  }

  /**
   * Get filtered tables based on search
   */
  getFilteredTables(): string[] {
    if (!this.tableSearch.trim()) {
      return this.tables;
    }
    return this.tables.filter(table => 
      table.toLowerCase().includes(this.tableSearch.toLowerCase())
    );
  }

  /**
   * Select a table
   */
  selectTable(table: string): void {
    this.selectedTable = table;
    this.generateSelectAll();
  }

  /**
   * Generate SELECT * query for selected table
   */
  generateSelectAll(): void {
    if (this.selectedTable) {
      this.query = `SELECT * FROM ${this.selectedTable};`;
    }
  }

  /**
   * Clear query
   */
  clearQuery(): void {
    this.query = '';
  }

  /**
   * Format SQL query (basic)
   */
  formatQuery(): void {
    if (!this.query.trim()) return;
    
    // Basic SQL formatting
    let formatted = this.query
      .replace(/\s+/g, ' ')
      .replace(/\s*,\s*/g, ', ')
      .replace(/\bSELECT\b/gi, 'SELECT\n  ')
      .replace(/\bFROM\b/gi, '\nFROM\n  ')
      .replace(/\bWHERE\b/gi, '\nWHERE\n  ')
      .replace(/\bAND\b/gi, '\n  AND ')
      .replace(/\bOR\b/gi, '\n  OR ')
      .replace(/\bORDER BY\b/gi, '\nORDER BY\n  ')
      .replace(/\bGROUP BY\b/gi, '\nGROUP BY\n  ');
    
    this.query = formatted.trim();
  }

  /**
   * Copy SQL to clipboard
   */
  copySql(): void {
    if (!this.query.trim()) return;
    
    navigator.clipboard.writeText(this.query).then(() => {
      alert('Query copied to clipboard!');
    });
  }

  /**
   * Execute query
   */
  executeQuery(): void {
    if (!this.query.trim()) {
      alert('Please enter a query');
      return;
    }

    this.isExecuting = true;
    const startTime = performance.now();

    // Simulate API call
    setTimeout(() => {
      // Get data for selected table
      const tableData = this.sampleData[this.selectedTable];
      
      if (tableData) {
        this.queryResults = tableData.data;
        this.columnMetadata = tableData.columns;
        this.displayedColumns = tableData.columns.map((col: ColumnMetadata) => col.name);
        this.filteredResults = [...this.queryResults];
      } else {
        this.queryResults = [];
        this.filteredResults = [];
        this.displayedColumns = [];
      }

      this.executionTime = Math.round(performance.now() - startTime);
      this.isExecuting = false;
      this.columnFilters = {};

      console.log('Query executed:', this.query);
      console.log('Results:', this.queryResults);

      // In real app: this.queryService.executeQuery(this.query).subscribe(...)
    }, 800);
  }

  /**
   * Apply column filters
   */
  applyFilters(): void {
    this.filteredResults = this.queryResults.filter(row => {
      for (const col in this.columnFilters) {
        const filterValue = this.columnFilters[col];
        if (filterValue && filterValue.trim()) {
          const cellValue = row[col]?.toString().toLowerCase() || '';
          if (!cellValue.includes(filterValue.toLowerCase())) {
            return false;
          }
        }
      }
      return true;
    });
  }

  /**
   * Clear all filters
   */
  clearFilters(): void {
    this.columnFilters = {};
    this.filteredResults = [...this.queryResults];
  }

  /**
   * Check if any filters are active
   */
  hasActiveFilters(): boolean {
    return Object.values(this.columnFilters).some(filter => filter && filter.trim());
  }

  /**
   * Get column icon based on type
   */
  getColumnIcon(columnName: string): string {
    const column = this.columnMetadata.find(col => col.name === columnName);
    if (!column) return 'view_column';

    const iconMap: { [key: string]: string } = {
      'integer': 'tag',
      'varchar': 'text_fields',
      'text': 'notes',
      'date': 'calendar_today',
      'timestamp': 'schedule',
      'decimal': 'attach_money',
      'boolean': 'check_box'
    };

    return iconMap[column.type] || 'view_column';
  }

  /**
   * Get column type
   */
  getColumnType(columnName: string): string {
    const column = this.columnMetadata.find(col => col.name === columnName);
    return column ? column.type : 'unknown';
  }

  /**
   * Get CSS class for cell
   */
  getCellClass(columnName: string, value: any): string {
    const column = this.columnMetadata.find(col => col.name === columnName);
    if (!column) return 'cell-text';

    if (column.type === 'integer' || column.type === 'decimal') {
      return 'cell-number';
    } else if (column.type === 'date' || column.type === 'timestamp') {
      return 'cell-date';
    } else if (column.type === 'boolean') {
      return `cell-boolean ${value}`;
    }
    return 'cell-text';
  }

  /**
   * Format cell value for display
   */
  formatCellValue(columnName: string, value: any): string {
    if (value === null || value === undefined) {
      return 'NULL';
    }

    const column = this.columnMetadata.find(col => col.name === columnName);
    if (!column) return value.toString();

    if (column.type === 'decimal' && columnName.toLowerCase().includes('price')) {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
      }).format(value);
    } else if (column.type === 'decimal') {
      return new Intl.NumberFormat('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }).format(value);
    } else if (column.type === 'boolean') {
      return value ? 'True' : 'False';
    }

    return value.toString();
  }

  /**
   * Export results
   */
  exportResults(): void {
    console.log('Exporting results:', this.filteredResults);
    alert(`Export functionality would download ${this.filteredResults.length} rows as CSV/Excel`);
    // In real app: implement CSV/Excel export
  }
}