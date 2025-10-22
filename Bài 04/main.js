// ========== LẤY PHẦN TỬ ==========
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const addProductBtn = document.getElementById("addProductBtn");
const addProductForm = document.getElementById("addProductForm");
const productList = document.getElementById("product-list");
const cancelBtn = document.getElementById("cancelBtn");
const errorMsg = document.getElementById("errorMsg");

// ========== TÌM KIẾM SẢN PHẨM ==========
function filterProducts() {
    const keyword = searchInput.value.toLowerCase().trim();
    const products = document.querySelectorAll(".product-item");
    products.forEach(product => {
        const name = product.querySelector(".product-name").textContent.toLowerCase();
        product.style.display = name.includes(keyword) ? "" : "none";
    });
}

searchBtn.addEventListener("click", filterProducts);
searchInput.addEventListener("keyup", filterProducts); // tự động tìm khi gõ


// ========== HIỆN / ẨN FORM ==========
addProductBtn.addEventListener("click", () => {
    addProductForm.classList.toggle("hidden");
    errorMsg.textContent = "";
});
cancelBtn.addEventListener("click", () => {
    addProductForm.reset();
    addProductForm.classList.add("hidden");
});


// ========== XỬ LÝ SUBMIT FORM ==========
addProductForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("newName").value.trim();
    const price = document.getElementById("newPrice").value.trim();
    const desc = document.getElementById("newDesc").value.trim();
    const imageFile = document.getElementById("newImage").files[0];

    // ----- VALIDATION -----
    if (!name || !price) {
        errorMsg.textContent = "Vui lòng nhập tên và giá sản phẩm!";
        return;
    }
    if (isNaN(price) || Number(price) <= 0) {
        errorMsg.textContent = "Giá sản phẩm phải là số hợp lệ lớn hơn 0!";
        return;
    }

    // Nếu hợp lệ, xóa lỗi
    errorMsg.textContent = "";

    // ----- TẠO SẢN PHẨM MỚI -----
    const reader = new FileReader();
    reader.onload = function (e) {
        const imageSrc = e.target.result;

        const newItem = document.createElement("article");
        newItem.classList.add("product-item");

        newItem.innerHTML = `
      <img src="${imageSrc}" alt="${name}">
      <h3 class="product-name">${name}</h3>
      <p>${desc}</p>
      <p class="price">${Number(price).toLocaleString()}đ</p>
    `;

        // Thêm sản phẩm vào ĐẦU danh sách
        productList.prepend(newItem);

        // Cập nhật danh sách tìm kiếm
        filterProducts();

        // Reset và ẩn form
        addProductForm.reset();
        addProductForm.classList.add("hidden");
    };

    reader.readAsDataURL(imageFile);
});
