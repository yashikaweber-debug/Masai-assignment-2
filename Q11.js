function processProducts(products) {
  // Step 1: Use map() to extract product names
  const names = products.map(item => item.name);

  // Step 2: Use forEach() to log messages
  products.forEach(product => {
    if (product.price > 50) {
      console.log(`${product.name} is above $50`);
    } else {
      console.log(`${product.name} is below $50`);
    }
  });

  return names; // optional: returns array of names
}

// Example input
processProducts([
  { name: "Laptop", price: 1000 },
  { name: "Mouse", price: 20 }
]);
