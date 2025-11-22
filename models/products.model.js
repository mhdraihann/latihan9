const db = require('./db.config.js');

// Model Product berisi fungsi CRUD untuk tabel "product"
const Product = {

    // ---------------------------------------------
    // GET all products
    // ---------------------------------------------
    getAll: (callback) => {
        const sql = "SELECT * FROM product";
        db.query(sql, callback); // Ambil semua data produk
    },

    // ---------------------------------------------
    // GET product by ID
    // ---------------------------------------------
    getById: (id, callback) => {
        const sql = "SELECT * FROM product WHERE id = ?";
        db.query(sql, [id], callback); // Ambil produk berdasarkan ID
    },

    // ---------------------------------------------
    // CREATE product baru
    // ---------------------------------------------
    create: (data, callback) => {
        const sql = "INSERT INTO product (nama, deskripsi, harga, foto) VALUES (?, ?, ?, ?)";
        db.query(
            sql,
            [data.nama, data.deskripsi, data.harga, data.foto],
            callback // Kembalikan hasil query
        );
    },

    // ---------------------------------------------
    // UPDATE product by ID
    // ---------------------------------------------
    update: (id, data, callback) => {
        const sql =
            "UPDATE product SET nama=?, deskripsi=?, harga=?, foto=? WHERE id=?";
        db.query(
            sql,
            [data.nama, data.deskripsi, data.harga, data.foto, id],
            callback // Update data berdasarkan ID
        );
    },

    // ---------------------------------------------
    // DELETE product by ID
    // ---------------------------------------------
    delete: (id, callback) => {
        const sql = "DELETE FROM product WHERE id=?";
        db.query(sql, [id], callback); // Hapus produk berdasarkan ID
    },
};

module.exports = Product;
