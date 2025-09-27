const moongose = require("mongoose");

const cartSchema = new moongose.Schema({
    userId: {type: Schema.Types.ObjectID, ref:"users"},
    productId:Array(String),
})

const Cart = moongose.model("carts", cartSchema);
module.exports = Cart;