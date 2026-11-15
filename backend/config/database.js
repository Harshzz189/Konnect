const Mongoose = require("mongoose");
function connectDb() {
  Mongoose.connect(process.env.MONGO_URI)
    .then(() => {
      console.log("server Connected");
    })
    .catch((err) => {
      console.log(err.message);
    });
}

module.exports = { connectDb };
