import express from "express";
import products from "./data/products.js";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 6000;

connectDB();

const app = express();

app.use(cors());

app.get("/", (req, res) => {
  res.send("hello world");
});

app.get("/api/products", (req, res) => {
  res.json(products);
});
app.get("/api/products/:id", (req, res) => {
  const product = products.find((p) => p._id === req.params.id);
  res.json(product);
});

app.listen(PORT, () => {
  console.log(`Server is running on Port: ${PORT}`);
});
