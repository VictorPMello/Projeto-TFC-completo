import * as sinon from 'sinon';
import * as chai from 'chai';
// @ts-ignore
import chaiHttp = require('chai-http');

import { app } from '../app';
import SequelizeMatches from '../database/models/SequelizeMatches'
import { 
  matches,
  inProgressFalse,
  inProgressTrue,
  token,
  goals,
  sendNewMatch,
  sendNewMatchWithError,
  sendNewMatchWithTeamRepeated,
  newMatch
} from './mocks/Matches.mocks'
import JWT from '../utils/JWT';


chai.use(chaiHttp);

const { expect } = chai;
describe('Matches Test', () => {
  it('should return all matches', async () => {
    sinon.stub(SequelizeMatches, 'findAll').resolves(matches as any)

    const {status, body} = await chai.request(app).get('/matches')

    expect(status).to.equal(200)
    expect(body).to.deep.equal(matches)
  })

  it('should return all matches inProgress false', async () => {
    sinon.stub(SequelizeMatches, 'findAll').resolves(inProgressFalse as any)

    const {status, body} = await chai.request(app).get('/matches?inProgress=false')

    expect(status).to.equal(200)
    expect(body).to.deep.equal(inProgressFalse)
  })

  it('should return all matches inProgress true', async () => {
    sinon.stub(SequelizeMatches, 'findAll').resolves(inProgressTrue as any)

    const {status, body} = await chai.request(app).get('/matches?inProgress=true')

    expect(status).to.equal(200)
    expect(body).to.deep.equal(inProgressTrue)
  })

  it('should updated inProgress', async () => {
    sinon.stub(SequelizeMatches, 'update').resolves(1 as any)

    const {status, body} = await chai.request(app).patch('/matches/45/finish').set('authorization', token)

    expect(status).to.equal(200)
    expect(body).to.deep.equal({ message: 'Finished' })
  })

  it('should updated inProgress erro, token not found', async () => {
    sinon.stub(SequelizeMatches, 'update').resolves(1 as any)

    const {status, body} = await chai.request(app).patch('/matches/45/finish').set('authorization', '')

    expect(status).to.equal(401)
    expect(body).to.deep.equal({message: 'Token not found'})
  })

  it('should updated inProgress erro, Token must be a valid token', async () => {
    sinon.stub(SequelizeMatches, 'update').resolves(1 as any)
    sinon.stub(JWT, 'verify').returns('Token must be a valid token');

    const {status, body} = await chai.request(app).patch('/matches/45/finish').set('authorization', '1212')

    expect(status).to.equal(401)
    expect(body).to.deep.equal({ message: 'Token must be a valid token' })
  })

  it('should updated goals by id', async () => {
    sinon.stub(SequelizeMatches, 'update').resolves(1 as any)

    const {status, body} = await chai.request(app).patch('/matches/45').set('authorization', token).send(goals)

    expect(status).to.equal(200)
    expect(body).to.deep.equal({ message: 'Finished' })
  })

  it('should updated goals by id erro, token not found', async () => {
    sinon.stub(SequelizeMatches, 'update').resolves(1 as any)

    const {status, body} = await chai.request(app).patch('/matches/45').set('authorization', '').send(goals)

    expect(status).to.equal(401)
    expect(body).to.deep.equal({message: 'Token not found'})
  })

  it('should updated goals by id erro, Token must be a valid token', async () => {
    sinon.stub(SequelizeMatches, 'update').resolves(1 as any)
    sinon.stub(JWT, 'verify').returns('Token must be a valid token');

    const {status, body} = await chai.request(app).patch('/matches/45').set('authorization', '1521').send(goals)

    expect(status).to.equal(401)
    expect(body).to.deep.equal({ message: 'Token must be a valid token' })
  })

  it('should create a match', async () => {
    sinon.stub(SequelizeMatches, 'create').resolves(newMatch as any)

    const {status, body} = await chai.request(app).post('/matches').set('authorization', token).send(sendNewMatch)

    expect(status).to.equal(201)
    expect(body).to.deep.equal(newMatch)
  })

  it('should not create a match with error', async () => {
    sinon.stub(SequelizeMatches, 'create').resolves(null as any)

    const {status, body} = await chai.request(app).post('/matches').set('authorization', token).send(sendNewMatchWithError)

    expect(status).to.equal(404)
    expect(body).to.deep.equal({message: "There is no team with such id!"})
  })

  it('should not create a match with team repeat error', async () => {
    sinon.stub(SequelizeMatches, 'create').resolves(null as any)

    const {status, body} = await chai.request(app).post('/matches').set('authorization', token).send(sendNewMatchWithTeamRepeated)

    expect(status).to.equal(422)
    expect(body).to.deep.equal({message: "It is not possible to create a match with two equal teams"})
  })

  afterEach(sinon.restore)
})