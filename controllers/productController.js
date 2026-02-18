const Product = require("../models/Product");
const cloudinary = require("../config/cloudinary");
const asyncHandler = require("../utils/asyncHandler");

const uploadToCloudinary = (buffer, folder) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      },
    );
    stream.end(buffer);
  });
};

const getProducts = asyncHandler(async (req, res) => {
  const {
    search,
    category,
    minPrice,
    maxPrice,
    minRating,
    page = 1,
    pageSize = 8,
  } = req.query;
  const limit = Number(pageSize) || 8;
  const query = {};

  if (search) query.name = { $regex: search, $options: "i" };
  if (category && category !== "all") query.category = category;
  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = Number(minPrice);
    if (maxPrice) query.price.$lte = Number(maxPrice);
  }
  if (minRating) {
    query.rating = { $gte: Number(minRating) };
  }

  const total = await Product.countDocuments(query);
  const products = await Product.find(query)
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);

  res.json({
    products,
    total,
    page: Number(page),
    pages: Math.ceil(total / limit),
  });
});

const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    const error = new Error("Product not found");
    error.statusCode = 404;
    throw error;
  }
  res.json(product);
});

const createProduct = asyncHandler(async (req, res) => {
  const { name, description, price, costPrice, category, stock, rating } =
    req.body;
  if (!name || !description || !price || !category) {
    const error = new Error("Missing required fields");
    error.statusCode = 400;
    throw error;
  }
  let imageData = null;
  if (req.file) {
    const uploadResult = await uploadToCloudinary(req.file.buffer, "products");
    imageData = {
      url: uploadResult.secure_url,
      publicId: uploadResult.public_id,
    };
  } else if (req.body.imageUrl) {
    imageData = { url: req.body.imageUrl, publicId: "external" };
  } else {
    const error = new Error("Image required");
    error.statusCode = 400;
    throw error;
  }

  const product = await Product.create({
    name,
    description,
    price,
    costPrice: costPrice || 0,
    category,
    stock,
    rating: rating || 4.2,
    image: imageData,
  });

  res.status(201).json(product);
});

const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    const error = new Error("Product not found");
    error.statusCode = 404;
    throw error;
  }

  const updates = req.body;
  if (req.file) {
    if (product.image && product.image.publicId) {
      await cloudinary.uploader.destroy(product.image.publicId);
    }
    const uploadResult = await uploadToCloudinary(req.file.buffer, "products");
    updates.image = {
      url: uploadResult.secure_url,
      publicId: uploadResult.public_id,
    };
  }

  const updated = await Product.findByIdAndUpdate(req.params.id, updates, {
    new: true,
  });

  res.json(updated);
});

const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    const error = new Error("Product not found");
    error.statusCode = 404;
    throw error;
  }

  if (product.image && product.image.publicId) {
    await cloudinary.uploader.destroy(product.image.publicId);
  }

  await product.deleteOne();
  res.json({ message: "Product deleted" });
});

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
