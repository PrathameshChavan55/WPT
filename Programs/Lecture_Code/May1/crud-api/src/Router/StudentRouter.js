import { Router } from "express";
import { deleteById, getAll, getById, save, updateById } from "../controller/StudentController.js";

const StudentRouter = Router();

StudentRouter.get("/", getAll);
StudentRouter.get("/:id", getById);
StudentRouter.post("/", save);
StudentRouter.delete("/:id", deleteById);
StudentRouter.put("/:id",updateById);

export default StudentRouter;