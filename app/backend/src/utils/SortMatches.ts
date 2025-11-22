import { ILeaderboard } from '../Interfaces/Leaderboard/ILeaderboard';

export default (result: ILeaderboard[]) => result
  .sort((a:ILeaderboard, b: ILeaderboard) => b.totalPoints - a.totalPoints
  || b.totalVictories - a.totalVictories || b.goalsBalance - a.goalsBalance
  || b.goalsFavor - a.goalsFavor);
