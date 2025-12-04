// đăng kí //
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("register-form");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const inputs = {
            fullName: document.getElementById("fullName"),
            username: document.getElementById("username"),
            password: document.getElementById("password"),
            confirmPassword: document.getElementById("confirmPassword"),
            email: document.getElementById("email"),
            phone: document.getElementById("phone"),
            address: document.getElementById("address")
        };

        // Xóa lỗi cũ
        form.querySelectorAll(".error-msg").forEach(err => err.textContent = "");

        let valid = true;

        // Kiểm tra trống
        for (let key in inputs) {
            if (!inputs[key].value.trim()) {
                inputs[key].nextElementSibling.textContent = "Trường này không được để trống.";
                valid = false;
            }
        }

        // Họ tên: ít nhất 2 từ, chữ cái đầu viết hoa
        const namePattern = /^[A-Z][a-z]+( [A-Z][a-z]+)+$/;
        if (inputs.fullName.value && !namePattern.test(inputs.fullName.value.trim())) {
            inputs.fullName.nextElementSibling.textContent = "Họ và tên phải ít nhất 2 chữ, mỗi chữ đầu viết hoa.";
            valid = false;
        }

        // Mật khẩu ≥ 8 ký tự
        if (inputs.password.value.length < 8) {
            inputs.password.nextElementSibling.textContent = "Mật khẩu phải có ít nhất 8 ký tự.";
            valid = false;
        }

        // Kiểm tra mật khẩu trùng nhau
        if (inputs.password.value !== inputs.confirmPassword.value) {
            inputs.confirmPassword.nextElementSibling.textContent = "Mật khẩu không trùng khớp.";
            valid = false;
        }

        // Email hợp lệ
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(inputs.email.value.trim())) {
            inputs.email.nextElementSibling.textContent = "Email không hợp lệ.";
            valid = false;
        }

        if (!valid) return;

        // ================================
        //  LƯU DỮ LIỆU NGƯỜI DÙNG
        // ================================
        const users = JSON.parse(localStorage.getItem("users")) || [];

        // Kiểm tra trùng username hoặc email
        if (users.some(u => u.username === inputs.username.value.trim())) {
            inputs.username.nextElementSibling.textContent = "Tên đăng nhập đã tồn tại.";
            return;
        }

        if (users.some(u => u.email === inputs.email.value.trim())) {
            inputs.email.nextElementSibling.textContent = "Email đã tồn tại.";
            return;
        }

        // Tạo user mới
        const newUser = {
            fullName: inputs.fullName.value.trim(),
            username: inputs.username.value.trim(),
            password: inputs.password.value,
            email: inputs.email.value.trim(),
            phone: inputs.phone.value.trim(),
            address: inputs.address.value.trim(),
            orders: []
        };

        // Lưu user vào danh sách
        users.push(newUser);
        localStorage.setItem("users", JSON.stringify(users));

        // Lưu user hiện tại (nếu bạn muốn dùng để đăng nhập luôn)
        localStorage.setItem("currentUser", JSON.stringify(newUser));
        localStorage.setItem("isLoggedIn", true);

        alert("Đăng ký thành công!");
        window.location.href = "/html/DangNhap.html";
    });
});

/// đăng nhập///
document.getElementById("login-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Xóa lỗi cũ
    document.querySelectorAll(".error-msg").forEach(el => el.textContent = "");

    // Kiểm tra trống
    if (!username) {
        document.getElementById("username").nextElementSibling.textContent = "Vui lòng nhập tên đăng nhập.";
        return;
    }
    if (!password) {
        document.getElementById("password").nextElementSibling.textContent = "Vui lòng nhập mật khẩu.";
        return;
    }

    const storedUser = users.find(u => u.username === username && u.password === password);

    if (!storedUser) {
        document.getElementById("password").nextElementSibling.textContent = "Tên đăng nhập hoặc mật khẩu không đúng.";
        return;
    }

    // Lưu trạng thái đăng nhập
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userFullName", storedUser.fullName);
    localStorage.setItem("userEmail", storedUser.email);
    localStorage.setItem("userUsername", storedUser.username);

    alert("Đăng nhập thành công!");
        window.location.href = "/html/TrangChu.html"; // chuyển về trang chủ
        
});