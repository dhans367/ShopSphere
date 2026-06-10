const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
{
  userId: {
    type: String,
    required: true
  },

  products: [
    {
      productId: String,
      quantity: Number
    }
  ],

  totalAmount: {
    type: Number,
    required: true
  },

  status: {
    type: String,
    default: "Pending"
  }
},
{
  timestamps: true
}
);

module.exports = mongoose.model("Order", orderSchema);