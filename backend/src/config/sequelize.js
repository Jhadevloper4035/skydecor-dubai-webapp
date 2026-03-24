
const { db } = require("./index.js")


module.exports = {
    development: {
        username: db.user,
        password: db.password,
        database: db.database,
        host: db.host,
        port: db.port || 5432,
        dialect: 'postgres'
    },
    production: {
        username: db.user,
        password: db.password,
        database: db.database,
        host: db.host,
        port: db.port || 5432,
        dialect: 'postgres'
    }
};