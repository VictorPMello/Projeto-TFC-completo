import { ILeaderboardModel } from '../Interfaces/Leaderboard/ILeaderboardModel';
import { ServiceResponse } from '../Interfaces/ServiceResponse';
import { ILeaderboard } from '../Interfaces/Leaderboard/ILeaderboard';
import LeaderboardModel from '../models/leaderboardModel';
import SortMatches from '../utils/SortMatches';

// const UNAUTHORIZED = 'UNAUTHORIZED';
// const data = { message: 'Invalid email or password' };

export default class MatchesService {
  constructor(
    private leaderboardModel: ILeaderboardModel = new LeaderboardModel(),
  ) {}

  public async findAll(): Promise<ServiceResponse<ILeaderboard[]>> {
    const matches = await this.leaderboardModel.findAll();

    const sortedMatches = SortMatches(matches);

    return { status: 'SUCCESSFUL', data: sortedMatches };
  }
}
