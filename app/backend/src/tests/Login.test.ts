import * as sinon from 'sinon';
import * as chai from 'chai';
// @ts-ignore
import chaiHttp = require('chai-http');

import { app } from '../app';
import SequelizeUser from '../database/models/SequelizeUser'
import { 
  login,
  user,
  token,
  loginWithoutPassword,
  loginWithoutEmail,
  loginWrongPassword,
  loginWrongEmail
} from './mocks/Login.mocks'
import JWT from '../utils/JWT';

chai.use(chaiHttp);

const { expect } = chai;

describe('Login Test', () => {
  it('should return error login without password', async () => {
    sinon.stub(SequelizeUser, 'findOne').resolves(loginWithoutPassword as any)

    const { status, body } = await chai.request(app).post('/login')

    expect(status).to.equal(400)
    expect(body).to.deep.equal({message: 'All fields must be filled'})
  })

  it('should return error login without email', async () => {
    sinon.stub(SequelizeUser, 'findOne').resolves(loginWithoutEmail as any)

    const { status, body } = await chai.request(app).post('/login')

    expect(status).to.equal(400)
    expect(body).to.deep.equal({message: 'All fields must be filled'})
  })

  it('should return error login password type number', async () => {
    sinon.stub(SequelizeUser, 'findOne').resolves(null)
    sinon.stub(JWT, 'sign').returns(token);

    const {status, body} = await chai.request(app).post('/login').send({ 
      email: "user@usssser.com",
      password: 1 
    })

    expect(status).to.equal(401)
    expect(body).to.deep.equal({message: 'Invalid email or password'})
  })

  it('should return error login wrong password', async () => {
    sinon.stub(SequelizeUser, 'findOne').resolves(null)
    sinon.stub(JWT, 'sign').returns(token);

    const {status, body} = await chai.request(app).post('/login').send(loginWrongPassword)

    expect(status).to.equal(401)
    expect(body).to.deep.equal({message: 'Invalid email or password'})
  })

  it('should return error login wrong email', async () => {
    sinon.stub(SequelizeUser, 'findOne').resolves(null)
    sinon.stub(JWT, 'sign').returns(token);

    const {status, body} = await chai.request(app).post('/login').send(loginWrongEmail)

    expect(status).to.equal(401)
    expect(body).to.deep.equal({message: 'Invalid email or password'})
  })

  it('should return token', async () => {
    sinon.stub(SequelizeUser, 'findOne').resolves(user as any)
    sinon.stub(JWT, 'sign').returns(token);

    const {status, body} = await chai.request(app).post('/login').send(login)

    expect(status).to.equal(200)
    expect(body).to.deep.equal({token})
  })

  it('should return token not found', async () => {
    sinon.stub(SequelizeUser, 'findOne').resolves(user as any)
    sinon.stub(JWT, 'verify').returns('Token must be a valid token');

    const {status, body} = await chai.request(app).get('/login/role').set('authorization', '11')

    expect(status).to.equal(401)
    expect(body).to.deep.equal({ message: 'Token must be a valid token' })
  })

  it('should return role', async () => {
    sinon.stub(SequelizeUser, 'findOne').resolves(user as any)
    sinon.stub(JWT, 'verify').returns(token)

    const {status, body} = await chai.request(app).get('/login/role').set('authorization', token)

    expect(status).to.equal(200)
    expect(body).to.deep.equal({ role: "user" })
  })

  afterEach(sinon.restore)
})