const dotenv = require("dotenv");
const path = require("path");


const env = process.env.NODE_ENV || "development";
const envFilePath = path.resolve(process.cwd(), `../.env.${env}`);

dotenv.config({ path: envFilePath  , quiet: true});

const baseConfig = {
    port: process.env.BACKEND_PORT,

}; 


const config = {
    development: {
        ...baseConfig,
        env: process.env.NODE_ENV
    },
    production: {
        ...baseConfig,
        env: process.env.NODE_ENV
    },
    test: {
        ...baseConfig,
    },
};

console.log(config)

module.exports = config[env] || config.development;
