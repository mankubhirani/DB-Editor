import { Injectable } from '@angular/core';
import { DbConnectionModel } from '../models/db-connection.model';

@Injectable({ providedIn: 'root' })
export class DbConnectionService {
  private connections: DbConnectionModel[] = [];

  testConnection(c: DbConnectionModel) {
    // placeholder: real implementation will attempt to connect
    console.log('TEST (service)', c);
    return Promise.resolve(true);
  }

  saveConnection(c: DbConnectionModel) {
    // placeholder save
    this.connections.push(c);
    console.log('SAVE (service)', c);
    return Promise.resolve(c);
  }

  list() {
    return this.connections;
  }
}
