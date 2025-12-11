import { Component } from '@angular/core';
import { FormControl } from '@angular/forms';

interface QueryResult {
  id: number;
  name: string;
  email: string;
  status: string;
  department: string;
  salary: number;
}

@Component({
  selector: 'app-query-executor-page',
  standalone: false,
  templateUrl: './query-executor-page.component.html',
  styleUrls: ['./query-executor-page.component.scss']
})
export class QueryExecutorPageComponent {
  query = 'SELECT * FROM employees;';
  
  allColumns = ['id', 'name', 'email', 'status', 'department', 'salary'];
  selectedColumns = new FormControl(this.allColumns);
  displayedColumns: string[] = this.allColumns;
  
  // Search filters for each column
  searchFilters: { [key: string]: string } = {
    id: '',
    name: '',
    email: '',
    status: '',
    department: '',
    salary: ''
  };
  
  results: QueryResult[] = [
    { id: 1, name: 'Alice Johnson', email: 'alice@company.com', status: 'Active', department: 'Engineering', salary: 85000 },
    { id: 2, name: 'Bob Smith', email: 'bob@company.com', status: 'Active', department: 'Marketing', salary: 65000 },
    { id: 3, name: 'Charlie Brown', email: 'charlie@company.com', status: 'Inactive', department: 'Sales', salary: 70000 },
    { id: 4, name: 'Diana Prince', email: 'diana@company.com', status: 'Active', department: 'Engineering', salary: 95000 },
    { id: 5, name: 'Eve Martinez', email: 'eve@company.com', status: 'Active', department: 'HR', salary: 60000 }
  ];
  
  filteredResults: QueryResult[] = [...this.results];
  isExecuting = false;

  execute() {
    this.isExecuting = true;
    console.log('EXECUTE', this.query);
    
    // Simulate API call
    setTimeout(() => {
      this.applyFilters();
      this.isExecuting = false;
    }, 500);
  }

  onColumnSelectionChange() {
    const selected = this.selectedColumns.value || [];
    this.displayedColumns = this.allColumns.filter(col => selected.includes(col));
  }

  applyFilters() {
    this.filteredResults = this.results.filter(row => {
      return this.displayedColumns.every(col => {
        const filterValue = this.searchFilters[col]?.toLowerCase() || '';
        if (!filterValue) return true;
        
        const cellValue = String(row[col as keyof QueryResult]).toLowerCase();
        return cellValue.includes(filterValue);
      });
    });
  }

  onFilterChange() {
    this.applyFilters();
  }

  clearFilters() {
    Object.keys(this.searchFilters).forEach(key => {
      this.searchFilters[key] = '';
    });
    this.applyFilters();
  }

  getColumnLabel(col: string): string {
    return col.charAt(0).toUpperCase() + col.slice(1);
  }
}