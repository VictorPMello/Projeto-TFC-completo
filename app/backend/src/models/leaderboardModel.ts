import SequelizeMatches from '../database/models/SequelizeMatches';
import SequelizeTeams from '../database/models/SequelizeTeams';
import { ILeaderboardModel } from '../Interfaces/Leaderboard/ILeaderboardModel';
import { ILeaderboard, ReducerTeam } from '../Interfaces/Leaderboard/ILeaderboard';
import { buildingFinalObject, buildingObject } from '../utils/LeaderboardReduce';

export default class LeaderboardModel implements ILeaderboardModel {
  private matchesModel = SequelizeMatches;
  private teamsModel = SequelizeTeams;

  async findAll(): Promise<ILeaderboard[]> {
    const matches = await this.matchesModel.findAll({ where: { inProgress: false } });
    const teams = await this.teamsModel.findAll();

    const createArray = matches.reduce((acc: ILeaderboard[], curr) => {
      const team = teams.filter(({ id }) => id === curr.homeTeamId)[0];
      if (!team) return acc;

      const buildObject = buildingObject(team, curr) as ILeaderboard;

      return [...acc, buildObject];
    }, []);

    const result = createArray.reduce((acc: any, curr) => {
      const team = acc.filter((el: ReducerTeam) => el.name === curr.name)[0];
      const times = acc.filter((el: ReducerTeam) => el.name !== curr.name);

      if (team) {
        const finalObject = buildingFinalObject(team, curr);

        return [...times, finalObject];
      }

      return [...acc, curr];
    }, []);

    return result;
  }
}
