import pg from 'pg';

const dbConfig = {
  user: 'admin',
  host: 'localhost',
  database: 'customer_360_db',
  password: 'password',
  port: 5432,
};

export const pool = new pg.Pool(dbConfig);

pool.on('connect', () => {
  console.log('🔗 [customer-profile] Connected to PostgreSQL!');
});