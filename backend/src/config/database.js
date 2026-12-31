const { Sequelize } = require('sequelize');
require('dotenv').config();

let sequelize;

// Railway / production cung cấp DATABASE_URL, dùng nếu có
if (process.env.DATABASE_URL) {
  sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false
      }
    },
    logging: false,
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000
    },
    define: {
      timestamps: true,
      underscored: false,
      freezeTableName: true
    }
  });
} else {
  sequelize = new Sequelize({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME || 'ssblive_db',
    username: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || '',
    dialect: 'postgres',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000
    },
    define: {
      timestamps: true,
      underscored: false,
      freezeTableName: true
    }
  });
}

const testConnection = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connection established successfully');
  } catch (error) {
    console.error('❌ Unable to connect to database:', error.message);
    process.exit(1);
  }
};

const initDatabase = async () => {
  try {
    await testConnection();

    // Load all models để Sequelize biết associations
    require('../models/User');
    require('../models/Post');
    require('../models/Comment');
    require('../models/Like');
    require('../models/Notification');

    // Sync tables — alter:true ở dev, force:false ở production
    const syncOptions = process.env.NODE_ENV === 'production'
      ? { alter: false }
      : { alter: true };

    await sequelize.sync(syncOptions);
    console.log('✅ Database synchronized');
  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    process.exit(1);
  }
};

module.exports = {
  sequelize,
  testConnection,
  initDatabase
};
