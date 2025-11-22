// Middleware untuk validasi Bearer Token
const authBearer = (req, res, next) => {
    const authHeader = req.headers.authorization; // Ambil header Authorization

    // Cek apakah header Authorization ada
    if (!authHeader) {
        return res.status(401).json({ message: "No authorization header" });
    }

    // Pastikan formatnya "Bearer <token>"
    if (!authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Bearer token required" });
    }

    // Ambil token setelah kata "Bearer"
    const token = authHeader.split(" ")[1];

    // Token valid yang digunakan untuk verifikasi (contoh)
    const VALID_TOKEN = "12345TOKENRAHASIA";

    // Cek apakah token cocok
    if (token !== VALID_TOKEN) {
        return res.status(403).json({ message: "Invalid token" });
    }

    // Jika lolos semua pengecekan -> lanjut ke route berikutnya
    next();
};

module.exports = { authBearer };
