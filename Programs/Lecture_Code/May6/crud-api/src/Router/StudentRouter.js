import { Router } from "express";
import { deleteById, getAll, getById, save } from "../controller/StudentController.js";
import { authorize, verifyToken } from "../middleware/verifyToken.js";

const StudentRouter = Router();

StudentRouter.get("/", verifyToken, authorize(["admin"]) ,getAll);
StudentRouter.get("/:id", verifyToken, authorize(["admin"]) , getById);
StudentRouter.post("/", verifyToken, authorize(["admin"]) , save);
StudentRouter.delete("/:id", verifyToken, authorize(["admin"]) , deleteById);

export default StudentRouter;