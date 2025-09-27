const mongose = require("mongoose");

const brandSchema = new mongose.Schema({
  name: String,
});

const Brand = mongose.model("brands", brandSchema);
module.exports = Brand;
