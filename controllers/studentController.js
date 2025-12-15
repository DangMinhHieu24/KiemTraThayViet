// Import Student Model để tương tác với database
const Student = require('../models/studentModel');

// ===== CONTROLLER 1: LẤY DANH SÁCH TẤT CẢ SINH VIÊN =====
// Route: GET /api/students
// Response: Danh sách tất cả sinh viên
exports.getAllStudents = (req, res) => {
  try {
    // Gọi method getAll() từ Model để lấy tất cả sinh viên
    const students = Student.getAll();
    
    // Trả về response thành công với status 200 (OK)
    res.status(200).json({
      success: true,              // Đánh dấu request thành công
      count: students.length,     // Số lượng sinh viên
      data: students              // Mảng chứa danh sách sinh viên
    });
  } catch (error) {
    // Nếu có lỗi xảy ra, trả về status 500 (Internal Server Error)
    res.status(500).json({
      success: false,
      message: 'Lỗi khi lấy danh sách sinh viên',
      error: error.message        // Chi tiết lỗi để debug
    });
  }
};

// ===== CONTROLLER 2: LẤY THÔNG TIN MỘT SINH VIÊN THEO ID =====
// Route: GET /api/students/:id
// Ví dụ: GET /api/students/1
// Response: Thông tin sinh viên có ID = 1
exports.getStudentById = (req, res) => {
  try {
    // Lấy ID từ URL parameter và chuyển sang số nguyên
    // req.params.id là string, cần parseInt để chuyển sang number
    const id = parseInt(req.params.id);
    
    // VALIDATION 1: Kiểm tra ID có phải là số hợp lệ không
    // isNaN() = is Not a Number
    if (isNaN(id)) {
      return res.status(400).json({  // 400 = Bad Request
        success: false,
        message: 'ID không hợp lệ'
      });
    }

    // Gọi Model để tìm sinh viên theo ID
    const student = Student.getById(id);
    
    // VALIDATION 2: Kiểm tra sinh viên có tồn tại không
    if (!student) {
      return res.status(404).json({  // 404 = Not Found
        success: false,
        message: `Không tìm thấy sinh viên với ID: ${id}`
      });
    }

    // Trả về thông tin sinh viên với status 200 (OK)
    res.status(200).json({
      success: true,
      data: student
    });
  } catch (error) {
    // Xử lý lỗi không mong muốn
    res.status(500).json({
      success: false,
      message: 'Lỗi khi lấy thông tin sinh viên',
      error: error.message
    });
  }
};

// ===== CONTROLLER 3: THÊM SINH VIÊN MỚI =====
// Route: POST /api/students
// Body: { "name": "...", "email": "...", "age": 20, "major": "..." }
// Response: Thông tin sinh viên vừa tạo
exports.createStudent = (req, res) => {
  try {
    // Lấy dữ liệu từ request body (gửi từ client)
    // Destructuring: lấy các trường cần thiết từ req.body
    const { name, email, age, major } = req.body;

    // ===== VALIDATION 1: KIỂM TRA TRƯỜNG BẮT BUỘC =====
    // Tất cả các trường đều phải có giá trị
    if (!name || !email || !age || !major) {
      return res.status(400).json({  // 400 = Bad Request
        success: false,
        message: 'Thiếu thông tin bắt buộc',
        required: ['name', 'email', 'age', 'major']  // Liệt kê các trường bắt buộc
      });
    }

    // ===== VALIDATION 2: KIỂM TRA ĐỊNH DẠNG EMAIL =====
    // Regex pattern: kiểm tra email có đúng format không
    // Ví dụ hợp lệ: user@example.com
    // Ví dụ không hợp lệ: user@, @example.com, user
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Email không hợp lệ'
      });
    }

    // ===== VALIDATION 3: KIỂM TRA TUỔI =====
    // Tuổi phải là số và nằm trong khoảng 16-100
    if (isNaN(age) || age < 16 || age > 100) {
      return res.status(400).json({
        success: false,
        message: 'Tuổi phải là số từ 16 đến 100'
      });
    }

    // Gọi Model để tạo sinh viên mới
    // parseInt(age): chuyển age sang số nguyên
    const newStudent = Student.create({ 
      name, 
      email, 
      age: parseInt(age), 
      major 
    });

    // Trả về response thành công với status 201 (Created)
    res.status(201).json({
      success: true,
      message: 'Thêm sinh viên thành công',
      data: newStudent  // Trả về thông tin sinh viên vừa tạo (có ID)
    });
  } catch (error) {
    // Xử lý lỗi không mong muốn
    res.status(500).json({
      success: false,
      message: 'Lỗi khi thêm sinh viên',
      error: error.message
    });
  }
};

// ===== CONTROLLER 4: CẬP NHẬT THÔNG TIN SINH VIÊN =====
// Route: PUT /api/students/:id
// Ví dụ: PUT /api/students/1
// Body: { "name": "...", "age": 21 } (có thể cập nhật 1 hoặc nhiều trường)
// Response: Thông tin sinh viên sau khi cập nhật
exports.updateStudent = (req, res) => {
  try {
    // Lấy ID từ URL parameter
    const id = parseInt(req.params.id);
    
    // VALIDATION 1: Kiểm tra ID hợp lệ
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID không hợp lệ'
      });
    }

    // Lấy dữ liệu cần cập nhật từ request body
    const { name, email, age, major } = req.body;

    // ===== VALIDATION 2: KIỂM TRA EMAIL (NẾU CÓ) =====
    // Chỉ validate nếu client gửi email lên
    if (email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({
          success: false,
          message: 'Email không hợp lệ'
        });
      }
    }

    // ===== VALIDATION 3: KIỂM TRA TUỔI (NẾU CÓ) =====
    // Chỉ validate nếu client gửi age lên
    if (age && (isNaN(age) || age < 16 || age > 100)) {
      return res.status(400).json({
        success: false,
        message: 'Tuổi phải là số từ 16 đến 100'
      });
    }

    // Gọi Model để cập nhật sinh viên
    // Chỉ truyền các trường có giá trị (không undefined)
    const updatedStudent = Student.update(id, { 
      name,                                    // Cập nhật name nếu có
      email,                                   // Cập nhật email nếu có
      age: age ? parseInt(age) : undefined,    // Cập nhật age nếu có (chuyển sang số)
      major                                    // Cập nhật major nếu có
    });

    // VALIDATION 4: Kiểm tra sinh viên có tồn tại không
    if (!updatedStudent) {
      return res.status(404).json({  // 404 = Not Found
        success: false,
        message: `Không tìm thấy sinh viên với ID: ${id}`
      });
    }

    // Trả về thông tin sinh viên sau khi cập nhật
    res.status(200).json({
      success: true,
      message: 'Cập nhật sinh viên thành công',
      data: updatedStudent
    });
  } catch (error) {
    // Xử lý lỗi không mong muốn
    res.status(500).json({
      success: false,
      message: 'Lỗi khi cập nhật sinh viên',
      error: error.message
    });
  }
};

// ===== CONTROLLER 5: XÓA SINH VIÊN THEO ID =====
// Route: DELETE /api/students/:id
// Ví dụ: DELETE /api/students/1
// Response: Message xác nhận xóa thành công
exports.deleteStudent = (req, res) => {
  try {
    // Lấy ID từ URL parameter
    const id = parseInt(req.params.id);
    
    // VALIDATION 1: Kiểm tra ID hợp lệ
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID không hợp lệ'
      });
    }

    // Gọi Model để xóa sinh viên
    // Trả về true nếu xóa thành công, false nếu không tìm thấy
    const deleted = Student.delete(id);

    // VALIDATION 2: Kiểm tra sinh viên có tồn tại không
    if (!deleted) {
      return res.status(404).json({  // 404 = Not Found
        success: false,
        message: `Không tìm thấy sinh viên với ID: ${id}`
      });
    }

    // Trả về message xác nhận xóa thành công
    res.status(200).json({
      success: true,
      message: 'Xóa sinh viên thành công'
    });
  } catch (error) {
    // Xử lý lỗi không mong muốn
    res.status(500).json({
      success: false,
      message: 'Lỗi khi xóa sinh viên',
      error: error.message
    });
  }
};
