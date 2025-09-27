const moongose = require("mongoose");

const productSchema = new moongose.Schema({
    name:String,
    shortDescription:String,
    description:String,
    purchasePrice:Number,
    sellingPrice:Number,
    images:Array(String),
    categoryId: {type: Schema.Types.ObjectId, ref: "categories"}
})

const Product = moongose.model("products", productSchema);
module.exports = Product;