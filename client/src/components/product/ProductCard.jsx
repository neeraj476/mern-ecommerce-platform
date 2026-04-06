import { Link } from "react-router-dom";

const css = `
  .pc-link { display: block; text-decoration: none; }

  .pc {
    background: #1a1d27;
    border: 1px solid #2e3347;
    border-radius: 14px;
    overflow: hidden;
    transition: border-color 0.2s, transform 0.18s;
    cursor: pointer;
    height: 100%;
  }
  .pc:hover {
    border-color: #c026d3;
    transform: translateY(-4px);
  }

  /* IMAGE */
  .pc-img-wrap {
    position: relative;
    width: 100%;
    aspect-ratio: 3 / 4;
    background: #232736;
    overflow: hidden;
  }
  .pc-img {
    width: 100%; height: 100%;
    object-fit: cover;
    transition: transform 0.35s ease;
  }
  .pc:hover .pc-img { transform: scale(1.05); }

  /* discount badge */
  .pc-badge {
    position: absolute;
    top: 10px; left: 10px;
    background: linear-gradient(135deg, #c026d3, #e879f9);
    color: #fff;
    font-size: 11px;
    font-weight: 700;
    padding: 3px 9px;
    border-radius: 99px;
    letter-spacing: 0.03em;
  }

  /* BODY */
  .pc-body {
    padding: 14px 16px 18px;
    font-family: 'Inter', sans-serif;
  }

  .pc-name {
    font-size: 14px;
    font-weight: 600;
    color: #e8eaf0;
    margin: 0 0 8px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* price row */
  .pc-price-row {
    display: flex;
    align-items: baseline;
    gap: 7px;
    margin-bottom: 8px;
  }
  .pc-price {
    font-size: 16px;
    font-weight: 700;
    color: #e8eaf0;
  }
  .pc-original {
    font-size: 13px;
    color: #4a4f66;
    text-decoration: line-through;
  }

  /* meta row */
  .pc-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 6px;
  }
  .pc-sizes {
    font-size: 11px;
    color: #7b8099;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 65%;
  }
  .pc-rating {
    font-size: 12px;
    color: #facc15;
    display: flex;
    align-items: center;
    gap: 3px;
    flex-shrink: 0;
  }
  .pc-rating span { color: #7b8099; font-size: 11px; }
`;

const ProductCard = ({ product }) => {
  if (!product) return null;

  const image   = product.images?.[0]?.url || "https://via.placeholder.com/300";
  const price   = product.discountPrice > 0 ? product.discountPrice : product.price;
  const sizes   = [...new Set(product.variants?.map((v) => v.size))];
  const discPct = product.discountPrice > 0
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  return (
    <>
      <style>{css}</style>

      <Link to={`/product/${product.slug}`} className="pc-link">
        <div className="pc">

          {/* IMAGE */}
          <div className="pc-img-wrap">
            <img src={image} alt={product.name} className="pc-img" />
            {discPct > 0 && (
              <span className="pc-badge">-{discPct}%</span>
            )}
          </div>

          {/* BODY */}
          <div className="pc-body">
            <h2 className="pc-name">{product.name}</h2>

            <div className="pc-price-row">
              <span className="pc-price">₹{price}</span>
              {product.discountPrice > 0 && (
                <span className="pc-original">₹{product.price}</span>
              )}
            </div>

            <div className="pc-meta">
              <span className="pc-sizes">
                {sizes.length > 0 ? sizes.join(", ") : "One size"}
              </span>
              {product.averageRating > 0 && (
                <span className="pc-rating">
                  ★ {product.averageRating.toFixed(1)}
                </span>
              )}
            </div>
          </div>

        </div>
      </Link>
    </>
  );
};

export default ProductCard;