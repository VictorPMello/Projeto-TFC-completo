import { Router, Response, Request } from 'express';
import UserModel from '../models/UserModel';
import EncrypterBcryptService from '../services/EncrypterBcryptService';
import UserService from '../services/UsersService';
import UsersController from '../controllers/UsersController';
import LoginValidations from '../middlewares/LoginValidations';

const userModel = new UserModel();
const encrypter = new EncrypterBcryptService();
const userService = new UserService(userModel, encrypter);
const userController = new UsersController(userService);

const router = Router();

router.post(
  '/',
  LoginValidations.validateLogin,
  (req: Request, res: Response) => userController.login(req, res),
);

router.get(
  '/role',
  LoginValidations.validateToken,
  (req: Request, res: Response) => userController.validadeToken(req, res),
);

export default router;
