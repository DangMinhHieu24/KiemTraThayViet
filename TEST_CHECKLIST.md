# CHECKLIST TEST ĐỂ CHẮC CHẮN 10 ĐIỂM

## ✅ TRƯỚC KHI NỘP BÀI

### 1. Test Server Startup
```bash
npm install
npm start
# ✅ Server chạy không lỗi
# ✅ Hiển thị: "Server đang chạy tại: http://localhost:3000"
```

### 2. Test API Endpoints (7 điểm)

#### GET /api/students
```bash
# Postman: GET http://localhost:3000/api/students
# ✅ Status: 200
# ✅ Response: { success: true, count: 3, data: [...] }
```

#### GET /api/students/:id  
```bash
# Test ID hợp lệ
GET http://localhost:3000/api/students/1
# ✅ Status: 200, trả về thông tin sinh viên

# Test ID không tồn tại
GET http://localhost:3000/api/students/999  
# ✅ Status: 404, message: "Không tìm thấy"

# Test ID không hợp lệ
GET http://localhost:3000/api/students/abc
# ✅ Status: 400, message: "ID không hợp lệ"
```

#### POST /api/students
```bash
# Test data hợp lệ
POST http://localhost:3000/api/students
Content-Type: application/json
{
  "name": "Test Student",
  "email": "test@example.com",
  "age": 20,
  "major": "IT"
}
# ✅ Status: 201, trả về sinh viên mới có ID

# Test thiếu data
POST http://localhost:3000/api/students
{
  "name": "Test"
}
# ✅ Status: 400, message: "Thiếu thông tin bắt buộc"

# Test email sai format
POST http://localhost:3000/api/students
{
  "name": "Test",
  "email": "invalid-email",
  "age": 20,
  "major": "IT"
}
# ✅ Status: 400, message: "Email không hợp lệ"

# Test tuổi không hợp lệ
POST http://localhost:3000/api/students
{
  "name": "Test",
  "email": "test@example.com", 
  "age": 15,
  "major": "IT"
}
# ✅ Status: 400, message: "Tuổi phải là số từ 16 đến 100"
```

#### PUT /api/students/:id
```bash
# Test cập nhật hợp lệ
PUT http://localhost:3000/api/students/1
{
  "name": "Tên đã sửa",
  "age": 22
}
# ✅ Status: 200, trả về sinh viên đã cập nhật

# Test ID không tồn tại
PUT http://localhost:3000/api/students/999
{
  "name": "Test"
}
# ✅ Status: 404, message: "Không tìm thấy"
```

#### DELETE /api/students/:id
```bash
# Test xóa hợp lệ
DELETE http://localhost:3000/api/students/2
# ✅ Status: 200, message: "Xóa sinh viên thành công"

# Test ID không tồn tại  
DELETE http://localhost:3000/api/students/999
# ✅ Status: 404, message: "Không tìm thấy"
```

### 3. Test Frontend (3 điểm)

#### Mở Browser
```bash
# Truy cập: http://localhost:3000
# ✅ Trang load được, không lỗi console
# ✅ Hiển thị form và bảng sinh viên
```

#### Test Danh sách sinh viên
```bash
# ✅ Bảng hiển thị danh sách từ API
# ✅ Có đủ cột: ID, Họ tên, Email, Tuổi, Ngành học, Thao tác
# ✅ Có nút Sửa/Xóa trên mỗi row
```

#### Test Form thêm sinh viên
```bash
# Điền form đầy đủ:
# - Họ tên: "Sinh viên test"
# - Email: "test@example.com"  
# - Tuổi: 20
# - Ngành học: "CNTT"
# Click "Thêm sinh viên"

# ✅ Hiển thị thông báo thành công
# ✅ Sinh viên mới xuất hiện trong bảng
# ✅ Form được reset về trống
```

#### Test Validation form
```bash
# Điền form thiếu email, click submit
# ✅ Browser validation hiển thị lỗi

# Điền email sai format (vd: "abc"), click submit  
# ✅ Browser validation hiển thị lỗi

# Điền tuổi < 16 hoặc > 100, click submit
# ✅ Browser validation hiển thị lỗi
```

#### Test Chức năng Sửa
```bash
# Click nút "Sửa" trên bảng
# ✅ Form tự động fill data sinh viên
# ✅ Tiêu đề đổi thành "Cập nhật thông tin sinh viên"
# ✅ Nút submit đổi thành "Cập nhật"
# ✅ Hiện nút "Hủy"

# Sửa thông tin và click "Cập nhật"
# ✅ Hiển thị thông báo thành công
# ✅ Data trong bảng được cập nhật
# ✅ Form reset về chế độ thêm mới
```

#### Test Chức năng Xóa
```bash
# Click nút "Xóa" trên bảng
# ✅ Hiển thị confirm dialog "Bạn có chắc muốn xóa..."
# Click "OK"
# ✅ Hiển thị thông báo thành công
# ✅ Sinh viên biến mất khỏi bảng

# Click nút "Xóa" và click "Cancel"
# ✅ Không xóa, sinh viên vẫn còn
```

#### Test Nút Hủy
```bash
# Click "Sửa" một sinh viên
# Click nút "Hủy"
# ✅ Form reset về chế độ thêm mới
# ✅ Tiêu đề về "Thêm sinh viên mới"
# ✅ Nút "Hủy" bị ẩn
```

## 🎯 ĐIỂM SỐ THEO CHECKLIST

| Mục | Số lượng test | Điểm nếu pass hết |
|-----|---------------|-------------------|
| Server startup | 1 | 0.5 |
| GET /students | 1 | 1.0 |
| GET /students/:id | 3 | 1.5 |
| POST /students | 4 | 1.5 |
| PUT /students/:id | 2 | 1.5 |
| DELETE /students/:id | 2 | 1.0 |
| JSON format | All APIs | 0.5 |
| HTTP status codes | All APIs | 0.5 |
| Frontend list | 3 | 1.0 |
| Frontend form | 6 | 1.0 |
| Frontend CRUD | 4 | 1.0 |
| **TỔNG** | **27 tests** | **10.0** |

## 🚨 LƯU Ý QUAN TRỌNG

- **Nếu 1 test fail → mất điểm tương ứng**
- **Server không chạy được → 0 điểm**
- **API không trả về JSON → mất điểm format**
- **Frontend không connect API → mất điểm frontend**

## ✅ CÁCH ĐẢM BẢO 10 ĐIỂM

1. **Chạy hết checklist này trước khi nộp**
2. **Fix tất cả lỗi phát hiện được**
3. **Test trên máy khác (nếu có thể)**
4. **Chuẩn bị demo cho thầy**