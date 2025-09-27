const mongose = require("mongoose");

const categorySchema = new mongose.Schema({
  name: String,
});

const Category = mongose.model("categories", categorySchema);
module.exports = Category;
