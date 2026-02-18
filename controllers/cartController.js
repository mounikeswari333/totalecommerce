const Cart = require("../models/Cart");
const Product = require("../models/Product");
const asyncHandler = require("../utils/asyncHandler");

const getCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  const items = cart?.items || [];
  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0,
  );
  res.json({ items, totalPrice });
});

const addToCart = asyncHandler(async (req, res) => {
  const { productId, qty } = req.body;
  if (!productId) {
    const error = new Error("Product is required");
    error.statusCode = 400;
    throw error;
  }
  const product = await Product.findById(productId);
  if (!product) {
    const error = new Error("Product not found");
    error.statusCode = 404;
    throw error;
  }

  const cart =
    (await Cart.findOne({ user: req.user._id })) ||
    (await Cart.create({ user: req.user._id, items: [] }));

  const existingItem = cart.items.find(
    (item) => item.product.toString() === productId,
  );
  const nextQty = Number(qty || 1);
  if (existingItem) {
    if (existingItem.qty + nextQty > product.stock) {
      const error = new Error("Not enough stock");
      error.statusCode = 400;
      throw error;
    }
    existingItem.qty += nextQty;
  } else {
    if (nextQty > product.stock) {
      const error = new Error("Not enough stock");
      error.statusCode = 400;
      throw error;
    }
    cart.items.push({
      product: product._id,
      name: product.name,
      image: product.image.url,
      price: product.price,
      qty: nextQty,
    });
  }

  await cart.save();
  const totalPrice = cart.items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0,
  );
  res.json({ items: cart.items, totalPrice });
});

const updateCartItem = asyncHandler(async (req, res) => {
  const { productId, qty } = req.body;
  if (!productId || !qty) {
    const error = new Error("Product and qty required");
    error.statusCode = 400;
    throw error;
  }
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    const error = new Error("Cart not found");
    error.statusCode = 404;
    throw error;
  }

  const item = cart.items.find((i) => i.product.toString() === productId);
  if (!item) {
    const error = new Error("Item not found");
    error.statusCode = 404;
    throw error;
  }

  const product = await Product.findById(productId);
  if (!product) {
    const error = new Error("Product not found");
    error.statusCode = 404;
    throw error;
  }
  if (Number(qty) > product.stock) {
    const error = new Error("Not enough stock");
    error.statusCode = 400;
    throw error;
  }

  item.qty = Number(qty);
  await cart.save();
  const totalPrice = cart.items.reduce(
    (sum, entry) => sum + entry.price * entry.qty,
    0,
  );
  res.json({ items: cart.items, totalPrice });
});

const removeCartItem = asyncHandler(async (req, res) => {
  const { productId } = req.body;
  if (!productId) {
    const error = new Error("Product is required");
    error.statusCode = 400;
    throw error;
  }
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    const error = new Error("Cart not found");
    error.statusCode = 404;
    throw error;
  }

  cart.items = cart.items.filter((i) => i.product.toString() !== productId);
  await cart.save();
  const totalPrice = cart.items.reduce(
    (sum, entry) => sum + entry.price * entry.qty,
    0,
  );
  res.json({ items: cart.items, totalPrice });
});

module.exports = { getCart, addToCart, updateCartItem, removeCartItem };
