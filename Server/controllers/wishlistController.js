import Wishlist from "../models/Wishlist.js";

// @desc    Get user wishlist
// @route   GET /api/wishlist
// @access  Private
export const getWishlist = async (req, res) => {
    try {
        const wishlist = await Wishlist.findOne({ user: req.user._id }).populate("products");
        if (!wishlist) {
            return res.status(200).json({ products: [] });
        }
        res.status(200).json(wishlist);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add product to wishlist
// @route   POST /api/wishlist/:productId
// @access  Private
export const addToWishlist = async (req, res) => {
    try {
        let wishlist = await Wishlist.findOne({ user: req.user._id });

        if (!wishlist) {
            wishlist = await Wishlist.create({
                user: req.user._id,
                products: [req.params.productId],
            });
        } else {
            if (!wishlist.products.includes(req.params.productId)) {
                wishlist.products.push(req.params.productId);
                await wishlist.save();
            }
        }

        const updatedWishlist = await Wishlist.findOne({ user: req.user._id }).populate("products");
        res.status(200).json(updatedWishlist);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Remove product from wishlist
// @route   DELETE /api/wishlist/:productId
// @access  Private
export const removeFromWishlist = async (req, res) => {
    try {
        let wishlist = await Wishlist.findOne({ user: req.user._id });

        if (wishlist) {
            wishlist.products = wishlist.products.filter(
                (id) => id.toString() !== req.params.productId
            );
            await wishlist.save();
        }

        const updatedWishlist = await Wishlist.findOne({ user: req.user._id }).populate("products");
        res.status(200).json(updatedWishlist);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
