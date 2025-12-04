// ====== cart.js - Quản lý giỏ hàng ======

// ====== LẤY GIỎ HÀNG TỪ LOCAL STORAGE ======
function getCart() {
    const cart = JSON.parse(localStorage.getItem("cart"));
    // đảm bảo luôn là mảng và loại bỏ các item null hoặc không hợp lệ
    if (!Array.isArray(cart)) return [];
    return cart.filter(item => item && typeof item.id === 'number' && typeof item.quantity === 'number');
}

// ====== LƯU GIỎ HÀNG ======
function saveCart(cart) {
    // đảm bảo chỉ lưu item hợp lệ
    const safeCart = Array.isArray(cart) ? cart.filter(item => item && typeof item.id === 'number' && typeof item.quantity === 'number') : [];
    localStorage.setItem("cart", JSON.stringify(safeCart));
    updateCartCount();
}

// ====== THÊM SẢN PHẨM VÀO GIỎ HÀNG ======
function addToCart(id) {
    let cart = getCart();
    id = Number(id);
    if (isNaN(id)) return; // nếu id không hợp lệ thì bỏ qua

    // tìm sản phẩm đã có trong giỏ
    const item = cart.find(p => p && p.id === id);
    if (item) {
        item.quantity += 1;
    } else {
        cart.push({ id, quantity: 1 });
    }

    saveCart(cart);
    alert("Đã thêm vào giỏ hàng!");
}

// expose ra global để onclick inline hoạt động
window.addToCart = addToCart;

// ====== CẬP NHẬT SỐ LƯỢNG TRÊN GIỎ HÀNG ======
function updateCartCount() {
    const cart = getCart();
    // dùng optional chaining để tránh lỗi null
    const count = cart.reduce((sum, item) => sum + (item?.quantity || 0), 0);

    const badge = document.getElementById("cart-count");
    if (badge) badge.textContent = count;
}

// gọi khi load trang
document.addEventListener("DOMContentLoaded", updateCartCount);


////// Dropdown menu danh mục/////
document.addEventListener("DOMContentLoaded", function() {
  const dropdown = document.querySelector("#category-menu li.dropdown");

  dropdown.addEventListener("click", function(e) {
    e.preventDefault();
    this.classList.toggle("show");
  });

  document.addEventListener("click", function(e) {
    if (!dropdown.contains(e.target)) {
      dropdown.classList.remove("show");
    }
  });
});
/// sản phẩm///
const params=new URLSearchParams(location.search);
const id=params.get('id');
fetch('../data/products.json').then(r=>r.json()).then(d=>{
 const p=d[id];
 document.getElementById('product').innerHTML=`<h1>${p.name}</h1><img src="../img/${p.img}"><p>${p.desc}</p>`;
});

  ////// ĐÁNH DẤU MENU ĐANG CHỌN (LIÊN HỆ)/////
document.addEventListener("DOMContentLoaded", function () {
    const menuItems = document.querySelectorAll("#menu li");

    menuItems.forEach(item => {
        item.classList.remove("active-tab"); // xoá tab cũ
    });

    // Gắn highlight cho ô Liên hệ
    const currentTab = document.getElementById("LienHe");
    if (currentTab) {
        currentTab.classList.add("active-tab");
    }
});


// XỬ LÝ SUBMIT FORM LIÊN HỆ
document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector(".contact-form");

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault(); // Ngăn reload

            // Lấy dữ liệu người dùng
            const name = form.querySelector("input[placeholder='Họ và tên']").value.trim();
            const email = form.querySelector("input[placeholder='Email']").value.trim();
            const phone = form.querySelector("input[placeholder='Số điện thoại']").value.trim();
            const message = form.querySelector("textarea").value.trim();

            // Kiểm tra đơn giản
            if (!name || !email || !phone || !message) {
                alert("Vui lòng điền đầy đủ thông tin trước khi gửi.");
                return;
            }

            // Giả lập gửi form
            setTimeout(() => {
                alert("🎉 Gửi liên hệ thành công!\nChúng tôi sẽ phản hồi qua email sớm nhất.");
                form.reset(); // Xoá nội dung form
                window.scrollTo({ top: 0, behavior: "smooth" });
            }, 300);
        });
    }
});



/// sony///
function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    document.getElementById("cart-count").innerText = cart.reduce((sum, item) => sum + item.quantity, 0);
}

updateCartCount(); // chạy khi load trang


///trang chủ///
function attachBrandHandlers() {
  const brandBtns = document.querySelectorAll('.brand-btn[data-brand]');
  if (!brandBtns.length) return console.warn('Không tìm thấy brand buttons');
  
  brandBtns.forEach(btn => {
    btn.style.cursor = 'pointer';
    btn.addEventListener('click', function() {
      const brand = this.getAttribute('data-brand');
      navigateToBrand(brand);
    });
  });
  console.log('Đã gắn click cho', brandBtns.length, 'brand buttons');
}
