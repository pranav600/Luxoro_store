import Cart from "../models/cart.js";

/**
 * GET /api/cart
 * Returns the authenticated user's cart. Creates an empty cart if none exists.
 */
export const getCart = async (req, res) => {
  try {
    const userId = req.user._id;
    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({ userId, items: [] });
      await cart.save();
    }

    res.status(200).json({ items: cart.items });
  } catch (error) {
    console.error("Error fetching cart:", error.message);
    res.status(500).json({ message: "Server error while fetching cart" });
  }
};

/**
 * POST /api/cart
 * Replaces the entire cart for the authenticated user.
 */
export const saveCart = async (req, res) => {
  try {
    const userId = req.user._id;
    const { items } = req.body;

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({ userId, items });
    } else {
      cart.items = items;
    }

    await cart.save();
    res.status(200).json({ message: "Cart saved successfully", items: cart.items });
  } catch (error) {
    console.error("Error saving cart:", error.message);
    res.status(500).json({ message: "Server error while saving cart" });
  }
};

/**
 * DELETE /api/cart
 * Clears all items from the authenticated user's cart.
 */
export const clearCart = async (req, res) => {
  try {
    const userId = req.user._id;
    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(200).json({ message: "Cart already empty" });
    }

    cart.items = [];
    await cart.save();

    res.status(200).json({ message: "Cart cleared successfully" });
  } catch (error) {
    console.error("Error clearing cart:", error.message);
    res.status(500).json({ message: "Server error while clearing cart" });
  }
};

/**
 * POST /api/cart/add
 * Adds a single item to the authenticated user's cart.
 * If the same productId + size already exists, increments quantity.
 */
export const addItem = async (req, res) => {
  try {
    const userId = req.user._id;
    const { productId, name, price, image, size, quantity } = req.body;

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({ userId, items: [] });
    }

    const existingIndex = cart.items.findIndex(
      (item) => item.productId === productId && item.size === size
    );

    if (existingIndex > -1) {
      cart.items[existingIndex].quantity += quantity;
    } else {
      cart.items.push({ productId, name, price, image, size, quantity });
    }

    await cart.save();
    res.status(200).json({ message: "Item added to cart", items: cart.items });
  } catch (error) {
    console.error("Error adding item to cart:", error.message);
    res.status(500).json({ message: "Server error while adding item to cart" });
  }
};

/**
 * DELETE /api/cart/item/:productId
 * Removes a specific item from the authenticated user's cart.
 */
export const removeItem = async (req, res) => {
  try {
    const userId = req.user._id;
    const { productId } = req.params;

    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    cart.items = cart.items.filter((item) => item.productId !== productId);
    await cart.save();

    res.status(200).json({ message: "Item removed from cart", items: cart.items });
  } catch (error) {
    console.error("Error removing item from cart:", error.message);
    res.status(500).json({ message: "Server error while removing item from cart" });
  }
};
