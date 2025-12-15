// ===== CẤU HÌNH API =====
// URL gốc của API endpoint
const API_URL = 'http://localhost:3000/api/students';

// ===== KHỞI TẠO KHI TRANG WEB LOAD =====
// DOMContentLoaded: Event được trigger khi HTML đã load xong
document.addEventListener('DOMContentLoaded', () => {
    // Tải danh sách sinh viên khi vừa mở trang
    loadStudents();
    
    // Đăng ký event listener cho form submit
    document.getElementById('student-form').addEventListener('submit', handleSubmit);
    
    // Đăng ký event listener cho nút Cancel
    document.getElementById('cancel-btn').addEventListener('click', resetForm);
});

// ===== HÀM 1: TẢI DANH SÁCH SINH VIÊN =====
// Gọi API GET /api/students để lấy tất cả sinh viên
async function loadStudents() {
    try {
        // Gửi GET request đến API
        // fetch() trả về Promise, dùng await để đợi kết quả
        const response = await fetch(API_URL);
        
        // Parse response body từ JSON sang JavaScript object
        const result = await response.json();
        
        // Kiểm tra API trả về thành công hay không
        if (result.success) {
            // Hiển thị danh sách sinh viên lên bảng
            displayStudents(result.data);
        } else {
            // Hiển thị thông báo lỗi
            showMessage('Lỗi khi tải danh sách sinh viên', 'error');
        }
    } catch (error) {
        // Xử lý lỗi kết nối (server không chạy, mất mạng, etc.)
        showMessage('Không thể kết nối đến server', 'error');
    }
}

// ===== HÀM 2: HIỂN THỊ DANH SÁCH SINH VIÊN LÊN BẢNG =====
// Tham số: students (array) - Mảng chứa danh sách sinh viên
function displayStudents(students) {
    // Lấy element tbody của bảng
    const tbody = document.getElementById('students-body');
    
    // Xóa toàn bộ nội dung cũ trong tbody
    tbody.innerHTML = '';
    
    // Kiểm tra nếu không có sinh viên nào
    if (students.length === 0) {
        // Hiển thị thông báo "Chưa có sinh viên nào"
        // colspan="6": gộp 6 cột thành 1
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;">Chưa có sinh viên nào</td></tr>';
        return;
    }
    
    // Duyệt qua từng sinh viên và tạo row HTML
    students.forEach(student => {
        // Template string: tạo HTML cho 1 row
        // ${} để chèn giá trị JavaScript vào string
        const row = `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.age}</td>
                <td>${student.major}</td>
                <td>
                    <button class="action-btn edit-btn" onclick="editStudent(${student.id})">Sửa</button>
                    <button class="action-btn delete-btn" onclick="deleteStudent(${student.id})">Xóa</button>
                </td>
            </tr>
        `;
        
        // Thêm row vào tbody
        tbody.innerHTML += row;
    });
}

// ===== HÀM 3: XỬ LÝ KHI SUBMIT FORM =====
// Được gọi khi user click nút "Thêm sinh viên" hoặc "Cập nhật"
// Tham số: e (event object) - Chứa thông tin về event
async function handleSubmit(e) {
    // Ngăn form submit mặc định (không reload trang)
    e.preventDefault();
    
    // Lấy ID từ hidden input (có giá trị khi đang edit, rỗng khi đang thêm mới)
    const id = document.getElementById('student-id').value;
    
    // Thu thập dữ liệu từ form
    const studentData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        age: parseInt(document.getElementById('age').value),  // Chuyển sang số
        major: document.getElementById('major').value
    };
    
    try {
        let response;
        
        // Kiểm tra đang ở chế độ Edit hay Create
        if (id) {
            // ===== CHẾ ĐỘ EDIT: Cập nhật sinh viên =====
            // Gửi PUT request đến /api/students/:id
            response = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',                                    // HTTP method
                headers: { 'Content-Type': 'application/json' },  // Báo server là JSON
                body: JSON.stringify(studentData)                 // Chuyển object sang JSON string
            });
        } else {
            // ===== CHẾ ĐỘ CREATE: Thêm sinh viên mới =====
            // Gửi POST request đến /api/students
            response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(studentData)
            });
        }
        
        // Parse response từ server
        const result = await response.json();
        
        // Kiểm tra kết quả
        if (result.success) {
            // Thành công: Hiển thị thông báo, reset form, reload danh sách
            showMessage(result.message, 'success');
            resetForm();
            loadStudents();
        } else {
            // Thất bại: Hiển thị thông báo lỗi
            showMessage(result.message, 'error');
        }
    } catch (error) {
        // Xử lý lỗi kết nối
        showMessage('Lỗi khi gửi dữ liệu', 'error');
    }
}

// ===== HÀM 4: CHỈNH SỬA SINH VIÊN =====
// Được gọi khi user click nút "Sửa" trên bảng
// Tham số: id (number) - ID của sinh viên cần sửa
async function editStudent(id) {
    try {
        // Gửi GET request để lấy thông tin sinh viên theo ID
        const response = await fetch(`${API_URL}/${id}`);
        const result = await response.json();
        
        if (result.success) {
            // Lấy thông tin sinh viên từ response
            const student = result.data;
            
            // Điền thông tin sinh viên vào form
            document.getElementById('student-id').value = student.id;    // Lưu ID vào hidden input
            document.getElementById('name').value = student.name;
            document.getElementById('email').value = student.email;
            document.getElementById('age').value = student.age;
            document.getElementById('major').value = student.major;
            
            // Thay đổi giao diện form sang chế độ Edit
            document.getElementById('form-title').textContent = 'Cập nhật thông tin sinh viên';
            document.getElementById('submit-btn').textContent = 'Cập nhật';
            document.getElementById('cancel-btn').style.display = 'inline-block';  // Hiện nút Cancel
            
            // Scroll lên đầu trang để user thấy form
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    } catch (error) {
        // Xử lý lỗi kết nối
        showMessage('Lỗi khi tải thông tin sinh viên', 'error');
    }
}

// ===== HÀM 5: XÓA SINH VIÊN =====
// Được gọi khi user click nút "Xóa" trên bảng
// Tham số: id (number) - ID của sinh viên cần xóa
async function deleteStudent(id) {
    // Hiển thị hộp thoại xác nhận
    // confirm() trả về true nếu user click OK, false nếu click Cancel
    if (!confirm('Bạn có chắc muốn xóa sinh viên này?')) {
        return;  // User click Cancel, không làm gì cả
    }
    
    try {
        // Gửi DELETE request đến /api/students/:id
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        
        // Parse response từ server
        const result = await response.json();
        
        // Kiểm tra kết quả
        if (result.success) {
            // Thành công: Hiển thị thông báo và reload danh sách
            showMessage(result.message, 'success');
            loadStudents();
        } else {
            // Thất bại: Hiển thị thông báo lỗi
            showMessage(result.message, 'error');
        }
    } catch (error) {
        // Xử lý lỗi kết nối
        showMessage('Lỗi khi xóa sinh viên', 'error');
    }
}

// ===== HÀM 6: RESET FORM VỀ TRẠNG THÁI BAN ĐẦU =====
// Được gọi khi user click nút "Hủy" hoặc sau khi submit thành công
function resetForm() {
    // Reset tất cả input trong form về giá trị mặc định
    document.getElementById('student-form').reset();
    
    // Xóa ID trong hidden input
    document.getElementById('student-id').value = '';
    
    // Đổi lại giao diện form về chế độ Create
    document.getElementById('form-title').textContent = 'Thêm sinh viên mới';
    document.getElementById('submit-btn').textContent = 'Thêm sinh viên';
    document.getElementById('cancel-btn').style.display = 'none';  // Ẩn nút Cancel
}

// ===== HÀM 7: HIỂN THỊ THÔNG BÁO =====
// Tham số:
//   - message (string): Nội dung thông báo
//   - type (string): Loại thông báo ('success' hoặc 'error')
function showMessage(message, type) {
    // Lấy element div hiển thị thông báo
    const messageDiv = document.getElementById('message');
    
    // Set nội dung thông báo
    messageDiv.textContent = message;
    
    // Set class để áp dụng CSS (màu xanh cho success, màu đỏ cho error)
    messageDiv.className = type;
    
    // Tự động ẩn thông báo sau 3 giây
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 3000);  // 3000ms = 3 giây
}
