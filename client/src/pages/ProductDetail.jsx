// import React, { useState, useEffect } from "react";
// import { useParams } from "react-router-dom";
// import API from "../services/api";
// import { useCartStore } from "../store/useCartStore";

// const ProductDetail = () => {
//   const { slug } = useParams();
//   const { addToCart } = useCartStore();

//   const [product, setProduct] = useState(null);
//   const [selectedImage, setSelectedImage] = useState("");
//   const [selectedSize, setSelectedSize] = useState("");
//   const [selectedColor, setSelectedColor] = useState("");

//   useEffect(() => {
//     if (!slug) return;

//     const fetchProduct = async () => {
//       try {
//         const res = await API.get(`/products/${slug}`);
//         const data = res.data.product || res.data;

//         setProduct(data);
//         setSelectedImage(data.images?.[0]?.url);

//         // ✅ default selections
//         setSelectedSize(data.variants?.[0]?.size || "");
//         setSelectedColor(data.variants?.[0]?.color || "");
//       } catch (error) {
//         console.error(error);
//       }
//     };

//     fetchProduct();
//   }, [slug]);

//   // ✅ FIXED ADD TO CART
//   const addItemToCart = async () => {
//     try {
//       await addToCart({
//         productId: product._id,
//         quantity: 1,
//         size: selectedSize,
//         color: selectedColor,
//       });

//       console.log("✅ Added to cart");
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   if (!product) {
//     return <div className="p-10 text-center">Loading...</div>;
//   }

//   const price =
//     product.discountPrice > 0 ? product.discountPrice : product.price;

//   const sizes = [...new Set(product.variants?.map((v) => v.size))];
//   const colors = [...new Set(product.variants?.map((v) => v.color))];

//   return (
//     <div className="max-w-6xl mx-auto p-6 grid md:grid-cols-2 gap-10">
//       {/* IMAGE */}
//       <div>
//         <img
//           src={selectedImage}
//           alt={product.name}
//           className="w-full h-[400px] object-contain"
//         />

//         <div className="flex gap-3 mt-4">
//           {product.images?.map((img, i) => (
//             <img
//               key={i}
//               src={img.url}
//               onClick={() => setSelectedImage(img.url)}
//               className="w-20 h-20 cursor-pointer border"
//             />
//           ))}
//         </div>
//       </div>

//       {/* DETAILS */}
//       <div>
//         <h1 className="text-3xl font-bold">{product.name}</h1>

//         <p className="mt-2 text-yellow-600">⭐ {product.averageRating}</p>

//         <p className="text-2xl text-green-600 mt-2">₹{price}</p>

//         {/* SIZE */}
//         <div className="mt-4">
//           <h3>Select Size</h3>
//           <div className="flex gap-2 mt-2">
//             {sizes.map((size) => (
//               <button
//                 key={size}
//                 onClick={() => setSelectedSize(size)}
//                 className={`border px-3 py-1 ${
//                   selectedSize === size ? "bg-black text-white" : ""
//                 }`}
//               >
//                 {size}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* COLOR (NEW 🔥) */}
//         <div className="mt-4">
//           <h3>Select Color</h3>
//           <div className="flex gap-2 mt-2">
//             {colors.map((color) => (
//               <button
//                 key={color}
//                 onClick={() => setSelectedColor(color)}
//                 className={`border px-3 py-1 ${
//                   selectedColor === color ? "bg-black text-white" : ""
//                 }`}
//               >
//                 {color}
//               </button>
//             ))}
//           </div>
//         </div>

//         <button
//           className="mt-6 bg-black text-white px-6 py-2"
//           onClick={addItemToCart}
//         >
//           Add to Cart
//         </button>
//       </div>
//     </div>
//   );
// };

// export default ProductDetail;




import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import { useCartStore } from "../store/useCartStore";
import ReviewSection from "./ReviewSection";
import { useAuthStore } from "../store/useAuthStore";

const ProductDetail = () => {
  const { slug } = useParams();
  const { addToCart } = useCartStore();

  const [product,       setProduct]       = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [selectedSize,  setSelectedSize]  = useState("");
  const [selectedColor, setSelectedColor] = useState("");

  // ─── Get logged-in user ───────────────────────────────────────────
  // Adjust the localStorage key to match whatever your auth stores.
  // Common keys: "user", "authUser", "currentUser"
  const { user} = useAuthStore();

  useEffect(() => {
    if (!slug) return;
    const fetchProduct = async () => {
      try {
        const res  = await API.get(`/products/${slug}`);
        const data = res.data.product || res.data;
        setProduct(data);
        setSelectedImage(data.images?.[0]?.url);
        setSelectedSize(data.variants?.[0]?.size || "");
        setSelectedColor(data.variants?.[0]?.color || "");
      } catch (error) {
        console.error(error);
      }
    };
    fetchProduct();
  }, [slug]);

  const addItemToCart = async () => {
    try {
      await addToCart({
        productId: product._id,
        quantity: 1,
        size: selectedSize,
        color: selectedColor,
      });
    } catch (error) {
      console.log(error);
    }
  };

  if (!product) return <div className="p-10 text-center">Loading…</div>;

  const price  = product.discountPrice > 0 ? product.discountPrice : product.price;
  const sizes  = [...new Set(product.variants?.map((v) => v.size))];
  const colors = [...new Set(product.variants?.map((v) => v.color))];

  return (
    <div className="max-w-6xl mx-auto p-6">

      {/* ── product grid ── */}
      <div className="grid md:grid-cols-2 gap-10">

        {/* IMAGE */}
        <div>
          <img src={selectedImage} alt={product.name}
            className="w-full h-[400px] object-contain" />
          <div className="flex gap-3 mt-4">
            {product.images?.map((img, i) => (
              <img key={i} src={img.url}
                onClick={() => setSelectedImage(img.url)}
                className="w-20 h-20 cursor-pointer border" />
            ))}
          </div>
        </div>

        {/* DETAILS */}
        <div>
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="mt-2 text-yellow-600">⭐ {product.averageRating}</p>
          <p className="text-2xl text-green-600 mt-2">₹{price}</p>

          {/* SIZE */}
          <div className="mt-4">
            <h3>Select Size</h3>
            <div className="flex gap-2 mt-2">
              {sizes.map((size) => (
                <button key={size} onClick={() => setSelectedSize(size)}
                  className={`border px-3 py-1 ${selectedSize === size ? "bg-black text-white" : ""}`}>
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* COLOR */}
          <div className="mt-4">
            <h3>Select Color</h3>
            <div className="flex gap-2 mt-2">
              {colors.map((color) => (
                <button key={color} onClick={() => setSelectedColor(color)}
                  className={`border px-3 py-1 ${selectedColor === color ? "bg-black text-white" : ""}`}>
                  {color}
                </button>
              ))}
            </div>
          </div>

          <button className="mt-6 bg-black text-white px-6 py-2" onClick={addItemToCart}>
            Add to Cart
          </button>
        </div>
      </div>

      {/* ── Reviews ── */}
      <ReviewSection
        productId={product._id}   // MongoDB _id, not slug
        currentUser={user} // null if not logged in → shows "Log in" prompt
      />

    </div>
  );
};

export default ProductDetail;