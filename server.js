// Import các thư viện cần thiết
const express = require('express');        // Framework web cho Node.js
const cors = require('cors');              // Cho phép cross-origin requests
const bodyParser = require('body-parser'); // Parse request body
const studentRoutes = require('./routes/studentRoutes'); // Import routes

// Khởi tạo ứng dụng Express
const app = express();

// Cấu hình cổng server (mặc định 3000)
const PORT = process.env.PORT || 3000;

// ===== MIDDLEWARE =====
// Middleware là các hàm xử lý request trước khi đến route handler

// 1. CORS - Cho phép frontend gọi API từ domain khác
app.use(cors());

// 2. Body Parser - Parse JSON từ request body
app.use(bodyParser.json());

// 3. Body Parser - Parse URL-encoded data từ form
app.use(bodyParser.urlencoded({ extended: true }));

// 4. Static Files - Phục vụ các file HTML, CSS, JS trong thư mục public
app.use(express.static('public'));

// ===== ROUTES =====
// Đăng ký các route API với prefix /api
// Ví dụ: /api/students, /api/students/1
app.use('/api', studentRoutes);

// ===== ERROR HANDLING MIDDLEWARE =====
// Middleware xử lý lỗi - phải có 4 tham số (err, req, res, next)
// Được gọi khi có lỗi xảy ra trong các route handler
app.use((err, req, res, next) => {
  // Log lỗi ra console để debug
  console.error(err.stack);
  
  // Trả về response lỗi 500 (Internal Server Error)
  res.status(500).json({
    success: false,
    message: 'Internal Server Error',
    error: err.message
  });
});

// ===== KHỞI ĐỘNG SERVER =====
// Lắng nghe request trên cổng PORT
app.listen(PORT, () => {
  console.log(`Server đang chạy tại: http://localhost:${PORT}`);
  console.log(`API endpoint: http://localhost:${PORT}/api/students`);
});
