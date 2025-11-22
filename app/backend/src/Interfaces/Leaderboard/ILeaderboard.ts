export interface ILeaderboard {
  name: string,
  totalPoints: number,
  totalGames: number,
  totalVictories: number,
  totalDraws: number,
  totalLosses: number,
  goalsFavor: number,
  goalsOwn: number,
  goalsBalance: number,
  efficiency: number
}

export type ReducerTeam = { teamName: string, name?: string };

export type ReducerCurr = {
  homeTeamGoals: number,
  awayTeamGoals: number,
};
