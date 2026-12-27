import { Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { jwtConstants } from '../constants';
import { Request } from 'express';
import { PrismaService } from 'src/prisma/prisma.service';

const cookieExtractor = (req: Request) => {
  let token = '';
  if (req && req.cookies) {
    token = req.cookies['refreshToken'] as string;
  }
  return token;
};

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly prisma: PrismaService) {
    super({
      jwtFromRequest: cookieExtractor,
      ignoreExpiration: false,
      secretOrKey: jwtConstants.refreshSecret,
      passReqToCallback: true,
    });
  }

  async validate(req: Request, payload: { sub: string; email: string }) {
    const session = await this.prisma.userToken.findFirst({
      where: {
        userId: Number(payload.sub),
        refreshToken: cookieExtractor(req),
      },
    });
    if (!session) throw new UnauthorizedException();

    return { id: Number(payload.sub), email: payload.email };
  }
}
