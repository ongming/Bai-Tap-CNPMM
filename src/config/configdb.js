import { Sequelize } from 'sequelize';
import config from './config.json';

// Use development config from config.json to avoid hard-coded credentials
const developmentConfig = config.development;

const sequelize = new Sequelize(
  developmentConfig.database,
  developmentConfig.username,
  developmentConfig.password,
  {
    host: developmentConfig.host,
    dialect: developmentConfig.dialect,
    logging: developmentConfig.logging
  }
);

let connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('Connection has been established successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
}

module.exports = connectDB;
