const express = require("express");

// Import controller functions
const {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} = require("../controllers/products.controller.js");

// Import middleware untuk Bearer Token
const { authBearer } = require("../middlewares/auth.middleware.js");

const router = express.Router();

// ---------------------------------------------
// Public routes (tidak perlu token)
// ---------------------------------------------
router.get("/", getProducts);        // Ambil semua produk
router.get("/:id", getProductById);  // Ambil 1 produk berdasarkan ID

// ---------------------------------------------
// Protected routes (wajib menggunakan Bearer Token)
// ---------------------------------------------
router.post("/", authBearer, createProduct);     // Tambah produk baru
router.put("/:id", authBearer, updateProduct);   // Update produk
router.delete("/:id", authBearer, deleteProduct); // Hapus produk

module.exports = router;
