import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: '727tugsutg76s73v3f78f3',
    });
  }

  async validate(payload: any) {
    // this becomes req.user
    return {
      userId: payload.id,
      email: payload.email,
    };
  }
}


