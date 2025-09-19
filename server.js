var express = require("express");
var app = express();
const port = process.env.POT || 3000

app.use("/", require("./routes"));

app.listen(3000, () => {
  console.log("Server is runing on port ${port}");
});
