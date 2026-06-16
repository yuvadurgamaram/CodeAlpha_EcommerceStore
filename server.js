const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send(`
  <html>
  <head>
    <title>CodeAlpha Ecommerce Store</title>
    <style>
      body{
        font-family: Arial;
        padding:20px;
        background:#f4f4f4;
      }

      .product{
        background:white;
        padding:15px;
        margin:10px;
        border-radius:10px;
      }

      a{
        text-decoration:none;
      }

      button{
        padding:10px;
      }
    </style>
  </head>

  <body>

    <h1>🛒 CodeAlpha Ecommerce Store</h1>

    <a href="/login">Login</a> |
    <a href="/cart">Cart</a>

    <div class="product">
      <h2>📱 iPhone 15</h2>
      <p>Price: ₹80,000</p>
      <a href="/product/1">
        <button>View Details</button>
      </a>
    </div>

    <div class="product">
      <h2>💻 Laptop</h2>
      <p>Price: ₹50,000</p>
      <a href="/product/2">
        <button>View Details</button>
      </a>
    </div>

    <div class="product">
      <h2>🎧 Headphones</h2>
      <p>Price: ₹2,000</p>
      <a href="/product/3">
        <button>View Details</button>
      </a>
    </div>

  </body>
  </html>
  `);
});

app.get("/login", (req, res) => {
  res.send(`
    <h1>Login Page</h1>

    <form>
      <input type="text" placeholder="Username"><br><br>
      <input type="password" placeholder="Password"><br><br>
      <button>Login</button>
    </form>
  `);
});

app.get("/cart", (req, res) => {
  res.send(`
    <h1>🛒 Shopping Cart</h1>

    <ul>
      <li>📱 iPhone 15 - ₹80,000</li>
      <li>🎧 Headphones - ₹2,000</li>
    </ul>

    <h2>Total: ₹82,000</h2>

    <button>Place Order</button>
  `);
});

app.get("/product/1", (req, res) => {
  res.send(`
    <h1>📱 iPhone 15</h1>
    <p>Price: ₹80,000</p>
    <p>128GB Storage</p>
    <p>48MP Camera</p>
  `);
});

app.get("/product/2", (req, res) => {
  res.send(`
    <h1>💻 Laptop</h1>
    <p>Price: ₹50,000</p>
    <p>16GB RAM</p>
    <p>512GB SSD</p>
  `);
});

app.get("/product/3", (req, res) => {
  res.send(`
    <h1>🎧 Headphones</h1>
    <p>Price: ₹2,000</p>
    <p>Noise Cancellation</p>
  `);
});

app.listen(5000, () => {
  console.log("Server Running On Port 5000");
});