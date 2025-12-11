export interface DbConnectionModel {
  name: string;
  type: 'PostgreSQL' | 'MySQL';
  host: string;
  port: number;
  database: string;
  username: string;
  password: string;
  active?: boolean;
}
