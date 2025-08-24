import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import connectDB from "./config/db.js";
import productRouter from "./routes/product.routes.js";
import { errorHandler, notFound } from "./utils/error-handler.js";
import userRouter from "./routes/user.routes.js";
import cookieParser from "cookie-parser";

const PORT = process.env.PORT || 6000;

connectDB();

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors());

app.get("/", (req, res) => {
  res.send("hello world");
});

app.use("/api/products", productRouter);
app.use("/api/users", userRouter);

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on Port: ${PORT}`);
});
