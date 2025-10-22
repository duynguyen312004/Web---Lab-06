// ========== LẤY PHẦN TỬ ==========
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const addProductBtn = document.getElementById("addProductBtn");
const addProductForm = document.getElementById("addProductForm");
const productList = document.getElementById("product-list");


// ========== TÌM KIẾM SẢN PHẨM ==========
searchBtn.addEventListener("click", () => {
    const keyword = searchInput.value.toLowerCase().trim();
    const products = document.querySelectorAll(".product-item");

    products.forEach(product => {
        const name = product.querySelector(".product-name").textContent.toLowerCase();
        // ẩn/hiện theo keyword
        if (name.includes(keyword) || keyword === "") {
            product.style.display = "";
        } else {
            product.style.display = "none";
        }
    });
});


// ========== HIỆN / ẨN FORM THÊM ==========
addProductBtn.addEventListener("click", () => {
    addProductForm.classList.toggle("hidden");
});


// ========== THÊM SẢN PHẨM ==========
addProductForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const newName = document.getElementById("newName").value;
    const newDesc = document.getElementById("newDesc").value;
    const newPrice = document.getElementById("newPrice").value;
    const imageFile = document.getElementById("newImage").files[0];

    if (imageFile) {
        const reader = new FileReader();

        reader.onload = function (e) {
            const imageSrc = e.target.result;

            const newArticle = document.createElement("article");
            newArticle.classList.add("product-item");

            newArticle.innerHTML = `
        <img src="${imageSrc}" alt="${newName}">
        <h3 class="product-name">${newName}</h3>
        <p>${newDesc}</p>
        <p class="price">${newPrice}đ</p>
      `;

            productList.appendChild(newArticle);

            addProductForm.reset();
            addProductForm.classList.add("hidden");
        };

        reader.readAsDataURL(imageFile);
    }
});
