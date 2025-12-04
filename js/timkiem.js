// =========================
// TÌM KIẾM SẢN PHẨM
// =========================

// Lấy toàn bộ sản phẩm dạng array
function getAllProducts() {
    return Object.keys(products).map(id => ({
        id: Number(id),
        ...products[id]
    }));
}

// Tìm kiếm theo tên (không phân biệt hoa thường)
function searchProducts(keyword) {
    keyword = keyword.toLowerCase().trim();
    return getAllProducts().filter(p => p.name.toLowerCase().includes(keyword));
}

function doSearch() {
    const keyword = document.getElementById("search-input").value.trim();
    if (keyword === "") return false;

    // Chuyển tới trang hiển thị kết quả
    window.location.href = `totalProduct.html?search=${encodeURIComponent(keyword)}`;

    return false; // chặn submit reload trang
}

