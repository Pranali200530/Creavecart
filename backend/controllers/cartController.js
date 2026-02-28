import userModel from "../models/userModel.js";

const addToCart = async (req, res) => {
  try {
    const userId = req.user?.id || req.body.userId;
    const itemId = req.body.itemId;

    if (!userId) {
      return res.status(401).json({ success: false, message: "Not authenticated" });
    }
    if (!itemId) {
      return res.status(400).json({ success: false, message: "Item ID is missing" });
    }

    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    const currentCount = user.cartData.get(itemId) || 0;
    user.cartData.set(itemId, currentCount + 1);

    await user.save();
    return res.status(200).json({ success: true, message: "Added To Cart" });
  } catch (error) {
    console.error("addToCart error:", error);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

const removeFromCart = async (req, res) => {
  try {
    const userId = req.user?.id || req.body.userId;
    const itemId = req.body.itemId;

    if (!userId) return res.status(401).json({ success: false, message: "Not authenticated" });
    if (!itemId) return res.status(400).json({ success: false, message: "Item ID is missing" });

    const user = await userModel.findById(userId);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });

    const current = user.cartData.get(itemId) || 0;

    if (current <= 1) {
      user.cartData.delete(itemId);
    } else {
      user.cartData.set(itemId, current - 1);
    }

    await user.save();
    return res.status(200).json({ success: true, message: "Removed From Cart" });
  } catch (error) {
    console.error("removeFromCart error:", error);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

const getCart = async (req, res) => {
  try {
    const userId = req.user?.id || req.body.userId;
    if (!userId) {
      return res.status(401).json({ success: false, message: "Not authenticated" });
    }

    const user = await userModel.findById(userId).select("cartData");
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // ✅ FIX: Convert Map → Object
    const cartObject = user.cartData
      ? Object.fromEntries(user.cartData)
      : {};

    return res.status(200).json({
      success: true,
      cartData: cartObject
    });
  } catch (error) {
    console.error("getCart error:", error);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

export { addToCart, removeFromCart, getCart };
