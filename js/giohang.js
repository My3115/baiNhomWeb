//// giỏ hàng ///
console.log("gioHang.js loaded");

function loadCart() {
    const cart = getCart();
    const table = document.getElementById("cart-table");
    table.innerHTML = "";

    let total = 0;

    cart.forEach(item => {
        const p = products[Number(item.id)]; // ép về số
        if (!p) return;

        const price = parseInt(p.price.replace(/[^\d]/g, ""));
        const sum = price * item.quantity;
        total += sum;

        table.innerHTML += `
            <tr>
                <td><img src="${p.img}" width="80"></td>
                <td>${p.name}</td>
                <td>${p.price}</td>
                <td>
                    <button onclick="changeQty(${item.id}, -1)" class="btn btn-sm btn-secondary">-</button>
                    ${item.quantity}
                    <button onclick="changeQty(${item.id}, 1)" class="btn btn-sm btn-secondary">+</button>
                </td>
                <td>${sum.toLocaleString()}đ</td>
                <td>
                    <button class="btn btn-danger btn-sm" onclick="removeItem(${item.id})">Xóa</button>
                </td>
            </tr>
        `;
    });

    document.getElementById("total-price").textContent = total.toLocaleString() + "đ";
}

function changeQty(id, delta) {
    id = Number(id); // ép về số
    const cart = getCart();
    const item = cart.find(p => p.id === id);

    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        const index = cart.indexOf(item);
        cart.splice(index, 1);
    }

    saveCart(cart);
    loadCart();
}

function removeItem(id) {
    id = Number(id); // ép về số
    const cart = getCart().filter(p => p.id !== id);
    saveCart(cart);
    loadCart();
}

document.addEventListener("DOMContentLoaded", loadCart);

