let mongoose = require("mongoose");
let dotenv = require("dotenv");
let path = require("path");

dotenv.config({ path: path.resolve(__dirname, "../Controller/.env") });

let mongo_db_Url = process.env.mongo_db_url

mongoose
  .connect(mongo_db_Url)
  .then(() => {
    console.log("Database connected successfully");
  })
  .catch((err) => {
    console.log("Database not connected");
    console.log(err.message);
  });

module.exports = mongoose;