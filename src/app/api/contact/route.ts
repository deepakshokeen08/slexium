import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

const TEAM_EMAILS = [
  'support@slexium.com',
  'sam@slexium.com',
  'hello@slexium.com',
  'info@slexium.com',
  'deepak@slexium.com',
  'contact@slexium.com',
  'admin@slexium.com'
];

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, message, isBooking, isNewsletter, practice } = body;

    let subject = `🔔 New Contact from ${name || email}`;
    let type = 'General Inquiry';

    if (isBooking) {
      subject = `📅 New Appointment Request: ${name}`;
      type = 'Appointment Booking';
    } else if (isNewsletter) {
      subject = `📧 New Newsletter Subscription: ${email}`;
      type = 'Newsletter Signup';
    }

    // 1. Send notification to the whole team
    // For newsletters, send only to primary. For others, include team BCC.
    const teamResult = await resend.emails.send({
      from: 'Slexium System <hello@slexium.com>',
      to: 'hello@slexium.com',
      bcc: isNewsletter ? undefined : TEAM_EMAILS.filter(e => e !== 'hello@slexium.com'),
      replyTo: email || 'hello@slexium.com',
      subject: subject,
      html: `
        <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #FCA311;">New ${type}</h2>
          <p><strong>Name:</strong> ${name || 'N/A'}</p>
          <p><strong>Email:</strong> ${email || 'N/A'}</p>
          <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
          <p><strong>Practice:</strong> ${practice || 'N/A'}</p>
          <p><strong>Message:</strong></p>
          <div style="background: #f9f9f9; padding: 15px; border-radius: 5px;">
            ${message || 'No message provided'}
          </div>
          <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
          <p style="font-size: 12px; color: #999;">Received: ${new Date().toLocaleString()}</p>
        </div>
      `
    });

    if (teamResult.error) {
      console.error('Resend Team Notification Error:', teamResult.error);
    }

    // 2. Auto-reply to user (Skip for newsletter signup to avoid spam, or send a welcome)
    if (email && email.includes('@')) {
      const isBookingReply = isBooking;
      const replySubject = isBookingReply
        ? 'Your Appointment Request with Slexium 📅'
        : 'Thanks for reaching out to Slexium! 🚀';

      const userResult = await resend.emails.send({
        from: 'Slexium Team <hello@slexium.com>',
        to: email,
        subject: replySubject,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #333;">
            <h2 style="color: #FCA311;">Hi ${name || 'there'}! 👋</h2>
            <p>Thanks for ${isBooking ? 'requesting a consultation' : 'contacting Slexium'}! We've received your details and our team will get back to you within 24 hours.</p>
            
            <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="margin-top: 0;">What happens next?</h3>
              <p>One of our growth specialists will review your information and reach out via email or phone to discuss how Slexium can help your practice recover lost revenue.</p>
            </div>
            
            <p>Questions? Just reply to this email anytime!</p>
            
            <p style="margin-top: 30px;">
              <strong>Best regards,</strong><br>
              The Slexium Team<br>
              <a href="https://slexium.com" style="color: #FCA311; text-decoration: none;">slexium.com</a>
            </p>
          </div>
        `
      });

      if (userResult.error) {
        console.error('Resend User Auto-reply Error:', userResult.error);
      }
    }

    return NextResponse.json({ success: true, message: 'Processed successfully' });
  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}
