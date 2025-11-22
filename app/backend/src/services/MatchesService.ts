import { IMatchesModel } from '../Interfaces/Matches/IMatchesModel';
import { ServiceMessage, ServiceResponse } from '../Interfaces/ServiceResponse';
import { IMatches } from '../Interfaces/Matches/IMatches';
import MatchesModel from '../models/MatchesModel';

// const UNAUTHORIZED = 'UNAUTHORIZED';
// const data = { message: 'Invalid email or password' };

export default class MatchesService {
  constructor(
    private matchesModel: IMatchesModel = new MatchesModel(),
  ) {}

  public async findAll(inProgress?: boolean): Promise<ServiceResponse<IMatches[]>> {
    const matches = await this.matchesModel.findAll(inProgress);
    return { status: 'SUCCESSFUL', data: matches };
  }

  public async updateProgressById(id: number): Promise<ServiceResponse<ServiceMessage>> {
    const matches = await this.matchesModel.updateProgressById(id);

    if (!matches) return { status: 'NOT_FOUND', data: { message: `Team ${id} not found` } };

    return { status: 'SUCCESSFUL', data: { message: matches } };
  }

  public async updateGoalsById(id: number, homeTeamGoals:number, awayTeamGoals:number):
  Promise<ServiceResponse<ServiceMessage>> {
    const matches = await this.matchesModel.updateGoalsById(id, homeTeamGoals, awayTeamGoals);

    if (!matches) return { status: 'NOT_FOUND', data: { message: `Team ${id} not found` } };

    return { status: 'SUCCESSFUL', data: { message: matches } };
  }

  public async newMatch(
    homeTeamId: number,
    awayTeamId: number,
    homeTeamGoals: number,
    awayTeamGoals: number,
  ): Promise<ServiceResponse<IMatches>> {
    const matches = await this.matchesModel
      .newMatch(homeTeamId, awayTeamId, homeTeamGoals, awayTeamGoals);

    if (!matches) {
      return {
        status: 'NOT_FOUND',
        data: { message: 'There is no team with such id!' },
      };
    }

    return { status: 'SUCCESSFUL', data: matches };
  }
}
