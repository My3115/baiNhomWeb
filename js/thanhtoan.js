///thanh toán///
// ============================
// thanhToan.js - nâng cấp với nút Đăng xuất
// ============================

// Lấy các phần tử
const checkoutBtn = document.getElementById('checkout-btn');
const confirmCheckoutBtn = document.getElementById('confirm-checkout');
const modalTotalPrice = document.getElementById('modal-total-price');
const checkoutModalEl = document.getElementById('checkoutModal');

// Tạo nút Đăng xuất nếu chưa có
function addLogoutButton() {
    const header = document.querySelector('header .container.d-flex');
    if (!document.getElementById('logout-btn')) {
        const btn = document.createElement('button');
        btn.id = 'logout-btn';
        btn.className = 'btn btn-warning ms-2';
        btn.textContent = 'Đăng xuất';
        header.appendChild(btn);

        btn.addEventListener('click', () => {
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('userUsername');
            localStorage.removeItem('userFullName');
            localStorage.removeItem('userEmail');
            alert('Bạn đã đăng xuất.');
            updateCheckoutButton();
        });
    }
}

// ============================
// Kiểm tra đăng nhập
// ============================
function isLoggedIn() {
    return localStorage.getItem("isLoggedIn") === "true";
}

// ============================
// Cập nhật trạng thái nút Thanh toán
// ============================
function updateCheckoutButton() {
    if (!isLoggedIn()) {
        checkoutBtn.disabled = true;
        checkoutBtn.textContent = "Đăng nhập để thanh toán";
    } else {
        checkoutBtn.disabled = false;
        checkoutBtn.textContent = "Thanh toán";
        addLogoutButton();
    }
}

// ============================
// Modal an toàn
// ============================
function showCheckoutModal() {
    let modal = bootstrap.Modal.getInstance(checkoutModalEl);
    if (!modal) modal = new bootstrap.Modal(checkoutModalEl);
    modal.show();
}

function hideCheckoutModal() {
    let modal = bootstrap.Modal.getInstance(checkoutModalEl);
    if (!modal) modal = new bootstrap.Modal(checkoutModalEl);
    modal.hide();
}

// ============================
// Khi nhấn Thanh toán
// ============================
checkoutBtn.addEventListener('click', () => {
    if (!isLoggedIn()) {
        alert('Vui lòng đăng nhập trước khi thanh toán!');
        window.location.href = '/html/DangNhap.html';
        return;
    }

    const totalPriceEl = document.getElementById('total-price');
    const totalPrice = totalPriceEl ? totalPriceEl.textContent : "0đ";

    if (!totalPrice || totalPrice === '0đ') {
        alert('Giỏ hàng trống!');
        return;
    }

    modalTotalPrice.textContent = totalPrice;
    showCheckoutModal();
});

// ============================
// Khi xác nhận thanh toán
// ============================
confirmCheckoutBtn.addEventListener('click', () => {
    const totalPrice = modalTotalPrice.textContent;

    if (!totalPrice || totalPrice === '0đ') {
        alert('Không thể thanh toán vì giỏ hàng trống!');
        hideCheckoutModal();
        return;
    }

    alert(`Thanh toán thành công! Tổng: ${totalPrice}. Cảm ơn bạn đã mua hàng.`);

    // Xóa giỏ hàng
    localStorage.removeItem('cart');

    // Cập nhật giao diện nếu các hàm này có sẵn
    if (typeof updateCartTable === 'function') updateCartTable();
    if (typeof updateCartCount === 'function') updateCartCount();

    hideCheckoutModal();
});

// ============================
// Khi trang load
// ============================
document.addEventListener('DOMContentLoaded', () => {
    updateCheckoutButton();
});

// ============================
// Cập nhật nút khi đăng nhập ở tab khác
// ============================
window.addEventListener('storage', updateCheckoutButton);
