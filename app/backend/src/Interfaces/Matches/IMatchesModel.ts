import { IMatches } from './IMatches';

export interface IMatchesModel {
  findAll(inProgress?: boolean): Promise<IMatches[]>,
  updateProgressById(id: IMatches['id']): Promise<string | null>,
  updateGoalsById(
    id: IMatches['id'],
    homeTeamGoals: IMatches['homeTeamGoals'],
    awayTeamGoals: IMatches['awayTeamGoals']
  ): Promise<string | null>,
  newMatch(
    homeTeamId: IMatches['homeTeamId'],
    awayTeamId: IMatches['awayTeamId'],
    homeTeamGoals: IMatches['homeTeamGoals'],
    awayTeamGoals: IMatches['awayTeamGoals']
  ): Promise<IMatches | null>,
}
