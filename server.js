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
      }
      .product{
        border:1px solid black;
        padding:15px;
        margin:10px;
      }
      button{
        padding:10px;
      }
    </style>
  </head>
  <body>

    <h1>🛒 CodeAlpha Ecommerce Store</h1>

    <div class="product">
      <h2>📱 iPhone 15</h2>
      <p>Price: ₹80,000</p>
      <button>Add To Cart</button>
    </div>

    <div class="product">
      <h2>💻 Laptop</h2>
      <p>Price: ₹50,000</p>
      <button>Add To Cart</button>
    </div>

    <div class="product">
      <h2>🎧 Headphones</h2>
      <p>Price: ₹2,000</p>
      <button>Add To Cart</button>
    </div>

  </body>
  </html>
  `);
});

app.listen(5000, () => {
  console.log("Server Running On Port 5000");
});