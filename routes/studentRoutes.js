// Import Express Router để định nghĩa routes
const express = require('express');
const router = express.Router();

// Import controller chứa logic xử lý
const studentController = require('../controllers/studentController');

// ===== ĐỊNH NGHĨA CÁC ROUTES (ENDPOINTS) =====

// 1. GET /api/students - Lấy danh sách tất cả sinh viên
// Ví dụ: GET http://localhost:3000/api/students
// Response: Mảng chứa tất cả sinh viên
router.get('/students', studentController.getAllStudents);

// 2. GET /api/students/:id - Lấy thông tin một sinh viên theo ID
// :id là route parameter (tham số động)
// Ví dụ: GET http://localhost:3000/api/students/1
// Response: Thông tin sinh viên có ID = 1
router.get('/students/:id', studentController.getStudentById);

// 3. POST /api/students - Thêm sinh viên mới
// Ví dụ: POST http://localhost:3000/api/students
// Body: { "name": "...", "email": "...", "age": 20, "major": "..." }
// Response: Thông tin sinh viên vừa tạo
router.post('/students', studentController.createStudent);

// 4. PUT /api/students/:id - Cập nhật thông tin sinh viên
// Ví dụ: PUT http://localhost:3000/api/students/1
// Body: { "name": "...", "age": 21 } (có thể cập nhật 1 hoặc nhiều trường)
// Response: Thông tin sinh viên sau khi cập nhật
router.put('/students/:id', studentController.updateStudent);

// 5. DELETE /api/students/:id - Xóa sinh viên theo ID
// Ví dụ: DELETE http://localhost:3000/api/students/1
// Response: Message xác nhận xóa thành công
router.delete('/students/:id', studentController.deleteStudent);

// Export router để sử dụng trong server.js
module.exports = router;
