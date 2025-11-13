import express from "express"
import { isAuthenticated } from "../middlewares/auth.js"
import { upload } from "../middlewares/multer.js"
import { createTask, deleteTask, getTasks, updateTask } from "../controllers/task.js"

const router = express.Router()

router.post("/create", isAuthenticated, upload.single("image"), createTask)

router.put("/:id", isAuthenticated, upload.single("image"), updateTask)

router.delete("/:id", isAuthenticated, deleteTask)

router.get("/", isAuthenticated, getTasks)

export default router