import { JwtPayload, sign, SignOptions, verify } from 'jsonwebtoken';

export default class JWT {
  private static secret = process.env.JWT_SECRET || '';

  private static jwtConfig: SignOptions = {
    expiresIn: '10d',
    algorithm: 'HS256',
  };

  static sign(payload: JwtPayload): string {
    return sign({ ...payload }, this.secret, this.jwtConfig);
  }

  static verify(token: string): JwtPayload | string {
    try {
      const { email } = verify(token, this.secret) as JwtPayload;
      return email;
    } catch (error) {
      return 'Token must be a valid token';
    }
  }
}
