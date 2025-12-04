function getTypeFromURL() {
    const params = new URLSearchParams(window.location.search);
    return params.get("type");
}

function showProductsByType(type = null) {
    const container = document.getElementById("product-list");
    if (!container) return;

    let filteredProducts = Object.values(products);

    if (type) {
        filteredProducts = filteredProducts.filter(p => p.type === type);
    }

    if (filteredProducts.length === 0) {
        container.innerHTML = "<p>Không có sản phẩm nào.</p>";
        return;
    }

    container.innerHTML = filteredProducts.map(p => `
        <div class="col-md-4 mb-4">
            <div class="card h-100">
                <img src="${p.img}" class="card-img-top" alt="${p.name}">
                <div class="card-body">
                    <h5>${p.name}</h5>
                    <p class="text-danger">${p.price}</p>
                    <a href="../html/totalProduct.html?id=${p.id}" class="btn btn-primary">Xem chi tiết</a>
                </div>
            </div>
        </div>
    `).join("");
}

// Chạy sau khi DOM load xong
document.addEventListener("DOMContentLoaded", () => {
    const type = getTypeFromURL();
    showProductsByType(type);
});

function openProduct(id) {
    window.location.href = `product1.html?id=${id}`;
}
