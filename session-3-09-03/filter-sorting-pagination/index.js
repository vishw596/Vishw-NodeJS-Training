const express = require("express");
const app = express();
let products = [
    { id: 1, name: "Laptop", category: "tech", price: 999 },
    { id: 2, name: "Phone", category: "tech", price: 499 },
    { id: 3, name: "Desk", category: "furniture", price: 299 },
    { id: 4, name: "Chair", category: "furniture", price: 199 },
    { id: 5, name: "Tablet", category: "tech", price: 399 },
    { id: 6, name: "Monitor", category: "tech", price: 249 },
    { id: 7, name: "Keyboard", category: "tech", price: 49 },
    { id: 8, name: "Mouse", category: "tech", price: 29 },
    { id: 9, name: "Bookshelf", category: "furniture", price: 159 },
    { id: 10, name: "Coffee Table", category: "furniture", price: 179 },
    { id: 11, name: "Wardrobe", category: "furniture", price: 499 },
    { id: 12, name: "Bed Frame", category: "furniture", price: 599 },
];

function sortProducts(products, sortBy = "price", descending = false) {
    sortBy = sortBy.charAt(0) === "-" ? sortBy.slice(1) : sortBy;
    return products.sort((p1, p2) => {
        if (p1[sortBy] > p2[sortBy]) {
            return descending ? -1 : 1;
        } else {
            return descending ? 1 : -1;
        }
    });
}

function paginateResponse(products,page, limit) {
    const productCount = products.length;
    const totalPages = Math.ceil(productCount / limit);
    if (page > totalPages) return "No more products in the list";
    const startIndex = (page - 1) * limit;
    const endIndex = Math.min(page * limit,productCount);
    return products.slice(startIndex, endIndex);
}

function filterProducts(category) {

    if (category) {
        return products.filter((product) => product.category === category);
    }
    return [...products];
}
app.get("/api/products", (req, res) => {
    const { category, sort, page = 1, limit = 10 } = req.query;
    const filteredProducts = filterProducts(category);
    const sortedProducts = sortProducts(
        filteredProducts,
        sort,
        sort?.at(0) === "-" ? true : false,
    );
    const total = sortedProducts.length
    const paginatedProducts = paginateResponse(sortedProducts,page,limit)
    res.status(200).json({data:paginatedProducts,total});
});

app.listen(3000, () => console.log("SERVER IS LISTENING ON PORT 3000"));
