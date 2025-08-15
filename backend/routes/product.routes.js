import express from "express";
import {
  getProductById,
  getProducts,
} from "../controllers/product.controllers.js";

const productRouter = express.Router();

productRouter.get("/", getProducts);

productRouter.get("/:id", getProductById);

export default productRouter;
