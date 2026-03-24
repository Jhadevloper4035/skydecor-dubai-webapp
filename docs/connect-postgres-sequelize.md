
1. Install Sequelize CLI

npm install --save-dev sequelize-cli


2. Create .sequelizerc (tells CLI where your files live)

```

const path = require('path');

module.exports = {
  'config': path.resolve('src/config', 'sequelize.js'),
  'models-path': path.resolve('src', 'models'),
  'seeders-path': path.resolve('src', 'seeders'),
  'migrations-path': path.resolve('src', 'migrations')
};


```

3. Create Sequelize config file

```


// src/config/sequelize.js
require('dotenv').config();

module.exports = {
  development: {
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 5432,
    dialect: 'postgres'
  },
  production: {
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 5432,
    dialect: 'postgres'
  }
};


```

4. Initialize folders

```

npx sequelize-cli init

```
This creates models/, migrations/, seeders/ folders.


5.  Create a migration

```
npx sequelize-cli migration:generate --name create-users


```


6. Run migrations

```

# run all pending migrations
npx sequelize-cli db:migrate

# rollback last migration
npx sequelize-cli db:migrate:undo

# rollback all
npx sequelize-cli db:migrate:undo:all


```


7. Remove sync() from your code

```

// ❌ remove this
sequelize.sync({ alter: true })
```

Migrations handle the schema now — you don't need `sync()` anymore.

---

## How it works internally
```
npx sequelize-cli db:migrate
        │
        ▼
Checks SequelizeMeta table in DB
(tracks which migrations already ran)
        │
        ▼
Runs only NEW pending migrations
        │
        ▼
Updates SequelizeMeta table
```

Sequelize auto-creates a `SequelizeMeta` table in your DB to track which migrations have already been applied — so it never runs the same migration twice.

---

**Workflow going forward:**
```
Need a new table?     → generate migration → write up/down → db:migrate
Need to add a column? → generate migration → ALTER TABLE   → db:migrate
Made a mistake?       → db:migrate:undo → fix → db:migrate


```


# How to add new model empty model 

```

This command generates a Sequelize model file and its corresponding migration file, which is used to define and create the database table.

->  npx sequelize-cli model:generate --name QRCode --attributes data:text

this above command create empty model and and empty 

after completing model manuanlly run this command 

-> npx sequelize-cli db:migrate


```



# Most commonly used in real projects:

DataTypes.UUID          // primary keys
DataTypes.STRING        // names, emails, codes
DataTypes.TEXT          // descriptions, long content
DataTypes.INTEGER       // counts, quantities
DataTypes.BOOLEAN       // flags, status
DataTypes.DATE          // timestamps
DataTypes.JSONB         // metadata (postgres)
DataTypes.ENUM          // fixed status values
DataTypes.DECIMAL(10,2) // prices, amounts