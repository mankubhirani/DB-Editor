import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DbConnectionService } from '../../services/db-connection.service';
import { DbConnectionModel } from '../../models/db-connection.model';

@Component({
  selector: 'app-db-connection-page',
  standalone: false,
  templateUrl: './db-connection-page.html',
  styleUrls: ['./db-connection-page.scss']
})
export class DbConnectionPageComponent implements OnInit {
  form!: FormGroup;
  dbTypes = ['PostgreSQL', 'MySQL'];

  constructor(private fb: FormBuilder, private dbService: DbConnectionService) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      connectionName: ['', Validators.required],
      dbType: ['PostgreSQL', Validators.required],
      host: ['', Validators.required],
      port: [5432, Validators.required],
      databaseName: ['', Validators.required],
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  testConnection() {
    console.log('TEST', this.form.value);
    const payload: DbConnectionModel = {
      name: this.form.value.connectionName,
      type: this.form.value.dbType,
      host: this.form.value.host,
      port: this.form.value.port,
      database: this.form.value.databaseName,
      username: this.form.value.username,
      password: this.form.value.password
    };
    this.dbService.testConnection(payload).then(res => console.log('TEST RESULT', res));
  }

  saveAndSetActive() {
    const payload: DbConnectionModel = {
      name: this.form.value.connectionName,
      type: this.form.value.dbType,
      host: this.form.value.host,
      port: this.form.value.port,
      database: this.form.value.databaseName,
      username: this.form.value.username,
      password: this.form.value.password,
      active: true
    };
    this.dbService.saveConnection(payload).then(saved => console.log('SAVE', saved));
  }
}
