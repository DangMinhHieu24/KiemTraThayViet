# 🎓 HỆ THỐNG QUẢN LÝ SINH VIÊN - RESTful API

Dự án RESTful API hoàn chỉnh cho hệ thống quản lý sinh viên với giao diện web đơn giản.

## 📚 TÀI LIỆU HƯỚNG DẪN

1. **HUONG_DAN_CHI_TIET.md** - Hướng dẫn chi tiết về API, cài đặt, sử dụng
2. **THAY_DOI_DATABASE.md** - Hướng dẫn thay đổi sang MySQL, MongoDB, PostgreSQL
3. **THAY_DOI_SCHEMA.md** - Hướng dẫn thay đổi cấu trúc dữ liệu
4. **TEST_API.md** - Hướng dẫn test API với Postman, cURL

## 🚀 CÁCH CHẠY NHANH

```bash
# 1. Cài đặt dependencies
npm install

# 2. Chạy server
npm start

# 3. Truy cập
# Frontend: http://localhost:3000
# API: http://localhost:3000/api/students
```

## 📡 API ENDPOINTS

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| GET | /api/students | Lấy danh sách tất cả sinh viên |
| GET | /api/students/{id} | Lấy thông tin một sinh viên |
| POST | /api/students | Thêm sinh viên mới |
| PUT | /api/students/{id} | Cập nhật thông tin sinh viên |
| DELETE | /api/students/{id} | Xóa sinh viên |

## 📋 SCHEMA SINH VIÊN

```json
{
  "id": 1,
  "name": "Nguyễn Văn A",
  "email": "vana@example.com",
  "age": 20,
  "major": "Công nghệ thông tin"
}
```

## 🔧 CẤU TRÚC DỰ ÁN

```
├── controllers/          # Logic xử lý nghiệp vụ
├── models/              # Tương tác với database
├── routes/              # Định nghĩa API endpoints
├── public/              # Frontend (HTML, CSS, JS)
├── server.js            # Entry point
└── package.json         # Dependencies
```

## 💡 TÍNH NĂNG

✅ RESTful API đầy đủ CRUD operations
✅ Validation dữ liệu đầu vào
✅ Error handling với HTTP status codes chuẩn
✅ Response format JSON nhất quán
✅ Giao diện web đơn giản để test
✅ Dễ dàng thay đổi database (MySQL, MongoDB, PostgreSQL)
✅ Code structure rõ ràng, dễ bảo trì

## 🎯 CHUẨN BỊ CHO BÀI KIỂM TRA

1. Đọc kỹ **HUONG_DAN_CHI_TIET.md** để hiểu API
2. Đọc **THAY_DOI_DATABASE.md** để biết cách đổi database
3. Đọc **THAY_DOI_SCHEMA.md** để biết cách thay đổi cấu trúc
4. Thực hành test API theo **TEST_API.md**
5. Chạy thử và test tất cả chức năng

## 📞 MÃ LỖI HTTP

- **200 OK** - Request thành công
- **201 Created** - Tạo mới thành công
- **400 Bad Request** - Dữ liệu không hợp lệ
- **404 Not Found** - Không tìm thấy resource
- **500 Internal Server Error** - Lỗi server

## 🔄 THAY ĐỔI DATABASE

Khi giảng viên cho database mới, chỉ cần:
1. Cài đặt driver (mysql2, mongoose, pg)
2. Tạo file config/database.js
3. Cập nhật models/studentModel.js
4. Thêm async/await vào controllers

Chi tiết xem file **THAY_DOI_DATABASE.md**

## ⚡ TIPS ĐẠT ĐIỂM CAO

- ✅ Validation đầy đủ và chính xác
- ✅ HTTP status codes đúng chuẩn
- ✅ Response format nhất quán
- ✅ Error handling tốt
- ✅ Code sạch, có comment
- ✅ Test kỹ tất cả trường hợp

---

**Chúc bạn làm bài tốt! 🎉**
