import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import connectDB from './config/db.js';
import errorMiddleware from './middlewares/error.js';
import task from "./routes/tasks.js"
import auth from "./routes/auth.js"

const app = express();
const PORT = 3000;

app.use(
  cors({
    origin: ["http://localhost:5173"], // your React app URL
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true, // if you use cookies or tokens in headers
  })
);

app.use(bodyParser.json());
app.use(express.json())
app.use(bodyParser.urlencoded({ extended: true }));

connectDB();

// Define your routes here
app.use("/api/task", task)
app.use("/api/auth", auth)

app.use(errorMiddleware)

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
}); 