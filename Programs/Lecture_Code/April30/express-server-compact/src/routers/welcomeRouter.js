import { Router } from "express";
import { greet } from "../controller/greating";

const welcomeRouter = Router();

welcomeRouter.get("/", greet);

export default welcomeRouter;