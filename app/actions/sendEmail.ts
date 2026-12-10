'use server';

import { Resend } from 'resend';

export type EmailFormState = {
  success: boolean;
  message: string;
  error: string;
};

export async function sendEmail(prevState: EmailFormState, formData: FormData) {
  const name = (formData.get('name') as string | null)?.trim() || '';
  const email = (formData.get('email') as string | null)?.trim() || '';
  const phone = (formData.get('phone') as string | null)?.trim() || '';
  const subject = (formData.get('subject') as string | null)?.trim() || '';
  const message = (formData.get('message') as string | null)?.trim() || '';

  if (!name || !email || !message) {
    return { success: false, message: '', error: 'Please fill in all required fields.' };
  }

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    const turnstileResponse = formData.get('cf-turnstile-response') as string;
    if (!turnstileResponse) {
      return { success: false, message: '', error: 'Please complete the CAPTCHA.' };
    }

    try {
      const verifyResponse = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: `secret=${encodeURIComponent(turnstileSecret)}&response=${encodeURIComponent(turnstileResponse)}`,
      });

      const verifyData = await verifyResponse.json();
      if (!verifyData.success) {
        return { success: false, message: '', error: 'CAPTCHA verification failed. Please try again.' };
      }
    } catch (error) {
      console.error('Turnstile verification error:', error);
      return { success: false, message: '', error: 'Failed to verify CAPTCHA.' };
    }
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  if (!resendApiKey) {
    console.info('Contact form inquiry received (RESEND_API_KEY not configured):', {
      name,
      email,
      phone: phone || 'Not provided',
      subject: subject || 'General Inquiry',
      message,
    });
    return {
      success: true,
      message: 'Thank you! Your inquiry has been received. Our engineering team will contact you shortly.',
      error: '',
    };
  }

  try {
    const resend = new Resend(resendApiKey);
    const data = await resend.emails.send({
      from: 'Aqua Shakti Inquiries <onboarding@resend.dev>',
      to: 'aquashakti99@gmail.com',
      subject: `New Inquiry: ${subject || 'General Inquiry'}`,
      replyTo: email,
      text: `
        New inquiry received from the website:
        
        Name: ${name}
        Email: ${email}
        Phone: ${phone || 'Not provided'}
        Subject: ${subject || 'General Inquiry'}
        
        Message:
        ${message}
      `,
    });

    if (data.error) {
      console.error('Resend error:', data.error);
      return { success: false, message: '', error: data.error.message };
    }

    return { success: true, message: 'Your message has been sent successfully!', error: '' };
  } catch (error: unknown) {
    console.error('Error sending email:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred.';
    return { success: false, message: '', error: errorMessage };
  }
}
