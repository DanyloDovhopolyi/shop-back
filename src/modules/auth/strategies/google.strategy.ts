import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, VerifyCallback } from 'passport-google-oauth20';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../../users/users.service';
import { AuthProvider } from '../../users/entities/user.entity';

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
  constructor(
    private readonly configService: ConfigService,
    private readonly usersService: UsersService,
  ) {
    super({
      clientID: configService.get<string>('google.clientId') || '',
      clientSecret: configService.get<string>('google.clientSecret') || '',
      callbackURL:
        configService.get<string>('google.callbackUrl') ||
        'http://localhost:3000/api/auth/google/callback',
      scope: ['email', 'profile'],
    });
  }

  async validate(
    _accessToken: string,
    _refreshToken: string,
    profile: {
      id: string;
      emails: Array<{ value: string }>;
      name: { givenName: string; familyName: string };
      photos?: Array<{ value: string }>;
    },
    done: VerifyCallback,
  ): Promise<any> {
    const { id, emails, name, photos } = profile;
    const email = emails[0].value;
    let user = await this.usersService.findByProviderId(
      AuthProvider.GOOGLE,
      id,
    );
    if (!user) {
      user = await this.usersService.findByEmail(email);
      if (user) {
        user = await this.usersService.updateUser(user.id, {
          provider: AuthProvider.GOOGLE,
          providerId: id,
        });
      } else {
        user = await this.usersService.createUser({
          email,
          firstName: name.givenName,
          lastName: name.familyName,
          avatar: photos?.[0]?.value,
          provider: AuthProvider.GOOGLE,
          providerId: id,
        });
      }
    }
    done(null, user);
  }
}
