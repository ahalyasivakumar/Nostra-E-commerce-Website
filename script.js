let search = document.getElementById("search");

let products = document.querySelectorAll(".card");

let categories = document.querySelectorAll(".category");



search.addEventListener("input", function () {

    filterProducts();

});



categories.forEach(function (checkbox) {

    checkbox.addEventListener("change", function () {

        filterProducts();

    });

});



function filterProducts() {

    let searchValue = search.value.toLowerCase();

    let selectedCategories = [];

    categories.forEach(function (checkbox) {

        if (checkbox.checked) {
            selectedCategories.push(checkbox.value);
        }

    });

    products.forEach(function (product) {

        let productName = product.querySelector("h3").textContent.toLowerCase();

        let category = product.getAttribute("data-category");

        let searchMatch = productName.includes(searchValue);

        let categoryMatch = selectedCategories.length === 0 ||
                            selectedCategories.includes(category);

        if (searchMatch && categoryMatch) {

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }

    });

}
