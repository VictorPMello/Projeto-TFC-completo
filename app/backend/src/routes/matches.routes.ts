import { Router, Response, Request } from 'express';
import MatchesController from '../controllers/MatchesController';
import LoginValidations from '../middlewares/LoginValidations';

const matchesController = new MatchesController();

const router = Router();

router.get(
  '/',
  (req: Request, res: Response) => matchesController.findAll(req, res),
);

router.patch(
  '/:id',
  LoginValidations.validateToken,
  (req: Request, res: Response) => matchesController.updateGoalsById(req, res),
);

router.patch(
  '/:id/finish',
  LoginValidations.validateToken,
  (req: Request, res: Response) => matchesController.updateProgressById(req, res),
);

router.post(
  '/',
  LoginValidations.validateToken,
  LoginValidations.validateTeam,
  (req: Request, res: Response) => matchesController.newMatch(req, res),
);

export default router;
