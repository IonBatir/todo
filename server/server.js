const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const helmet = require("helmet");
const { createHandler } = require("graphql-http/lib/use/express");

const app = express();
const url = process.env.MONGODB_URI || "mongodb://localhost:27017/todos";

/** connect to MongoDB datastore */
mongoose
  .connect(url)
  .then(() => {
    console.log("Connection established to", url);
  })
  .catch(error => {
    console.log("Unable to connect to the mongoDB server. Error:", error);
  });

const port = process.env.PORT || 5000;

/** set up middlewares */
app.use(cors());
app.use(express.json());
app.use(helmet());

const todoSchema = require("./graphql/index").todoSchema;
app.all(
  "/graphql",
  cors(),
  createHandler({
    schema: todoSchema
  })
);

/** start server */
app.listen(port, () => {
  console.log(`Server started at port: ${port}`);
});
