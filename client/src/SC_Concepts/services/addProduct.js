var database = require('../database');

function addProduct(product) {
  // Precondition
  if (!product.name || product.price <= 0) {
    throw new Error("Invalid product data");
  }
  // Save product
  database.save(product);

  // Postcondition
  console.log("Product added successfully");
}
