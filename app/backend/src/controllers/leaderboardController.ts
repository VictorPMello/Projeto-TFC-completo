import { Request, Response } from 'express';
import LeaderboardService from '../services/leaderboardService';
// import mapStatusHTTP from '../utils/mapStatusHTTP';

export default class MatchesController {
  constructor(
    private leaderboardService = new LeaderboardService(),
  ) {}

  public async findAll(_req: Request, res: Response) {
    const serviceResponse = await this.leaderboardService.findAll();
    return res.status(200).json(serviceResponse.data);
  }
}
