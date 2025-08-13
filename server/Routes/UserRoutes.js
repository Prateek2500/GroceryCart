import express from 'express';
import { isAuth, login, logout, register } from '../Controllers/UserController.js';
import authUser from '../middleware/authUser.js';

const userRouter = express.Router();

userRouter.post('/register', register)
userRouter.post('/login', login)
userRouter.get('/is-auth',authUser, isAuth)   //middleware is executed before controller
userRouter.get('/logout',authUser,logout)

export default userRouter;