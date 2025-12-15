# HƯỚNG DẪN THAY ĐỔI DATABASE

## 📌 QUAN TRỌNG
Khi giảng viên cho database mới, bạn CHỈ CẦN thay đổi file `models/studentModel.js`. Các file khác GIỮ NGUYÊN!

---

## 🔄 PHƯƠNG ÁN 1: SỬ DỤNG MYSQL

### Bước 1: Cài đặt MySQL driver
```bash
npm install mysql2
```

### Bước 2: Tạo file config/database.js
```javascript
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'your_password',
  database: 'student_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;
```

### Bước 3: Thay đổi models/studentModel.js
```javascript
const pool = require('../config/database');

class Student {
  // Lấy tất cả sinh viên
  static async getAll() {
    const [rows] = await pool.query('SELECT * FROM students');
    return rows;
  }

  // Lấy sinh viên theo ID
  static async getById(id) {
    const [rows] = await pool.query('SELECT * FROM students WHERE id = ?', [id]);
    return rows[0];
  }

  // Tạo sinh viên mới
  static async create(studentData) {
    const { name, email, age, major } = studentData;
    const [result] = await pool.query(
      'INSERT INTO students (name, email, age, major) VALUES (?, ?, ?, ?)',
      [name, email, age, major]
    );
    return { id: result.insertId, ...studentData };
  }

  // Cập nhật sinh viên
  static async update(id, studentData) {
    const fields = [];
    const values = [];
    
    Object.entries(studentData).forEach(([key, value]) => {
      if (value !== undefined) {
        fields.push(`${key} = ?`);
        values.push(value);
      }
    });
    
    if (fields.length === 0) return null;
    
    values.push(id);
    await pool.query(
      `UPDATE students SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
    
    return this.getById(id);
  }

  // Xóa sinh viên
  static async delete(id) {
    const [result] = await pool.query('DELETE FROM students WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
}

module.exports = Student;
```

### Bước 4: Cập nhật controllers (thêm async/await)
Trong file `controllers/studentController.js`, thêm `async` và `await`:

```javascript
// Ví dụ:
exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.getAll(); // Thêm await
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

### Bước 5: Tạo bảng trong MySQL
```sql
CREATE DATABASE student_db;
USE student_db;

CREATE TABLE students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  age INT NOT NULL,
  major VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Thêm dữ liệu mẫu
INSERT INTO students (name, email, age, major) VALUES
('Nguyễn Văn A', 'vana@example.com', 20, 'Công nghệ thông tin'),
('Trần Thị B', 'thib@example.com', 21, 'Kỹ thuật phần mềm'),
('Lê Văn C', 'vanc@example.com', 22, 'Khoa học máy tính');
```

---

## 🔄 PHƯƠNG ÁN 2: SỬ DỤNG MONGODB

### Bước 1: Cài đặt MongoDB driver
```bash
npm install mongoose
```

### Bước 2: Tạo file config/database.js
```javascript
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/student_db');
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

module.exports = connectDB;
```

### Bước 3: Cập nhật server.js
```javascript
const connectDB = require('./config/database');

// Thêm dòng này trước khi start server
connectDB();

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
```

### Bước 4: Thay đổi models/studentModel.js
```javascript
const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  age: {
    type: Number,
    required: true,
    min: 16,
    max: 100
  },
  major: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

const StudentModel = mongoose.model('Student', studentSchema);

class Student {
  static async getAll() {
    return await StudentModel.find();
  }

  static async getById(id) {
    return await StudentModel.findById(id);
  }

  static async create(studentData) {
    const student = new StudentModel(studentData);
    return await student.save();
  }

  static async update(id, studentData) {
    return await StudentModel.findByIdAndUpdate(
      id, 
      studentData, 
      { new: true, runValidators: true }
    );
  }

  static async delete(id) {
    const result = await StudentModel.findByIdAndDelete(id);
    return result !== null;
  }
}

module.exports = Student;
```

### Bước 5: Cập nhật controllers
- Thêm `async/await` như phương án MySQL
- Với MongoDB, ID là string (ObjectId), không cần parseInt

---

## 🔄 PHƯƠNG ÁN 3: SỬ DỤNG POSTGRESQL

### Bước 1: Cài đặt PostgreSQL driver
```bash
npm install pg
```

### Bước 2: Tạo file config/database.js
```javascript
const { Pool } = require('pg');

const pool = new Pool({
  host: 'localhost',
  port: 5432,
  user: 'postgres',
  password: 'your_password',
  database: 'student_db'
});

module.exports = pool;
```

### Bước 3: Thay đổi models/studentModel.js
```javascript
const pool = require('../config/database');

class Student {
  static async getAll() {
    const result = await pool.query('SELECT * FROM students ORDER BY id');
    return result.rows;
  }

  static async getById(id) {
    const result = await pool.query('SELECT * FROM students WHERE id = $1', [id]);
    return result.rows[0];
  }

  static async create(studentData) {
    const { name, email, age, major } = studentData;
    const result = await pool.query(
      'INSERT INTO students (name, email, age, major) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, email, age, major]
    );
    return result.rows[0];
  }

  static async update(id, studentData) {
    const fields = [];
    const values = [];
    let paramCount = 1;
    
    Object.entries(studentData).forEach(([key, value]) => {
      if (value !== undefined) {
        fields.push(`${key} = $${paramCount}`);
        values.push(value);
        paramCount++;
      }
    });
    
    if (fields.length === 0) return null;
    
    values.push(id);
    const result = await pool.query(
      `UPDATE students SET ${fields.join(', ')} WHERE id = $${paramCount} RETURNING *`,
      values
    );
    
    return result.rows[0];
  }

  static async delete(id) {
    const result = await pool.query('DELETE FROM students WHERE id = $1', [id]);
    return result.rowCount > 0;
  }
}

module.exports = Student;
```

### Bước 4: Tạo bảng trong PostgreSQL
```sql
CREATE DATABASE student_db;

\c student_db;

CREATE TABLE students (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  age INTEGER NOT NULL CHECK (age >= 16 AND age <= 100),
  major VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO students (name, email, age, major) VALUES
('Nguyễn Văn A', 'vana@example.com', 20, 'Công nghệ thông tin'),
('Trần Thị B', 'thib@example.com', 21, 'Kỹ thuật phần mềm'),
('Lê Văn C', 'vanc@example.com', 22, 'Khoa học máy tính');
```

---

## 📝 CHECKLIST KHI THAY ĐỔI DATABASE

- [ ] Cài đặt driver phù hợp (mysql2, mongoose, pg)
- [ ] Tạo file config/database.js
- [ ] Cập nhật models/studentModel.js
- [ ] Thêm async/await vào controllers
- [ ] Tạo database và bảng
- [ ] Test tất cả API endpoints
- [ ] Kiểm tra error handling

---

## ⚠️ LƯU Ý QUAN TRỌNG

1. **Giữ nguyên interface của Model class**
   - Các method: getAll(), getById(), create(), update(), delete()
   - Controllers không cần thay đổi nhiều

2. **Async/Await**
   - Database operations đều là async
   - Nhớ thêm `async` và `await`

3. **Error Handling**
   - Wrap database calls trong try-catch
   - Log lỗi chi tiết để debug

4. **Connection String**
   - Thay đổi theo database của giảng viên
   - Host, port, username, password, database name

5. **SQL Syntax**
   - MySQL: `?` placeholder
   - PostgreSQL: `$1, $2, $3` placeholder
   - MongoDB: không dùng SQL
