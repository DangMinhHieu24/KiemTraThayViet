// ===== DATABASE GIẢ LẬP (IN-MEMORY) =====
// Lưu trữ dữ liệu trong RAM, mất khi restart server
// KHI CÓ DATABASE THẬT: Thay đổi file này theo hướng dẫn trong THAY_DOI_DATABASE.md

// Mảng chứa danh sách sinh viên (giả lập bảng students trong database)
let students = [
  { 
    id: 1, 
    name: 'Nguyễn Văn A', 
    email: 'vana@example.com', 
    age: 20, 
    major: 'Công nghệ thông tin' 
  },
  { 
    id: 2, 
    name: 'Trần Thị B', 
    email: 'thib@example.com', 
    age: 21, 
    major: 'Kỹ thuật phần mềm' 
  },
  { 
    id: 3, 
    name: 'Lê Văn C', 
    email: 'vanc@example.com', 
    age: 22, 
    major: 'Khoa học máy tính' 
  }
];

// Biến đếm ID tự động tăng (giả lập AUTO_INCREMENT trong SQL)
let nextId = 4;

// ===== CLASS STUDENT MODEL =====
// Chứa các method tương tác với database
// Pattern: Static methods vì không cần tạo instance

class Student {
  
  // ===== METHOD 1: LẤY TẤT CẢ SINH VIÊN =====
  // Trả về: Mảng chứa tất cả sinh viên
  static getAll() {
    return students;
  }

  // ===== METHOD 2: LẤY SINH VIÊN THEO ID =====
  // Tham số: id (number) - ID của sinh viên cần tìm
  // Trả về: Object sinh viên hoặc undefined nếu không tìm thấy
  static getById(id) {
    // Sử dụng find() để tìm sinh viên có id khớp
    return students.find(student => student.id === id);
  }

  // ===== METHOD 3: TẠO SINH VIÊN MỚI =====
  // Tham số: studentData (object) - Dữ liệu sinh viên { name, email, age, major }
  // Trả về: Object sinh viên vừa tạo (có thêm id)
  static create(studentData) {
    // Tạo object sinh viên mới với ID tự động tăng
    const newStudent = {
      id: nextId++,           // Gán ID và tăng nextId lên 1
      ...studentData          // Spread operator: copy tất cả thuộc tính từ studentData
    };
    
    // Thêm sinh viên mới vào mảng
    students.push(newStudent);
    
    // Trả về sinh viên vừa tạo
    return newStudent;
  }

  // ===== METHOD 4: CẬP NHẬT SINH VIÊN =====
  // Tham số: 
  //   - id (number): ID sinh viên cần cập nhật
  //   - studentData (object): Dữ liệu cần cập nhật (có thể 1 hoặc nhiều trường)
  // Trả về: Object sinh viên sau khi cập nhật, hoặc null nếu không tìm thấy
  static update(id, studentData) {
    // Tìm vị trí (index) của sinh viên trong mảng
    const index = students.findIndex(student => student.id === id);
    
    // Nếu không tìm thấy (index = -1), trả về null
    if (index === -1) return null;

    // Cập nhật sinh viên tại vị trí index
    students[index] = {
      ...students[index],     // Giữ nguyên các trường cũ
      ...Object.fromEntries(  // Chỉ cập nhật các trường có giá trị (không undefined)
        Object.entries(studentData).filter(([_, v]) => v !== undefined)
      )
    };
    
    // Trả về sinh viên sau khi cập nhật
    return students[index];
  }

  // ===== METHOD 5: XÓA SINH VIÊN =====
  // Tham số: id (number) - ID sinh viên cần xóa
  // Trả về: true nếu xóa thành công, false nếu không tìm thấy
  static delete(id) {
    // Tìm vị trí của sinh viên trong mảng
    const index = students.findIndex(student => student.id === id);
    
    // Nếu không tìm thấy, trả về false
    if (index === -1) return false;

    // Xóa sinh viên tại vị trí index (xóa 1 phần tử)
    students.splice(index, 1);
    
    // Trả về true để báo xóa thành công
    return true;
  }
}

// Export class Student để sử dụng trong controller
module.exports = Student;
