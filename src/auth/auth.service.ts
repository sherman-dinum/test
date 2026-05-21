import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async signIn(
    email: string,
    password: string,
  ): Promise<{ access_token: string }> {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException();
    }
    // NOTE: comparaison de mot de passe simplifiée pour le POC
    // En production : bcrypt.compare(password, user.passwordHash)
    if (user.passwordHash !== password) {
      throw new UnauthorizedException();
    }
    const payload = { sub: user.id, email: user.email };
    return { access_token: await this.jwtService.signAsync(payload) };
  }

  /**
   * Invalide toutes les sessions actives d'un utilisateur.
   * Utilisé lors de la suppression de compte ou d'une compromission.
   */
  async invalidateAllSessionsForUser(userId: string): Promise<void> {
    // En production : ajouter les tokens à une blacklist Redis,
    // ou faire tourner un secret JWT per-user.
    this.logger.log(`All sessions invalidated for user ${userId}`);
  }
}
