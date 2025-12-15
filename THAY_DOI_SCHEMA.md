# HƯỚNG DẪN THAY ĐỔI SCHEMA/CẤU TRÚC DỮ LIỆU

## 📌 TÌNH HUỐNG: Giảng viên thay đổi cấu trúc bảng sinh viên

---

## 🔄 TÌNH HUỐNG 1: THÊM TRƯỜNG MỚI

### Ví dụ: Thêm trường `phone` (số điện thoại) và `address` (địa chỉ)

### Bước 1: Cập nhật Model (models/studentModel.js)
```javascript
// Thêm vào dữ liệu mẫu
let students = [
  { 
    id: 1, 
    name: 'Nguyễn Văn A', 
    email: 'vana@example.com', 
    age: 20, 
    major: 'Công nghệ thông tin',
    phone: '0123456789',      // THÊM MỚI
    address: 'Hà Nội'         // THÊM MỚI
  }
];

// Cập nhật method create
static create(studentData) {
  const newStudent = {
    id: nextId++,
    ...studentData,
    phone: studentData.phone || '',      // THÊM MỚI
    address: studentData.address || ''   // THÊM MỚI
  };
  students.push(newStudent);
  return newStudent;
}
```

### Bước 2: Cập nhật Controller (controllers/studentController.js)
```javascript
exports.createStudent = (req, res) => {
  try {
    const { name, email, age, major, phone, address } = req.body; // THÊM phone, address

    // Validation cơ bản
    if (!name || !email || !age || !major) {
      return res.status(400).json({
        success: false,
        message: 'Thiếu thông tin bắt buộc',
        required: ['name', 'email', 'age', 'major']
      });
    }

    // Validation phone (nếu bắt buộc)
    if (phone && !/^[0-9]{10}$/.test(phone)) {
      return res.status(400).json({
        success: false,
        message: 'Số điện thoại phải có 10 chữ số'
      });
    }

    const newStudent = Student.create({ 
      name, email, age: parseInt(age), major, 
      phone, address  // THÊM MỚI
    });

    res.status(201).json({
      success: true,
      message: 'Thêm sinh viên thành công',
      data: newStudent
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Lỗi khi thêm sinh viên',
      error: error.message
    });
  }
};

// Tương tự cho updateStudent
exports.updateStudent = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { name, email, age, major, phone, address } = req.body; // THÊM

    // Validation phone nếu có
    if (phone && !/^[0-9]{10}$/.test(phone)) {
      return res.status(400).json({
        success: false,
        message: 'Số điện thoại phải có 10 chữ số'
      });
    }

    const updatedStudent = Student.update(id, { 
      name, email, age: age ? parseInt(age) : undefined, major,
      phone, address  // THÊM MỚI
    });

    // ... rest of code
  } catch (error) {
    // ...
  }
};
```

### Bước 3: Cập nhật Frontend (public/index.html)
```html
<!-- Thêm vào form -->
<div class="form-group">
    <label>Số điện thoại:</label>
    <input type="tel" id="phone" pattern="[0-9]{10}">
</div>
<div class="form-group">
    <label>Địa chỉ:</label>
    <input type="text" id="address">
</div>

<!-- Thêm vào table header -->
<th>Số điện thoại</th>
<th>Địa chỉ</th>
```

### Bước 4: Cập nhật Frontend JavaScript (public/app.js)
```javascript
// Trong displayStudents function
const row = `
    <tr>
        <td>${student.id}</td>
        <td>${student.name}</td>
        <td>${student.email}</td>
        <td>${student.age}</td>
        <td>${student.major}</td>
        <td>${student.phone || 'N/A'}</td>        <!-- THÊM -->
        <td>${student.address || 'N/A'}</td>      <!-- THÊM -->
        <td>
            <button class="action-btn edit-btn" onclick="editStudent(${student.id})">Sửa</button>
            <button class="action-btn delete-btn" onclick="deleteStudent(${student.id})">Xóa</button>
        </td>
    </tr>
`;

// Trong handleSubmit function
const studentData = {
  name: document.getElementById('name').value,
  email: document.getElementById('email').value,
  age: parseInt(document.getElementById('age').value),
  major: document.getElementById('major').value,
  phone: document.getElementById('phone').value,      // THÊM
  address: document.getElementById('address').value   // THÊM
};

// Trong editStudent function
document.getElementById('phone').value = student.phone || '';      // THÊM
document.getElementById('address').value = student.address || '';  // THÊM

// Trong resetForm function - không cần thay đổi vì dùng form.reset()
```

---

## 🔄 TÌNH HUỐNG 2: ĐỔI TÊN TRƯỜNG

### Ví dụ: Đổi `major` thành `department` (khoa)

### Bước 1: Tìm và thay thế trong Model
```javascript
// Tìm tất cả "major" và đổi thành "department"
let students = [
  { 
    id: 1, 
    name: 'Nguyễn Văn A', 
    email: 'vana@example.com', 
    age: 20, 
    department: 'Công nghệ thông tin'  // ĐỔI TÊN
  }
];
```

### Bước 2: Tìm và thay thế trong Controller
```javascript
const { name, email, age, department } = req.body;  // ĐỔI TÊN

const newStudent = Student.create({ 
  name, email, age: parseInt(age), department  // ĐỔI TÊN
});
```

### Bước 3: Cập nhật Frontend
```html
<label>Khoa:</label>
<input type="text" id="department" required>
```

```javascript
department: document.getElementById('department').value
```

---

## 🔄 TÌNH HUỐNG 3: XÓA TRƯỜNG

### Ví dụ: Xóa trường `age`

### Bước 1: Xóa khỏi Model
- Xóa `age` khỏi dữ liệu mẫu
- Xóa `age` khỏi các method

### Bước 2: Xóa khỏi Controller
- Xóa validation của age
- Xóa age khỏi destructuring
- Xóa age khỏi Student.create() và Student.update()

### Bước 3: Xóa khỏi Frontend
- Xóa input field age
- Xóa column age trong table
- Xóa age khỏi JavaScript

---

## 🔄 TÌNH HUỐNG 4: THAY ĐỔI KIỂU DỮ LIỆU

### Ví dụ: Đổi `age` từ number sang string

### Trong Controller:
```javascript
// TRƯỚC:
age: parseInt(age)

// SAU:
age: age.toString()
```

---

## 🔄 TÌNH HUỐNG 5: THÊM VALIDATION PHỨC TẠP

### Ví dụ: Email phải thuộc domain trường
```javascript
// Trong Controller
const emailRegex = /^[^\s@]+@student\.university\.edu\.vn$/;
if (!emailRegex.test(email)) {
  return res.status(400).json({
    success: false,
    message: 'Email phải có định dạng @student.university.edu.vn'
  });
}
```

### Ví dụ: Tên phải viết hoa chữ cái đầu
```javascript
function capitalizeWords(str) {
  return str.split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

const newStudent = Student.create({ 
  name: capitalizeWords(name),
  // ...
});
```

---

## 📝 CHECKLIST THAY ĐỔI SCHEMA

- [ ] Cập nhật dữ liệu mẫu trong Model
- [ ] Cập nhật method create() trong Model
- [ ] Cập nhật method update() trong Model
- [ ] Cập nhật validation trong Controller
- [ ] Cập nhật createStudent trong Controller
- [ ] Cập nhật updateStudent trong Controller
- [ ] Thêm/sửa input fields trong HTML
- [ ] Thêm/sửa table columns trong HTML
- [ ] Cập nhật displayStudents() trong JavaScript
- [ ] Cập nhật handleSubmit() trong JavaScript
- [ ] Cập nhật editStudent() trong JavaScript
- [ ] Test tất cả chức năng

---

## ⚠️ LƯU Ý

1. **Luôn giữ tính nhất quán**: Nếu đổi tên ở Model, phải đổi ở Controller và Frontend
2. **Validation**: Thêm validation cho mọi trường mới
3. **Default values**: Xử lý trường hợp trường mới không có giá trị
4. **Backward compatibility**: Nếu có dữ liệu cũ, xử lý trường hợp thiếu trường mới
