const Wishlist = require("../models/Wishlist");

const getWishlist = async (req, res) => {
  const wishlist = await Wishlist.findOne({ user: req.user._id }).populate(
    "products",
  );
  res.json(wishlist || { products: [] });
};

const addToWishlist = async (req, res) => {
  const { productId } = req.body;
  const wishlist =
    (await Wishlist.findOne({ user: req.user._id })) ||
    (await Wishlist.create({ user: req.user._id, products: [] }));

  if (!wishlist.products.some((id) => id.toString() === productId)) {
    wishlist.products.push(productId);
  }

  await wishlist.save();
  const updated = await wishlist.populate("products");
  res.json(updated);
};

const removeFromWishlist = async (req, res) => {
  const { productId } = req.body;
  const wishlist = await Wishlist.findOne({ user: req.user._id });
  if (!wishlist) return res.status(404).json({ message: "Wishlist not found" });

  wishlist.products = wishlist.products.filter(
    (id) => id.toString() !== productId,
  );
  await wishlist.save();
  const updated = await wishlist.populate("products");
  res.json(updated);
};

module.exports = { getWishlist, addToWishlist, removeFromWishlist };
