const matches = [
  {
    "id": 1,
    "homeTeamId": 16,
    "homeTeamGoals": 1,
    "awayTeamId": 8,
    "awayTeamGoals": 1,
    "inProgress": false,
    "homeTeam": {
      "teamName": "São Paulo"
    },
    "awayTeam": {
      "teamName": "Grêmio"
    }
  },
  {
    "id": 2,
    "homeTeamId": 9,
    "homeTeamGoals": 1,
    "awayTeamId": 14,
    "awayTeamGoals": 1,
    "inProgress": false,
    "homeTeam": {
      "teamName": "Internacional"
    },
    "awayTeam": {
      "teamName": "Santos"
    }
  }
]

const inProgressFalse = [
  {
    "id": 41,
    "homeTeamId": 16,
    "homeTeamGoals": 2,
    "awayTeamId": 9,
    "awayTeamGoals": 0,
    "inProgress": false,
    "homeTeam": {
      "teamName": "São Paulo"
    },
    "awayTeam": {
      "teamName": "Internacional"
    }
  },
  {
    "id": 42,
    "homeTeamId": 6,
    "homeTeamGoals": 1,
    "awayTeamId": 1,
    "awayTeamGoals": 0,
    "inProgress": false,
    "homeTeam": {
      "teamName": "Ferroviária"
    },
    "awayTeam": {
      "teamName": "Avaí/Kindermann"
    }
  }
]

const inProgressTrue = [
  {
    "id": 41,
    "homeTeamId": 16,
    "homeTeamGoals": 2,
    "awayTeamId": 9,
    "awayTeamGoals": 0,
    "inProgress": true,
    "homeTeam": {
      "teamName": "São Paulo"
    },
    "awayTeam": {
      "teamName": "Internacional"
    }
  },
  {
    "id": 42,
    "homeTeamId": 6,
    "homeTeamGoals": 1,
    "awayTeamId": 1,
    "awayTeamGoals": 0,
    "inProgress": true,
    "homeTeam": {
      "teamName": "Ferroviária"
    },
    "awayTeam": {
      "teamName": "Avaí/Kindermann"
    }
  }
]

const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MiwidXNlcm5hbWUiOiJVc2VyIiwicm9sZSI6InVzZXIiLCJlbWFpbCI6InVzZXJAdXNlci5jb20iLCJwYXNzd29yZCI6IiQyYSQwOCRZOEFiaThqWHZzWHlxbS5ybXAwQi51UUJBNXFVejdUNkdobGcvQ3ZWci9nTHhZajVVQVpWTyIsImlhdCI6MTY4NjkyNzM2OCwiZXhwIjoxNjg3NzkxMzY4fQ.C9-UbRg077aNYS_v20VPpFFFn5NdMKxDZbg7kTwGZaA';

const goals = {
  "homeTeamGoals": 3,
  "awayTeamGoals": 1
}

const sendNewMatch = {
  homeTeamId: 16, 
  awayTeamId: 8, 
  homeTeamGoals: 2,
  awayTeamGoals: 2
}

const sendNewMatchWithError = {
  homeTeamId: 16000000, 
  awayTeamId: 8, 
  homeTeamGoals: 2,
  awayTeamGoals: 2
}

const sendNewMatchWithTeamRepeated = {
  homeTeamId: 8, 
  awayTeamId: 8, 
  homeTeamGoals: 2,
  awayTeamGoals: 2
}

const newMatch = {
  id: 49,
  homeTeamGoals: 2,
  awayTeamGoals: 2,
  homeTeamId: 16,
  awayTeamId: 8,
  inProgress: true
}

export {
  matches,
  inProgressFalse,
  inProgressTrue,
  token,
  goals,
  sendNewMatch,
  sendNewMatchWithError,
  sendNewMatchWithTeamRepeated,
  newMatch
};