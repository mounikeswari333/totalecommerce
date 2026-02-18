const User = require("../models/User");
const Order = require("../models/Order");
const Product = require("../models/Product");
const asyncHandler = require("../utils/asyncHandler");

const getStats = asyncHandler(async (req, res) => {
  const totalUsers = await User.countDocuments();
  const totalProducts = await Product.countDocuments();
  const totalOrders = await Order.countDocuments();
  const revenueAgg = await Order.aggregate([
    {
      $group: {
        _id: null,
        totalRevenue: { $sum: "$totalPrice" },
        totalCost: { $sum: "$totalCost" },
      },
    },
  ]);
  const totalRevenue = revenueAgg[0]?.totalRevenue || 0;
  const totalCost = revenueAgg[0]?.totalCost || 0;
  const totalProfit = totalRevenue - totalCost;

  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);
  const todayAgg = await Order.aggregate([
    { $match: { createdAt: { $gte: startOfDay } } },
    {
      $group: {
        _id: null,
        todayRevenue: { $sum: "$totalPrice" },
        todayCost: { $sum: "$totalCost" },
      },
    },
  ]);
  const todayRevenue = todayAgg[0]?.todayRevenue || 0;
  const todayCost = todayAgg[0]?.todayCost || 0;
  const todayProfit = todayRevenue - todayCost;

  res.json({
    totalUsers,
    totalProducts,
    totalOrders,
    totalRevenue,
    totalCost,
    totalProfit,
    todayRevenue,
    todayProfit,
  });
});

const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select("-password").sort({ createdAt: -1 });
  res.json(users);
});

module.exports = { getStats, getUsers };
