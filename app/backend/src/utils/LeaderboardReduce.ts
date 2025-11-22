import { ILeaderboard, ReducerCurr, ReducerTeam } from '../Interfaces/Leaderboard/ILeaderboard';

export const buildingObject = (team: ReducerTeam, curr: ReducerCurr) => ({
  name: team.teamName || '',
  totalPoints: (curr.homeTeamGoals > curr.awayTeamGoals ? 3 : Number('0'))
  || (curr.homeTeamGoals === curr.awayTeamGoals && 1),
  totalGames: 1,
  totalVictories: curr.homeTeamGoals > curr.awayTeamGoals ? 1 : Number('0'),
  totalDraws: curr.homeTeamGoals === curr.awayTeamGoals ? 1 : Number('0'),
  totalLosses: curr.homeTeamGoals < curr.awayTeamGoals ? 1 : Number('0'),
  goalsFavor: curr.homeTeamGoals,
  goalsOwn: curr.awayTeamGoals,
  goalsBalance: curr.homeTeamGoals - curr.awayTeamGoals,
});

//  if (mat.homeTeamGoals > mat.awayTeamGoals) {
//    updatedStats[team.teamName].totalPoints += 3;
//    updatedStats[team.teamName].totalVictories += 1;
//  } else if (mat.homeTeamGoals === mat.awayTeamGoals) {
//    updatedStats[team.teamName].totalPoints += 1; updatedStats[team.teamName].totalDraws += 1;
//  } else { updatedStats[team.teamName].totalLosses += 1; }
//  updatedStats[team.teamName].goalsFavor += mat.homeTeamGoals;
//  updatedStats[team.teamName].goalsOwn += mat.awayTeamGoals;
//  updatedStats[team.teamName].goalsBalance += mat.homeTeamGoals - mat.awayTeamGoals;
//  updatedStats[team.teamName].efficiency = Number(((updatedStats[team.teamName].totalPoints
//  / (updatedStats[team.teamName].totalGames * 3)) * 100 || 0).toFixed(2));
//  return updatedStats;

export const buildingFinalObject = (team: ILeaderboard, curr: ILeaderboard) => {
  const J = (curr.totalGames + team.totalGames) * 3;
  const P = (curr.totalPoints + team.totalPoints) / J;
  const efficiency = Number((P * 100).toFixed(2));

  return {
    name: curr.name,
    totalPoints: curr.totalPoints + team.totalPoints,
    totalGames: curr.totalGames + team.totalGames,
    totalVictories: curr.totalVictories + team.totalVictories,
    totalDraws: curr.totalDraws + team.totalDraws,
    totalLosses: curr.totalLosses + team.totalLosses,
    goalsFavor: curr.goalsFavor + team.goalsFavor,
    goalsOwn: curr.goalsOwn + team.goalsOwn,
    goalsBalance: curr.goalsBalance + team.goalsBalance,
    efficiency,
  };
};
