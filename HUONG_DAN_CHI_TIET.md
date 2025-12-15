# HƯỚNG DẪN CHI TIẾT - HỆ THỐNG QUẢN LÝ SINH VIÊN

## 📋 MỤC LỤC
1. [Cài đặt và chạy dự án](#cài-đặt)
2. [Cấu trúc dự án](#cấu-trúc)
3. [API Documentation](#api-documentation)
4. [Thay đổi Database](#thay-đổi-database)
5. [Thay đổi Schema](#thay-đổi-schema)
6. [Xử lý lỗi](#xử-lý-lỗi)
7. [Test API](#test-api)

---

## 🚀 CÀI ĐẶT

### Bước 1: Cài đặt Node.js
- Tải Node.js từ: https://nodejs.org/
- Kiểm tra: `node --version` và `npm --version`

### Bước 2: Cài đặt dependencies
```bash
npm install
```

### Bước 3: Chạy server
```bash
npm start
```
Hoặc chạy với nodemon (tự động restart):
```bash
npm run dev
```

### Bước 4: Truy cập
- Frontend: http://localhost:3000
- API: http://localhost:3000/api/students

---

## 📁 CẤU TRÚC DỰ ÁN

```
student-management-api/
├── controllers/
│   └── studentController.js    # Xử lý logic nghiệp vụ
├── models/
│   └── studentModel.js         # Tương tác với database
├── routes/
│   └── studentRoutes.js        # Định nghĩa các endpoint
├── public/
│   ├── index.html              # Giao diện người dùng
│   ├── app.js                  # JavaScript frontend
│   └── style.css               # CSS styling
├── server.js                   # Entry point
└── package.json                # Dependencies
```

---

## 📡 API DOCUMENTATION

### 1. GET /api/students
**Mô tả:** Lấy danh sách tất cả sinh viên

**Request:**
```http
GET http://localhost:3000/api/students
```

**Response Success (200):**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "id": 1,
      "name": "Nguyễn Văn A",
      "email": "vana@example.com",
      "age": 20,
      "major": "Công nghệ thông tin"
    }
  ]
}
```

**Response Error (500):**
```json
{
  "success": false,
  "message": "Lỗi khi lấy danh sách sinh viên",
  "error": "Chi tiết lỗi"
}
```

---

### 2. GET /api/students/{id}
**Mô tả:** Lấy thông tin một sinh viên theo ID

**Request:**
```http
GET http://localhost:3000/api/students/1
```

**Response Success (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Nguyễn Văn A",
    "email": "vana@example.com",
    "age": 20,
    "major": "Công nghệ thông tin"
  }
}
```

**Response Error (400 - Bad Request):**
```json
{
  "success": false,
  "message": "ID không hợp lệ"
}
```

**Response Error (404 - Not Found):**
```json
{
  "success": false,
  "message": "Không tìm thấy sinh viên với ID: 1"
}
```

---

### 3. POST /api/students
**Mô tả:** Thêm sinh viên mới

**Request:**
```http
POST http://localhost:3000/api/students
Content-Type: application/json

{
  "name": "Phạm Văn D",
  "email": "vand@example.com",
  "age": 19,
  "major": "An toàn thông tin"
}
```

**Response Success (201):**
```json
{
  "success": true,
  "message": "Thêm sinh viên thành công",
  "data": {
    "id": 4,
    "name": "Phạm Văn D",
    "email": "vand@example.com",
    "age": 19,
    "major": "An toàn thông tin"
  }
}
```

**Response Error (400 - Validation Error):**
```json
{
  "success": false,
  "message": "Thiếu thông tin bắt buộc",
  "required": ["name", "email", "age", "major"]
}
```

```json
{
  "success": false,
  "message": "Email không hợp lệ"
}
```

```json
{
  "success": false,
  "message": "Tuổi phải là số từ 16 đến 100"
}
```

---

### 4. PUT /api/students/{id}
**Mô tả:** Cập nhật thông tin sinh viên

**Request:**
```http
PUT http://localhost:3000/api/students/1
Content-Type: application/json

{
  "name": "Nguyễn Văn A Updated",
  "email": "vana.new@example.com",
  "age": 21,
  "major": "Công nghệ thông tin"
}
```

**Lưu ý:** Có thể cập nhật một hoặc nhiều trường

**Response Success (200):**
```json
{
  "success": true,
  "message": "Cập nhật sinh viên thành công",
  "data": {
    "id": 1,
    "name": "Nguyễn Văn A Updated",
    "email": "vana.new@example.com",
    "age": 21,
    "major": "Công nghệ thông tin"
  }
}
```

**Response Error (404):**
```json
{
  "success": false,
  "message": "Không tìm thấy sinh viên với ID: 1"
}
```

---

### 5. DELETE /api/students/{id}
**Mô tả:** Xóa sinh viên theo ID

**Request:**
```http
DELETE http://localhost:3000/api/students/1
```

**Response Success (200):**
```json
{
  "success": true,
  "message": "Xóa sinh viên thành công"
}
```

**Response Error (404):**
```json
{
  "success": false,
  "message": "Không tìm thấy sinh viên với ID: 1"
}
```

---

## 🔄 MÃ LỖI HTTP

| Mã lỗi | Ý nghĩa | Khi nào xảy ra |
|--------|---------|----------------|
| 200 | OK | Request thành công |
| 201 | Created | Tạo mới thành công |
| 400 | Bad Request | Dữ liệu không hợp lệ |
| 404 | Not Found | Không tìm thấy resource |
| 500 | Internal Server Error | Lỗi server |

---

## 💡 GỢI Ý ĐIỂM CAO

### 1. Validation đầy đủ
- Kiểm tra tất cả trường bắt buộc
- Validate format email
- Validate range của age
- Trả về message lỗi rõ ràng

### 2. Response format nhất quán
- Luôn có trường `success`
- Có `message` mô tả kết quả
- Có `data` chứa dữ liệu

### 3. HTTP Status Code chính xác
- 200 cho GET, PUT, DELETE thành công
- 201 cho POST thành công
- 400 cho validation error
- 404 cho not found
- 500 cho server error

### 4. Code structure rõ ràng
- Tách biệt routes, controllers, models
- Dễ bảo trì và mở rộng
- Comment đầy đủ

### 5. Error handling tốt
- Try-catch ở mọi function
- Log lỗi chi tiết
- Không để server crash
