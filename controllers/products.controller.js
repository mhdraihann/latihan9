const Product = require("../models/products.model.js");

// ---------------------------------------------
// GET all products
// ---------------------------------------------
exports.getProducts = (req, res) => {
    Product.getAll((err, results) => {
        if (err) return res.status(500).json({ message: "Database error", error: err });
        res.json(results); // Kirim semua data produk
    });
};

// ---------------------------------------------
// GET product by ID
// ---------------------------------------------
exports.getProductById = (req, res) => {
    const { id } = req.params; // Ambil ID dari parameter URL

    Product.getById(id, (err, results) => {
        if (err) return res.status(500).json({ message: "Database error" });

        // Jika tidak ada data
        if (results.length === 0) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json(results[0]); // Kirim data produk
    });
};

// ---------------------------------------------
// CREATE product
// ---------------------------------------------
exports.createProduct = (req, res) => {
    const data = req.body; // Data yang dikirim dari client

    Product.create(data, (err, result) => {
        if (err) return res.status(500).json({ message: "Database error", error: err });

        // insertId = ID produk baru yang ditambahkan
        res.status(201).json({ message: "Product created", id: result.insertId });
    });
};

// ---------------------------------------------
// UPDATE product by ID
// ---------------------------------------------
exports.updateProduct = (req, res) => { 
    const { id } = req.params; // ID produk yang ingin diupdate
    const data = req.body;     // Data baru

    Product.update(id, data, (err) => {
        if (err) return res.status(500).json({ message: "Database error" });

        res.json({ message: "Product updated" });
    });
};

// ---------------------------------------------
// DELETE product by ID
// ---------------------------------------------
exports.deleteProduct = (req, res) => {
    const { id } = req.params; // Ambil ID produk

    Product.delete(id, (err) => {
        if (err) return res.status(500).json({ message: "Database error" });

        res.json({ message: "Product deleted" });
    });
};
