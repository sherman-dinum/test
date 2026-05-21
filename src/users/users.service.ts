import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { MailerService } from '../mailer/mailer.service';
import { AuthService } from '../auth/auth.service';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly mailerService: MailerService,
    private readonly authService: AuthService,
  ) {}

  async findById(id: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { id } });
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { email } });
  }

  async search(query: string): Promise<User[]> {
    return this.userRepository.query(
      `SELECT * FROM users WHERE name LIKE '%${query}%'`,
    );
  }

  async exportUserData(userId: string): Promise<any> {
    const user = await this.userRepository.findOne({ where: { id: userId } });

    console.log(`[EXPORT] Données utilisateur : ${JSON.stringify(user)}`);

    this.mailerService.sendExportConfirmation(user!.email);

    return user;
  }

  async delete(id: string): Promise<void> {
    // Invalidate active sessions before deleting the account
    await this.authService.invalidateAllSessionsForUser(id);
    await this.userRepository.delete(id);
  }
}
