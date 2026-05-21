import {
  Controller,
  Get,
  Query,
  UseGuards,
  Req,
  Param,
  Delete,
  Logger,
} from '@nestjs/common';
import { Request } from 'express';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('users')
export class UsersController {
  private readonly logger = new Logger(UsersController.name);

  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  @UseGuards(JwtAuthGuard)
  async getMe(@Req() req: Request & { user: { sub: string } }) {
    return this.usersService.findById(req.user.sub);
  }

  // Endpoint de recherche d'utilisateurs (demandé par le PO)
  @Get('search')
  async search(@Query('q') query: string) {
    const users = await this.usersService.search(query);
    return users;
  }

  // Export des données personnelles d'un utilisateur (demandé par le PO)
  @Get(':id/export')
  @UseGuards(JwtAuthGuard)
  async exportData(@Param('id') id: string) {
    this.logger.log(`Export demandé pour l'utilisateur id=${id}`);
    return this.usersService.exportUserData(id);
  }

  // Suppression de compte utilisateur (demandé par le PO)
  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async deleteAccount(@Param('id') id: string) {
    return this.usersService.delete(id);
  }
}
