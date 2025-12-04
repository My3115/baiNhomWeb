///// Danh sách sản phẩm mẫu
const products = {
    // Sony
    1: {
        name: "Máy ảnh kỹ thuật số Sony ZV-E10",
        price: "13.590.000đ",
        oldPrice: "16.990.000đ",
        img: "../img/Sony nb.png",
        descTitle: "Thông số kỹ thuật",
        desc: {
            "Hãng sản xuất": "Sony",
            "Phạm vi kết nối": "10m",
            "Loại máy ảnh": "Mirrorless (không gương lật)",
            "Loại cảm biến": "Exmor CMOS (APS-C) 23.5 x 15.6mm",
            "Loại ống kính": "-",
            "Tiêu cự": "-",
            "Khẩu độ": "-",
            "Chế độ lấy nét": "A, C, DMF, M, S",
            "Kích thước ảnh": "Lên đến 6000 x 4000"
        }, 
        type: "kỹ thuật số"
    },

    2: {
        name: "Máy ảnh kỹ thuật số Sony ZV-E10L",
        price: "18.990.000đ",
        oldPrice: "16.290.000đ",
        img: "../img/Sony_2.png",
        descTitle: "Thông số kỹ thuật",
        desc: {
            "Hãng sản xuất": "Sony",
            "Loại máy ảnh": "Mirrorless (không gương lật)",
            "Loại cảm biến": "Exmor CMOS APS-C (23.5 x 15.6 mm)",
            "Loại ống kính": "-",
            "Tiêu cự": "-",
            "Khẩu độ": "-",
            "Chế độ lấy nét": "Automatic (A), Continuous-Servo AF (C), Direct Manual Focus (DMF), Manual Focus (M), Single-Servo AF (S)",
            "Kích thước ảnh": "	Lến đến 6000 x 4000",
        },
        type: "kỹ thuật số"
    },

    3: {
        name: "Máy ảnh kỹ thuật số Sony ILCE-6400 (Body Only)",
        price: "17.690.000đ",
        oldPrice: "20.990.000đ",
        img: "../img/Sony_3.png",
        descTitle: "Thông số kỹ thuật",
        desc: {
            "Hãng sản xuất": "Sony",
            "Loại máy ảnh": "Mirrorless (không gương lật)",
            "Loại cảm biến": "Exmor CMOS APS-C (23.5 x 15.6 mm)",
            "Loại ống kính": "Sony E-mount",
            "Tiêu cự": "Tùy ống kính gắn",
            "Khẩu độ": "Tùy ống kính",
            "Chế độ lấy nét": "AF-A, AF-S, AF-C, DMF, MF",
            "Kích thước ảnh": "6000 x 4000",
            "Màn trập": "1/4000 - 30 giây"
        }, 
        type: "kỹ thuật số"
    },

    4: {
        name: "Máy ảnh kỹ thuật số Sony ILCE-6400M + Ống kính Zoom 18-135MM",
        price: "25.990.000đ",
        oldPrice: "29.990.000đ",
        img: "../img/Sony_4.png",
        descTitle: "Thông số kỹ thuật",
        desc: {
            "Hãng sản xuất": "Sony",
            "Loại máy ảnh": "Mirrorless (không gương lật)",
            "Loại cảm biến": "APS-C (Crop 1.5x)",
            "Loại ống kính": "Sony E-mount",
            "Tiêu cự": "18-135mm (27-202.5mm ở định dạng 35mm)",
            "Khẩu độ": "F3.5-5.6 (max), F22-36 (min)",
            "Chế độ lấy nét": "Auto, AF-S, AF-C, DMF, MF",
            "Kích thước ảnh": "6000x4000 (3:2), 6000x3376 (16:9), 4000x4000 (1:1)",
            "Màn trập": "Điện tử, 1/4000 đến 30 giây"
        }, 
        type: "kỹ thuật số"
    },

    5: {
        name: "Lens máy ảnh Sony E 11mm F1.8",
        price: "10.990.000đ",
        oldPrice: "11.990.000đ",
        img: "../img/Sony_5.png",
        descTitle: "Thông số kỹ thuật",
        desc: {
            "Hãng sản xuất": "Sony",
            "Loại cảm biến": "APS-C CMOS",
            "Chế độ lấy nét": "Continuous-Servo AF, Manual Focus, Single-Servo AF",
            "Kích thước ảnh": "6000x4000 (3:2), 6000x3376 (16:9), 4000x4000 (1:1)",
            "Màn trập": "Màn trập điện tử: 1/8000 đến 30 giây. Màn trập điện tử phía trước: 1/4000 đến 30 giây"
           
        }, 
        type: "lens"
    },
// Canon
    6: {
        name: "Máy ảnh Canon EOS R50",
        price: "18.990.000đ",
        oldPrice: "21.990.000đ",
        img: "../img/Canon2.png",
        descTitle: "Thông số kỹ thuật",
        desc: {
            "Hãng sản xuất": "Canon",
            "Tính năng khác": "Đường kính của kính lọc 55mm. Định Dạng Ống Kính APS-C",
            "Tiện ích": "Ổn định hình ảnh tích hợp trong thân máy. Có nút giữ lấy nét tùy chỉnh. Chuyển lấy nét tự động/bằng tay dễ dàng",
            "Loại ống kính": "Nhóm ống kính / phần tử 11/12",
            "Tiêu cự": "11 mm. Tiêu cự tương đương 35mm (APS-C) 16,5mm",
            "Khẩu độ": "Khẩu độ tối thiểu F16. Khẩu độ tối đa F1,8"
           
        },
        type: "thường"
    },
    7: {
        name: "Máy ảnh Canon EOS R100",
        price: "13.290.000đ",
        oldPrice: "16.020.000đ",
        img: "../img/Canon1.png",
        descTitle: "Thông số kỹ thuật",
        desc: {
            "Hãng sản xuất": "Sony",
            "Loại máy ảnh": "Mirrorless (không gương lật)",
            "Loại cảm biến": "APS-C (Crop 1.5x)",
            "Loại ống kính": "Sony E-mount",
            "Tiêu cự": "18-135mm (27-202.5mm ở định dạng 35mm)",
            "Khẩu độ": "F3.5-5.6 (max), F22-36 (min)",
            "Chế độ lấy nét": "Auto, AF-S, AF-C, DMF, MF",
            "Kích thước ảnh": "6000x4000 (3:2), 6000x3376 (16:9), 4000x4000 (1:1)",
            "Màn trập": "Điện tử, 1/4000 đến 30 giây"
        }, 
        type: "thường"
    },
    8: {
        name: "Máy ảnh Canon EOS RP (Body Only)",
        price: "17.990.000đ",
        oldPrice: "22.990.000đ",
        img: "../img/Canon3.png",
        descTitle: "Thông số kỹ thuật",
        desc: {
            "Hãng sản xuất": "Canon",
            "Loại máy ảnh": "Mirrorless (không gương lật)",
            "Loại cảm biến": "Full-Frame CMOS",
            "Loại ống kính": "Canon RF",
            "Chế độ lấy nét": "Eye Detection AF, Focus Bracketing",
        },
        type: "thường"
    },    
    9: {
        name: "Máy ảnh Canon EOS R8 (Body)",
        price: "27.990.000đ",
        oldPrice: "36.290.000đ",
        img: "../img/Canon4.png",
        descTitle: "Thông số kỹ thuật",
        desc: {
            "Hãng sản xuất": "Canon",
            "Loại máy ảnh": "Mirrorless (không gương lật)",
            "Loại cảm biến": "24.2MP Full-Frame CMOS",
            "Loại ống kính": "Ngàm Ống Kính Canon RF. Loại Kính Ngắm Built-In Electronic (OLED)",
            "Chế độ lấy nét": "	Continuous-Servo AF, Manual Focus, Single-Servo AF",
        }, 
        type: "thường"
    },
    10: {
        name: "Máy ảnh Canon EOS R50 V (RF-S14-30mm f/4-6.3 IS STM PZ)",
        price: "22.990.000đ",
        oldPrice: "29.000.000đ",
        img: "../img/Canon5.png",
        descTitle: "Thông số kỹ thuật",
        desc: {
            "Hãng sản xuất": "Sony",
            "Loại máy ảnh": "Mirrorless (không gương lật)",
            "Loại cảm biến": "APS-C CMOS",
            "Loại ống kính": "RF-S14-30mm f/4-6.3 IS STM PZ",
            "Tiêu cự": "14-30mm (tương đương 35mm: ~22-48mm)",
            "Khẩu độ": "f/4-6.3",
            "Chế độ lấy nét": "Single AF, Continuous AF (Servo), Manual Focus",
            "Kích thước ảnh": "Lên đến 24,2 MP (6000 x 4000)",
            "Màn trập": "Điện tử: 1/8000s – 30s. Điện tử trước: 1/4000s – 30s"
        }, 
        type: "thường"
    },
    11: {
        name: "Máy ảnh Canon EOS R6 Mark II (Body)",
        price: "41.990.000đ",
        oldPrice: "58.490.000đ",
        img: "../img/Canon6.png",
        descTitle: "Thông số kỹ thuật",
        desc: {
            "Hãng sản xuất": "Sony",
            "Loại máy ảnh": "Mirrorless (không gương lật)",
            "Loại cảm biến": "Cảm biến CMOS full-frame 24.2MP",
            "Loại ống kính": "Kính ngắm điện tử Electronic (OLED) 3.67 triệu điểm",
            "Chế độ lấy nét": "Continuous-Servo AF, Manual Focus, Single-Servo AF",
            "Màn trập": "Màn trập điện tử, Màn trập cơ học theo mặt phẳng tiêu cự"
        }, 
        type: "thường"
    },
    12: {
        name: "Máy ảnh Canon PowerShot V1",
        price: "23.490.000",
        oldPrice: "29.990.000đ",
        img: "../img/Canon7.png",
        descTitle: "Thông số kỹ thuật",
        desc: {
            "Hãng sản xuất": "Canon",
            "Loại máy ảnh": "DSLR (gương lật)",
            "Loại cảm biến": "CMOS 22.3MP 1.4",
            "Loại ống kính": "Ống kính tương đương 16-50mm f/2.8-4.5",
            "Chế độ lấy nét": "	Lấy nét tự động Dual Pixel AF II cho PowerShot"
        }, 
        type: "thường"
    },
    13: {
        name: "Lens máy ảnh Canon RF50mm f/1.8 STM",
        price: "5.990.000đ",
        img: "../img/Canon8.png",
        descTitle: "Thông số kỹ thuật",
        desc: {
            "Hãng sản xuất": "Canon",
            "Khẩu độ": "Khẩu độ lớn f /1.8. Kết cấu (thấu kính, nhóm) 5.6. Khẩu Độ Tối Thiểu: 22. Số Lá Khẩu 7"    
        },
        type: "lens"
    },
    //Fujifilm
    14: {
        name: "Máy ảnh Fujifilm Instax Mini Evo",
        price: "5.750.000đ",
        oldPrice: "5.990.000đ",
        img: "../img/f1.png",
        descTitle: "Thông số kỹ thuật",
        desc: {
            "Hãng sản xuất": "Fujifilm",
            "Loại máy ảnh": "Chụp in liền",
            "Loại cảm biến": "CMOS 1/5 inch",
            "Loại ống kính": "Nhóm ống kính / phần tử 11/12",
            "Tiêu cự": "28mm",
            "Khẩu độ": "f/2",
            "Kích thước ảnh":"Film Instax Mini 62 x 46 mm",
            "Màn trập":"1/4 - 1/8000 giây"
        }, 
        type: "thường"
    },
    15: {
        name: "Máy ảnh Fujifilm Instax Mini 12 chụp ảnh lấy liền",
        price: "2.350.000đ",
        oldPrice: "2.320.000đ",
        img: "../img/f2.png",
        descTitle: "Thông số kỹ thuật",
        desc: {
            "Hãng sản xuất": "Fujifilm",
            "Loại máy ảnh": "Chụp in liền",
            "Tiêu cự": "f = 60 mm",
            "Chế độ lấy nét": "Fixed Focus",
            "Màn trập": "Điện tử, 1/2 đến 1/250 giây"
        }, 
        type: "thường"
    },
    16: {
        name: "Máy ảnh kỹ thuật số Fujifilm X-M5 (Only Body)",
        price: "26.490.000đ",
        oldPrice: "29.990.000đ",
        img: "../img/f3.png",
        descTitle: "Thông số kỹ thuật",
        desc: {
            "Hãng sản xuất": "Fujifilm",
            "Loại máy ảnh": "Mirrorless (không gương lật)",
            "Loại cảm biến": "APS-C CMOS (23.5 x 15.6 mm)",
            "Loại ống kính": "Ngàm FUJIFILM X",
            "Chế độ lấy nét": "AF-S, AF-C, DMF, MF"
        }, 
        type: "kỹ thuật số"
    },    
    17: {
        name: "Máy ảnh Fujifilm X-T5",
        price: "40.990.000đ",
        oldPrice: "44.290.000đ",
        img: "../img/f6.png",
        descTitle: "Thông số kỹ thuật",
        desc: {
            "Hãng sản xuất": "Fujifilm",
            "Loại máy ảnh": "Mirrorless (không gương lật)",
            "Loại cảm biến": "(APS-C) CMOS",
            "Chế độ lấy nét": "AF servo liên tục, lấy nét bằng tay, AF servo đơn	"
        },
        type: "thường"
    },
    18: {
        name: "Máy ảnh kỹ thuật số Fujifilm X-M5 (Kèm Ống Kính XC 15-45mm F3.5-5.6 OIS PZ)",
        price: "29.500.000đ",
        oldPrice: "31.000.000đ",
        img: "../img/f7.png",
        descTitle: "Thông số kỹ thuật",
        desc: {
            "Hãng sản xuất": "Fujifilm",
            "Loại máy ảnh": "Mirrorless (không gương lật)",
            "Loại cảm biến": "APS-C CMOS (23.5 x 15.6 mm)",
            "Loại ống kính": "Ống Kính XC 15-45mm F3.5-5.6 OIS PZ",
            "Tiêu cự": "15 - 45mm",
            "Khẩu độ": "F3.5-5.6",
            "Chế độ lấy nét": "AF-S, AF-C, DMF, MF"
        }, 
        type: "kỹ thuật số"
    },
    19: {
        name: "Máy in ảnh lấy liền Fujifilm Instax Mini Link 2",
        price: "3.350.000đ",
        oldPrice: "3.490.000đ",
        img: "../img/f8.png",
        descTitle: "Thông số kỹ thuật",
        desc: {
            "Hãng sản xuất": "Fujifilm",
            "Loại máy ảnh": "Chụp in liền",
            "Tốc độ in": "Khoảng 15 giây"
        },
        type: "may in"
    },
    20: {
        name: "Máy ảnh kỹ thuật số Fujifilm X-T50 (Only Body)",
        price: "38.990.000đ",
        img: "../img/f9.png",
        descTitle: "Thông số kỹ thuật",
        desc: {
            "Hãng sản xuất": "Fujifilm",
            "Loại máy ảnh": "Mirrorless (không gương lật)",
            "Loại cảm biến": "APS-C CMOS",
            "Loại ống kính": "FUJIFILM X"
           
        }, 
        type: "kỹ thuật số"
    },
    21: {
        name: "Máy ảnh kỹ thuật số Fujifilm X-S20 (Only Body)",
        price: "34.990.000đ",
        img: "../img/f10.png",
        descTitle: "Thông số kỹ thuật",
        desc: {
            "Hãng sản xuất": "Fujifilm",
            "Loại máy ảnh": "Mirrorless (không gương lật)",
            "Loại cảm biến": "APS-C",
            "Loại ống kính": "FUJIFILM X"
        },
        type: "kỹ thuật số"
    },
    //Nikon
    22: {
        name: "Máy ảnh kỹ thuật số Nikon Z30 Kit Kèm Ống Kính Z DX 16-50mm F3.5-6.3 VR",
        price: "18.990.000đ",
        oldPrice: "19.990.000đ",
        img: "../img/N1 (1).png",
        descTitle: "Thông số kỹ thuật",
        desc: {
            "Hãng sản xuất": "Nikon",
            "Loại máy ảnh": "Mirrorless (không gương lật)",
            "Loại cảm biến": "APS-C",
            "Loại ống kính": "Ống Kính Z DX 16-50mm F3.5-6.3 VR",
            "Chế độ lấy nét": "Automatic, Continuous-Servo AF, Full-Time Servo, Manual Focus, Single-Servo AF"
        }, 
        type: "kỹ thuật số"
    },
    23: {
        name: "Máy quay phim kỹ thuật số Nikon ZR",
        price: "59.990.000đ",
        img: "../img/N2.png",
        descTitle: "Thông số kỹ thuật",
        desc: {
            "Hãng sản xuất": "Nikon",
            "Loại máy ảnh": "Mirrorless (không gương lật)",
            "Loại cảm biến": "Full-Frame CMOS (35.9 × 23.9 mm)",
            "Loại ống kính": "Ngàm ống kính Z cho phép sử dụng toàn bộ dòng ống kính NIKKOR Z và nhiều loại ống kính và bộ chuyển đổi ngàm ống kính của bên thứ ba",
            "Chế độ lấy nét": "AF nhận diện người, động vật, phương tiện chính xác của Nikon",
            "Màn trập":"Màn trập điện tử (Electronic shutter) từ 1/16000 tới 900 giây"
        }, 
        type: "may quay"
    },
    24: {
        name: "Máy ảnh Nikon Z8",
        price: "Liên hệ để báo giá",
        img: "../img/N3.png",
        descTitle: "Thông số kỹ thuật",
        desc: {
            "Hãng sản xuất":"Nikon",
            "Loại máy ảnh":"Mirrorless (không gương lật)",
            "Loại cảm biến":"Full-Frame CMOS (35.9 × 23.9 mm)",
            "Loại ống kính":"Built-In Electronic (OLED)",
            "Chế độ lấy nét":"Continuous-Servo AF, Manual Focus, Single-Servo AF",
            "Kích thước ảnh":"3:2 8256 x 5504 6192 x 4128 4128 x 2752",
            "Màn trập":"0 đến 900 giây ở Chế độ thủ công"
        }, 
        type: "thường"
    },
    25: {
        name: "Máy ảnh Nikon D7000",
        price: "Liên hệ để báo giá",
        img: "../img/N4.png",
        descTitle: "Thông số kỹ thuật",
        desc: {
            "Hãng sản xuất": "Nikon",
            "Loại máy ảnh": "Mirrorless (không gương lật)",
            "Loại cảm biến": "Full frame CMOS",
            "Chế độ lấy nét": "Tự động"
        },
        type: "thường"
    },

};
/** 
function getProductId() {
    const params = new URLSearchParams(window.location.search);
    return params.get("id");
}

function loadProductDetail() {
    const id = getProductId();
    const p = products[id];
    if (!p) {
*/
function getProductId() {
    const params = new URLSearchParams(window.location.search);
    return Number(params.get("id")); // ép về số
}
/** 
function loadProductDetail() {
    const id = getProductId();
    const p = products[id];
    console.log("ID:", id, "Product:", p);
    
    if (!p) {
        document.getElementById("product-detail").innerHTML =
            "<h3>Không tìm thấy sản phẩm!</h3>";
        return;
    }

    let descHtml = "";

    // desc là object (thông số kỹ thuật)
    if (p.desc && typeof p.desc === "object" && !Array.isArray(p.desc)) {
        descHtml = `<h4><strong>${p.descTitle || "Thông số kỹ thuật"}</strong></h4>`;
        descHtml += Object.entries(p.desc)
            .map(([k, v]) => `<p><strong>${k}:</strong> ${v}</p>`)
            .join("");
    }

    // desc là mảng
    else if (Array.isArray(p.desc)) {
        descHtml = "<ul>" +
            p.desc.map(item => `<li>${item}</li>`).join("") +
            "</ul>";
    }
    
    // desc là chuỗi
    else if (typeof p.desc === "string") {
        descHtml = `<p>${p.desc}</p>`;
    }

    // desc rỗng
    else {
        descHtml = "<p>Không có mô tả cho sản phẩm này.</p>";
    }

    document.getElementById("product-detail").innerHTML = `
        <div class="row">
            <div class="col-md-5">
                <img src="${p.img}" class="img-fluid">
            </div>
            <div class="col-md-7">
                <h2>${p.name}</h2>
                <h4 class="text-danger">${p.price}</h4>

                ${p.oldPrice ? `<p class="text-muted"><del>${p.oldPrice}</del></p>` : ""}

                ${descHtml}

                <button class="btn btn-primary" onclick="addToCart(${id})">Thêm vào giỏ</button>

            </div>
        </div>
    `;
}
**/
function loadProductDetail() {
    const id = getProductId();
    const p = products[id];
    console.log("ID:", id, "Product:", p);
    
    if (!p) {
        document.getElementById("product-detail").innerHTML =
            "<h3>Không tìm thấy sản phẩm!</h3>";
        return;
    }

    let descHtml = "";

    // desc là object (thông số kỹ thuật)
    if (p.desc && typeof p.desc === "object" && !Array.isArray(p.desc)) {
        descHtml = `<h4><strong>${p.descTitle || "Thông số kỹ thuật"}</strong></h4>`;
        descHtml += Object.entries(p.desc)
            .map(([k, v]) => `<p><strong>${k}:</strong> ${v}</p>`)
            .join("");
    }
    // desc là mảng
    else if (Array.isArray(p.desc)) {
        descHtml = "<ul>" +
            p.desc.map(item => `<li>${item}</li>`).join("") +
            "</ul>";
    }
    // desc là chuỗi
    else if (typeof p.desc === "string") {
        descHtml = `<p>${p.desc}</p>`;
    }
    else {
        descHtml = "<p>Không có mô tả cho sản phẩm này.</p>";
    }
    /** 
    document.getElementById("product-detail").innerHTML = `
        <div class="row">
            <div class="col-md-5">
                <img 
                    src="${p.img}" 
                    class="img-fluid w-100"
                    style="max-height: 500px; object-fit: contain; border-radius: 10px;"
                >
            </div>
            <div class="col-md-7">
                <h2>${p.name}</h2>
                <h4 class="text-danger">${p.price}</h4>

                ${p.oldPrice ? `<p class="text-muted"><del>${p.oldPrice}</del></p>` : ""}

                ${descHtml}

                <button class="btn btn-primary mt-3" onclick="addToCart(${id})">
                    Thêm vào giỏ
                </button>
            </div>

        </div>**/
    document.getElementById("product-detail").innerHTML = `
        <div class="container py-4">
            <div class="card shadow-sm p-4" style="border-radius: 12px;">
                <div class="row">

                    <!-- Ảnh sản phẩm -->
                    <div class="col-md-5 d-flex justify-content-center align-items-center">
                        <img 
                            src="${p.img}" 
                            class="img-fluid"
                            style="max-height: 520px; object-fit: contain; border-radius: 10px;"
                        >
                    </div>

                    <!-- Thông tin -->
                    <div class="col-md-7">
                        <h2 class="fw-bold mb-3">${p.name}</h2>

                        <div class="mb-3">
                            <span class="text-danger fw-bold" style="font-size: 26px;">
                                ${p.price}
                            </span>
                            ${p.oldPrice ? `
                                <span class="text-muted ms-2" style="font-size: 18px;">
                                    <del>${p.oldPrice}</del>
                                </span>` : ""}
                        </div>

                        <hr>

                        ${descHtml}

                        <button class="btn btn-primary mt-3 px-4 py-2" 
                                style="font-size: 18px; border-radius: 8px;"
                                onclick="addToCart(${id})">
                            🛒 Thêm vào giỏ hàng
                        </button>
                    </div>

                </div>
            </div>
        </div>
    </div>
`;
}

// Chỉ load khi có id trong URL
if (getProductId()) {
    loadProductDetail();
}