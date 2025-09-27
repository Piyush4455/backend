const moongose = require("mongoose");

const orderSchema = new moongose.Schema({
    date: Date,
    items: Array(any),
    status: Number
})

const Order = moongose.model("orders", orderSchema);
module.exports = Order;