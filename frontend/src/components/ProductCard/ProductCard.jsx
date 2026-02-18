import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useState } from "react";
import RatingStars from "../RatingStars/RatingStars";
import formatPrice from "../../utils/formatPrice";
import "./ProductCard.css";

const ProductCard = ({
  product,
  onAddToCart,
  onWishlistToggle,
  isWishlisted,
  showDelete = false,
  onDelete,
  showSave = true,
  size = "default",
}) => {
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);
  const [imageSrc, setImageSrc] = useState(product.image.url);

  const handleImageLoad = () => {
    setImageLoading(false);
  };

  const handleImageError = () => {
    setImageLoading(false);
    // Try CORS proxy fallback if direct URL fails
    if (!imageSrc.includes("cors-anywhere")) {
      const corsProxyUrl = `https://cors-anywhere.herokuapp.com/${product.image.url}`;
      setImageSrc(corsProxyUrl);
    } else {
      setImageError(true);
    }
  };
  return (
    <motion.div
      className={`product-card ${size === "compact" ? "compact" : ""}`}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 200 }}
    >
      <Link to={`/products/${product._id}`} className="product-card-image">
        {imageLoading && !imageError && (
          <div className="product-image-placeholder">Loading...</div>
        )}
        {imageError && (
          <div className="product-image-placeholder">
            <span>Image not available</span>
          </div>
        )}
        <img
          src={imageSrc}
          alt={product.name}
          onLoad={handleImageLoad}
          onError={handleImageError}
          crossOrigin="anonymous"
          style={{ display: imageError ? "none" : "block" }}
        />
      </Link>
      <div className="product-card-body">
        <h3>{product.name}</h3>
        <p className="product-card-category">{product.category}</p>
        <RatingStars rating={product.rating} />
        <div className="product-card-bottom">
          <span className="product-card-price">
            {formatPrice(product.price)}
          </span>
          <div className="product-card-actions">
            {showDelete && onDelete ? (
              <button
                type="button"
                className="product-card-delete"
                onClick={() => onDelete(product)}
              >
                Delete
              </button>
            ) : null}
            {showSave ? (
              <button type="button" onClick={() => onWishlistToggle(product)}>
                {isWishlisted ? "Saved" : "Save"}
              </button>
            ) : null}
            <button type="button" onClick={() => onAddToCart(product)}>
              Add
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
