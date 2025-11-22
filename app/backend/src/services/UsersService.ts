import { IUserModel } from '../Interfaces/User/IUserModel';
import { Encrypter } from '../Interfaces/Encrypter';
import { ServiceResponse } from '../Interfaces/ServiceResponse';
import JWT from '../utils/JWT';
import { IToken } from '../Interfaces/IToken';

const UNAUTHORIZED = 'UNAUTHORIZED';
const data = { message: 'Invalid email or password' };

export default class UserService {
  constructor(
    private userModel: IUserModel,
    private encrypter: Encrypter,
    private jwtService = JWT,
  ) {}

  public async login(email: string, password: string): Promise<ServiceResponse<IToken>> {
    const user = await this.userModel.findByEmail(email);

    if (!user) return { status: UNAUTHORIZED, data };

    const isValid = await this.encrypter.compare(password, user.password);

    if (!isValid) return { status: UNAUTHORIZED, data };

    const { _password, ...userInfo } = user;

    const token = this.jwtService.sign(userInfo);

    return { status: 'SUCCESSFUL', data: { token } };
  }

  public async validadeToken(token: string): Promise<ServiceResponse<{ role: string }>> {
    const email = this.jwtService.verify(token) as string;

    if (!email) return { status: UNAUTHORIZED, data };

    const userExist = await this.userModel.findByEmail(email);

    if (!userExist) {
      return { status: 'UNAUTHORIZED', data: { message: 'Invalid email or password' } };
    }

    return { status: 'SUCCESSFUL', data: { role: userExist.role } };
  }
}
