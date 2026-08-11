import Order from "../models/order.js";

/**
 * GET /api/orders
 * Returns all orders for the authenticated user.
 */
export const getUserOrders = async (req, res) => {
  try {
    const userId = req.user._id;
    const orders = await Order.find({ userId }).sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (error) {
    console.error("Error fetching user orders:", error);
    res.status(500).json({ success: false, message: "Failed to fetch orders", error: error.message });
  }
};

/**
 * GET /api/orders/all
 * Returns all orders across all users. Admin only.
 */
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate("userId", "name email")
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, orders });
  } catch (error) {
    console.error("Error fetching all orders:", error);
    res.status(500).json({ success: false, message: "Failed to fetch orders", error: error.message });
  }
};

/**
 * GET /api/orders/user/:userId
 * Returns all orders for a specific user. Admin only.
 */
export const getOrdersByUserId = async (req, res) => {
  try {
    const { userId } = req.params;
    const orders = await Order.find({ userId })
      .populate("userId", "name email")
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, orders });
  } catch (error) {
    console.error("Error fetching orders by userId:", error);
    res.status(500).json({ success: false, message: "Failed to fetch user orders", error: error.message });
  }
};

/**
 * GET /api/orders/:id
 * Returns a single order by its ID.
 */
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate("userId", "name email");

    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    res.status(200).json({ success: true, order });
  } catch (error) {
    console.error("Error fetching order:", error);
    res.status(500).json({ success: false, message: "Failed to fetch order", error: error.message });
  }
};

/**
 * POST /api/orders
 * Creates a new order for the authenticated user.
 */
export const createOrder = async (req, res) => {
  try {
    const authUserId = req.user._id;
    const { items, total, subtotal, shippingAddress, paymentMethod, discount, shippingCost } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: "Items are required" });
    }
    if (!total || !subtotal || !paymentMethod || !shippingAddress) {
      return res.status(400).json({ success: false, message: "Missing required fields" });
    }

    const order = new Order({
      userId: authUserId,
      items,
      total,
      subtotal,
      shippingAddress,
      paymentMethod,
      discount: discount || { amount: 0 },
      shippingCost: shippingCost || 0,
      status: "pending",
      paymentStatus: "pending",
    });

    const savedOrder = await order.save();
    await savedOrder.populate("userId", "name email");

    res.status(201).json({ success: true, message: "Order created successfully", order: savedOrder });
  } catch (error) {
    console.error("Error creating order:", error);
    res.status(500).json({ success: false, message: "Failed to create order", error: error.message });
  }
};

/**
 * PATCH /api/orders/:id/status
 * Updates the order status. Admin only.
 */
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate("userId", "name email");

    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    res.status(200).json({ success: true, order });
  } catch (error) {
    console.error("Error updating order status:", error);
    res.status(500).json({ success: false, message: "Failed to update order status", error: error.message });
  }
};
