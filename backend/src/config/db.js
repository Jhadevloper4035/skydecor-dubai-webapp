
const { Sequelize } = require('sequelize');
const { db } = require("./index.js")

// Key rule: If your Node app runs outside Docker → use localhost. If it runs inside Docker Compose → use the service name (e.g. postgres).

const sequelize = new Sequelize(
    db.database,
    db.user,
    db.password,
    {
        host: db.host,   // 'postgres' (docker service name) or 'localhost'
        port: db.port || 5432,
        dialect: 'postgres',
        logging: false,              // set to console.log to debug queries
        pool: {
            max: 5,
            min: 0,
            acquire: 30000,
            idle: 10000
        }
    }
);


 sequelize.authenticate()
    .then(() => console.log('✅ PostgreSQL connected via Sequelize'))
    .catch(err => console.error('❌ Connection failed:', err));


module.exports = sequelize;