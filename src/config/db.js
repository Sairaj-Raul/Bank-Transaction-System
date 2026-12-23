const mongoose = require("mongoose");

async function connectToDB() {
  // mongoose
  //   .connect(process.env.MONGO_URL)
  //   .then(() => {
  //     console.log("Sever is connected to the MongoDB");
  //   })
  //   .catch((err) => {
  //     console.log(`Gettinng error while connecting to the MongoDB:${err}`);
  //     process.exit(1);
  //   });

  try {
    const connection = await mongoose.connect(process.env.MONGO_URL);
    if (connection) {
      console.log("Server is connecting to the MongoDB");
    } else {
      throw new Error(error);
    }
  } catch (error) {
    console.log(`Getting error while connecting to the MongoDB: ${error}`);
    process.exit(1);
  }
}

module.exports = connectToDB;
