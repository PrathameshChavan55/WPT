import {Router} from 'express';
import { login, register } from '../controller/AdminController.js';

const AdminRouter = Router();

AdminRouter.post("/login", login);
AdminRouter.post("/register", register);

export default AdminRouter;
