import React, { useState } from "react";
import AdminLayout from "../../components/layout/AdminLayout";
import API from "../../services/api";

// ─── Theme tokens ────────────────────────────────────────────────────────────
const css = `
  .product-page {
    --bg:        #0f1117;
    --surface:   #1a1d27;
    --inset:     #232736;
    --border:    #2e3347;
    --text:      #e8eaf0;
    --muted:     #7b8099;
    --faded:     #4a4f66;
    --accent-a:  #c026d3;
    --accent-b:  #e879f9;

    background: var(--bg);
    min-height: 100vh;
    padding: 2rem 1.5rem;
    font-family: 'Inter', sans-serif;
    color: var(--text);
  }

  /* ── Typography ── */
  .product-page .page-title {
    font-size: 2rem;
    font-weight: 800;
    letter-spacing: -0.5px;
    margin-bottom: 2rem;
    background: linear-gradient(135deg, var(--accent-a), var(--accent-b));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .product-page .section-label {
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.07em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 1rem;
  }

  .product-page .section-title {
    font-size: 1rem;
    font-weight: 700;
    color: var(--text);
    margin-bottom: 1.25rem;
  }

  /* ── Cards ── */
  .product-page .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 1.5rem;
    margin-bottom: 1.25rem;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
  }

  .product-page .card:hover {
    border-color: var(--accent-a);
    box-shadow: 0 0 0 1px var(--accent-a)22;
  }

  /* ── Inputs ── */
  .product-page .field {
    background: var(--inset);
    border: 1px solid var(--border);
    border-radius: 8px;
    color: var(--text);
    font-size: 0.875rem;
    font-family: 'Inter', sans-serif;
    padding: 0.65rem 0.9rem;
    width: 100%;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
  }

  .product-page .field::placeholder {
    color: var(--faded);
  }

  .product-page .field:focus {
    border-color: var(--accent-a);
    box-shadow: 0 0 0 3px var(--accent-a)33;
  }

  .product-page textarea.field {
    resize: vertical;
    min-height: 7rem;
  }

  /* ── Grid helpers ── */
  .product-page .grid-2 {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 0.85rem;
  }

  .product-page .grid-4 {
    display: grid;
    grid-template-columns: repeat(4, 1fr) auto;
    gap: 0.75rem;
    align-items: center;
    margin-bottom: 0.75rem;
  }

  /* ── Checkbox row ── */
  .product-page .check-row {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    margin-top: 1rem;
    font-size: 0.875rem;
    color: var(--muted);
    cursor: pointer;
    user-select: none;
  }

  .product-page .check-row input[type="checkbox"] {
    accent-color: var(--accent-a);
    width: 1rem;
    height: 1rem;
    cursor: pointer;
  }

  /* ── Image slot ── */
  .product-page .image-slot {
    background: var(--inset);
    border: 1px dashed var(--border);
    border-radius: 10px;
    padding: 1rem;
    margin-bottom: 0.85rem;
    transition: border-color 0.2s;
  }

  .product-page .image-slot:hover {
    border-color: var(--accent-a);
  }

  .product-page .file-input {
    color: var(--muted);
    font-size: 0.8rem;
    font-family: 'Inter', sans-serif;
    margin-bottom: 0.5rem;
    display: block;
  }

  .product-page .file-input::file-selector-button {
    background: var(--inset);
    border: 1px solid var(--border);
    border-radius: 6px;
    color: var(--muted);
    cursor: pointer;
    font-size: 0.78rem;
    font-family: 'Inter', sans-serif;
    margin-right: 0.75rem;
    padding: 0.35rem 0.75rem;
    transition: border-color 0.2s, color 0.2s;
  }

  .product-page .file-input::file-selector-button:hover {
    border-color: var(--accent-a);
    color: var(--accent-b);
  }

  .product-page .img-preview {
    width: 7rem;
    height: 7rem;
    object-fit: cover;
    border-radius: 8px;
    border: 1px solid var(--border);
    margin-top: 0.5rem;
    margin-bottom: 0.5rem;
    display: block;
  }

  /* ── Buttons ── */
  .product-page .btn-primary {
    background: linear-gradient(135deg, var(--accent-a), var(--accent-b));
    border: none;
    border-radius: 10px;
    color: #fff;
    cursor: pointer;
    font-family: 'Inter', sans-serif;
    font-size: 0.9rem;
    font-weight: 700;
    letter-spacing: 0.02em;
    padding: 0.85rem 1.5rem;
    width: 100%;
    transition: opacity 0.2s, transform 0.15s, box-shadow 0.2s;
    box-shadow: 0 4px 20px var(--accent-a)44;
  }

  .product-page .btn-primary:hover {
    opacity: 0.92;
    transform: translateY(-2px);
    box-shadow: 0 8px 28px var(--accent-a)55;
  }

  .product-page .btn-primary:active {
    transform: translateY(0);
  }

  .product-page .btn-secondary {
    background: transparent;
    border: 1px solid var(--border);
    border-radius: 8px;
    color: var(--muted);
    cursor: pointer;
    font-family: 'Inter', sans-serif;
    font-size: 0.82rem;
    font-weight: 600;
    padding: 0.55rem 1rem;
    transition: border-color 0.2s, color 0.2s, background 0.2s;
    margin-top: 0.25rem;
  }

  .product-page .btn-secondary:hover {
    border-color: var(--accent-a);
    color: var(--accent-b);
    background: var(--accent-a)11;
  }

  .product-page .btn-remove {
    background: transparent;
    border: 1px solid #3a1a1a;
    border-radius: 6px;
    color: #f87171;
    cursor: pointer;
    font-size: 0.75rem;
    font-family: 'Inter', sans-serif;
    font-weight: 600;
    padding: 0.4rem 0.65rem;
    transition: background 0.2s, border-color 0.2s;
    white-space: nowrap;
  }

  .product-page .btn-remove:hover {
    background: #3a1a1a;
    border-color: #f87171;
  }

  /* ── Divider ── */
  .product-page .divider {
    border: none;
    border-top: 1px solid var(--border);
    margin: 1.25rem 0;
  }

  /* ── mt helpers ── */
  .product-page .mt-3 { margin-top: 0.75rem; }
  .product-page .mt-4 { margin-top: 1rem; }
`;

// ─── Component ────────────────────────────────────────────────────────────────
const Product = () => {
  const [form, setForm] = useState({
    name: "", description: "", category: "", subcategory: "",
    price: "", discountPrice: "", brand: "", material: "", tags: "",
    isFeatured: false,
  });

  const [images, setImages]   = useState([{ file: null, url: "", alt: "" }]);
  const [variants, setVariants] = useState([{ color: "", colorHex: "", size: "", stock: "" }]);

  // ── Handlers ──────────────────────────────────────────────────────────────
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleImageUpload = (file, index) => {
    if (!file) return;
    const updated = [...images];
    updated[index] = { ...updated[index], file, url: URL.createObjectURL(file) };
    setImages(updated);
  };

  const handleImageChange = (index, field, value) => {
    const updated = [...images];
    updated[index][field] = value;
    setImages(updated);
  };

  const addImage    = () => setImages([...images, { file: null, url: "", alt: "" }]);
  const removeImage = (i) => setImages(images.filter((_, idx) => idx !== i));

  const handleVariantChange = (index, field, value) => {
    const updated = [...variants];
    updated[index][field] = value;
    setVariants(updated);
  };

  const addVariant    = () => setVariants([...variants, { color: "", colorHex: "", size: "", stock: "" }]);
  const removeVariant = (i) => setVariants(variants.filter((_, idx) => idx !== i));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();

    Object.keys(form).forEach((key) => {
      if (key !== "tags") formData.append(key, form[key]);
    });

    formData.set("price", Number(form.price));
    formData.set("discountPrice", Number(form.discountPrice));

    const tagsArray = form.tags.split(",").map((t) => t.trim()).filter(Boolean);
    formData.append("tags", JSON.stringify(tagsArray));
    formData.append("variants", JSON.stringify(variants));

    images.forEach((img) => {
      if (img.file) formData.append("images", img.file);
    });

    try {
      await API.post("/products", formData);
      alert("✅ Product Created Successfully");
    } catch (error) {
      console.error(error);
      alert("❌ Error creating product");
    }
  };

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <AdminLayout>
      <style>{css}</style>

      <div className="product-page">
        <div style={{ maxWidth: "860px", margin: "0 auto" }}>

          <h1 className="page-title">Create Product</h1>

          <form onSubmit={handleSubmit}>

            {/* ── BASIC INFO ── */}
            <div className="card">
              <p className="section-label">Step 1</p>
              <h2 className="section-title">Basic Info</h2>

              <div className="grid-2">
                <input className="field" name="name"        placeholder="Product Name"          onChange={handleChange} />
                <input className="field" name="brand"       placeholder="Brand"                 onChange={handleChange} />
                <input className="field" name="category"    placeholder="Category"              onChange={handleChange} />
                <input className="field" name="subcategory" placeholder="Subcategory"           onChange={handleChange} />
                <input className="field" name="material"    placeholder="Material"              onChange={handleChange} />
                <input className="field" name="tags"        placeholder="Tags (comma separated)" onChange={handleChange} />
              </div>

              <textarea
                className="field mt-4"
                name="description"
                placeholder="Product Description"
                onChange={handleChange}
              />

              <label className="check-row">
                <input type="checkbox" name="isFeatured" onChange={handleChange} />
                Mark as Featured Product
              </label>
            </div>

            {/* ── PRICING ── */}
            <div className="card">
              <p className="section-label">Step 2</p>
              <h2 className="section-title">Pricing</h2>

              <div className="grid-2">
                <input className="field" name="price"         type="number" placeholder="Price (₹)"          onChange={handleChange} />
                <input className="field" name="discountPrice" type="number" placeholder="Discount Price (₹)" onChange={handleChange} />
              </div>
            </div>

            {/* ── IMAGES ── */}
            <div className="card">
              <p className="section-label">Step 3</p>
              <h2 className="section-title">Images</h2>

              {images.map((img, i) => (
                <div key={i} className="image-slot">
                  <input
                    type="file"
                    accept="image/*"
                    className="file-input"
                    onChange={(e) => handleImageUpload(e.target.files[0], i)}
                  />

                  {img.url && (
                    <img src={img.url} alt="preview" className="img-preview" />
                  )}

                  <input
                    className="field mt-3"
                    placeholder="Alt text (for SEO & accessibility)"
                    onChange={(e) => handleImageChange(i, "alt", e.target.value)}
                  />

                  <div style={{ marginTop: "0.6rem" }}>
                    <button type="button" onClick={() => removeImage(i)} className="btn-remove">
                      Remove
                    </button>
                  </div>
                </div>
              ))}

              <button type="button" onClick={addImage} className="btn-secondary">
                + Add Image
              </button>
            </div>

            {/* ── VARIANTS ── */}
            <div className="card">
              <p className="section-label">Step 4</p>
              <h2 className="section-title">Variants</h2>

              {variants.map((v, i) => (
                <div key={i} className="grid-4">
                  <input className="field" placeholder="Color"   onChange={(e) => handleVariantChange(i, "color",    e.target.value)} />
                  <input className="field" placeholder="#Hex"    onChange={(e) => handleVariantChange(i, "colorHex", e.target.value)} />
                  <input className="field" placeholder="Size"    onChange={(e) => handleVariantChange(i, "size",     e.target.value)} />
                  <input className="field" placeholder="Stock"   type="number"
                                                                 onChange={(e) => handleVariantChange(i, "stock",    e.target.value)} />
                  <button type="button" onClick={() => removeVariant(i)} className="btn-remove">
                    Remove
                  </button>
                </div>
              ))}

              <button type="button" onClick={addVariant} className="btn-secondary">
                + Add Variant
              </button>
            </div>

            {/* ── SUBMIT ── */}
            <button type="submit" className="btn-primary">
              🚀 &nbsp; Create Product
            </button>

          </form>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Product;