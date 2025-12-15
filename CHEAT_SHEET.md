# 📝 CHEAT SHEET - ÔN TẬP NHANH

## 🚀 KHỞI ĐỘNG DỰ ÁN
```bash
npm install          # Cài đặt dependencies
npm start           # Chạy server
npm run dev         # Chạy với nodemon (auto-restart)
```

## 📡 5 API ENDPOINTS CHÍNH

| Method | URL | Body | Response |
|--------|-----|------|----------|
| GET | /api/students | - | Danh sách sinh viên |
| GET | /api/students/:id | - | 1 sinh viên |
| POST | /api/students | JSON | Sinh viên mới |
| PUT | /api/students/:id | JSON | Sinh viên đã cập nhật |
| DELETE | /api/students/:id | - | Message xóa thành công |

## 📋 REQUEST BODY MẪU

### POST/PUT Student
```json
{
  "name": "Nguyễn Văn A",
  "email": "vana@example.com",
  "age": 20,
  "major": "Công nghệ thông tin"
}
```

## ✅ RESPONSE FORMAT CHUẨN

### Success Response
```json
{
  "success": true,
  "message": "Thông báo",
  "data": { ... }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Mô tả lỗi"
}
```

## 🔢 HTTP STATUS CODES

| Code | Ý nghĩa | Khi nào dùng |
|------|---------|--------------|
| 200 | OK | GET, PUT, DELETE thành công |
| 201 | Created | POST thành công |
| 400 | Bad Request | Validation lỗi, dữ liệu không hợp lệ |
| 404 | Not Found | Không tìm thấy resource |
| 500 | Server Error | Lỗi server |

## 🔄 THAY ĐỔI DATABASE - 3 BƯỚC

### 1. Cài driver
```bash
npm install mysql2      # MySQL
npm install mongoose    # MongoDB
npm install pg          # PostgreSQL
```

### 2. Tạo config/database.js
```javascript
// MySQL
const mysql = require('mysql2/promise');
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'password',
  database: 'student_db'
});
module.exports = pool;
```

### 3. Cập nhật models/studentModel.js
```javascript
const pool = require('../config/database');

class Student {
  static async getAll() {
    const [rows] = await pool.query('SELECT * FROM students');
    return rows;
  }
  // ... các method khác
}
```

### 4. Thêm async/await vào controllers
```javascript
exports.getAllStudents = async (req, res) => {
  const students = await Student.getAll();
  // ...
};
```

## 🛠️ VALIDATION PATTERNS

### Email
```javascript
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailRegex.test(email)) {
  return res.status(400).json({
    success: false,
    message: 'Email không hợp lệ'
  });
}
```

### Age Range
```javascript
if (isNaN(age) || age < 16 || age > 100) {
  return res.status(400).json({
    success: false,
    message: 'Tuổi phải là số từ 16 đến 100'
  });
}
```

### Required Fields
```javascript
if (!name || !email || !age || !major) {
  return res.status(400).json({
    success: false,
    message: 'Thiếu thông tin bắt buộc',
    required: ['name', 'email', 'age', 'major']
  });
}
```

### Phone Number (10 digits)
```javascript
if (phone && !/^[0-9]{10}$/.test(phone)) {
  return res.status(400).json({
    success: false,
    message: 'Số điện thoại phải có 10 chữ số'
  });
}
```

## 📂 CẤU TRÚC FILE QUAN TRỌNG

```
├── server.js                    # Entry point, khởi động server
├── routes/studentRoutes.js      # Định nghĩa endpoints
├── controllers/studentController.js  # Logic xử lý
├── models/studentModel.js       # Tương tác database
└── public/                      # Frontend files
```

## 🔧 THÊM TRƯỜNG MỚI - 4 BƯỚC

1. **Model**: Thêm vào dữ liệu mẫu và methods
2. **Controller**: Thêm vào validation và CRUD operations
3. **HTML**: Thêm input field và table column
4. **JavaScript**: Cập nhật displayStudents, handleSubmit, editStudent

## 🧪 TEST NHANH VỚI CURL

```bash
# GET all
curl http://localhost:3000/api/students

# GET by ID
curl http://localhost:3000/api/students/1

# POST create
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@ex.com","age":20,"major":"CS"}'

# PUT update
curl -X PUT http://localhost:3000/api/students/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated"}'

# DELETE
curl -X DELETE http://localhost:3000/api/students/1
```

## ⚡ TIPS ĐIỂM CAO

✅ **Validation đầy đủ**: Kiểm tra tất cả input
✅ **HTTP codes chính xác**: 200, 201, 400, 404, 500
✅ **Response nhất quán**: Luôn có success, message, data
✅ **Error handling**: Try-catch ở mọi function
✅ **Code sạch**: Comment rõ ràng, cấu trúc tốt
✅ **Test kỹ**: Test tất cả trường hợp edge case

## 🚨 LỖI THƯỜNG GẶP

### 1. Quên parseInt cho ID
```javascript
// SAI
const id = req.params.id;

// ĐÚNG
const id = parseInt(req.params.id);
```

### 2. Quên async/await với database
```javascript
// SAI
const students = Student.getAll();

// ĐÚNG
const students = await Student.getAll();
```

### 3. Không kiểm tra null/undefined
```javascript
// SAI
const student = Student.getById(id);
res.json(student);

// ĐÚNG
const student = Student.getById(id);
if (!student) {
  return res.status(404).json({...});
}
res.json(student);
```

### 4. Sai HTTP status code
```javascript
// SAI - Dùng 200 cho create
res.status(200).json({...});

// ĐÚNG - Dùng 201 cho create
res.status(201).json({...});
```

## 📚 TÀI LIỆU THAM KHẢO

- **HUONG_DAN_CHI_TIET.md**: API documentation đầy đủ
- **THAY_DOI_DATABASE.md**: Hướng dẫn đổi MySQL/MongoDB/PostgreSQL
- **THAY_DOI_SCHEMA.md**: Hướng dẫn thêm/sửa/xóa trường
- **TEST_API.md**: Hướng dẫn test với Postman/cURL
- **TINH_HUONG_DAC_BIET.md**: Xử lý các yêu cầu đặc biệt

## 🎯 CHECKLIST TRƯỚC KHI NỘP BÀI

- [ ] Server chạy được (npm start)
- [ ] Test tất cả 5 endpoints
- [ ] Validation hoạt động đúng
- [ ] HTTP status codes chính xác
- [ ] Response format nhất quán
- [ ] Error handling đầy đủ
- [ ] Code có comment rõ ràng
- [ ] Không có lỗi console
- [ ] Frontend hoạt động tốt
- [ ] Database connection ổn định (nếu có)

---

**Chúc bạn thi tốt! 🎉**
