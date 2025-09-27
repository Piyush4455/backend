const moongose = require("mongoose");

const wishListSchema = new moongose.Schema({
    userId: {type: Schema.Types.ObjectID, ref:"users"},
    productId:Array(String),
})

const Wishlist = moongose.model("wishlists", wishListSchema);
module.exports = Wishlist;