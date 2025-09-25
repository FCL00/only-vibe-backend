import { emailConfig, resendClient } from '@/config/email.config';
import { createEmailTemplate } from './email.template';

const { EMAIL_FROM, EMAIL_FROM_NAME, CLIENT_URL_LOCAL } = emailConfig;

export const sendWelcomeEmail = async (email: string, username: string) => {
  try {
    const { data, error } = await resendClient.emails.send({
      from: `${EMAIL_FROM_NAME} <${EMAIL_FROM}>`,
      to: email,
      subject: 'Welcome to Only Vibes',
      html: createEmailTemplate(username, 'Only Vibes', CLIENT_URL_LOCAL),
    });

    if (error) {
      console.log('Error sending welcome email: ', error);
      throw new Error('Failed to send welcome email');
    } else {
      console.log('Welcome email sent successfully: ', data);
    }
  } catch (error) {
    console.error('Error sending welcome email:', error);
    throw error;
  }
};
