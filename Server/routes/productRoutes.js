import express from "express";

import {
    addProduct,
    getProducts,
    getProductById,
    deleteProduct,
    updateProduct,
    createProductReview,
} from "../controllers/productController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, admin, addProduct);

router.get("/", getProducts);

router.get("/:id", getProductById);

router.put("/:id", protect, admin, updateProduct);

router.delete("/:id", protect, admin, deleteProduct);

router.post("/:id/reviews", protect, createProductReview);

export default router;