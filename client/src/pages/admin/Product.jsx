import React, { useState } from "react";
import AdminLayout from "../../components/layout/AdminLayout";
import API from "../../services/api";

const Product = () => {
  const [form, setForm] = useState({
    name: "",
    description: "",
    category: "",
    subcategory: "",
    price: "",
    discountPrice: "",
    brand: "",
    material: "",
    tags: "",
    isFeatured: false,
  });

  const [images, setImages] = useState([{ file: null, url: "", alt: "" }]);

  const [variants, setVariants] = useState([
    { color: "", colorHex: "", size: "", stock: "" },
  ]);

  // ================= HANDLERS =================

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  // ✅ FIX 1: handleImageUpload is now properly defined
  const handleImageUpload = (file, index) => {
    if (!file) return;

    const updated = [...images];
    updated[index] = {
      ...updated[index],
      file,                          // 🔥 stores actual File object for FormData
      url: URL.createObjectURL(file), // for preview
    };
    setImages(updated);
  };

  const handleImageChange = (index, field, value) => {
    const updated = [...images];
    updated[index][field] = value;
    setImages(updated);
  };

  const addImage = () => {
    setImages([...images, { file: null, url: "", alt: "" }]);
  };

  const removeImage = (index) => {
    const updated = images.filter((_, i) => i !== index);
    setImages(updated);
  };

  // VARIANTS
  const handleVariantChange = (index, field, value) => {
    const updated = [...variants];
    updated[index][field] = value;
    setVariants(updated);
  };

  const addVariant = () => {
    setVariants([
      ...variants,
      { color: "", colorHex: "", size: "", stock: "" },
    ]);
  };

  const removeVariant = (index) => {
    const updated = variants.filter((_, i) => i !== index);
    setVariants(updated);
  };

  // SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    // ✅ BASIC FIELDS (exclude tags — handled separately)
    Object.keys(form).forEach((key) => {
      if (key !== "tags") {
        formData.append(key, form[key]);
      }
    });

    // ✅ FIX NUMBERS
    formData.set("price", Number(form.price));
    formData.set("discountPrice", Number(form.discountPrice));

    // ✅ FIX 2: Tags — only stringify once, don't double-process
    const tagsArray = form.tags.split(",").map((t) => t.trim()).filter(Boolean);
    formData.append("tags", JSON.stringify(tagsArray));

    // ✅ VARIANTS
    formData.append("variants", JSON.stringify(variants));

    // ✅ FIX 3: Images — append actual File objects
    images.forEach((img) => {
      if (img.file) {
        formData.append("images", img.file); // matches upload.array("images")
      }
    });

    // 🔍 DEBUG — remove after confirming it works
    console.log("📸 Images State:", images);
    for (let pair of formData.entries()) {
      console.log(pair[0], pair[1]);
    }

    try {
      // ✅ FIX 4: No manual Content-Type header — let browser set boundary automatically
      await API.post("/products", formData);

      alert("✅ Product Created Successfully");
    } catch (error) {
      console.error(error);
      alert("❌ Error creating product");
    }
  };

  return (
    <AdminLayout>
      <div className="p-6 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Create Product</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* BASIC INFO */}
          <div className="bg-white shadow rounded-2xl p-5">
            <h2 className="text-xl font-semibold mb-4">Basic Info</h2>

            <div className="grid grid-cols-2 gap-4">
              <input
                className="input"
                name="name"
                placeholder="Product Name"
                onChange={handleChange}
              />
              <input
                className="input"
                name="brand"
                placeholder="Brand"
                onChange={handleChange}
              />
              <input
                className="input"
                name="category"
                placeholder="Category"
                onChange={handleChange}
              />
              <input
                className="input"
                name="subcategory"
                placeholder="Subcategory"
                onChange={handleChange}
              />
              <input
                className="input"
                name="material"
                placeholder="Material"
                onChange={handleChange}
              />
              <input
                className="input"
                name="tags"
                placeholder="Tags (comma separated)"
                onChange={handleChange}
              />
            </div>

            <textarea
              className="input mt-4 w-full"
              name="description"
              placeholder="Product Description"
              rows="4"
              onChange={handleChange}
            />

            <label className="flex items-center gap-2 mt-4">
              <input
                type="checkbox"
                name="isFeatured"
                onChange={handleChange}
              />
              Featured Product
            </label>
          </div>

          {/* PRICING */}
          <div className="bg-white shadow rounded-2xl p-5">
            <h2 className="text-xl font-semibold mb-4">Pricing</h2>

            <div className="grid grid-cols-2 gap-4">
              <input
                className="input"
                name="price"
                type="number"
                placeholder="Price"
                onChange={handleChange}
              />
              <input
                className="input"
                name="discountPrice"
                type="number"
                placeholder="Discount Price"
                onChange={handleChange}
              />
            </div>
          </div>

          {/* IMAGES */}
          <div className="bg-white shadow rounded-2xl p-5">
            <h2 className="text-xl font-semibold mb-4">Images</h2>

            {images.map((img, i) => (
              <div key={i} className="mb-4 border p-3 rounded-lg">
                {/* ✅ FIX 5: onChange correctly calls handleImageUpload */}
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    handleImageUpload(file, i);
                  }}
                />

                {/* PREVIEW */}
                {img.url && (
                  <img
                    src={img.url}
                    alt="preview"
                    className="w-32 h-32 object-cover mt-2 rounded"
                  />
                )}

                {/* ALT */}
                <input
                  className="input mt-2"
                  placeholder="Alt text"
                  onChange={(e) => handleImageChange(i, "alt", e.target.value)}
                />

                {/* REMOVE */}
                <button
                  type="button"
                  onClick={() => removeImage(i)}
                  className="text-red-500 mt-2"
                >
                  ❌ Remove
                </button>
              </div>
            ))}

            <button type="button" onClick={addImage} className="btn-secondary">
              ➕ Add Image
            </button>
          </div>

          {/* VARIANTS */}
          <div className="bg-white shadow rounded-2xl p-5">
            <h2 className="text-xl font-semibold mb-4">Variants</h2>

            {variants.map((v, i) => (
              <div key={i} className="grid grid-cols-4 gap-3 mb-3">
                <input
                  className="input"
                  placeholder="Color"
                  onChange={(e) =>
                    handleVariantChange(i, "color", e.target.value)
                  }
                />
                <input
                  className="input"
                  placeholder="Hex"
                  onChange={(e) =>
                    handleVariantChange(i, "colorHex", e.target.value)
                  }
                />
                <input
                  className="input"
                  placeholder="Size"
                  onChange={(e) =>
                    handleVariantChange(i, "size", e.target.value)
                  }
                />
                <input
                  className="input"
                  type="number"
                  placeholder="Stock"
                  onChange={(e) =>
                    handleVariantChange(i, "stock", e.target.value)
                  }
                />

                <button
                  type="button"
                  onClick={() => removeVariant(i)}
                  className="text-red-500"
                >
                  ❌
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={addVariant}
              className="btn-secondary"
            >
              ➕ Add Variant
            </button>
          </div>

          {/* SUBMIT */}
          <button type="submit" className="btn-primary w-full">
            🚀 Create Product
          </button>
        </form>
      </div>
    </AdminLayout>
  );
};

export default Product;