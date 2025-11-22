import { ILeaderboard } from './ILeaderboard';

export interface ILeaderboardModel {
  findAll(inProgress?: boolean): Promise<ILeaderboard[]>,
}
