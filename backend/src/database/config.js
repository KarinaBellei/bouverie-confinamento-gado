require("dotenv").config();

module.exports = {
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  schema: "public",
  dialect: "postgres",
  logging: console.log,
  freezeTableName: false,     
  syncOnAssociation: false,
  define: {
    freezeTableName: true,
    timestamps: false
  }
};
