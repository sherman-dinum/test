import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class MailerService {
  private readonly logger = new Logger(MailerService.name);

  async sendExportConfirmation(email: string): Promise<void> {
    // Simulates an SMTP send.
    // En production : nodemailer/sendgrid/aws-ses + template.
    this.logger.log(`Sending export confirmation to ${email}`);
    // Can throw if SMTP fails.
  }

  async sendAccountDeletionConfirmation(email: string): Promise<void> {
    this.logger.log(`Sending account deletion confirmation to ${email}`);
  }
}
