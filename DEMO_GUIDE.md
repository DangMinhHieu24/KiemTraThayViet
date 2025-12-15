# HƯỚNG DẪN DEMO DỰ ÁN

## Cách chạy project

```bash
# 1. Cài đặt dependencies
npm install

# 2. Chạy server
npm start

# 3. Mở trình duyệt
http://localhost:3000
```

## Test API bằng Postman

### 1. GET - Lấy danh sách
```
GET http://localhost:3000/api/students
```

### 2. POST - Thêm sinh viên
```
POST http://localhost:3000/api/students
Content-Type: application/json

{
  "name": "Nguyễn Văn Test",
  "email": "test@example.com", 
  "age": 20,
  "major": "Công nghệ thông tin"
}
```

### 3. PUT - Cập nhật
```
PUT http://localhost:3000/api/students/1
Content-Type: application/json

{
  "name": "Tên đã sửa",
  "age": 22
}
```

### 4. DELETE - Xóa
```
DELETE http://localhost:3000/api/students/1
```

## Test Frontend

1. Mở http://localhost:3000
2. Thêm sinh viên qua form
3. Click "Sửa" để edit
4. Click "Xóa" để delete
5. Kiểm tra danh sách tự động cập nhật

## Kết quả mong đợi

- ✅ Server chạy không lỗi
- ✅ API trả về JSON đúng format
- ✅ Frontend hiển thị và tương tác được
- ✅ CRUD operations hoạt động đầy đủ