import SequelizeMatches from '../database/models/SequelizeMatches';
import { IMatchesModel } from '../Interfaces/Matches/IMatchesModel';
import { IMatches } from '../Interfaces/Matches/IMatches';
import SequelizeTeams from '../database/models/SequelizeTeams';

const homeTeam = { as: 'homeTeam', attributes: ['teamName'] };
const awayTeam = { as: 'awayTeam', attributes: ['teamName'] };

export default class MatchesModel implements IMatchesModel {
  private model = SequelizeMatches;

  async findAll(inProgress?: boolean): Promise<IMatches[]> {
    if (inProgress === undefined) {
      const matches = await this.model.findAll({
        include: [
          { model: SequelizeTeams, ...homeTeam },
          { model: SequelizeTeams, ...awayTeam },
        ],
      });
      return matches;
    }

    const matches = await this.model.findAll({
      where: { inProgress },
      include: [
        { model: SequelizeTeams, ...homeTeam },
        { model: SequelizeTeams, ...awayTeam },
      ],
    });

    return matches;
  }

  async updateProgressById(id: number): Promise<string | null> {
    const matches = await this.model.update({
      inProgress: false,
    }, {
      where: { id },
    });

    if (!matches) return null;

    return 'Finished';
  }

  async updateGoalsById(id: number, homeTeamGoals: number, awayTeamGoals: number):
  Promise<string | null> {
    const matches = await this.model.update({
      homeTeamGoals,
      awayTeamGoals,
    }, {
      where: { id },
    });

    if (!matches) return null;

    return 'Finished';
  }

  async newMatch(
    homeTeamId: number,
    awayTeamId: number,
    homeTeamGoals: number,
    awayTeamGoals: number,
  ): Promise<IMatches | null> {
    const homeTeamExist = await this.model.findByPk(homeTeamId);
    const awayTeamExist = await this.model.findByPk(awayTeamId);

    if (!homeTeamExist || !awayTeamExist) return null;

    const match = await this.model.create({
      homeTeamGoals,
      awayTeamGoals,
      homeTeamId,
      awayTeamId,
      inProgress: true,
    });

    return match;
  }
}
