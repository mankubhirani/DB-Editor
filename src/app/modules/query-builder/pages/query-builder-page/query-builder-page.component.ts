import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';

interface FilterRow {
  column: string;
  operator: string;
  value: string;
}

interface Column {
  name: string;
  type: string;
  selected: boolean;
}

@Component({
  selector: 'app-query-builder-page',
   standalone: false,
  templateUrl: './query-builder-page.component.html',
  styleUrls: ['./query-builder-page.component.scss']
})
export class QueryBuilderPageComponent implements OnInit {
  // Active database
  activeDatabase: string = 'postgres';

  // Available tables
  tables: string[] = ['employees', 'sales', 'customers', 'products', 'orders'];
  selectedTable: string = '';

  // Available columns for selected table
  availableColumns: Column[] = [];

  // Sample column data for different tables
  private tableColumns: { [key: string]: Column[] } = {
    'employees': [
      { name: 'id', type: 'integer', selected: true },
      { name: 'first_name', type: 'varchar', selected: true },
      { name: 'last_name', type: 'varchar', selected: true },
      { name: 'email', type: 'varchar', selected: true },
      { name: 'phone', type: 'varchar', selected: false },
      { name: 'hire_date', type: 'date', selected: true },
      { name: 'salary', type: 'decimal', selected: true },
      { name: 'department', type: 'varchar', selected: false },
      { name: 'manager_id', type: 'integer', selected: false },
      { name: 'status', type: 'varchar', selected: false }
    ],
    'sales': [
      { name: 'id', type: 'integer', selected: true },
      { name: 'product_id', type: 'integer', selected: true },
      { name: 'customer_id', type: 'integer', selected: true },
      { name: 'quantity', type: 'integer', selected: true },
      { name: 'price', type: 'decimal', selected: true },
      { name: 'total', type: 'decimal', selected: true },
      { name: 'sale_date', type: 'date', selected: true },
      { name: 'payment_method', type: 'varchar', selected: false }
    ],
    'customers': [
      { name: 'id', type: 'integer', selected: true },
      { name: 'name', type: 'varchar', selected: true },
      { name: 'email', type: 'varchar', selected: true },
      { name: 'phone', type: 'varchar', selected: true },
      { name: 'address', type: 'text', selected: false },
      { name: 'city', type: 'varchar', selected: true },
      { name: 'country', type: 'varchar', selected: true },
      { name: 'created_at', type: 'timestamp', selected: false }
    ],
    'products': [
      { name: 'id', type: 'integer', selected: true },
      { name: 'name', type: 'varchar', selected: true },
      { name: 'category', type: 'varchar', selected: true },
      { name: 'price', type: 'decimal', selected: true },
      { name: 'stock', type: 'integer', selected: true },
      { name: 'description', type: 'text', selected: false },
      { name: 'created_at', type: 'timestamp', selected: false }
    ],
    'orders': [
      { name: 'id', type: 'integer', selected: true },
      { name: 'customer_id', type: 'integer', selected: true },
      { name: 'order_date', type: 'date', selected: true },
      { name: 'total_amount', type: 'decimal', selected: true },
      { name: 'status', type: 'varchar', selected: true },
      { name: 'shipping_address', type: 'text', selected: false },
      { name: 'payment_status', type: 'varchar', selected: false }
    ]
  };

  // Filter rows
  rows: FilterRow[] = [];

  // Query results
  queryResults: any[] = [];
  filteredResults: MatTableDataSource<any> = new MatTableDataSource<any>([]);
  columnFilters: { [key: string]: string } = {};

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngOnInit(): void {
    // Initialize with first table if available
    if (this.tables.length > 0) {
      this.selectedTable = this.tables[0];
      this.onTableChange();
    }
  }

  ngAfterViewInit() {
    this.filteredResults.paginator = this.paginator;
  }

  /**
   * Handle table selection change
   */
  onTableChange(): void {
    // Load columns for selected table
    this.availableColumns = this.tableColumns[this.selectedTable] || [];
    
    // Reset filters
    this.rows = [];
    
    // Reset results
    this.queryResults = [];
    this.filteredResults.data = [];
    
    this.updateQuery();
  }

  /**
   * Get icon for column type
   */
  getColumnIcon(type: string): string {
    const iconMap: { [key: string]: string } = {
      'integer': 'tag',
      'varchar': 'text_fields',
      'text': 'notes',
      'date': 'calendar_today',
      'timestamp': 'schedule',
      'decimal': 'attach_money',
      'boolean': 'check_box'
    };
    return iconMap[type] || 'view_column';
  }

  /**
   * Select all columns
   */
  selectAllColumns(): void {
    this.availableColumns.forEach(col => col.selected = true);
    this.updateQuery();
  }

  /**
   * Clear all column selections
   */
  clearAllColumns(): void {
    this.availableColumns.forEach(col => col.selected = false);
    this.updateQuery();
  }

  /**
   * Get selected columns
   */
  getSelectedColumns(): Column[] {
    return this.availableColumns.filter(col => col.selected);
  }

  /**
   * Get selected column names
   */
  getSelectedColumnNames(): string[] {
    return this.getSelectedColumns().map(col => col.name);
  }

  /**
   * Add a new filter row
   */
  addRow(): void {
    this.rows.push({ column: '', operator: '=', value: '' });
  }

  /**
   * Remove a filter row
   */
  removeRow(i: number): void {
    this.rows.splice(i, 1);
    this.updateQuery();
  }

  /**
   * Update query when filters change
   */
  updateQuery(): void {
    // This would trigger SQL preview update
    // In real app, you might debounce this
  }

  /**
   * Generate SQL preview
   */
  sqlPreview(): string {
    const selectedCols = this.getSelectedColumns();
    
    if (selectedCols.length === 0) {
      return `-- Please select at least one column`;
    }

    const columns = selectedCols.map(c => c.name).join(', ');
    
    const where = this.rows
      .filter(r => r.column && (r.operator === 'IS NULL' || r.operator === 'IS NOT NULL' || r.value))
      .map(r => {
        if (r.operator === 'IS NULL' || r.operator === 'IS NOT NULL') {
          return `${r.column} ${r.operator}`;
        }
        return `${r.column} ${r.operator} '${r.value}'`;
      })
      .join(' AND ');

    return `SELECT ${columns}\nFROM ${this.selectedTable}${where ? '\nWHERE ' + where : ''};`;
  }

  /**
   * Copy SQL to clipboard
   */
  copySql(): void {
    const sql = this.sqlPreview();
    navigator.clipboard.writeText(sql).then(() => {
      alert('SQL copied to clipboard!');
    });
  }

  /**
   * Execute the query
   */
  executeQuery(): void {
    if (this.getSelectedColumns().length === 0) {
      alert('Please select at least one column');
      return;
    }

    // Generate sample data based on selected table
    this.queryResults = this.generateSampleData();
    this.filteredResults.data = this.queryResults;
    
    console.log('Executing query:', this.sqlPreview());
    console.log('Results:', this.queryResults);

    // In real app, you would call your API here:
    // this.queryService.executeQuery(this.sqlPreview()).subscribe(...)
  }

  /**
   * Generate sample data for demonstration
   */
  private generateSampleData(): any[] {
    const sampleData: { [key: string]: any[] } = {
      'employees': [
        { id: 1, first_name: 'John', last_name: 'Doe', email: 'john@example.com', phone: '555-0100', hire_date: '2020-01-15', salary: 75000, department: 'IT', manager_id: null, status: 'Active' },
        { id: 2, first_name: 'Jane', last_name: 'Smith', email: 'jane@example.com', phone: '555-0101', hire_date: '2019-03-20', salary: 85000, department: 'HR', manager_id: 1, status: 'Active' },
        { id: 3, first_name: 'Bob', last_name: 'Johnson', email: 'bob@example.com', phone: '555-0102', hire_date: '2021-06-10', salary: 65000, department: 'IT', manager_id: 1, status: 'Active' },
        { id: 4, first_name: 'Alice', last_name: 'Williams', email: 'alice@example.com', phone: '555-0103', hire_date: '2018-11-05', salary: 95000, department: 'Finance', manager_id: null, status: 'Active' },
        { id: 5, first_name: 'Charlie', last_name: 'Brown', email: 'charlie@example.com', phone: '555-0104', hire_date: '2022-02-28', salary: 60000, department: 'Marketing', manager_id: 2, status: 'Active' }
      ],
      'sales': [
        { id: 1, product_id: 101, customer_id: 1, quantity: 2, price: 29.99, total: 59.98, sale_date: '2024-01-15', payment_method: 'Credit Card' },
        { id: 2, product_id: 102, customer_id: 2, quantity: 1, price: 149.99, total: 149.99, sale_date: '2024-01-16', payment_method: 'PayPal' },
        { id: 3, product_id: 103, customer_id: 3, quantity: 5, price: 9.99, total: 49.95, sale_date: '2024-01-17', payment_method: 'Cash' },
        { id: 4, product_id: 101, customer_id: 4, quantity: 3, price: 29.99, total: 89.97, sale_date: '2024-01-18', payment_method: 'Credit Card' },
        { id: 5, product_id: 104, customer_id: 5, quantity: 1, price: 499.99, total: 499.99, sale_date: '2024-01-19', payment_method: 'Credit Card' }
      ],
      'customers': [
        { id: 1, name: 'Acme Corp', email: 'contact@acme.com', phone: '555-1000', address: '123 Main St', city: 'New York', country: 'USA', created_at: '2023-01-10 10:00:00' },
        { id: 2, name: 'TechStart Inc', email: 'info@techstart.com', phone: '555-2000', address: '456 Tech Ave', city: 'San Francisco', country: 'USA', created_at: '2023-02-15 14:30:00' },
        { id: 3, name: 'Global Solutions', email: 'hello@global.com', phone: '555-3000', address: '789 Business Blvd', city: 'London', country: 'UK', created_at: '2023-03-20 09:15:00' },
        { id: 4, name: 'Innovate Co', email: 'support@innovate.com', phone: '555-4000', address: '321 Innovation Dr', city: 'Austin', country: 'USA', created_at: '2023-04-25 16:45:00' },
        { id: 5, name: 'Digital Dynamics', email: 'sales@digital.com', phone: '555-5000', address: '654 Digital Way', city: 'Toronto', country: 'Canada', created_at: '2023-05-30 11:20:00' }
      ],
      'products': [
        { id: 101, name: 'Wireless Mouse', category: 'Electronics', price: 29.99, stock: 150, description: 'Ergonomic wireless mouse', created_at: '2023-01-01 00:00:00' },
        { id: 102, name: 'Mechanical Keyboard', category: 'Electronics', price: 149.99, stock: 75, description: 'RGB mechanical keyboard', created_at: '2023-01-15 00:00:00' },
        { id: 103, name: 'USB Cable', category: 'Accessories', price: 9.99, stock: 500, description: '6ft USB-C cable', created_at: '2023-02-01 00:00:00' },
        { id: 104, name: '27" Monitor', category: 'Electronics', price: 499.99, stock: 30, description: '4K LED monitor', created_at: '2023-02-15 00:00:00' },
        { id: 105, name: 'Laptop Stand', category: 'Accessories', price: 39.99, stock: 200, description: 'Adjustable laptop stand', created_at: '2023-03-01 00:00:00' }
      ],
      'orders': [
        { id: 1001, customer_id: 1, order_date: '2024-01-15', total_amount: 299.99, status: 'Delivered', shipping_address: '123 Main St, New York', payment_status: 'Paid' },
        { id: 1002, customer_id: 2, order_date: '2024-01-16', total_amount: 149.99, status: 'Shipped', shipping_address: '456 Tech Ave, San Francisco', payment_status: 'Paid' },
        { id: 1003, customer_id: 3, order_date: '2024-01-17', total_amount: 549.97, status: 'Processing', shipping_address: '789 Business Blvd, London', payment_status: 'Pending' },
        { id: 1004, customer_id: 4, order_date: '2024-01-18', total_amount: 89.98, status: 'Delivered', shipping_address: '321 Innovation Dr, Austin', payment_status: 'Paid' },
        { id: 1005, customer_id: 5, order_date: '2024-01-19', total_amount: 499.99, status: 'Shipped', shipping_address: '654 Digital Way, Toronto', payment_status: 'Paid' }
      ]
    };

    return sampleData[this.selectedTable] || [];
  }

  /**
   * Apply global filter to results
   */
  applyResultFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.filteredResults.filter = filterValue.trim().toLowerCase();
  }

  /**
   * Filter specific column
   */
  filterColumn(event: Event, columnName: string): void {
    const filterValue = (event.target as HTMLInputElement).value.toLowerCase();
    this.columnFilters[columnName] = filterValue;
    
    // Apply all column filters
    this.filteredResults.filterPredicate = (data: any, filter: string) => {
      for (const col in this.columnFilters) {
        if (this.columnFilters[col]) {
          const value = data[col]?.toString().toLowerCase() || '';
          if (!value.includes(this.columnFilters[col])) {
            return false;
          }
        }
      }
      return true;
    };
    
    // Trigger filter
    this.filteredResults.filter = Date.now().toString();
  }

  /**
   * Get CSS class for cell based on type
   */
  getCellClass(type: string): string {
    if (type === 'integer' || type === 'decimal') {
      return 'number';
    } else if (type === 'date' || type === 'timestamp') {
      return 'date';
    }
    return 'text';
  }

  /**
   * Export results
   */
  exportResults(): void {
    console.log('Exporting results:', this.queryResults);
    alert('Export functionality would download results as CSV/Excel');
    // In real app, implement CSV/Excel export
  }
}