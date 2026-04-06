import { Link } from "react-router-dom";
const ProductCard = ({ product }) => {
  if (!product) return null;
  console.log("product in card ", product);
  const image = product.images?.[0]?.url || "https://via.placeholder.com/300";

  const price =
    product.discountPrice > 0 ? product.discountPrice : product.price;

  const sizes = [...new Set(product.variants?.map((v) => v.size))];

  return (
    <Link
      to={`/product/${product.slug}`} // ✅ navigation
      className="block"
    >
      <div className="border p-4 rounded-lg shadow hover:shadow-md transition cursor-pointer">
        {/* IMAGE */}
        <img
          src={image}
          alt={product.name}
          className="w-full h-[400px] object-contain bg-white"
        />

        {/* NAME */}
        <h2 className="mt-2 font-semibold">{product.name}</h2>

        {/* PRICE */}
        <div className="flex items-center gap-2">
          <p className="text-lg font-bold text-green-600">₹{price}</p>

          {product.discountPrice > 0 && (
            <p className="text-sm line-through text-gray-500">
              ₹{product.price}
            </p>
          )}
        </div>

        {/* SIZE PREVIEW */}
        <p className="text-sm text-gray-600">Sizes: {sizes.join(", ")}</p>

        {/* RATING */}
        <p className="text-sm text-yellow-600">⭐ {product.averageRating}</p>
      </div>
    </Link>
  );
};

export default ProductCard;
