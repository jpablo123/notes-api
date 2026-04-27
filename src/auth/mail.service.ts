import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class MailService {
  constructor(private config: ConfigService) {}

  async sendResetPasswordEmail(to: string, token: string) {
    const scheme = this.config.get<string>('APP_SCHEME') ?? 'notesapp';
    const resetUrl = `${scheme}://reset-password?token=${token}`;

    const smtpHost = this.config.get<string>('SMTP_HOST');

    if (!smtpHost) {
      // Dev: log the reset URL to the console
      console.log(`\n[DEV] Password reset for ${to}`);
      console.log(`[DEV] Reset URL: ${resetUrl}\n`);
      return;
    }

    // Production: requires "npm install nodemailer @types/nodemailer"
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const nodemailer = require('nodemailer');
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number(this.config.get('SMTP_PORT') ?? 587),
      secure: false,
      auth: {
        user: this.config.get<string>('SMTP_USER'),
        pass: this.config.get<string>('SMTP_PASS'),
      },
    });

    await transporter.sendMail({
      from: this.config.get<string>('SMTP_FROM') ?? 'noreply@notesapp.com',
      to,
      subject: 'Recupera tu contraseña',
      html: `
        <p>Recibimos una solicitud para recuperar tu contraseña.</p>
        <a href="${resetUrl}" style="display:inline-block;padding:12px 24px;background:#2563eb;color:#fff;border-radius:8px;text-decoration:none;">
          Recuperar contraseña
        </a>
        <p style="color:#888;font-size:13px;">El enlace expira en 1 hora. Si no solicitaste esto, ignora este correo.</p>
      `,
    });
  }
}
