import { Router } from "express";
import { deleteById, getAll, getById, save } from "../controller/StudentController.js";
import { verifyToken } from "../middleware/verifyToken.js";

const StudentRouter = Router();

StudentRouter.get("/", verifyToken ,getAll);
StudentRouter.get("/:id", verifyToken , getById);
StudentRouter.post("/", verifyToken , save);
StudentRouter.delete("/:id", verifyToken , deleteById);

export default StudentRouter;