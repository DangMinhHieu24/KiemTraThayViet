# CÁC TÌNH HUỐNG ĐẶC BIỆT VÀ CÁCH XỬ LÝ

## 🎯 TÌNH HUỐNG 1: Giảng viên yêu cầu thêm PHÂN TRANG

### Cập nhật Controller (controllers/studentController.js)
```javascript
exports.getAllStudents = (req, res) => {
  try {
    // Lấy query parameters
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const allStudents = Student.getAll();
    const total = allStudents.length;
    const students = allStudents.slice(skip, skip + limit);

    res.status(200).json({
      success: true,
      count: students.length,
      total: total,
      page: page,
      totalPages: Math.ceil(total / limit),
      data: students
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi khi lấy danh sách sinh viên',
      error: error.message
    });
  }
};
```

### Sử dụng:
```
GET /api/students?page=1&limit=10
GET /api/students?page=2&limit=5
```

---

## 🎯 TÌNH HUỐNG 2: Giảng viên yêu cầu TÌM KIẾM

### Cập nhật Controller
```javascript
exports.searchStudents = (req, res) => {
  try {
    const { name, email, major } = req.query;
    let students = Student.getAll();

    // Tìm kiếm theo tên
    if (name) {
      students = students.filter(s => 
        s.name.toLowerCase().includes(name.toLowerCase())
      );
    }

    // Tìm kiếm theo email
    if (email) {
      students = students.filter(s => 
        s.email.toLowerCase().includes(email.toLowerCase())
      );
    }

    // Tìm kiếm theo ngành
    if (major) {
      students = students.filter(s => 
        s.major.toLowerCase().includes(major.toLowerCase())
      );
    }

    res.status(200).json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi khi tìm kiếm sinh viên',
      error: error.message
    });
  }
};
```

### Thêm route (routes/studentRoutes.js)
```javascript
router.get('/students/search', studentController.searchStudents);
```

### Sử dụng:
```
GET /api/students/search?name=Nguyen
GET /api/students/search?major=CNTT
GET /api/students/search?name=Van&major=CNTT
```

---

## 🎯 TÌNH HUỐNG 3: Giảng viên yêu cầu SẮP XẾP

### Cập nhật Controller
```javascript
exports.getAllStudents = (req, res) => {
  try {
    let students = Student.getAll();
    
    // Lấy tham số sắp xếp
    const sortBy = req.query.sortBy || 'id';
    const order = req.query.order || 'asc';

    // Sắp xếp
    students.sort((a, b) => {
      if (order === 'asc') {
        return a[sortBy] > b[sortBy] ? 1 : -1;
      } else {
        return a[sortBy] < b[sortBy] ? 1 : -1;
      }
    });

    res.status(200).json({
      success: true,
      count: students.length,
      data: students
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi khi lấy danh sách sinh viên',
      error: error.message
    });
  }
};
```

### Sử dụng:
```
GET /api/students?sortBy=name&order=asc
GET /api/students?sortBy=age&order=desc
```

---

## 🎯 TÌNH HUỐNG 4: Giảng viên yêu cầu KIỂM TRA TRÙNG EMAIL

### Cập nhật Model (models/studentModel.js)
```javascript
class Student {
  // Thêm method kiểm tra email tồn tại
  static emailExists(email, excludeId = null) {
    return students.some(s => 
      s.email === email && s.id !== excludeId
    );
  }

  // ... các method khác
}
```

### Cập nhật Controller
```javascript
exports.createStudent = (req, res) => {
  try {
    const { name, email, age, major } = req.body;

    // Kiểm tra email đã tồn tại
    if (Student.emailExists(email)) {
      return res.status(400).json({
        success: false,
        message: 'Email đã được sử dụng'
      });
    }

    // ... rest of code
  } catch (error) {
    // ...
  }
};

exports.updateStudent = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { email } = req.body;

    // Kiểm tra email đã tồn tại (trừ chính nó)
    if (email && Student.emailExists(email, id)) {
      return res.status(400).json({
        success: false,
        message: 'Email đã được sử dụng'
      });
    }

    // ... rest of code
  } catch (error) {
    // ...
  }
};
```

---

## 🎯 TÌNH HUỐNG 5: Giảng viên yêu cầu THỐNG KÊ

### Thêm Controller mới
```javascript
exports.getStatistics = (req, res) => {
  try {
    const students = Student.getAll();
    
    // Tổng số sinh viên
    const total = students.length;
    
    // Tuổi trung bình
    const avgAge = students.reduce((sum, s) => sum + s.age, 0) / total;
    
    // Thống kê theo ngành
    const majorStats = {};
    students.forEach(s => {
      majorStats[s.major] = (majorStats[s.major] || 0) + 1;
    });
    
    // Sinh viên trẻ nhất và lớn nhất
    const ages = students.map(s => s.age);
    const minAge = Math.min(...ages);
    const maxAge = Math.max(...ages);

    res.status(200).json({
      success: true,
      data: {
        total,
        avgAge: avgAge.toFixed(2),
        minAge,
        maxAge,
        majorStats
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi khi lấy thống kê',
      error: error.message
    });
  }
};
```

### Thêm route
```javascript
router.get('/students/statistics', studentController.getStatistics);
```

---

## 🎯 TÌNH HUỐNG 6: Giảng viên yêu cầu XÓA NHIỀU SINH VIÊN

### Thêm method vào Model
```javascript
static deleteMultiple(ids) {
  const deletedIds = [];
  ids.forEach(id => {
    const index = students.findIndex(s => s.id === id);
    if (index !== -1) {
      students.splice(index, 1);
      deletedIds.push(id);
    }
  });
  return deletedIds;
}
```

### Thêm Controller
```javascript
exports.deleteMultipleStudents = (req, res) => {
  try {
    const { ids } = req.body;

    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Danh sách ID không hợp lệ'
      });
    }

    const deletedIds = Student.deleteMultiple(ids);

    res.status(200).json({
      success: true,
      message: `Đã xóa ${deletedIds.length} sinh viên`,
      deletedIds
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi khi xóa sinh viên',
      error: error.message
    });
  }
};
```

### Thêm route
```javascript
router.post('/students/delete-multiple', studentController.deleteMultipleStudents);
```

### Sử dụng:
```json
POST /api/students/delete-multiple
{
  "ids": [1, 2, 3]
}
```

---

## 🎯 TÌNH HUỐNG 7: Giảng viên yêu cầu EXPORT/IMPORT CSV

### Export CSV
```javascript
exports.exportCSV = (req, res) => {
  try {
    const students = Student.getAll();
    
    // Tạo CSV header
    let csv = 'ID,Name,Email,Age,Major\n';
    
    // Thêm dữ liệu
    students.forEach(s => {
      csv += `${s.id},"${s.name}","${s.email}",${s.age},"${s.major}"\n`;
    });

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=students.csv');
    res.status(200).send(csv);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi khi export CSV',
      error: error.message
    });
  }
};
```

---

## 🎯 TÌNH HUỐNG 8: Giảng viên thay đổi RESPONSE FORMAT

### Ví dụ: Không dùng wrapper object

#### TRƯỚC:
```json
{
  "success": true,
  "data": {...}
}
```

#### SAU:
```json
{
  "id": 1,
  "name": "...",
  ...
}
```

### Cách thay đổi:
Trong tất cả Controller, thay:
```javascript
res.status(200).json({
  success: true,
  data: student
});
```

Thành:
```javascript
res.status(200).json(student);
```

---

## 🎯 TÌNH HUỐNG 9: Giảng viên yêu cầu AUTHENTICATION

### Thêm middleware (middleware/auth.js)
```javascript
const authenticate = (req, res, next) => {
  const token = req.headers['authorization'];
  
  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Không có token xác thực'
    });
  }

  // Kiểm tra token (đơn giản)
  if (token !== 'Bearer secret-token-123') {
    return res.status(403).json({
      success: false,
      message: 'Token không hợp lệ'
    });
  }

  next();
};

module.exports = authenticate;
```

### Áp dụng vào routes
```javascript
const authenticate = require('../middleware/auth');

// Bảo vệ các route
router.post('/students', authenticate, studentController.createStudent);
router.put('/students/:id', authenticate, studentController.updateStudent);
router.delete('/students/:id', authenticate, studentController.deleteStudent);
```

---

## 📝 CHECKLIST XỬ LÝ TÌNH HUỐNG MỚI

- [ ] Đọc kỹ yêu cầu của giảng viên
- [ ] Xác định cần thay đổi ở đâu (Model/Controller/Route)
- [ ] Implement từng bước nhỏ
- [ ] Test từng chức năng mới
- [ ] Đảm bảo không làm hỏng chức năng cũ
- [ ] Cập nhật validation nếu cần
- [ ] Cập nhật error handling
- [ ] Test lại toàn bộ hệ thống
