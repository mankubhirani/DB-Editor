import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-databases-page',
  standalone: false,
  templateUrl: './databases-page.component.html',
  styleUrls: ['./databases-page.component.scss']
})
export class DatabasesPageComponent implements OnInit {
  databases = ['postgres', 'employees', 'sales'];
  selected: string | null = null;
  tables: string[] | null = null;
  expandedTable: string | null = null;

  constructor() {}

  ngOnInit(): void {}

  select(db: string) {
    this.selected = db;
    // sample tables for demo purposes
    if (db === 'postgres') {
      this.tables = ['users', 'orders', 'products'];
    } else if (db === 'employees') {
      this.tables = ['employees', 'salaries', 'departments'];
    } else if (db === 'sales') {
      this.tables = ['transactions', 'customers', 'items'];
    } else {
      this.tables = [];
    }
    this.expandedTable = null;
  }

  toggleTableDetails(table: string) {
    this.expandedTable = this.expandedTable === table ? null : table;
  }
}
