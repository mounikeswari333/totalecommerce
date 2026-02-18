const Order = require("../models/Order");
const Cart = require("../models/Cart");
const asyncHandler = require("../utils/asyncHandler");

const createOrder = asyncHandler(async (req, res) => {
  const {
    customerName,
    phone,
    address,
    city,
    pincode,
    paymentMethod,
    items,
    paymentStatus,
    orderStatus,
  } = req.body;

  console.log("[orders] createOrder received", {
    customerName,
    phone,
    itemCount: items?.length || 0,
  });

  if (
    !customerName ||
    !phone ||
    !address ||
    !city ||
    !pincode ||
    !paymentMethod
  ) {
    const error = new Error("Missing required fields");
    error.statusCode = 400;
    throw error;
  }
  if (!items || items.length === 0) {
    const error = new Error("No order items");
    error.statusCode = 400;
    throw error;
  }

  const orderItems = items.map((item) => ({
    productId: item.productId || item.product,
    productName: item.productName || item.name,
    price: Number(item.price || 0),
    quantity: Number(item.quantity || item.qty || 0),
  }));

  for (const item of orderItems) {
    if (!item.productId || !item.productName || !item.price || !item.quantity) {
      const error = new Error("Invalid order item");
      error.statusCode = 400;
      throw error;
    }
  }

  const totalAmount = orderItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const order = await Order.create({
    user: req.user?._id,
    customerName,
    phone,
    address,
    city,
    pincode,
    paymentMethod,
    items: orderItems,
    totalAmount,
    paymentStatus: paymentStatus || "Success",
    orderStatus: orderStatus || "Placed",
  });

  console.log("[orders] createOrder saved", order._id.toString());

  if (req.user?._id) {
    await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] });
  }

  res.status(201).json({ success: true, order });
});

const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({
    createdAt: -1,
  });
  res.json(orders);
});

const getAllOrders = asyncHandler(async (req, res) => {
  console.log("[orders] getAllOrders");
  const orders = await Order.find().sort({ createdAt: -1 });
  res.json(orders);
});

const getOrderById = asyncHandler(async (req, res) => {
  console.log("[orders] getOrderById", req.params.id);
  const order = await Order.findById(req.params.id);
  if (!order) {
    const error = new Error("Order not found");
    error.statusCode = 404;
    throw error;
  }

  if (order.user) {
    const isOwner = order.user.toString() === req.user._id.toString();
    const isAdmin = req.user?.role === "admin";
    if (!isOwner && !isAdmin) {
      const error = new Error("Not authorized");
      error.statusCode = 403;
      throw error;
    }
  }

  res.json(order);
});

const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  if (!status) {
    const error = new Error("Status is required");
    error.statusCode = 400;
    throw error;
  }

  const order = await Order.findById(req.params.id);
  if (!order) {
    const error = new Error("Order not found");
    error.statusCode = 404;
    throw error;
  }

  order.orderStatus = status;
  await order.save();
  res.json(order);
});

const getOrderStats = asyncHandler(async (req, res) => {
  const totalOrders = await Order.countDocuments();
  const revenueAgg = await Order.aggregate([
    { $group: { _id: null, totalRevenue: { $sum: "$totalAmount" } } },
  ]);
  const totalRevenue = revenueAgg[0]?.totalRevenue || 0;

  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);
  const todayAgg = await Order.aggregate([
    { $match: { createdAt: { $gte: startOfDay } } },
    { $group: { _id: null, todayRevenue: { $sum: "$totalAmount" } } },
  ]);
  const todayRevenue = todayAgg[0]?.todayRevenue || 0;

  res.json({ totalOrders, totalRevenue, todayRevenue });
});

const deleteOrder = asyncHandler(async (req, res) => {
  console.log("[orders] deleteOrder", req.params.id);
  const order = await Order.findById(req.params.id);
  if (!order) {
    const error = new Error("Order not found");
    error.statusCode = 404;
    throw error;
  }

  if (order.user) {
    const isOwner = order.user.toString() === req.user._id.toString();
    const isAdmin = req.user?.role === "admin";
    if (!isOwner && !isAdmin) {
      const error = new Error("Not authorized");
      error.statusCode = 403;
      throw error;
    }
  }

  await order.deleteOne();
  console.log("[orders] deleteOrder completed", req.params.id);
  res.json({ message: "Order deleted successfully" });
});

module.exports = {
  createOrder,
  getMyOrders,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  getOrderStats,
  deleteOrder,
};
