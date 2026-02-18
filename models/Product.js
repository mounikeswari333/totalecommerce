const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    costPrice: { type: Number, required: true, default: 0 },
    category: { type: String, required: true },
    image: {
      url: { type: String, required: true },
      publicId: { type: String, required: true },
    },
    stock: { type: Number, required: true, default: 0 },
    rating: { type: Number, required: true, default: 4.2 },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Product", productSchema);
