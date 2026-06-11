// =========================
// DARK MODE
// =========================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
});

window.addEventListener("load", () => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark");
    }
});

// =========================
// TODO APP
// =========================

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateTaskCount() {
    taskCount.innerText = `Total Tasks: ${tasks.length}`;
}

function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            <span style="
                text-decoration:
                ${task.completed ? "line-through" : "none"};
            ">
                ${task.text}
            </span>

            <div>
                <button onclick="toggleTask(${index})">
                    ✔
                </button>

                <button onclick="deleteTask(${index})">
                    ❌
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });

    updateTaskCount();
}

function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push({
        text: text,
        completed: false
    });

    saveTasks();
    renderTasks();

    taskInput.value = "";
}

function toggleTask(index) {

    tasks[index].completed =
        !tasks[index].completed;

    saveTasks();
    renderTasks();
}

function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();
    renderTasks();
}

renderTasks();

// =========================
// PRODUCT DATA
// =========================

const products = [

    {
        id: 1,
        name: "Laptop",
        category: "Electronics",
        price: 65000,
        rating: 4.8
    },

    {
        id: 2,
        name: "Headphones",
        category: "Electronics",
        price: 3500,
        rating: 4.5
    },

    {
        id: 3,
        name: "Smart Watch",
        category: "Electronics",
        price: 5500,
        rating: 4.7
    },

    {
        id: 4,
        name: "T-Shirt",
        category: "Fashion",
        price: 800,
        rating: 4.3
    },

    {
        id: 5,
        name: "Jeans",
        category: "Fashion",
        price: 1500,
        rating: 4.6
    },

    {
        id: 6,
        name: "Sneakers",
        category: "Fashion",
        price: 3000,
        rating: 4.9
    }

];

// =========================
// PRODUCT ELEMENTS
// =========================

const productContainer =
document.getElementById("products");

const categoryFilter =
document.getElementById("categoryFilter");

const sortSelect =
document.getElementById("sortSelect");

const searchInput =
document.getElementById("searchInput");

// =========================
// DISPLAY PRODUCTS
// =========================

function displayProducts(data) {

    productContainer.innerHTML = "";

    if (data.length === 0) {

        productContainer.innerHTML =
            "<h3>No Products Found</h3>";

        return;
    }

    data.forEach(product => {

        const card =
            document.createElement("div");

        card.classList.add("product-card");

        card.innerHTML = `
            <h3>${product.name}</h3>

            <p>
                Category:
                ${product.category}
            </p>

            <p>
                Price:
                ₹${product.price}
            </p>

            <p>
                Rating:
                ⭐ ${product.rating}
            </p>

            <button
                class="details-btn"
                onclick="showProductDetails(${product.id})">

                View Details

            </button>
        `;

        productContainer.appendChild(card);
    });
}

// =========================
// FILTER + SORT
// =========================

function filterAndSortProducts() {

    let filteredProducts =
        [...products];

    const category =
        categoryFilter.value;

    const sort =
        sortSelect.value;

    const search =
        searchInput.value.toLowerCase();

    if (category !== "all") {

        filteredProducts =
            filteredProducts.filter(
                product =>
                product.category === category
            );
    }

    if (search !== "") {

        filteredProducts =
            filteredProducts.filter(
                product =>
                product.name
                .toLowerCase()
                .includes(search)
            );
    }

    if (sort === "low-high") {

        filteredProducts.sort(
            (a, b) =>
            a.price - b.price
        );

    }

    else if (sort === "high-low") {

        filteredProducts.sort(
            (a, b) =>
            b.price - a.price
        );

    }

    else if (sort === "rating") {

        filteredProducts.sort(
            (a, b) =>
            b.rating - a.rating
        );

    }

    displayProducts(filteredProducts);
}

// =========================
// PRODUCT MODAL
// =========================

function showProductDetails(id) {

    const product =
        products.find(
            item => item.id === id
        );

    document.getElementById(
        "modalTitle"
    ).innerText = product.name;

    document.getElementById(
        "modalCategory"
    ).innerText =
        "Category: " +
        product.category;

    document.getElementById(
        "modalPrice"
    ).innerText =
        "Price: ₹" +
        product.price;

    document.getElementById(
        "modalRating"
    ).innerText =
        "Rating: ⭐ " +
        product.rating;

    document.getElementById(
        "productModal"
    ).style.display = "flex";
}

function closeModal() {

    document.getElementById(
        "productModal"
    ).style.display = "none";
}

// =========================
// PRODUCT EVENTS
// =========================

categoryFilter.addEventListener(
    "change",
    filterAndSortProducts
);

sortSelect.addEventListener(
    "change",
    filterAndSortProducts
);

searchInput.addEventListener(
    "keyup",
    filterAndSortProducts
);

displayProducts(products);

// =========================
// CONTACT FORM
// =========================

const contactForm = document.getElementById("contactForm");
const successMsg = document.getElementById("successMsg");

contactForm.addEventListener("submit", function(e) {

    e.preventDefault();

    successMsg.innerText =
    "✅ Message Sent Successfully!";

    successMsg.style.color = "green";

    contactForm.reset();

    setTimeout(() => {

        successMsg.innerText = "";

        // Go to Home Section
        document.getElementById("home")
        .scrollIntoView({
            behavior: "smooth"
        });

    }, 2000);

});

// =========================
// SMOOTH SCROLL
// =========================

document
.querySelectorAll(
'a[href^="#"]'
)
.forEach(anchor => {

    anchor.addEventListener(
        "click",
        function (e) {

            e.preventDefault();

            document
                .querySelector(
                    this.getAttribute(
                        "href"
                    )
                )
                .scrollIntoView({
                    behavior: "smooth"
                });
        }
    );
});