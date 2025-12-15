# HƯỚNG DẪN TEST API

## 🧪 PHƯƠNG PHÁP 1: SỬ DỤNG POSTMAN

### Bước 1: Tải Postman
- Tải từ: https://www.postman.com/downloads/
- Hoặc dùng Postman Web

### Bước 2: Test từng endpoint

#### 1. GET All Students
```
Method: GET
URL: http://localhost:3000/api/students
```
Kết quả mong đợi: Status 200, danh sách sinh viên

#### 2. GET Student by ID
```
Method: GET
URL: http://localhost:3000/api/students/1
```
Kết quả mong đợi: Status 200, thông tin sinh viên ID 1

#### 3. POST Create Student
```
Method: POST
URL: http://localhost:3000/api/students
Headers: Content-Type: application/json
Body (raw JSON):
{
  "name": "Test Student",
  "email": "test@example.com",
  "age": 20,
  "major": "Computer Science"
}
```
Kết quả mong đợi: Status 201, sinh viên mới được tạo

#### 4. PUT Update Student
```
Method: PUT
URL: http://localhost:3000/api/students/1
Headers: Content-Type: application/json
Body (raw JSON):
{
  "name": "Updated Name",
  "age": 21
}
```
Kết quả mong đợi: Status 200, thông tin đã cập nhật

#### 5. DELETE Student
```
Method: DELETE
URL: http://localhost:3000/api/students/1
```
Kết quả mong đợi: Status 200, message xóa thành công

---

## 🧪 PHƯƠNG PHÁP 2: SỬ DỤNG CURL (Command Line)

### 1. GET All Students
```bash
curl http://localhost:3000/api/students
```

### 2. GET Student by ID
```bash
curl http://localhost:3000/api/students/1
```

### 3. POST Create Student
```bash
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Test Student\",\"email\":\"test@example.com\",\"age\":20,\"major\":\"Computer Science\"}"
```

### 4. PUT Update Student
```bash
curl -X PUT http://localhost:3000/api/students/1 \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Updated Name\",\"age\":21}"
```

### 5. DELETE Student
```bash
curl -X DELETE http://localhost:3000/api/students/1
```

---

## 🧪 PHƯƠNG PHÁP 3: SỬ DỤNG FRONTEND

1. Mở http://localhost:3000
2. Thử thêm sinh viên mới
3. Thử sửa thông tin
4. Thử xóa sinh viên
5. Kiểm tra console (F12) để xem request/response

---

## ✅ TEST CASES QUAN TRỌNG

### Test Case 1: Validation - Thiếu trường bắt buộc
```json
POST /api/students
{
  "name": "Test"
}
```
Kết quả mong đợi: Status 400, message "Thiếu thông tin bắt buộc"

### Test Case 2: Validation - Email không hợp lệ
```json
POST /api/students
{
  "name": "Test",
  "email": "invalid-email",
  "age": 20,
  "major": "CS"
}
```
Kết quả mong đợi: Status 400, message "Email không hợp lệ"

### Test Case 3: Validation - Tuổi ngoài phạm vi
```json
POST /api/students
{
  "name": "Test",
  "email": "test@example.com",
  "age": 150,
  "major": "CS"
}
```
Kết quả mong đợi: Status 400, message "Tuổi phải là số từ 16 đến 100"

### Test Case 4: Not Found
```
GET /api/students/999
```
Kết quả mong đợi: Status 404, message "Không tìm thấy sinh viên"

### Test Case 5: Invalid ID
```
GET /api/students/abc
```
Kết quả mong đợi: Status 400, message "ID không hợp lệ"

---

## 📊 BẢNG KIỂM TRA

| Endpoint | Method | Test Case | Status | Message |
|----------|--------|-----------|--------|---------|
| /api/students | GET | Lấy tất cả | 200 | Success |
| /api/students/1 | GET | Lấy theo ID | 200 | Success |
| /api/students/999 | GET | ID không tồn tại | 404 | Not found |
| /api/students/abc | GET | ID không hợp lệ | 400 | Invalid ID |
| /api/students | POST | Tạo hợp lệ | 201 | Created |
| /api/students | POST | Thiếu trường | 400 | Missing fields |
| /api/students | POST | Email sai | 400 | Invalid email |
| /api/students | POST | Age sai | 400 | Invalid age |
| /api/students/1 | PUT | Cập nhật hợp lệ | 200 | Updated |
| /api/students/999 | PUT | ID không tồn tại | 404 | Not found |
| /api/students/1 | DELETE | Xóa hợp lệ | 200 | Deleted |
| /api/students/999 | DELETE | ID không tồn tại | 404 | Not found |
