import mongoose from "mongoose";
import dotenv from "dotenv";
import app from "./app";

dotenv.config();

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/nnptud_db";

mongoose
    .connect(MONGODB_URI)
    .then(() => {
        console.log("✅ Kết nối MongoDB thành công");
        app.listen(PORT, () => {
            console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error("❌ Lỗi kết nối MongoDB:", error.message);
        process.exit(1);
    });
