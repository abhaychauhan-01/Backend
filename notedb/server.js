const http = require("http");
const app = require("./app");
const server = http.createServer(app);
const mongoose = require("mongoose");
require("dotenv").config(); // to read var from .env
const port = 4000;
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI); // connects with mongodb using mongoose
    console.log("DB CONNECTED");
    server.listen(port, () => {
      console.log(`on port http://localhost:${port}/`);
    });
  } catch (err) {
    console.log(err);
    console.log("NOT CONNECTED");
  }
}

connectDB();
