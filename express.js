
const express = require('express');
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Sample in-memory storage for products
let products = [
  {
    id: 1,
    name: 'Laptop',
    description: 'High-performance laptop',
    price: 1200,
    category: 'Electronics',
    inStock: true
  },
  {
    id: 2,
    name: 'Mouse',
    description: 'Wireless mouse',
    price: 25,
    category: 'Electronics',
    inStock: false
  }
];

// GET /api/products: List all products
app.get('/api/products', (req, res) => {
  res.status(200).json(products);
});

// GET /api/products/:id: Get a specific product by ID
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).send('Product not found');
  }
  res.json(product);
});

// POST /api/products: Create a new product
app.post('/api/products', (req, res) => {
  const { name, description, price, category, inStock } = req.body;

  // Validate required fields
  if (!name || !description || typeof price !== 'number' || !category || typeof inStock !== 'boolean') {
    return res.status(400).send('Invalid product data');
  }

  const newProduct = {
    id: products.length + 1,
    name,
    description,
    price,
    category,
    inStock
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

// PUT /api/products/:id: Update an existing product
app.put('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).send('Product not found');
  }

  const { name, description, price, category, inStock } = req.body;

  // Update only provided fields
  if (name) product.name = name;
  if (description) product.description = description;
  if (typeof price === 'number') product.price = price;
  if (category) product.category = category;
  if (typeof inStock === 'boolean') product.inStock = inStock;

  res.json(product);
});

// DELETE /api/products/:id: Delete a product
app.delete('/api/products/:id', (req, res) => {
  const productIndex = products.findIndex(p => p.id === parseInt(req.params.id));
  if (productIndex === -1) {
    return res.status(404).send('Product not found');
  }

  const deletedProduct = products.splice(productIndex, 1);
  res.json(deletedProduct[0]);
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
