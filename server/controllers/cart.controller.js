import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

// ─── GET /api/cart ────────────────────────────────────────────────────────────
export const getCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate({
      path: "items.product",
      select: "name slug images price discountPrice variants isActive",
    });

    if (!cart) {
      return res.json({ success: true, cart: { items: [], totalItems: 0 } });
    }

    // Filter out items whose product was deleted or deactivated
    const validItems = cart.items.filter((item) => item.product?.isActive);
    if (validItems.length !== cart.items.length) {
      cart.items = validItems;
      await cart.save();
    }

    // Calculate totals
    const subtotal = cart.items.reduce((sum, item) => {
      const p = item.product;
      const price = p.discountPrice > 0 ? p.discountPrice : p.price;
      return sum + price * item.quantity;
    }, 0);

    res.json({
      success: true,
      cart: {
        _id: cart._id,
        items: cart.items,
        totalItems: cart.items.reduce((s, i) => s + i.quantity, 0),
        subtotal,
      },
    });
  } catch (error) {
    next(error);
  }
};

// ─── POST /api/cart ───────────────────────────────────────────────────────────
export const addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1, size, color } = req.body;
    console.log(productId);
    if (!productId || !size || !color) {
      return res
        .status(400)
        .json({ success: false, message: "productId, size and color are required" });
    }

    // Validate product and stock
    const product = await Product.findById(productId);
    if (!product || !product.isActive) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    const variant = product.variants.find(
      (v) => v.size === size && v.color.toLowerCase() === color.toLowerCase()
    );
    if (!variant) {
      return res
        .status(400)
        .json({ success: false, message: "Selected size/color not available" });
    }
    if (variant.stock < quantity) {
      return res
        .status(400)
        .json({ success: false, message: `Only ${variant.stock} items in stock` });
    }

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = new Cart({ user: req.user._id, items: [] });
    }

    // If same product+size+color already in cart, increment qty
    const existingIndex = cart.items.findIndex(
      (i) =>
        i.product.toString() === productId &&
        i.size === size &&
        i.color.toLowerCase() === color.toLowerCase()
    );

    if (existingIndex > -1) {
      const newQty = cart.items[existingIndex].quantity + Number(quantity);
      if (newQty > variant.stock) {
        return res.status(400).json({
          success: false,
          message: `Cannot add more. Only ${variant.stock} in stock.`,
        });
      }
      cart.items[existingIndex].quantity = newQty;
    } else {
      cart.items.push({ product: productId, quantity: Number(quantity), size, color });
    }

    await cart.save();
    await cart.populate({ path: "items.product", select: "name slug images price discountPrice" });

    res.json({ success: true, message: "Added to cart!", cart });
  } catch (error) {
    next(error);
  }
};

// ─── PUT /api/cart/:itemId ────────────────────────────────────────────────────
export const updateCartItem = async (req, res, next) => {
  try {
    const { quantity } = req.body;
    const cart = await Cart.findOne({ user: req.user._id });
    console.log(quantity,cart);

    if (!cart) {
      return res.status(404).json({ success: false, message: "Cart not found" });
    }

    const item = cart.items.id(req.params.itemId);
    console.log(item);
    if (!item) {
      return res.status(404).json({ success: false, message: "Item not found in cart" });
    }

    if (Number(quantity) <= 0) {
      item.deleteOne();
    } else {
      item.quantity = Number(quantity);
    }

    await cart.save();
    res.json({ success: true, message: "Cart updated", cart });
  } catch (error) {
    next(error);
  }
};

// ─── DELETE /api/cart/:itemId ─────────────────────────────────────────────────
export const removeCartItem = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ success: false, message: "Cart not found" });

    cart.items = cart.items.filter(
      (i) => i._id.toString() !== req.params.itemId
    );
    await cart.save();
    res.json({ success: true, message: "Item removed", cart });
  } catch (error) {
    next(error);
  }
};

// ─── DELETE /api/cart ─────────────────────────────────────────────────────────
export const clearCart = async (req, res, next) => {
  try {
    await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] });
    res.json({ success: true, message: "Cart cleared" });
  } catch (error) {
    next(error);
  }
};