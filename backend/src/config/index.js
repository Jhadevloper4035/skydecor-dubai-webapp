const dotenv = require("dotenv");
const path = require("path");

const env = process.env.NODE_ENV || "development";
const envFilePath = path.resolve(process.cwd(), `../.env.${env}`);

dotenv.config({ path: envFilePath, quiet: true });

const baseConfig = {
  env,
  port: process.env.BACKEND_PORT ,
  db: {
    host: process.env.DB_HOST ,
    port: Number(process.env.DB_PORT) ,
    user: process.env.DB_USER ,
    password: process.env.DB_PASSWORD ,
    database: process.env.DB_NAME ,
  },
};

const config = {
  development: {
    ...baseConfig,
  },
  production: {
    ...baseConfig,
  },
  test: {
    ...baseConfig,
  },
};

module.exports = config[env] || config.development;
